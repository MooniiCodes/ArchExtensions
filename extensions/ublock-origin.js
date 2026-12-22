/* uBlock Origin — Native Arch Browser Extension
 * Ported from https://github.com/gorhill/uBlock
 * Shortcut: Alt+Shift+U to open/close panel
 */
(function () {
  if (window.__archUboLoaded) {
    if (typeof window.__archUboToggle === 'function') {
      window.__archUboToggle();
    }
    return;
  }
  window.__archUboLoaded = true;

  const HOST = (location.hostname || '').toLowerCase().replace(/^www\./, '');
  const IS_INTERNAL = location.protocol === 'arch:' || location.hostname === 'arch.localhost' || location.protocol === 'about:';
  const STORAGE_KEY = 'arch_ubo_state_v1';

  // ---------- Built-in Filter Lists ----------
  const LISTS = {
    easylist: {
      label: 'EasyList (Ads)',
      domains: [
        'doubleclick.net', 'googlesyndication.com', 'googleadservices.com',
        'adservice.google.com', 'pagead2.googlesyndication.com', 'tpc.googlesyndication.com',
        'amazon-adsystem.com', 'aax.amazon-adsystem.com', 'taboola.com', 'outbrain.com',
        'criteo.com', 'criteo.net', 'pubmatic.com', 'rubiconproject.com', 'openx.net',
        'adnxs.com', 'adsrvr.org', 'advertising.com', 'adform.net', 'media.net',
        'mediavine.com', 'adthrive.com', 'ezoic.net', 'ezodn.com', 'popads.net',
        'popcash.net', 'propellerads.com', 'exoclick.com', 'adsterra.com',
        'revcontent.com', 'mgid.com', 'zedo.com', 'bidswitch.net', 'casalemedia.com',
        'indexww.com', 'lijit.com', 'sovrn.com', 'yieldmo.com', 'triplelift.com',
        'smartadserver.com', 'teads.tv', 'flashtalking.com', 'moatads.com',
        '2mdn.net', 'serving-sys.com', 'adroll.com', 'quantserve.com', 'zedo.com',
        'buysellads.com', 'carbonads.net', 'bidvertiser.com', 'infolinks.com'
      ],
      urlPatterns: [
        /\/pagead\//i, /\/adserver\//i, /\/doubleclick\//i, /\/advertisements?\//i,
        /[?&]ad_type=/i, /[?&]adunit=/i, /\/gpt\/pubads/i, /\/adsbygoogle\.js/i,
        /\/prebid(?:\.min)?\.js/i
      ],
      cosmetic: [
        'ins.adsbygoogle', '[id^="google_ads_"]', '[id^="div-gpt-ad"]',
        '.adsbygoogle', '.ad-banner', '.ad-container', '.ad-slot', '.ad-wrapper',
        '.advertisement', '.sponsored-post', '.taboola-container', '[id^="taboola-"]',
        '.OUTBRAIN', '[data-ad-slot]', '[data-google-query-id]',
        'iframe[src*="doubleclick.net"]', 'iframe[src*="googlesyndication.com"]',
        'iframe[src*="amazon-adsystem.com"]', 'iframe[id^="google_ads_iframe"]'
      ]
    },
    easyprivacy: {
      label: 'EasyPrivacy (Trackers)',
      domains: [
        'google-analytics.com', 'googletagmanager.com', 'analytics.google.com',
        'connect.facebook.net', 'pixel.facebook.com', 'bat.bing.com',
        'hotjar.com', 'static.hotjar.com', 'mixpanel.com', 'cdn.mxpnl.com',
        'api.segment.io', 'cdn.segment.com', 'amplitude.com', 'api2.amplitude.com',
        'fullstory.com', 'clarity.ms', 'newrelic.com', 'js-agent.newrelic.com',
        'bam.nr-data.net', 'scorecardresearch.com', 'chartbeat.com', 'chartbeat.net',
        'branch.io', 'appsflyer.com', 'optimizely.com', 'crazyegg.com',
        'mouseflow.com', 'heapanalytics.com', 'kissmetrics.com', 'pardot.com',
        'hubspot.com', 'hs-analytics.net', 'ads.twitter.com', 'analytics.tiktok.com',
        'snap.licdn.com', 'px.ads.linkedin.com', 'omtrdc.net', 'demdex.net',
        'bluekai.com', 'krxd.net', 'lotame.com', 'mathtag.com', 'rlcdn.com'
      ],
      urlPatterns: [
        /\/g\/collect\b/i, /\/analytics\.js\b/i, /\/gtag\/js\b/i, /\/fbevents\.js\b/i,
        /\/tr\?id=/i, /\/pixel(?:\.gif|\.png)?\?/i, /\/telemetry\b/i, /\/beacon\b/i
      ],
      cosmetic: []
    },
    ublock: {
      label: 'uBlock Filters (YouTube & Social)',
      domains: ['static.doubleclick.net', 'googleads.g.doubleclick.net'],
      urlPatterns: [
        /\/api\/stats\/ads\b/i, /\/youtubei\/v1\/player\/ad_break/i,
        /\/pagead\/interaction/i, /\/ptracking\?/i, /\/get_midroll_info\b/i,
        /\/ad_status\.js/i, /\/log_event\?alt=json/i
      ],
      cosmetic: [
        'ytd-ad-slot-renderer', 'ytd-promoted-sparkles-web-renderer',
        'ytd-promoted-video-renderer', 'ytd-display-ad-renderer',
        'ytd-companion-slot-renderer', 'ytd-action-companion-ad-renderer',
        'ytd-in-feed-ad-layout-renderer', 'ytd-banner-promo-renderer',
        'ytd-statement-banner-renderer', '#masthead-ad', '#player-ads',
        '.ytp-ad-overlay-container', '.ytp-ad-message-container',
        '.ytp-ad-module', '.ytd-merch-shelf-renderer',
        'shreddit-ad-post', '[data-promoted="true"]', '[data-testid="placementTracking"]',
        '.promotedlink', '.sponsored-content'
      ]
    },
    annoyances: {
      label: 'Annoyances (Cookie Banners)',
      domains: [
        'cookielaw.org', 'cdn.cookielaw.org', 'onetrust.com', 'cookiebot.com',
        'consent.cookiebot.com', 'trustarc.com', 'quantcast.com', 'didomi.io',
        'usercentrics.eu', 'sourcepoint.com'
      ],
      urlPatterns: [/\/cookie[-_]consent\b/i, /\/onetrust\//i],
      cosmetic: [
        '#onetrust-consent-sdk', '#CybotCookiebotDialog', '#CybotCookiebotDialogBodyUnderlay',
        '.cookie-banner', '.cookie-notice', '.cookie-consent', '.cc-window',
        '#cookie-banner', '#cookie-notice', '.qc-cmp2-container', '#sp_message_container_main'
      ]
    }
  };

  // ---------- Storage Helpers ----------
  const DEFAULT_STATE = {
    lists: { easylist: true, easyprivacy: true, ublock: true, annoyances: false },
    disabledSites: [],
    noCosmeticSites: [],
    userFilters: '',
    totalBlocked: 0
  };

  let cfg = JSON.parse(JSON.stringify(DEFAULT_STATE));
  let parsedUser = { blockDomains: [], allowDomains: [], cosmeticGlobal: [], cosmeticSite: [] };
  let pageBlocked = 0;
  let blockedLog = [];
  let activeTab = 'main'; // 'main' | 'logger' | 'filters'
  let panelHost = null;
  let shadow = null;
  let toolMode = null; // null | 'zapper' | 'picker'
  let hoverBox = null;
  let pickedEl = null;
  let pickedSelector = '';
  let ytTimer = null;

  function storageLoad() {
    return new Promise((resolve) => {
      try {
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local && chrome.storage.local.get) {
          const def = {};
          def[STORAGE_KEY] = DEFAULT_STATE;
          const res = chrome.storage.local.get(def, (out) => {
            resolve((out && out[STORAGE_KEY]) || DEFAULT_STATE);
          });
          if (res && typeof res.then === 'function') {
            res.then((out) => resolve((out && out[STORAGE_KEY]) || DEFAULT_STATE), () => resolve(DEFAULT_STATE));
          }
          return;
        }
      } catch (_) {}
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        resolve(raw ? JSON.parse(raw) : DEFAULT_STATE);
      } catch (_) {
        resolve(DEFAULT_STATE);
      }
    });
  }

  function storageSave() {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local && chrome.storage.local.set) {
        const o = {};
        o[STORAGE_KEY] = cfg;
        chrome.storage.local.set(o);
      }
    } catch (_) {}
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch (_) {}
  }

  function updateBadge() {
    try {
      if (typeof chrome !== 'undefined' && chrome.action && chrome.action.setBadgeText) {
        const txt = isSiteDisabled() ? 'OFF' : (pageBlocked > 0 ? String(pageBlocked > 999 ? '999+' : pageBlocked) : '');
        chrome.action.setBadgeText({ text: txt });
        if (chrome.action.setBadgeBackgroundColor) {
          chrome.action.setBadgeBackgroundColor({ color: isSiteDisabled() ? '#64748b' : '#dc2626' });
        }
      }
    } catch (_) {}
  }

  function isSiteDisabled() {
    return !HOST || cfg.disabledSites.includes(HOST);
  }

  function isCosmeticDisabled() {
    return isSiteDisabled() || cfg.noCosmeticSites.includes(HOST);
  }

  // ---------- ABP / uBlock Filter Parser ----------
  function parseUserFilters(text) {
    const out = { blockDomains: [], allowDomains: [], cosmeticGlobal: [], cosmeticSite: [] };
    String(text || '').split(/\r?\n/).forEach((raw) => {
      const line = raw.trim();
      if (!line || line.startsWith('!') || line.startsWith('# ')) return;
      const hashIdx = line.indexOf('##');
      if (hashIdx >= 0) {
        const domainsPart = line.slice(0, hashIdx).trim();
        const selector = line.slice(hashIdx + 2).trim();
        if (!selector) return;
        if (!domainsPart) {
          out.cosmeticGlobal.push(selector);
        } else {
          domainsPart.split(',').forEach((d) => {
            const clean = d.trim().toLowerCase().replace(/^www\./, '');
            if (clean && !clean.startsWith('~')) out.cosmeticSite.push({ domain: clean, selector });
          });
        }
        return;
      }
      if (line.startsWith('@@||')) {
        const d = line.slice(4).split(/[\^/*$]/)[0].trim().toLowerCase();
        if (d) out.allowDomains.push(d);
        return;
      }
      if (line.startsWith('||')) {
        const d = line.slice(2).split(/[\^/*$]/)[0].trim().toLowerCase();
        if (d) out.blockDomains.push(d);
        return;
      }
      if (/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(line)) {
        out.blockDomains.push(line.toLowerCase());
      }
    });
    return out;
  }

  function hostMatches(reqHost, pattern) {
    if (!reqHost || !pattern) return false;
    return reqHost === pattern || reqHost.endsWith('.' + pattern);
  }

  function classifyRequest(rawUrl) {
    if (IS_INTERNAL || isSiteDisabled() || !rawUrl) return null;
    let urlStr = '';
    try {
      urlStr = String(rawUrl);
    } catch (_) {
      return null;
    }
    if (!/^https?:\/\//i.test(urlStr) && !urlStr.startsWith('/')) return null;
    let parsedUrl = null;
    try {
      parsedUrl = new URL(urlStr, location.href);
    } catch (_) {
      return null;
    }
    const reqHost = (parsedUrl.hostname || '').toLowerCase();
    // Never block internal arch host
    if (reqHost === 'arch.localhost') return null;

    // User allow exceptions (@@||domain^)
    for (const d of parsedUser.allowDomains) {
      if (hostMatches(reqHost, d)) return null;
    }
    // User block filters (||domain^)
    for (const d of parsedUser.blockDomains) {
      if (hostMatches(reqHost, d)) return { list: 'My Filters', rule: `||${d}^`, url: parsedUrl.href };
    }
    // Built-in lists
    for (const key of Object.keys(LISTS)) {
      if (!cfg.lists[key]) continue;
      const list = LISTS[key];
      for (const d of list.domains) {
        if (hostMatches(reqHost, d)) {
          return { list: list.label, rule: `||${d}^`, url: parsedUrl.href };
        }
      }
      for (const rx of list.urlPatterns) {
        if (rx.test(parsedUrl.pathname + parsedUrl.search)) {
          return { list: list.label, rule: rx.source, url: parsedUrl.href };
        }
      }
    }
    return null;
  }

  function recordBlock(hit) {
    pageBlocked += 1;
    cfg.totalBlocked = (cfg.totalBlocked || 0) + 1;
    blockedLog.unshift({
      time: new Date().toLocaleTimeString(),
      list: hit.list,
      rule: hit.rule,
      url: hit.url
    });
    if (blockedLog.length > 100) blockedLog.length = 100;
    updateBadge();
    if (cfg.totalBlocked % 5 === 0) storageSave();
    if (panelHost && activeTab !== 'filters') renderPanel();
  }

  // ---------- Cosmetic Filtering ----------
  function applyCosmeticStyles() {
    if (IS_INTERNAL) return;
    let st = document.getElementById('__arch_ubo_cosmetic');
    if (isCosmeticDisabled()) {
      if (st) st.remove();
      return;
    }
    const selectors = [];
    for (const key of Object.keys(LISTS)) {
      if (cfg.lists[key] && LISTS[key].cosmetic.length) {
        selectors.push(...LISTS[key].cosmetic);
      }
    }
    selectors.push(...parsedUser.cosmeticGlobal);
    parsedUser.cosmeticSite.forEach((entry) => {
      if (hostMatches(HOST, entry.domain)) selectors.push(entry.selector);
    });
    const unique = Array.from(new Set(selectors));
    if (!unique.length) {
      if (st) st.remove();
      return;
    }
    if (!st) {
      st = document.createElement('style');
      st.id = '__arch_ubo_cosmetic';
      (document.head || document.documentElement).appendChild(st);
    }
    st.textContent = unique.join(',\n') + ' { display: none !important; visibility: hidden !important; }';
  }

  // ---------- Network Interception ----------
  function installNetworkHooks() {
    if (IS_INTERNAL || window.__archUboNetHooked) return;
    window.__archUboNetHooked = true;

    if (typeof window.fetch === 'function') {
      const origFetch = window.fetch.bind(window);
      window.fetch = function (input, init) {
        const u = typeof input === 'string' ? input : (input && input.url) || '';
        const hit = classifyRequest(u);
        if (hit) {
          recordBlock(hit);
          return Promise.resolve(new Response('', { status: 204, statusText: 'Blocked by uBlock Origin' }));
        }
        return origFetch(input, init);
      };
    }

    if (window.XMLHttpRequest && XMLHttpRequest.prototype.open) {
      const origOpen = XMLHttpRequest.prototype.open;
      const origSend = XMLHttpRequest.prototype.send;
      XMLHttpRequest.prototype.open = function (method, url) {
        const hit = classifyRequest(url);
        this.__archUboBlocked = hit || null;
        if (hit) recordBlock(hit);
        return origOpen.apply(this, arguments);
      };
      XMLHttpRequest.prototype.send = function () {
        if (this.__archUboBlocked) {
          try {
            Object.defineProperty(this, 'readyState', { value: 4, configurable: true });
            Object.defineProperty(this, 'status', { value: 204, configurable: true });
            Object.defineProperty(this, 'responseText', { value: '', configurable: true });
          } catch (_) {}
          this.dispatchEvent(new Event('loadend'));
          return;
        }
        return origSend.apply(this, arguments);
      };
    }

    if (navigator && typeof navigator.sendBeacon === 'function') {
      const origBeacon = navigator.sendBeacon.bind(navigator);
      navigator.sendBeacon = function (url, data) {
        const hit = classifyRequest(url);
        if (hit) {
          recordBlock(hit);
          return true;
        }
        return origBeacon(url, data);
      };
    }

    const obs = new MutationObserver((mutations) => {
      if (isSiteDisabled()) return;
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (!node || node.nodeType !== 1) continue;
          const tag = (node.tagName || '').toUpperCase();
          if (tag === 'SCRIPT' || tag === 'IFRAME' || tag === 'IMG') {
            const src = node.getAttribute('src');
            const hit = src ? classifyRequest(src) : null;
            if (hit) {
              recordBlock(hit);
              node.removeAttribute('src');
              if (tag === 'IFRAME') node.style.display = 'none';
            }
          }
        }
      }
    });
    if (document.documentElement) {
      obs.observe(document.documentElement, { childList: true, subtree: true });
    }
  }

  // ---------- YouTube Ad Auto-Skipper ----------
  function startYouTubeHelper() {
    if (ytTimer || !/(?:^|\.)youtube\.com$/i.test(HOST)) return;
    ytTimer = setInterval(() => {
      if (isSiteDisabled() || !cfg.lists.ublock) return;
      const skip = document.querySelector(
        '.ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-skip-ad-button, button[id^="skip-button"]'
      );
      if (skip) {
        try {
          skip.click();
          recordBlock({ list: 'uBlock Filters (YouTube & Social)', rule: 'yt-skip-ad', url: location.href });
        } catch (_) {}
      }
      const player = document.querySelector('.html5-video-player');
      const video = document.querySelector('video');
      if (player && player.classList.contains('ad-showing') && video && Number.isFinite(video.duration) && video.duration > 0) {
        try {
          video.muted = true;
          video.currentTime = video.duration;
          recordBlock({ list: 'uBlock Filters (YouTube & Social)', rule: 'yt-ff-ad', url: location.href });
        } catch (_) {}
      }
    }, 350);
  }

  // ---------- Element Zapper & Element Picker ----------
  function generateSelector(el) {
    if (!el || el.nodeType !== 1) return '';
    if (el.id && /^[a-zA-Z][\w-]*$/.test(el.id)) return '#' + el.id;
    const tag = el.tagName.toLowerCase();
    const classes = Array.from(el.classList || [])
      .filter((c) => /^[a-zA-Z][\w-]*$/.test(c) && !c.startsWith('hover') && !c.startsWith('active'))
      .slice(0, 2);
    if (classes.length) return `${tag}.${classes.join('.')}`;
    const parent = el.parentElement;
    if (parent) {
      const idx = Array.from(parent.children).indexOf(el) + 1;
      const pPart = parent.id && /^[a-zA-Z][\w-]*$/.test(parent.id) ? '#' + parent.id : parent.tagName.toLowerCase();
      return `${pPart} > ${tag}:nth-child(${idx})`;
    }
    return tag;
  }

  function isOwnUi(el) {
    return el && (el.id === 'arch-ubo-host' || el.id === 'arch-ubo-hover-box' || (panelHost && panelHost.contains(el)));
  }

  function ensureHoverBox() {
    if (!hoverBox) {
      hoverBox = document.createElement('div');
      hoverBox.id = 'arch-ubo-hover-box';
      document.documentElement.appendChild(hoverBox);
    }
    hoverBox.classList.toggle('zapper', toolMode === 'zapper');
    return hoverBox;
  }

  function onToolMove(e) {
    if (!toolMode) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || isOwnUi(el) || el === document.body || el === document.documentElement) return;
    const r = el.getBoundingClientRect();
    const box = ensureHoverBox();
    box.style.left = r.left + 'px';
    box.style.top = r.top + 'px';
    box.style.width = r.width + 'px';
    box.style.height = r.height + 'px';
  }

  function onToolClick(e) {
    if (!toolMode) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || isOwnUi(el)) return;
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();

    if (toolMode === 'zapper') {
      el.remove();
      recordBlock({ list: 'Element Zapper', rule: generateSelector(el), url: location.href });
      return;
    }
    if (toolMode === 'picker') {
      pickedEl = el;
      pickedSelector = generateSelector(el);
      stopTool(false);
      openPickerConfirm();
    }
  }

  function onToolKey(e) {
    if (e.key === 'Escape') {
      if (toolMode) {
        e.preventDefault();
        stopTool(true);
      } else if (panelHost) {
        e.preventDefault();
        closePanel();
      }
    } else if (e.altKey && e.shiftKey && (e.key === 'u' || e.key === 'U')) {
      e.preventDefault();
      window.__archUboToggle();
    }
  }

  function startTool(mode) {
    closePanel();
    toolMode = mode;
    ensureHoverBox();
    document.addEventListener('mousemove', onToolMove, true);
    document.addEventListener('click', onToolClick, true);
  }

  function stopTool(clearPicked) {
    toolMode = null;
    if (hoverBox) {
      hoverBox.remove();
      hoverBox = null;
    }
    document.removeEventListener('mousemove', onToolMove, true);
    document.removeEventListener('click', onToolClick, true);
    if (clearPicked) pickedEl = null;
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
        else if (k === 'disabled') el.disabled = !!v;
        else if (k === 'value') el.value = String(v);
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

  function openPickerConfirm() {
    ensurePanelHost(true);
    let matchCount = 0;
    try {
      matchCount = document.querySelectorAll(pickedSelector).length;
    } catch (_) {}
    const styleEl = h('style', { text: `
      * { box-sizing:border-box; }
      .bar { width:360px; background:#1b1e28; color:#edf0f7; border:1px solid #dc2626; border-radius:12px; padding:12px; font-family:"Segoe UI",system-ui,sans-serif; box-shadow:0 16px 40px rgba(0,0,0,0.55); }
      .title { font-size:12px; font-weight:700; color:#fca5a5; margin-bottom:6px; display:flex; justify-content:space-between; }
      textarea { width:100%; height:54px; background:#0e1015; color:#edf0f7; border:1px solid #2d3448; border-radius:8px; padding:7px; font-family:Consolas,monospace; font-size:11.5px; resize:vertical; }
      .row { display:flex; gap:8px; margin-top:8px; justify-content:flex-end; }
      button { border:1px solid #2d3448; background:#252a38; color:#edf0f7; border-radius:7px; padding:6px 12px; font-size:12px; font-weight:600; cursor:pointer; }
      button.pri { background:#dc2626; border-color:#dc2626; color:#fff; }
    ` });
    const cntEl = h('span', { id: 'cnt', text: `${matchCount} match${matchCount === 1 ? '' : 'es'}` });
    const ta = h('textarea', { id: 'sel', value: HOST + '##' + pickedSelector });
    ta.oninput = () => {
      const rule = ta.value.trim();
      const idx = rule.indexOf('##');
      const s = idx >= 0 ? rule.slice(idx + 2).trim() : '';
      let n = 0;
      if (s) {
        try { n = document.querySelectorAll(s).length; } catch (_) {}
      }
      cntEl.textContent = `${n} match${n === 1 ? '' : 'es'}`;
    };
    const bar = h('div', { class: 'bar' },
      h('div', { class: 'title' }, h('span', { text: 'Element Picker' }), cntEl),
      ta,
      h('div', { class: 'row' },
        h('button', { type: 'button', text: 'Cancel', onclick: closePanel }),
        h('button', {
          type: 'button',
          class: 'pri',
          text: 'Create Filter',
          onclick: () => {
            const rule = ta.value.trim();
            if (rule) {
              cfg.userFilters = (cfg.userFilters ? cfg.userFilters.trimEnd() + '\n' : '') + rule;
              parsedUser = parseUserFilters(cfg.userFilters);
              storageSave();
              applyCosmeticStyles();
              recordBlock({ list: 'Element Picker', rule, url: location.href });
            }
            closePanel();
          },
        }),
      ),
    );
    shadow.replaceChildren(styleEl, bar);
  }

  // ---------- Control Panel (Shadow DOM) ----------
  function ensurePanelHost(isPickerBar) {
    if (!panelHost) {
      panelHost = document.createElement('div');
      panelHost.id = 'arch-ubo-host';
      shadow = panelHost.attachShadow({ mode: 'open' });
      document.documentElement.appendChild(panelHost);
    }
    panelHost.classList.toggle('picker-bar', !!isPickerBar);
  }

  function closePanel() {
    if (panelHost) {
      panelHost.remove();
      panelHost = null;
      shadow = null;
    }
  }

  const PANEL_CSS = `
    * { box-sizing: border-box; }
    .panel { width: 310px; background: #181a20; color: #edf0f7; border: 1px solid #2d313d; border-radius: 14px; overflow: hidden; font-family: "Segoe UI", system-ui, sans-serif; box-shadow: 0 20px 52px rgba(0,0,0,0.58); }
    .hdr { background: #dc2626; color: #fff; padding: 10px 12px; display: flex; align-items: center; justify-content: space-between; }
    .hdr-l { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 13.5px; }
    .shield { width: 20px; height: 20px; border-radius: 5px; background: rgba(255,255,255,0.2); display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; }
    .hdr button { background: none; border: none; color: #fff; font-size: 18px; line-height: 1; padding: 2px 6px; cursor: pointer; opacity: 0.9; }
    .hdr button:hover { opacity: 1; }
    .tabs { display: flex; background: #111318; border-bottom: 1px solid #262a35; }
    .tabs button { flex: 1; background: none; border: none; border-bottom: 2px solid transparent; color: #94a3b8; font-size: 11.5px; font-weight: 600; padding: 8px 4px; cursor: pointer; }
    .tabs button.on { color: #fff; border-bottom-color: #dc2626; }
    .body { padding: 14px; }
    .site { text-align: center; font-size: 13px; font-weight: 600; color: #cbd5e1; margin-bottom: 10px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .power { display: flex; align-items: center; justify-content: center; width: 74px; height: 74px; margin: 0 auto; border-radius: 50%; border: 3px solid #dc2626; background: #261417; color: #f87171; font-size: 32px; cursor: pointer; transition: transform 0.12s, background 0.12s; }
    .power:hover { transform: scale(1.04); }
    .power.off { border-color: #475569; background: #1e222b; color: #64748b; }
    .pwr-cap { text-align: center; font-size: 11.5px; color: #94a3b8; margin: 8px 0 12px; }
    .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
    .stat { background: #111318; border: 1px solid #262a35; border-radius: 10px; padding: 8px; text-align: center; }
    .stat .num { font-size: 20px; font-weight: 700; color: #fff; }
    .stat .lbl { font-size: 10.5px; color: #94a3b8; }
    .tools { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 12px; }
    .tools button { background: #232733; color: #e2e8f0; border: 1px solid #303545; border-radius: 8px; padding: 7px 4px; font-size: 10.5px; font-weight: 600; cursor: pointer; }
    .tools button:hover { background: #2d3242; border-color: #dc2626; }
    .switch { display: flex; align-items: center; gap: 8px; font-size: 11.5px; color: #cbd5e1; background: #111318; border: 1px solid #262a35; border-radius: 8px; padding: 8px 10px; cursor: pointer; margin-bottom: 10px; }
    .foot { display: flex; justify-content: space-between; align-items: center; }
    .foot button, .tiny { background: #232733; color: #e2e8f0; border: 1px solid #303545; border-radius: 7px; padding: 5px 10px; font-size: 11.5px; font-weight: 600; cursor: pointer; }
    .tiny { padding: 3px 8px; font-size: 10.5px; }
    .hint { font-size: 10.5px; color: #64748b; }
    .subhead { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; font-weight: 700; color: #cbd5e1; margin-bottom: 8px; }
    .log-list { max-height: 270px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; }
    .log-row { background: #111318; border: 1px solid #262a35; border-radius: 8px; padding: 7px; font-size: 11px; }
    .log-meta { display: flex; justify-content: space-between; color: #94a3b8; margin-bottom: 3px; }
    .tag { color: #fca5a5; font-weight: 600; }
    .log-url { color: #e2e8f0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .log-rule { color: #64748b; font-family: Consolas, monospace; font-size: 10px; margin-top: 2px; }
    .empty { color: #64748b; font-size: 12px; text-align: center; padding: 24px 8px; }
    .list-checks { display: flex; flex-direction: column; gap: 6px; }
    .chk { display: flex; align-items: center; gap: 8px; font-size: 12px; background: #111318; border: 1px solid #262a35; border-radius: 8px; padding: 7px 9px; cursor: pointer; }
    textarea { width: 100%; height: 110px; background: #0d0f14; color: #edf0f7; border: 1px solid #2d313d; border-radius: 8px; padding: 8px; font-family: Consolas, monospace; font-size: 11px; resize: vertical; }
    button.pri { background: #dc2626; border: 1px solid #dc2626; color: #fff; border-radius: 8px; padding: 8px 12px; font-size: 12px; font-weight: 700; cursor: pointer; }
  `;

  function renderPanel() {
    ensurePanelHost(false);
    const disabled = isSiteDisabled();
    const cosOff = isCosmeticDisabled();
    const total = cfg.totalBlocked || 0;

    const bodyEl = h('div', { class: 'body' });
    if (activeTab === 'main') {
      bodyEl.append(
        h('div', { class: 'site', text: HOST || 'internal page' }),
        h('button', {
          type: 'button',
          class: 'power ' + (disabled ? 'off' : 'on'),
          title: 'Toggle uBlock Origin on this site',
          onclick: () => {
            if (!HOST) return;
            const i = cfg.disabledSites.indexOf(HOST);
            if (i >= 0) cfg.disabledSites.splice(i, 1);
            else cfg.disabledSites.push(HOST);
            storageSave();
            applyCosmeticStyles();
            updateBadge();
            renderPanel();
          },
        }, h('span', { text: '⏻' })),
        h('div', { class: 'pwr-cap', text: disabled ? 'Off on this site' : 'Protection active' }),
        h('div', { class: 'stats' },
          h('div', { class: 'stat' }, h('div', { class: 'num', text: String(pageBlocked) }), h('div', { class: 'lbl', text: 'on this page' })),
          h('div', { class: 'stat' }, h('div', { class: 'num', text: String(total) }), h('div', { class: 'lbl', text: 'since install' })),
        ),
        h('div', { class: 'tools' },
          h('button', { type: 'button', title: 'Element zapper', text: '⚡ Zapper', onclick: () => startTool('zapper') }),
          h('button', { type: 'button', title: 'Element picker', text: '💉 Picker', onclick: () => startTool('picker') }),
          h('button', { type: 'button', title: 'Blocked logger', text: '📋 Log', onclick: () => { activeTab = 'logger'; renderPanel(); } }),
          h('button', { type: 'button', title: 'Filter lists & My filters', text: '⚙ Filters', onclick: () => { activeTab = 'filters'; renderPanel(); } }),
        ),
        h('label', { class: 'switch' },
          h('input', {
            type: 'checkbox',
            checked: cosOff,
            disabled,
            onchange: (e) => {
              if (!HOST) return;
              const i = cfg.noCosmeticSites.indexOf(HOST);
              if (e.target.checked && i < 0) cfg.noCosmeticSites.push(HOST);
              else if (!e.target.checked && i >= 0) cfg.noCosmeticSites.splice(i, 1);
              storageSave();
              applyCosmeticStyles();
            },
          }),
          h('span', { text: 'Disable cosmetic filtering on this site' }),
        ),
        h('div', { class: 'foot' },
          h('button', { type: 'button', text: '↻ Reload Page', onclick: () => location.reload() }),
          h('span', { class: 'hint', text: 'Alt+Shift+U' }),
        ),
      );
    } else if (activeTab === 'logger') {
      const listEl = h('div', { class: 'log-list' });
      if (blockedLog.length) {
        blockedLog.forEach((e) => {
          listEl.appendChild(h('div', { class: 'log-row' },
            h('div', { class: 'log-meta' }, h('span', { class: 'tag', text: e.list }), h('span', { text: e.time })),
            h('div', { class: 'log-url', title: e.url, text: e.url }),
            h('div', { class: 'log-rule', text: e.rule }),
          ));
        });
      } else {
        listEl.appendChild(h('div', { class: 'empty', text: 'No blocked requests recorded yet on this page.' }));
      }
      bodyEl.append(
        h('div', { class: 'subhead' },
          h('span', { text: `Blocked on this page (${blockedLog.length})` }),
          h('button', {
            type: 'button',
            class: 'tiny',
            text: 'Clear',
            onclick: () => {
              blockedLog = [];
              pageBlocked = 0;
              updateBadge();
              renderPanel();
            },
          }),
        ),
        listEl,
      );
    } else if (activeTab === 'filters') {
      const checksEl = h('div', { class: 'list-checks' },
        Object.keys(LISTS).map((k) => h('label', { class: 'chk' },
          h('input', {
            type: 'checkbox',
            checked: !!cfg.lists[k],
            onchange: (e) => { cfg.lists[k] = !!e.target.checked; },
          }),
          h('span', { text: LISTS[k].label }),
        )),
      );
      const ta = h('textarea', {
        placeholder: '! Example rules:\n||ads.example.com^\n@@||allowed.example.com^\nexample.com##.promo-banner',
        value: cfg.userFilters || '',
      });
      bodyEl.append(
        h('div', { class: 'subhead' }, h('span', { text: 'Filter Lists' })),
        checksEl,
        h('div', { class: 'subhead', style: 'margin-top:10px;' }, h('span', { text: 'My Filters (uBlock syntax)' })),
        ta,
        h('button', {
          type: 'button',
          class: 'pri',
          style: 'width:100%;margin-top:8px;',
          text: 'Apply Changes',
          onclick: () => {
            cfg.userFilters = ta.value || '';
            parsedUser = parseUserFilters(cfg.userFilters);
            storageSave();
            applyCosmeticStyles();
            activeTab = 'main';
            renderPanel();
          },
        }),
      );
    }

    const tabBtn = (id, label) => h('button', {
      type: 'button',
      class: activeTab === id ? 'on' : '',
      text: label,
      onclick: () => { activeTab = id; renderPanel(); },
    });

    const panel = h('div', { class: 'panel' },
      h('div', { class: 'hdr' },
        h('div', { class: 'hdr-l' }, h('span', { class: 'shield', text: 'uO' }), h('span', { text: 'uBlock Origin' })),
        h('button', { type: 'button', title: 'Close', text: '×', onclick: closePanel }),
      ),
      h('div', { class: 'tabs' },
        tabBtn('main', 'Dashboard'),
        tabBtn('logger', 'Logger'),
        tabBtn('filters', 'Filters'),
      ),
      bodyEl,
    );

    shadow.replaceChildren(h('style', { text: PANEL_CSS }), panel);
  }

  window.__archUboToggle = function () {
    if (panelHost) closePanel();
    else {
      activeTab = 'main';
      renderPanel();
    }
  };

  // ---------- Boot ----------
  window.addEventListener('keydown', onToolKey, true);
  try {
    if (typeof chrome !== 'undefined' && chrome.action && chrome.action.onClicked && chrome.action.onClicked.addListener) {
      chrome.action.onClicked.addListener(() => window.__archUboToggle());
    }
  } catch (_) {}

  installNetworkHooks();
  applyCosmeticStyles();
  startYouTubeHelper();

  storageLoad().then((saved) => {
    cfg = Object.assign({}, DEFAULT_STATE, saved || {});
    cfg.lists = Object.assign({}, DEFAULT_STATE.lists, (saved && saved.lists) || {});
    cfg.disabledSites = Array.isArray(cfg.disabledSites) ? cfg.disabledSites : [];
    cfg.noCosmeticSites = Array.isArray(cfg.noCosmeticSites) ? cfg.noCosmeticSites : [];
    parsedUser = parseUserFilters(cfg.userFilters);
    applyCosmeticStyles();
    updateBadge();
  });
})();
