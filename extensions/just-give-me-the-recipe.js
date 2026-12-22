/* JustGiveMeTheRecipe — Native Arch Browser Extension
 * Ported from https://github.com/fied1k/JustGiveMeTheRecipe_ext
 */
(function () {
  if (window.__archJgmtrLoaded) {
    if (typeof window.__archJgmtrToggle === 'function') {
      window.__archJgmtrToggle();
    }
    return;
  }
  window.__archJgmtrLoaded = true;

  // ---------- Storage Helpers (chrome.storage.local with localStorage fallback) ----------
  const STORAGE_KEY_RECIPES = 'arch_jgmtr_saved_recipes';
  const STORAGE_KEY_PREFS = 'arch_jgmtr_prefs';

  function storageGet(key, fallback) {
    return new Promise((resolve) => {
      try {
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local && chrome.storage.local.get) {
          const def = {};
          def[key] = fallback;
          const res = chrome.storage.local.get(def, (out) => {
            resolve(out && Object.prototype.hasOwnProperty.call(out, key) ? out[key] : fallback);
          });
          if (res && typeof res.then === 'function') {
            res.then((out) => resolve(out && Object.prototype.hasOwnProperty.call(out, key) ? out[key] : fallback), () => resolve(fallback));
          }
          return;
        }
      } catch (_) {}
      try {
        const raw = localStorage.getItem(key);
        resolve(raw ? JSON.parse(raw) : fallback);
      } catch (_) {
        resolve(fallback);
      }
    });
  }

  function storageSet(key, value) {
    return new Promise((resolve) => {
      try {
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local && chrome.storage.local.set) {
          const obj = {};
          obj[key] = value;
          const res = chrome.storage.local.set(obj, () => resolve());
          if (res && typeof res.then === 'function') {
            res.then(() => resolve(), () => resolve());
          }
          return;
        }
      } catch (_) {}
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (_) {}
      resolve();
    });
  }

  // ---------- Text & ISO Duration Helpers ----------
  function decodeEntities(str) {
    if (!str || str.indexOf('&') === -1) return str || '';
    try {
      const doc = new DOMParser().parseFromString(str, 'text/html');
      return (doc.documentElement && doc.documentElement.textContent) || str;
    } catch (_) {
      return str;
    }
  }

  function cleanText(val) {
    if (val === null || val === undefined) return '';
    const stripped = String(val)
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<\/(p|div|li|h[1-6])>/gi, ' ')
      .replace(/<[^>]+>/g, ' ');
    return decodeEntities(stripped).replace(/\s+/g, ' ').trim();
  }

  function formatDuration(raw) {
    const s = cleanText(raw);
    if (!s) return '';
    const m = s.match(/^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/i);
    if (!m) return s;
    const parts = [];
    if (m[1]) parts.push(m[1] + ' d');
    if (m[2]) parts.push(m[2] + ' hr');
    if (m[3]) parts.push(m[3] + ' min');
    if (m[4] && !parts.length) parts.push(m[4] + ' sec');
    return parts.join(' ');
  }

  function escapeControlCharsInStrings(raw) {
    let output = '';
    let inString = false;
    let escaped = false;
    const controlEscapes = { '\b': '\\b', '\f': '\\f', '\n': '\\n', '\r': '\\r', '\t': '\\t' };
    for (let i = 0; i < raw.length; i++) {
      const ch = raw.charAt(i);
      if (inString && escaped) {
        output += ch;
        escaped = false;
      } else if (inString && ch === '\\') {
        output += ch;
        escaped = true;
      } else if (ch === '"') {
        output += ch;
        inString = !inString;
      } else if (inString && ch.charCodeAt(0) < 0x20) {
        output += controlEscapes[ch] || ('\\u' + ch.charCodeAt(0).toString(16).padStart(4, '0'));
      } else {
        output += ch;
      }
    }
    return output;
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ---------- Recipe Extraction (JSON-LD + Microdata) ----------
  function isRecipeType(t) {
    if (!t) return false;
    if (Array.isArray(t)) return t.some(isRecipeType);
    return typeof t === 'string' && /(?:^|[/:])Recipe$/i.test(t.trim());
  }

  function findJsonLdRecipe() {
    const scripts = document.querySelectorAll('script[type="application/ld+json"]');
    function walk(node, depth) {
      if (!node || depth > 8) return null;
      if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i++) {
          const hit = walk(node[i], depth + 1);
          if (hit) return hit;
        }
        return null;
      }
      if (typeof node === 'object') {
        if (isRecipeType(node['@type'])) return node;
        if (node['@graph']) {
          const hit = walk(node['@graph'], depth + 1);
          if (hit) return hit;
        }
        if (node.mainEntity) {
          const hit = walk(node.mainEntity, depth + 1);
          if (hit) return hit;
        }
      }
      return null;
    }

    for (let i = 0; i < scripts.length; i++) {
      const txt = (scripts[i].textContent || '').trim();
      if (!txt) continue;
      let parsed = null;
      try {
        parsed = JSON.parse(txt);
      } catch (_) {
        try {
          parsed = JSON.parse(escapeControlCharsInStrings(txt));
        } catch (_) {}
      }
      if (parsed) {
        const found = walk(parsed, 0);
        if (found) return found;
      }
    }
    return null;
  }

  function extractFromJsonLd(found) {
    const steps = [];
    function addSteps(raw) {
      if (!raw) return;
      if (typeof raw === 'string') {
        const lines = String(raw)
          .replace(/<br\s*\/?>/gi, '\n')
          .replace(/<\/(p|li|div)>/gi, '\n')
          .split(/\r?\n/);
        for (let l = 0; l < lines.length; l++) {
          const c = cleanText(lines[l]);
          if (c) steps.push(c);
        }
      } else if (Array.isArray(raw)) {
        for (let j = 0; j < raw.length; j++) addSteps(raw[j]);
      } else if (typeof raw === 'object') {
        if (raw.name && raw.itemListElement) {
          const sec = cleanText(raw.name);
          if (sec) steps.push('**' + sec + '**');
          addSteps(raw.itemListElement);
        } else if (raw.text) {
          addSteps(raw.text);
        } else if (raw.itemListElement) {
          addSteps(raw.itemListElement);
        } else if (raw.name) {
          const st = cleanText(raw.name);
          if (st) steps.push(st);
        }
      }
    }
    addSteps(found.recipeInstructions);

    const rawYield = Array.isArray(found.recipeYield) ? found.recipeYield[0] : (found.recipeYield || '');
    const rawIng = found.recipeIngredient || found.ingredients;
    const ingredients = Array.isArray(rawIng)
      ? rawIng.map((x) => cleanText(x)).filter(Boolean)
      : typeof rawIng === 'string'
        ? rawIng.split(/\r?\n/).map(cleanText).filter(Boolean)
        : [];

    if (!ingredients.length && !steps.length) return null;

    return {
      title: cleanText(found.name || document.title) || 'Untitled Recipe',
      sourceUrl: window.location.href,
      prepTime: formatDuration(found.prepTime),
      cookTime: formatDuration(found.cookTime),
      totalTime: formatDuration(found.totalTime),
      yield: cleanText(rawYield),
      ingredients,
      instructions: steps,
      structured: true,
    };
  }

  function extractFromMicrodata() {
    const root = document.querySelector('[itemtype*="schema.org/Recipe"], [itemtype$="/Recipe"]');
    if (!root) return null;
    const readProp = (el, isTime) => {
      if (!el) return '';
      const attr = el.getAttribute('content') || (isTime ? el.getAttribute('datetime') : '');
      return cleanText(attr || el.textContent || '');
    };
    const firstProp = (names, isTime) => {
      for (const n of names) {
        const el = root.querySelector('[itemprop="' + n + '"]');
        if (el) {
          const v = readProp(el, isTime);
          if (v) return isTime ? formatDuration(v) : v;
        }
      }
      return '';
    };
    const ingredients = Array.from(
      root.querySelectorAll('[itemprop="recipeIngredient"], [itemprop="ingredients"]')
    ).map((el) => readProp(el, false)).filter(Boolean);

    const steps = [];
    const instNodes = root.querySelectorAll('[itemprop="recipeInstructions"]');
    for (const node of instNodes) {
      const subSteps = node.querySelectorAll('[itemtype*="HowToStep"], [itemprop="step"], [itemprop="itemListElement"]');
      if (subSteps.length > 0) {
        subSteps.forEach((s) => {
          const textEl = s.querySelector('[itemprop="text"]') || s;
          const v = readProp(textEl, false);
          if (v) steps.push(v);
        });
      } else {
        const lis = node.querySelectorAll('li, p');
        if (lis.length > 1) {
          lis.forEach((li) => {
            const v = cleanText(li.textContent);
            if (v) steps.push(v);
          });
        } else {
          (node.innerText || node.textContent || '').split(/\r?\n/).forEach((line) => {
            const v = cleanText(line);
            if (v) steps.push(v);
          });
        }
      }
    }
    if (!ingredients.length && !steps.length) return null;
    return {
      title: firstProp(['name'], false) || cleanText(document.title) || 'Untitled Recipe',
      sourceUrl: window.location.href,
      prepTime: firstProp(['prepTime'], true),
      cookTime: firstProp(['cookTime'], true),
      totalTime: firstProp(['totalTime'], true),
      yield: firstProp(['recipeYield', 'yield'], false),
      ingredients,
      instructions: steps,
      structured: true,
    };
  }

  function detectRecipe(allowFallback) {
    const ld = findJsonLdRecipe();
    if (ld) {
      const r = extractFromJsonLd(ld);
      if (r) return r;
    }
    const micro = extractFromMicrodata();
    if (micro) return micro;
    if (!allowFallback) return null;
    return {
      title: cleanText(document.title) || 'Page Excerpt',
      sourceUrl: window.location.href,
      prepTime: '',
      cookTime: '',
      totalTime: '',
      yield: '',
      ingredients: [],
      instructions: [],
      rawFallback: ((document.body && document.body.innerText) || '').trim().slice(0, 10000),
      structured: false,
    };
  }

  // ---------- Unit Conversion & Scaling (ported from unit-conversions.js) ----------
  const CUP_ML = 236.5882365;
  const VOLUME_TO_ML = {
    tsp: 4.92892159375,
    tbsp: 14.78676478125,
    cup: CUP_ML,
    floz: 29.5735295625,
    pint: 473.176473,
    quart: 946.352946,
    gallon: 3785.411784,
    ml: 1,
    liter: 1000,
  };
  const WEIGHT_TO_GRAMS = {
    g: 1,
    kg: 1000,
    oz: 28.349523125,
    lb: 453.59237,
  };
  const UNIT_ALIASES = {
    tsp: 'tsp', teaspoon: 'tsp', teaspoons: 'tsp', 't.': 'tsp',
    tbsp: 'tbsp', tablespoon: 'tbsp', tablespoons: 'tbsp', tbs: 'tbsp', 'tbs.': 'tbsp',
    cup: 'cup', cups: 'cup', c: 'cup',
    floz: 'floz', 'fl oz': 'floz', 'fl. oz.': 'floz', 'fluid ounce': 'floz', 'fluid ounces': 'floz',
    pint: 'pint', pints: 'pint', pt: 'pint',
    quart: 'quart', quarts: 'quart', qt: 'quart',
    gallon: 'gallon', gallons: 'gallon', gal: 'gallon',
    ml: 'ml', milliliter: 'ml', milliliters: 'ml', millilitre: 'ml', millilitres: 'ml',
    liter: 'liter', liters: 'liter', litre: 'liter', litres: 'liter', l: 'liter',
    g: 'g', gram: 'g', grams: 'g',
    kg: 'kg', kilogram: 'kg', kilograms: 'kg',
    oz: 'oz', ounce: 'oz', ounces: 'oz',
    lb: 'lb', lbs: 'lb', pound: 'lb', pounds: 'lb',
  };
  const DENSITIES = [
    { match: /\bwater\b/i, gramsPerMl: 1.0 },
    { match: /\bmilk\b/i, gramsPerMl: 1.03 },
    { match: /\bbuttermilk\b/i, gramsPerMl: 1.035 },
    { match: /\bhalf[- ]and[- ]half\b/i, gramsPerMl: 1.02 },
    { match: /\bsour cream\b/i, gramsPerMl: 0.972 },
    { match: /\b(?:heavy cream|whipping cream|cream)\b/i, gramsPerMl: 0.994 },
    { match: /\byogurt\b/i, gramsPerMl: 1.036 },
    { match: /\bpeanut butter\b/i, gramsPerMl: 1.0905 },
    { match: /\bbutter\b/i, gramsPerMl: 0.95947 },
    { match: /\b(?:broth|stock)\b/i, gramsPerMl: 1.01 },
    { match: /\bolive oil\b/i, gramsPerMl: 0.916 },
    { match: /\b(?:vegetable|canola) oil\b|\boil\b/i, gramsPerMl: 0.92 },
    { match: /\bbread flour\b/i, gramsPerMl: 0.5368 },
    { match: /\bcake flour\b/i, gramsPerMl: 0.48185 },
    { match: /\bwhole[- ]wheat flour\b/i, gramsPerMl: 0.50721 },
    { match: /\b(?:all[- ]purpose|ap|plain) flour\b|\bflour\b/i, gramsPerMl: 0.50721 },
    { match: /\bbrown sugar\b/i, gramsPerMl: 0.845 },
    { match: /\bpowdered sugar\b|\bconfectioners/i, gramsPerMl: 0.507 },
    { match: /\bsugar\b/i, gramsPerMl: 0.845 },
    { match: /\bhoney\b/i, gramsPerMl: 1.42 },
    { match: /\bmaple syrup\b|\bsyrup\b/i, gramsPerMl: 1.33 },
    { match: /\boats\b/i, gramsPerMl: 0.38 },
    { match: /\brice\b/i, gramsPerMl: 0.78 },
    { match: /\bcocoa\b/i, gramsPerMl: 0.36 },
    { match: /\bcornstarch\b/i, gramsPerMl: 0.54 },
    { match: /\bkosher salt\b/i, gramsPerMl: 0.6 },
    { match: /\bsalt\b/i, gramsPerMl: 1.2 },
  ];
  const UNICODE_FRACS = {
    '¼': 0.25, '½': 0.5, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3,
    '⅕': 0.2, '⅖': 0.4, '⅗': 0.6, '⅘': 0.8, '⅙': 1 / 6, '⅚': 5 / 6,
    '⅛': 0.125, '⅜': 0.375, '⅝': 0.625, '⅞': 0.875,
  };

  function getDensity(text) {
    for (const d of DENSITIES) {
      if (d.match.test(text)) return d.gramsPerMl;
    }
    return null;
  }

  function parseQtyToken(tok) {
    if (!tok) return null;
    let s = tok.trim();
    Object.keys(UNICODE_FRACS).forEach((u) => {
      s = s.replace(new RegExp(u, 'g'), ' ' + UNICODE_FRACS[u]);
    });
    const parts = s.trim().split(/\s+/);
    let total = 0;
    for (const p of parts) {
      const fr = p.match(/^(\d+)\/(\d+)$/);
      if (fr && Number(fr[2]) > 0) total += Number(fr[1]) / Number(fr[2]);
      else if (/^\d*\.?\d+$/.test(p)) total += Number(p);
      else return null;
    }
    return total > 0 ? total : null;
  }

  function fmtNum(val) {
    if (val >= 100) return String(Math.round(val));
    if (val >= 10) return String(Math.round(val * 2) / 2);
    const whole = Math.floor(val);
    const frac = val - whole;
    const nice = [
      [0, ''], [1 / 8, '⅛'], [1 / 4, '¼'], [1 / 3, '⅓'], [3 / 8, '⅜'],
      [1 / 2, '½'], [5 / 8, '⅝'], [2 / 3, '⅔'], [3 / 4, '¾'], [7 / 8, '⅞'], [1, ''],
    ];
    let best = nice[0];
    let bestDiff = 999;
    for (const pair of nice) {
      const diff = Math.abs(frac - pair[0]);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = pair;
      }
    }
    if (bestDiff < 0.045) {
      if (best[0] === 1) return String(whole + 1);
      if (whole === 0 && best[1]) return best[1];
      return best[1] ? (whole + ' ' + best[1]) : String(whole);
    }
    return String(Math.round(val * 100) / 100);
  }

  function fmtMetricVolume(ml) {
    return ml >= 1000 ? `${(Math.round((ml / 1000) * 100) / 100)} L` : `${Math.round(ml)} ml`;
  }

  function fmtMetricWeight(g) {
    return g >= 1000 ? `${(Math.round((g / 1000) * 100) / 100)} kg` : `${Math.round(g)} g`;
  }

  function fmtUsVolume(ml) {
    if (ml >= CUP_ML * 0.24) return `${fmtNum(ml / CUP_ML)} cup`;
    if (ml >= VOLUME_TO_ML.tbsp * 0.9) return `${fmtNum(ml / VOLUME_TO_ML.tbsp)} tbsp`;
    return `${fmtNum(ml / VOLUME_TO_ML.tsp)} tsp`;
  }

  function fmtUsWeight(g) {
    if (g >= WEIGHT_TO_GRAMS.lb) return `${fmtNum(g / WEIGHT_TO_GRAMS.lb)} lb`;
    return `${fmtNum(g / WEIGHT_TO_GRAMS.oz)} oz`;
  }

  function formatIngredient(line, scale, unitMode) {
    const m = line.match(
      /^(\d+\s+\d+\/\d+|\d+\/\d+|\d*\.\d+|\d+(?:\s*[¼½¾⅓⅔⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])?|[¼½¾⅓⅔⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])(?:\s*(?:-|–|to)\s*(\d+\s+\d+\/\d+|\d+\/\d+|\d*\.\d+|\d+|[¼½¾⅓⅔⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]))?\s*(fl\.?\s*oz\.?|fluid\s+ounces?|teaspoons?|tablespoons?|milliliters?|millilitres?|kilograms?|ounces?|pounds?|liters?|litres?|quarts?|gallons?|pints?|grams?|cups?|tbsp|tsp|tbs\.?|gal|qt|pt|ml|kg|lb|lbs|oz|g|l|c|t\.)?\b(.*)$/i
    );
    if (!m) return line;
    const q1 = parseQtyToken(m[1]);
    if (q1 === null) return line;
    const q2 = m[2] ? parseQtyToken(m[2]) : null;
    const rawUnit = m[3] ? m[3].trim() : '';
    const unitKey = rawUnit ? (UNIT_ALIASES[rawUnit.toLowerCase().replace(/\s+/g, ' ')] || null) : null;
    const rest = m[4] || '';

    const s1 = q1 * scale;
    const s2 = q2 !== null ? q2 * scale : null;

    const convertSingle = (val) => {
      if (!unitKey || unitMode === 'original') return null;
      if (unitMode === 'metric') {
        if (VOLUME_TO_ML[unitKey] && unitKey !== 'ml' && unitKey !== 'liter') {
          const ml = val * VOLUME_TO_ML[unitKey];
          const dens = getDensity(rest);
          if (dens && ml >= 10) return fmtMetricWeight(ml * dens);
          return fmtMetricVolume(ml);
        }
        if (WEIGHT_TO_GRAMS[unitKey] && unitKey !== 'g' && unitKey !== 'kg') {
          return fmtMetricWeight(val * WEIGHT_TO_GRAMS[unitKey]);
        }
      } else if (unitMode === 'us') {
        if (unitKey === 'ml' || unitKey === 'liter') {
          return fmtUsVolume(val * VOLUME_TO_ML[unitKey]);
        }
        if (unitKey === 'g' || unitKey === 'kg') {
          return fmtUsWeight(val * WEIGHT_TO_GRAMS[unitKey]);
        }
      }
      return null;
    };

    const c1 = convertSingle(s1);
    if (c1) {
      if (s2 !== null) {
        const c2 = convertSingle(s2);
        return `${c1}–${c2 || fmtNum(s2)}${rest}`;
      }
      return `${c1}${rest}`;
    }

    const qtyStr = s2 !== null ? `${fmtNum(s1)}–${fmtNum(s2)}` : fmtNum(s1);
    return rawUnit ? `${qtyStr} ${rawUnit}${rest}` : `${qtyStr}${rest}`;
  }

  function recipeToMarkdown(recipe, scale, unitMode) {
    const lines = ['# ' + recipe.title, ''];
    const meta = [];
    if (recipe.prepTime) meta.push(`**Prep:** ${recipe.prepTime}`);
    if (recipe.cookTime) meta.push(`**Cook:** ${recipe.cookTime}`);
    if (recipe.totalTime) meta.push(`**Total:** ${recipe.totalTime}`);
    if (recipe.yield) meta.push(`**Yield:** ${recipe.yield}`);
    if (scale !== 1) meta.push(`**Scale:** ${scale}×`);
    if (meta.length) {
      lines.push(meta.join(' · '));
      lines.push('');
    }
    if (recipe.ingredients.length) {
      lines.push('## Ingredients', '');
      recipe.ingredients.forEach((ing) => {
        lines.push('- ' + formatIngredient(ing, scale, unitMode));
      });
      lines.push('');
    }
    if (recipe.instructions.length) {
      lines.push('## Instructions', '');
      let n = 1;
      recipe.instructions.forEach((step) => {
        if (/^\*\*.+\*\*$/.test(step)) lines.push('', '### ' + step.slice(2, -2), '');
        else lines.push(`${n++}. ${step}`);
      });
      lines.push('');
    }
    if (recipe.sourceUrl) {
      lines.push(`Source: ${recipe.sourceUrl}`);
    }
    return lines.join('\n');
  }

  // ---------- Workspace UI (Shadow DOM) ----------
  let activeRecipe = null;
  let state = { scale: 1, unitMode: 'original', theme: 'dark', saved: [], showSaved: false };
  let hostEl = null;
  let shadow = null;
  let fabEl = null;
  let dismissedUrl = '';

  const THEMES = {
    dark: `
      :host { --bg:#0e1015; --side:#131620; --card:#161922; --line:#232836; --text:#edf0f7; --muted:#94a3b8; --accent:#6366f1; --pill:#1c202c; --btn:#212635; --btn-h:#2a3144; }
    `,
    paper: `
      :host { --bg:#e5dbc6; --side:#5c4b35; --card:#fbf6e8; --line:#d1bd90; --text:#29312a; --muted:#6b5b45; --accent:#8b6f42; --pill:#efe4c8; --btn:#f3ead2; --btn-h:#e6d6b0; --side-text:#f7f0dd; --side-muted:#dacba9; }
    `,
    light: `
      :host { --bg:#f4f5f8; --side:#ffffff; --card:#ffffff; --line:#e2e6ef; --text:#111827; --muted:#64748b; --accent:#4f46e5; --pill:#eef2ff; --btn:#f1f5f9; --btn-h:#e2e8f0; }
    `,
  };

  function getStyles() {
    const t = THEMES[state.theme] || THEMES.dark;
    const isPaper = state.theme === 'paper';
    return `${t}
      * { box-sizing: border-box; }
      .overlay { position: fixed; inset: 0; display: flex; background: var(--bg); color: var(--text); font-family: "Segoe UI", system-ui, -apple-system, sans-serif; }
      .sidebar { width: 280px; flex: 0 0 280px; background: var(--side); color: ${isPaper ? 'var(--side-text)' : 'var(--text)'}; border-right: 1px solid var(--line); padding: 18px 16px; display: flex; flex-direction: column; gap: 14px; overflow-y: auto; }
      .brand { font-size: 17px; font-weight: 700; letter-spacing: -0.01em; display: flex; align-items: center; justify-content: space-between; }
      .brand-sub { font-size: 11px; color: ${isPaper ? 'var(--side-muted)' : 'var(--muted)'}; margin-top: 2px; }
      .sec-label { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.06em; color: ${isPaper ? 'var(--side-muted)' : 'var(--muted)'}; font-weight: 700; margin-bottom: 6px; }
      .row { display: flex; gap: 6px; flex-wrap: wrap; }
      .stack { display: flex; flex-direction: column; gap: 7px; }
      button { font-family: inherit; font-size: 12.5px; font-weight: 600; border-radius: 8px; border: 1px solid var(--line); background: var(--btn); color: ${isPaper ? '#29312a' : 'var(--text)'}; padding: 8px 11px; cursor: pointer; transition: background 0.12s; }
      button:hover { background: var(--btn-h); }
      button.on, button.pri { background: var(--accent); border-color: var(--accent); color: #fff; }
      button.sm { padding: 6px 9px; font-size: 12px; flex: 1; text-align: center; }
      .saved-list { display: flex; flex-direction: column; gap: 5px; max-height: 220px; overflow-y: auto; }
      .saved-item { display: flex; align-items: center; gap: 6px; background: rgba(0,0,0,0.08); border: 1px solid var(--line); border-radius: 8px; padding: 6px 8px; font-size: 12px; }
      .saved-item button.link { flex: 1; text-align: left; background: none; border: none; padding: 2px; color: ${isPaper ? 'var(--side-text)' : 'var(--text)'}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .saved-item button.del { background: none; border: none; color: #f87171; padding: 2px 5px; }
      .main { flex: 1; overflow-y: auto; padding: 36px 28px 72px; }
      .sheet { max-width: 760px; margin: 0 auto; background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 32px 36px; box-shadow: 0 12px 36px rgba(0,0,0,0.12); }
      h1 { margin: 0 0 8px; font-size: 28px; line-height: 1.25; }
      .src { display: inline-block; color: var(--muted); font-size: 12.5px; text-decoration: none; margin-bottom: 16px; word-break: break-all; }
      .src:hover { color: var(--accent); text-decoration: underline; }
      .pills { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px; }
      .pill { background: var(--pill); border: 1px solid var(--line); border-radius: 999px; padding: 5px 12px; font-size: 12px; color: var(--text); }
      h2 { margin: 22px 0 12px; font-size: 16px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--accent); border-bottom: 1px solid var(--line); padding-bottom: 6px; }
      h3 { margin: 16px 0 8px; font-size: 14px; color: var(--text); }
      .ings { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
      .ings label { display: flex; align-items: flex-start; gap: 10px; font-size: 14.5px; line-height: 1.45; cursor: pointer; padding: 4px 6px; border-radius: 8px; }
      .ings label:hover { background: var(--pill); }
      .ings input:checked + span { text-decoration: line-through; opacity: 0.55; }
      .steps { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; counter-reset: st; }
      .step { display: flex; gap: 12px; font-size: 15px; line-height: 1.6; padding: 10px 12px; border-radius: 10px; border: 1px solid transparent; cursor: pointer; }
      .step:hover { background: var(--pill); }
      .step.active { border-color: var(--accent); background: var(--pill); }
      .step-num { flex: 0 0 26px; height: 26px; border-radius: 50%; background: var(--accent); color: #fff; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; margin-top: 2px; }
      .raw { white-space: pre-wrap; font-size: 13.5px; line-height: 1.55; color: var(--text); }
      .toast { font-size: 12px; color: #a5b4fc; min-height: 16px; }
      @media print {
        .sidebar { display: none !important; }
        .overlay { position: static !important; background: #fff !important; color: #000 !important; }
        .main { padding: 0 !important; overflow: visible !important; }
        .sheet { border: none !important; box-shadow: none !important; max-width: none !important; padding: 12px !important; background: #fff !important; color: #000 !important; }
        h2 { color: #000 !important; }
        .step-num { background: #222 !important; color: #fff !important; }
      }
      @media (max-width: 720px) {
        .overlay { flex-direction: column; }
        .sidebar { width: 100%; flex: 0 0 auto; border-right: none; border-bottom: 1px solid var(--line); }
        .sheet { padding: 20px; }
      }
    `;
  }

  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        const v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'checked') el.checked = !!v;
        else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, String(v));
      }
    }
    for (const c of children) {
      if (c === null || c === undefined || c === false) continue;
      if (Array.isArray(c)) {
        for (const sub of c) {
          if (sub !== null && sub !== undefined && sub !== false) {
            el.appendChild(typeof sub === 'string' ? document.createTextNode(sub) : sub);
          }
        }
      } else {
        el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      }
    }
    return el;
  }

  function renderWorkspace(toastMsg) {
    if (!shadow || !activeRecipe) return;
    const r = activeRecipe;
    const unitLabel = state.unitMode === 'metric' ? 'Units: Metric (g/ml)' : state.unitMode === 'us' ? 'Units: US Customary' : 'Units: Original';

    const metaNodes = [];
    if (r.prepTime) metaNodes.push(h('span', { class: 'pill' }, h('b', { text: 'Prep: ' }), r.prepTime));
    if (r.cookTime) metaNodes.push(h('span', { class: 'pill' }, h('b', { text: 'Cook: ' }), r.cookTime));
    if (r.totalTime) metaNodes.push(h('span', { class: 'pill' }, h('b', { text: 'Total: ' }), r.totalTime));
    if (r.yield) metaNodes.push(h('span', { class: 'pill' }, h('b', { text: 'Yield: ' }), r.yield));
    if (state.scale !== 1) metaNodes.push(h('span', { class: 'pill' }, h('b', { text: 'Scale: ' }), `${state.scale}×`));

    const savedNodes = [];
    if (state.showSaved) {
      const list = h('div', { class: 'saved-list' });
      if (state.saved.length) {
        state.saved.forEach((item, idx) => {
          list.appendChild(h('div', { class: 'saved-item' },
            h('button', {
              type: 'button',
              class: 'link',
              title: item.title,
              text: item.title,
              onclick: () => {
                activeRecipe = state.saved[idx];
                state.scale = 1;
                renderWorkspace('Loaded saved recipe');
              },
            }),
            h('button', {
              type: 'button',
              class: 'del',
              title: 'Delete',
              text: '×',
              onclick: async () => {
                state.saved.splice(idx, 1);
                await storageSet(STORAGE_KEY_RECIPES, state.saved);
                renderWorkspace('Removed saved recipe');
              },
            }),
          ));
        });
      } else {
        list.appendChild(h('div', { class: 'brand-sub', text: 'No saved recipes yet.' }));
      }
      savedNodes.push(list);
    }

    const sheetKids = [h('h1', { text: r.title })];
    if (r.sourceUrl) {
      sheetKids.push(h('a', { class: 'src', href: r.sourceUrl, target: '_blank', rel: 'noopener', text: r.sourceUrl }));
    }
    if (metaNodes.length) sheetKids.push(h('div', { class: 'pills' }, metaNodes));
    if (r.ingredients.length) {
      sheetKids.push(
        h('h2', { text: 'Ingredients' }),
        h('ul', { class: 'ings' }, r.ingredients.map((ing) =>
          h('li', null, h('label', null,
            h('input', { type: 'checkbox' }),
            h('span', { text: formatIngredient(ing, state.scale, state.unitMode) }),
          )),
        )),
      );
    }
    if (r.instructions.length) {
      let stepNum = 1;
      const stepsEl = h('div', { class: 'steps' });
      r.instructions.forEach((st) => {
        if (/^\*\*.+\*\*$/.test(st)) {
          stepsEl.appendChild(h('h3', { text: st.slice(2, -2) }));
        } else {
          const stepDiv = h('div', { class: 'step' },
            h('span', { class: 'step-num', text: String(stepNum++) }),
            h('span', { text: st }),
          );
          stepDiv.onclick = () => stepDiv.classList.toggle('active');
          stepsEl.appendChild(stepDiv);
        }
      });
      sheetKids.push(h('h2', { text: 'Instructions' }), stepsEl);
    }
    if (!r.ingredients.length && !r.instructions.length && r.rawFallback) {
      sheetKids.push(
        h('div', { class: 'pill', style: 'margin-bottom:14px;', text: 'No structured recipe schema found on this page — showing readable text excerpt.' }),
        h('div', { class: 'raw', text: r.rawFallback }),
      );
    }

    const overlay = h('div', { class: 'overlay' },
      h('aside', { class: 'sidebar' },
        h('div', null,
          h('div', { class: 'brand' },
            h('span', { text: 'JGMTR!' }),
            h('button', { type: 'button', title: 'Close (Esc)', style: 'padding:4px 9px;', text: '×', onclick: closeWorkspace }),
          ),
          h('div', { class: 'brand-sub', text: 'JustGiveMeTheRecipe · Native Arch' }),
        ),
        h('div', null,
          h('div', { class: 'sec-label', text: 'Scale Servings' }),
          h('div', { class: 'row' },
            [0.5, 1, 1.5, 2, 3].map((sc) => h('button', {
              type: 'button',
              class: 'sm ' + (state.scale === sc ? 'on' : ''),
              text: `${sc}×`,
              onclick: () => { state.scale = sc; renderWorkspace(); },
            })),
          ),
        ),
        h('div', { class: 'stack' },
          h('button', {
            type: 'button',
            text: unitLabel,
            onclick: () => {
              state.unitMode = state.unitMode === 'original' ? 'metric' : state.unitMode === 'metric' ? 'us' : 'original';
              storageSet(STORAGE_KEY_PREFS, { theme: state.theme, unitMode: state.unitMode });
              renderWorkspace();
            },
          }),
          h('button', {
            type: 'button',
            class: 'pri',
            text: 'Save Recipe',
            onclick: async () => {
              const copy = Object.assign({}, activeRecipe, { savedAt: Date.now() });
              state.saved = [copy].concat(state.saved.filter((x) => x.sourceUrl !== copy.sourceUrl || x.title !== copy.title)).slice(0, 50);
              await storageSet(STORAGE_KEY_RECIPES, state.saved);
              renderWorkspace('Recipe saved!');
            },
          }),
          h('button', {
            type: 'button',
            text: `${state.showSaved ? 'Hide' : 'Saved'} Recipes (${state.saved.length})`,
            onclick: () => { state.showSaved = !state.showSaved; renderWorkspace(); },
          }),
          savedNodes,
        ),
        h('div', null,
          h('div', { class: 'sec-label', text: 'Reader Theme' }),
          h('div', { class: 'row' },
            ['dark', 'paper', 'light'].map((th) => h('button', {
              type: 'button',
              class: 'sm ' + (state.theme === th ? 'on' : ''),
              text: th.charAt(0).toUpperCase() + th.slice(1),
              onclick: () => {
                state.theme = th;
                storageSet(STORAGE_KEY_PREFS, { theme: state.theme, unitMode: state.unitMode });
                renderWorkspace();
              },
            })),
          ),
        ),
        h('div', { class: 'stack' },
          h('button', {
            type: 'button',
            text: 'Copy Markdown',
            onclick: () => {
              const md = recipeToMarkdown(activeRecipe, state.scale, state.unitMode);
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(md).then(() => renderWorkspace('Copied Markdown!'), () => renderWorkspace('Copy failed'));
              } else {
                renderWorkspace('Clipboard unavailable');
              }
            },
          }),
          h('button', { type: 'button', text: 'Print Recipe', onclick: () => window.print() }),
        ),
        h('div', { class: 'toast', text: toastMsg || '' }),
      ),
      h('main', { class: 'main' }, h('article', { class: 'sheet' }, sheetKids)),
    );

    shadow.replaceChildren(h('style', { text: getStyles() }), overlay);
  }

  function onKeyDown(e) {
    if (e.key === 'Escape' && hostEl) {
      e.preventDefault();
      e.stopPropagation();
      closeWorkspace();
    }
  }

  function closeWorkspace() {
    if (hostEl) {
      hostEl.remove();
      hostEl = null;
      shadow = null;
    }
    window.removeEventListener('keydown', onKeyDown, true);
    if (fabEl) fabEl.style.display = 'inline-flex';
  }

  async function openWorkspace(allowFallback) {
    const recipe = detectRecipe(!!allowFallback);
    if (!recipe) return;
    activeRecipe = recipe;
    state.scale = 1;
    const [saved, prefs] = await Promise.all([
      storageGet(STORAGE_KEY_RECIPES, []),
      storageGet(STORAGE_KEY_PREFS, {}),
    ]);
    state.saved = Array.isArray(saved) ? saved : [];
    if (prefs && prefs.theme) state.theme = prefs.theme;
    if (prefs && prefs.unitMode) state.unitMode = prefs.unitMode;

    if (!hostEl) {
      hostEl = document.createElement('div');
      hostEl.id = 'arch-jgmtr-host';
      shadow = hostEl.attachShadow({ mode: 'open' });
      document.documentElement.appendChild(hostEl);
      window.addEventListener('keydown', onKeyDown, true);
    }
    if (fabEl) fabEl.style.display = 'none';
    renderWorkspace();
  }

  window.__archJgmtrToggle = function () {
    if (hostEl) closeWorkspace();
    else openWorkspace(true);
  };

  function ensureFab() {
    if (location.protocol === 'arch:' || location.hostname === 'arch.localhost') return;
    if (dismissedUrl === location.href) return;
    const detected = detectRecipe(false);
    if (!detected) {
      if (fabEl) {
        fabEl.remove();
        fabEl = null;
      }
      return;
    }
    if (fabEl || hostEl) return;
    const btn = h('div', {
      id: 'arch-jgmtr-fab',
      role: 'button',
      title: 'Open recipe in JustGiveMeTheRecipe',
      onclick: (e) => {
        if (e.target && e.target.classList && e.target.classList.contains('jgmtr-fab-dismiss')) {
          e.stopPropagation();
          dismissedUrl = location.href;
          btn.remove();
          fabEl = null;
          return;
        }
        openWorkspace(true);
      },
    },
      h('span', { class: 'jgmtr-fab-icon', text: 'R' }),
      h('span', { text: 'Recipe' }),
      h('button', { type: 'button', class: 'jgmtr-fab-dismiss', title: 'Dismiss', text: '×' }),
    );
    (document.body || document.documentElement).appendChild(btn);
    fabEl = btn;
  }

  // Register native toolbar click listener if available
  try {
    if (typeof chrome !== 'undefined' && chrome.action && chrome.action.onClicked && chrome.action.onClicked.addListener) {
      chrome.action.onClicked.addListener(() => openWorkspace(true));
    }
  } catch (_) {}

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureFab, { once: true });
  } else {
    ensureFab();
  }
  setTimeout(ensureFab, 900);
  let lastUrl = location.href;
  setInterval(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      dismissedUrl = '';
      ensureFab();
    }
  }, 1200);
})();
