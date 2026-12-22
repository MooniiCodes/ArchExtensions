/* GlassTube — Native Arch Browser Extension
 * Ported from https://github.com/theysap/GlassTube
 * Shortcut: Alt+Shift+G to toggle settings panel
 * Trusted-Types safe: uses pure DOM creation (no innerHTML).
 */
(function () {
  if (!/(?:^|\.)youtube\.com$/i.test(location.hostname)) return;
  if (/^\/(?:embed|live_chat)/.test(location.pathname)) return;

  if (window.__archGtLoaded) {
    if (typeof window.__archGtTogglePanel === 'function') {
      window.__archGtTogglePanel();
    }
    return;
  }
  window.__archGtLoaded = true;

  const STORAGE_KEY = 'arch_glasstube_prefs_v1';
  const DEFAULTS = {
    enabled: true,
    topShelf: true,
    glassControls: true,
    ambientGlow: true,
    cardTilt: true,
    reduceTransparency: false,
    hideShorts: false,
  };
  const SPEEDS = [1, 1.25, 1.5, 2, 0.75];

  let prefs = Object.assign({}, DEFAULTS);
  let heroItems = [];
  let heroIdx = 0;
  let heroTimer = null;
  let heroPaused = false;
  let capsuleTimer = null;
  let panelHost = null;
  let shadow = null;
  let lastUrl = '';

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

  function storageLoad() {
    return new Promise((resolve) => {
      try {
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local && chrome.storage.local.get) {
          const d = {};
          d[STORAGE_KEY] = DEFAULTS;
          const p = chrome.storage.local.get(d, (res) => resolve((res && res[STORAGE_KEY]) || DEFAULTS));
          if (p && typeof p.then === 'function') {
            p.then((res) => resolve((res && res[STORAGE_KEY]) || DEFAULTS), () => resolve(DEFAULTS));
          }
          return;
        }
      } catch (_) {}
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        resolve(raw ? JSON.parse(raw) : DEFAULTS);
      } catch (_) {
        resolve(DEFAULTS);
      }
    });
  }

  function storageSave() {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local && chrome.storage.local.set) {
        const o = {};
        o[STORAGE_KEY] = prefs;
        chrome.storage.local.set(o);
      }
    } catch (_) {}
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  function applyRootFlags() {
    const html = document.documentElement;
    html.setAttribute('data-arch-glasstube', prefs.enabled ? 'on' : 'off');
    html.setAttribute('data-arch-gt-glow', prefs.ambientGlow ? 'on' : 'off');
    html.setAttribute('data-arch-gt-tilt', prefs.cardTilt ? 'on' : 'off');
    html.setAttribute('data-arch-gt-reduce-transparency', prefs.reduceTransparency ? 'on' : 'off');
    html.setAttribute('data-arch-gt-hide-shorts', prefs.hideShorts ? 'on' : 'off');
  }

  // ---------- Top Shelf Hero (Home Page) ----------
  function extractVideoId(href) {
    if (!href) return '';
    const m = href.match(/[?&]v=([\w-]{11})/) || href.match(/\/shorts\/([\w-]{11})/);
    return m ? m[1] : '';
  }

  function collectFeaturedVideos() {
    const items = [];
    const seen = new Set();
    const cards = document.querySelectorAll('ytd-rich-item-renderer');
    for (const card of cards) {
      if (items.length >= 6) break;
      const link = card.querySelector('a#video-title-link, a.yt-lockup-metadata-view-model__title, a[href*="/watch?v="]');
      if (!link) continue;
      const href = link.getAttribute('href') || '';
      const vid = extractVideoId(href);
      if (!vid || seen.has(vid)) continue;
      const title = (link.getAttribute('title') || link.textContent || '').trim();
      if (!title || title.length < 3) continue;
      seen.add(vid);
      const chEl = card.querySelector('#channel-name a, .yt-content-metadata-view-model__metadata-text');
      const metaEl = card.querySelector('#metadata-line');
      const channel = chEl ? chEl.textContent.trim() : '';
      const meta = metaEl ? metaEl.textContent.replace(/\s+/g, ' ').trim() : '';
      items.push({
        id: vid,
        href: href.startsWith('http') ? href : 'https://www.youtube.com' + href,
        title,
        channel,
        meta,
        thumb: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
        hiThumb: `https://i.ytimg.com/vi/${vid}/maxresdefault.jpg`,
      });
    }
    return items;
  }

  function removeHero() {
    const existing = document.getElementById('arch-gt-hero');
    if (existing) existing.remove();
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  function renderHeroSlide(hero) {
    if (!hero || !heroItems.length) return;
    const item = heroItems[heroIdx % heroItems.length];
    const img = hero.querySelector('.gt-hero-bg');
    if (img) {
      img.src = item.hiThumb;
      img.onerror = () => { img.src = item.thumb; img.onerror = null; };
    }
    const titleEl = hero.querySelector('.gt-hero-title');
    if (titleEl) titleEl.textContent = item.title;
    const metaEl = hero.querySelector('.gt-hero-meta');
    if (metaEl) metaEl.textContent = [item.channel, item.meta].filter(Boolean).join(' · ');
    const playEl = hero.querySelector('.gt-btn-play');
    if (playEl) playEl.href = item.href;
    hero.querySelectorAll('.gt-dot').forEach((d, i) => {
      d.classList.toggle('on', i === heroIdx % heroItems.length);
    });
  }

  function mountHero() {
    const isHome = location.pathname === '/' || location.pathname === '';
    if (!prefs.enabled || !prefs.topShelf || !isHome) {
      removeHero();
      return;
    }
    const grid = document.querySelector('ytd-browse[page-subtype="home"] ytd-rich-grid-renderer, ytd-rich-grid-renderer');
    if (!grid || !grid.parentElement) return;

    const fresh = collectFeaturedVideos();
    if (!fresh.length) return;

    let hero = document.getElementById('arch-gt-hero');
    if (!hero) {
      heroItems = fresh;
      heroIdx = 0;

      const bgImg = h('img', { class: 'gt-hero-bg', alt: '' });
      const playLink = h('a', { class: 'gt-btn gt-btn-play', href: '#', text: '▶ Watch Now' });
      const tuneBtn = h('button', {
        type: 'button',
        class: 'gt-btn gt-btn-glass',
        id: 'gt-hero-tune',
        text: '⚙ Tune',
        onclick: () => window.__archGtTogglePanel(),
      });
      const prevBtn = h('button', {
        type: 'button',
        class: 'gt-arrow',
        id: 'gt-prev',
        'aria-label': 'Previous',
        text: '‹',
        onclick: () => {
          heroIdx = (heroIdx - 1 + heroItems.length) % heroItems.length;
          renderHeroSlide(hero);
        },
      });
      const nextBtn = h('button', {
        type: 'button',
        class: 'gt-arrow',
        id: 'gt-next',
        'aria-label': 'Next',
        text: '›',
        onclick: () => {
          heroIdx = (heroIdx + 1) % heroItems.length;
          renderHeroSlide(hero);
        },
      });
      const dots = heroItems.map((_, i) => h('button', {
        type: 'button',
        class: i === 0 ? 'gt-dot on' : 'gt-dot',
        'data-idx': i,
        onclick: () => {
          heroIdx = i;
          renderHeroSlide(hero);
        },
      }));

      hero = h('section', { id: 'arch-gt-hero' },
        bgImg,
        h('div', { class: 'gt-hero-scrim' }),
        h('div', { class: 'gt-hero-content' },
          h('span', { class: 'gt-hero-badge', text: 'Top Shelf · GlassTube' }),
          h('h2', { class: 'gt-hero-title' }),
          h('div', { class: 'gt-hero-meta' }),
          h('div', { class: 'gt-hero-actions' }, playLink, tuneBtn),
        ),
        h('div', { class: 'gt-hero-nav' },
          prevBtn,
          h('div', { class: 'gt-dots' }, dots),
          nextBtn,
        ),
      );
      hero.addEventListener('mouseenter', () => { heroPaused = true; });
      hero.addEventListener('mouseleave', () => { heroPaused = false; });

      grid.parentElement.insertBefore(hero, grid);
      renderHeroSlide(hero);

      if (heroTimer) clearInterval(heroTimer);
      heroTimer = setInterval(() => {
        if (!heroPaused && document.body.contains(hero) && heroItems.length > 1) {
          heroIdx = (heroIdx + 1) % heroItems.length;
          renderHeroSlide(hero);
        }
      }, 9000);
    }
  }

  // ---------- Cinematic Liquid Glass Watch Capsule (/watch) ----------
  function removeCapsule() {
    const existing = document.getElementById('arch-gt-capsule');
    if (existing) existing.remove();
    if (capsuleTimer) {
      clearTimeout(capsuleTimer);
      capsuleTimer = null;
    }
  }

  function mountCapsule() {
    const isWatch = location.pathname === '/watch';
    if (!prefs.enabled || !prefs.glassControls || !isWatch) {
      removeCapsule();
      return;
    }
    const player = document.getElementById('movie_player');
    if (!player) return;
    if (document.getElementById('arch-gt-capsule')) return;

    const playBtn = h('button', { type: 'button', 'data-act': 'play', title: 'Play / Pause', text: '⏯' });
    const muteBtn = h('button', { type: 'button', 'data-act': 'mute', title: 'Mute / Unmute', text: '🔊' });
    const spdBtn = h('button', { type: 'button', 'data-act': 'speed', title: 'Playback Speed', text: '1×' });

    const cap = h('div', { id: 'arch-gt-capsule' },
      h('button', { type: 'button', 'data-act': 'back', title: 'Back 10s', text: '−10s' }),
      playBtn,
      h('button', { type: 'button', 'data-act': 'fwd', title: 'Forward 10s', text: '+10s' }),
      muteBtn,
      spdBtn,
      h('button', { type: 'button', 'data-act': 'pip', title: 'Picture in Picture', text: 'PiP' }),
      h('button', { type: 'button', 'data-act': 'fs', title: 'Fullscreen', text: '⛶' }),
    );

    const syncLabels = () => {
      const v = player.querySelector('video');
      if (!v) return;
      playBtn.textContent = v.paused ? '▶ Play' : '⏸ Pause';
      muteBtn.textContent = v.muted ? '🔇' : '🔊';
      spdBtn.textContent = `${v.playbackRate}×`;
    };

    const showCapsule = () => {
      cap.classList.add('show');
      syncLabels();
      if (capsuleTimer) clearTimeout(capsuleTimer);
      capsuleTimer = setTimeout(() => cap.classList.remove('show'), 2600);
    };

    cap.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('button[data-act]') : null;
      if (!btn) return;
      e.stopPropagation();
      const v = player.querySelector('video');
      if (!v) return;
      const act = btn.getAttribute('data-act');
      if (act === 'back') v.currentTime = Math.max(0, v.currentTime - 10);
      else if (act === 'fwd') v.currentTime = Math.min(v.duration || v.currentTime + 10, v.currentTime + 10);
      else if (act === 'play') { if (v.paused) v.play(); else v.pause(); }
      else if (act === 'mute') v.muted = !v.muted;
      else if (act === 'speed') {
        const i = SPEEDS.indexOf(v.playbackRate);
        v.playbackRate = SPEEDS[(i + 1) % SPEEDS.length];
      } else if (act === 'pip') {
        if (document.pictureInPictureElement) document.exitPictureInPicture().catch(() => {});
        else if (v.requestPictureInPicture) v.requestPictureInPicture().catch(() => {});
      } else if (act === 'fs') {
        const fsBtn = player.querySelector('.ytp-fullscreen-button');
        if (fsBtn) fsBtn.click();
      }
      syncLabels();
      showCapsule();
    });

    player.addEventListener('mousemove', showCapsule, { passive: true });
    player.addEventListener('mouseenter', showCapsule, { passive: true });
    player.appendChild(cap);
    showCapsule();
  }

  // ---------- Liquid Glass Settings Panel (Shadow DOM) ----------
  function closePanel() {
    if (panelHost) {
      panelHost.remove();
      panelHost = null;
      shadow = null;
    }
  }

  const PANEL_CSS = `
    * { box-sizing: border-box; }
    .card { width: 310px; background: rgba(14, 18, 28, 0.88); backdrop-filter: blur(28px) saturate(170%); -webkit-backdrop-filter: blur(28px) saturate(170%); color: #f1f5f9; border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 18px; overflow: hidden; font-family: "Segoe UI", system-ui, sans-serif; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.58), 0 1px 0 rgba(255,255,255,0.22) inset; }
    .hdr { display: flex; justify-content: space-between; align-items: center; padding: 13px 15px; border-bottom: 1px solid rgba(255,255,255,0.12); }
    .hdr b { font-size: 14.5px; letter-spacing: -0.01em; }
    .hdr span { font-size: 11px; color: #94a3b8; display: block; margin-top: 1px; }
    .hdr button { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.14); color: #fff; border-radius: 50%; width: 26px; height: 26px; cursor: pointer; font-size: 15px; line-height: 1; }
    .body { padding: 12px 14px; display: flex; flex-direction: column; gap: 7px; }
    .row { display: flex; align-items: center; justify-content: space-between; gap: 10px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 11px; padding: 8px 11px; cursor: pointer; }
    .row:hover { background: rgba(255,255,255,0.09); }
    .meta b { display: block; font-size: 12.5px; color: #f8fafc; }
    .meta span { display: block; font-size: 10.5px; color: #94a3b8; }
    input[type="checkbox"] { accent-color: #60a5fa; width: 16px; height: 16px; cursor: pointer; }
    .foot { padding: 10px 14px 12px; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.08); font-size: 11px; color: #94a3b8; }
    .reset { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14); color: #e2e8f0; border-radius: 8px; padding: 4px 10px; font-size: 11px; font-weight: 600; cursor: pointer; }
  `;

  function renderPanel() {
    if (!panelHost) {
      panelHost = document.createElement('div');
      panelHost.id = 'arch-gt-host';
      shadow = panelHost.attachShadow({ mode: 'open' });
      document.documentElement.appendChild(panelHost);
    }

    const row = (key, title, desc) => h('label', { class: 'row' },
      h('div', { class: 'meta' }, h('b', { text: title }), h('span', { text: desc })),
      h('input', {
        type: 'checkbox',
        checked: !!prefs[key],
        onchange: (e) => {
          prefs[key] = !!e.target.checked;
          storageSave();
          syncAll();
        },
      }),
    );

    const styleEl = h('style', { text: PANEL_CSS });
    const card = h('div', { class: 'card' },
      h('div', { class: 'hdr' },
        h('div', null, h('b', { text: 'GlassTube' }), h('span', { text: 'Liquid Glass for YouTube' })),
        h('button', { type: 'button', title: 'Close (Esc)', text: '×', onclick: closePanel }),
      ),
      h('div', { class: 'body' },
        row('enabled', 'Enable GlassTube', 'Turn off for Classic YouTube view'),
        row('topShelf', 'Top Shelf Hero', 'Rotating Apple TV-style banner on Home'),
        row('glassControls', 'Glass Watch Capsule', 'Floating −10s / speed / PiP bar on videos'),
        row('ambientGlow', 'Ambient Player Glow', 'Soft cinema aura around the video player'),
        row('cardTilt', 'Card Hover Lift', 'Specular glass elevation on video cards'),
        row('reduceTransparency', 'Reduce Transparency', 'Solid dark glass without heavy blur'),
        row('hideShorts', 'Hide Shorts', 'Remove Shorts shelves & sidebar link'),
      ),
      h('div', { class: 'foot' },
        h('span', { text: 'Shortcut: Alt+Shift+G' }),
        h('button', {
          type: 'button',
          class: 'reset',
          text: 'Reset',
          onclick: () => {
            prefs = Object.assign({}, DEFAULTS);
            storageSave();
            syncAll();
            renderPanel();
          },
        }),
      ),
    );

    shadow.replaceChildren(styleEl, card);
  }

  window.__archGtTogglePanel = function () {
    if (panelHost) closePanel();
    else renderPanel();
  };

  function syncAll() {
    applyRootFlags();
    mountHero();
    mountCapsule();
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panelHost) {
      e.preventDefault();
      closePanel();
    } else if (e.altKey && e.shiftKey && (e.key === 'g' || e.key === 'G')) {
      e.preventDefault();
      window.__archGtTogglePanel();
    }
  }, true);

  document.addEventListener('yt-navigate-finish', () => {
    removeHero();
    removeCapsule();
    setTimeout(syncAll, 500);
    setTimeout(syncAll, 1400);
  });

  try {
    if (typeof chrome !== 'undefined' && chrome.action && chrome.action.onClicked && chrome.action.onClicked.addListener) {
      chrome.action.onClicked.addListener(() => window.__archGtTogglePanel());
    }
  } catch (_) {}

  storageLoad().then((saved) => {
    prefs = Object.assign({}, DEFAULTS, saved || {});
    syncAll();
  });

  setTimeout(syncAll, 800);
  setTimeout(syncAll, 2000);
  setInterval(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      syncAll();
    } else if (prefs.enabled) {
      if ((location.pathname === '/' || location.pathname === '') && prefs.topShelf && !document.getElementById('arch-gt-hero')) {
        mountHero();
      } else if (location.pathname === '/watch' && prefs.glassControls && !document.getElementById('arch-gt-capsule')) {
        mountCapsule();
      }
    }
  }, 1500);
})();
