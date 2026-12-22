/* GlassTube v1.0.3 — 1:1 Arch Browser Extension Port (MIT License, github.com/theysap/GlassTube)
 * Standalone single-file bundle: all 14 upstream content/bridge modules + 1:1 popup UI.
 * Toolbar click or Alt+Shift+G toggles the GlassTube settings popup.
 */
((__gtRawChrome) => {
  if (!/(?:^|\.)youtube\.com$/i.test(location.hostname)) return;
  if (/^\/(?:embed|live_chat)/.test(location.pathname)) return;
  if (window.__archGlassTubeLoaded) {
    if (typeof window.__archGlassTubeTogglePopup === 'function') window.__archGlassTubeTogglePopup();
    return;
  }
  window.__archGlassTubeLoaded = true;

  const __GT_ICONS = {
    'icons/icon32.png': 'data:image/png;base64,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',
    'icons/icon48.png': 'data:image/png;base64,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',
  };
  const __GT_STORE_KEY = 'arch_glasstube_sync_v1';
  const __GT_POPUP_CSS = ":root {\n  --font:\n    -apple-system, blinkmacsystemfont, 'SF Pro Text', 'Helvetica Neue', 'Inter', system-ui,\n    'Segoe UI', roboto, sans-serif;\n  --text: rgb(255 255 255 / 96%);\n  --text-2: rgb(235 235 245 / 60%);\n  --glass: rgb(118 118 128 / 18%);\n  --border: rgb(255 255 255 / 10%);\n  --accent: #30d158;\n\n  color-scheme: dark;\n}\n\n/* Size the popup window to the panel itself (the glow must not widen it). */\nhtml {\n  width: 360px;\n  overflow: hidden auto;\n  background: #0b0b10;\n}\n\n* {\n  box-sizing: border-box;\n}\n\n.gt-pop-root {\n  position: relative;\n  width: 360px;\n  margin: 0 auto;\n  padding: 18px 16px 14px;\n  overflow: hidden;\n  color: var(--text);\n  font: 14px/1.35 var(--font);\n  background: #0b0b10;\n  -webkit-font-smoothing: antialiased;\n}\n\n.ambient {\n  position: absolute;\n  inset: -40% -30% auto;\n  z-index: -1;\n  height: 320px;\n  background:\n    radial-gradient(closest-side at 30% 50%, rgb(94 139 255 / 45%), transparent),\n    radial-gradient(closest-side at 72% 45%, rgb(155 92 246 / 38%), transparent);\n  filter: blur(30px);\n}\n\n.glass {\n  background: var(--glass);\n  backdrop-filter: blur(30px) saturate(180%);\n  border: 1px solid var(--border);\n  box-shadow: inset 0 1px 0 rgb(255 255 255 / 12%);\n}\n\n.head {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  margin-bottom: 16px;\n}\n\n.manual {\n  margin-left: auto;\n  padding: 6px 12px;\n  border-radius: 999px;\n  color: var(--text);\n  font-size: 12px;\n  font-weight: 600;\n  text-decoration: none;\n  background: rgb(191 164 255 / 18%);\n  border: 1px solid rgb(191 164 255 / 35%);\n  transition:\n    background 0.2s ease,\n    color 0.2s ease;\n}\n\n.manual:hover,\n.manual:focus-visible {\n  color: #000;\n  background: #d9ccff;\n  outline: none;\n}\n\n.logo {\n  border-radius: 10px;\n  box-shadow: 0 8px 20px -6px rgb(0 0 0 / 70%);\n}\n\nh1 {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n\n.version {\n  margin: 1px 0 0;\n  color: var(--text-2);\n  font-size: 12px;\n}\n\n.group h2 {\n  margin: 14px 12px 6px;\n  color: var(--text-2);\n  font-size: 12px;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n\n.card {\n  overflow: hidden;\n  border-radius: 16px;\n}\n\n.row {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  justify-content: space-between;\n  min-height: 46px;\n  padding: 7px 14px;\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n\n.row + .row {\n  border-top: 1px solid rgb(255 255 255 / 7%);\n}\n\n.row:hover {\n  background: rgb(255 255 255 / 5%);\n}\n\n.row.master {\n  border-radius: 16px;\n}\n\n.row-text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.row-text strong {\n  font-size: 15px;\n  font-weight: 600;\n}\n\n.row-text small {\n  color: var(--text-2);\n  font-size: 12px;\n}\n\n.switch {\n  position: relative;\n  flex: none;\n  width: 46px;\n  height: 28px;\n  margin: 0;\n  border-radius: 999px;\n  background: rgb(120 120 128 / 36%);\n  cursor: pointer;\n  appearance: none;\n  transition: background 0.25s ease;\n}\n\n.switch::after {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: #fff;\n  box-shadow: 0 3px 8px rgb(0 0 0 / 30%);\n  content: '';\n  transition: transform 0.3s cubic-bezier(0.34, 1.4, 0.64, 1);\n}\n\n.switch:checked {\n  background: var(--accent);\n}\n\n.switch:checked::after {\n  transform: translateX(18px);\n}\n\n.switch:focus-visible {\n  outline: 2px solid #fff;\n  outline-offset: 2px;\n}\n\n.gt-pop-root.is-off #groups {\n  opacity: 0.4;\n  pointer-events: none;\n  filter: saturate(0);\n}\n\n#groups {\n  transition: opacity 0.25s ease;\n}\n\n.foot {\n  display: flex;\n  gap: 6px;\n  justify-content: center;\n  margin-top: 16px;\n  color: var(--text-2);\n  font-size: 12px;\n}\n\n.foot a {\n  color: var(--text-2);\n  text-decoration: none;\n}\n\n.foot a:hover {\n  color: var(--text);\n}\n\n.row.is-disabled {\n  opacity: 0.45;\n}\n\n.keys {\n  display: grid;\n  gap: 10px;\n  padding: 12px 14px;\n}\n\n.key-row {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  color: var(--text-2);\n  font-size: 13px;\n}\n\nkbd {\n  min-width: 74px;\n  padding: 3px 8px;\n  border-radius: 7px;\n  color: var(--text);\n  font: 600 12px/1.4 var(--font);\n  text-align: center;\n  background: rgb(255 255 255 / 10%);\n  border: 1px solid rgb(255 255 255 / 12%);\n}\n\n::-webkit-scrollbar {\n  width: 0;\n}\n\n.row-choice {\n  flex-direction: column;\n  align-items: stretch;\n  gap: 10px;\n  cursor: default;\n}\n\n.row-choice:hover {\n  background: none;\n}\n\n.segmented {\n  display: grid;\n  grid-auto-columns: 1fr;\n  grid-auto-flow: column;\n  padding: 3px;\n  border-radius: 12px;\n  background: rgb(118 118 128 / 24%);\n}\n\n.seg {\n  padding: 7px 10px;\n  border: 0;\n  border-radius: 9px;\n  color: var(--text);\n  font: 600 13px/1 var(--font);\n  background: transparent;\n  cursor: pointer;\n  transition:\n    background 0.2s ease,\n    color 0.2s ease;\n}\n\n.seg[aria-checked='true'] {\n  color: #000;\n  background: #f5f5f7;\n  box-shadow: 0 2px 8px rgb(0 0 0 / 35%);\n}\n\n.seg:focus-visible {\n  outline: 2px solid #fff;\n  outline-offset: 1px;\n}\n";
  const __gtStorageListeners = [];

  function __gtReadStore() {
    try {
      const raw = localStorage.getItem(__GT_STORE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  }
  function __gtWriteStore(obj) {
    try { localStorage.setItem(__GT_STORE_KEY, JSON.stringify(obj)); } catch {}
    try {
      if (__gtRawChrome && __gtRawChrome.storage && __gtRawChrome.storage.local && __gtRawChrome.storage.local.set) {
        const p = {}; p[__GT_STORE_KEY] = obj;
        __gtRawChrome.storage.local.set(p);
      }
    } catch {}
  }
  function __gtFilterGet(store, keys) {
    const out = {};
    if (keys == null) return Object.assign({}, store);
    if (typeof keys === 'string') {
      if (Object.prototype.hasOwnProperty.call(store, keys)) out[keys] = store[keys];
    } else if (Array.isArray(keys)) {
      keys.forEach((k) => { if (Object.prototype.hasOwnProperty.call(store, k)) out[k] = store[k]; });
    } else if (typeof keys === 'object') {
      Object.entries(keys).forEach(([k, def]) => {
        out[k] = Object.prototype.hasOwnProperty.call(store, k) ? store[k] : def;
      });
    }
    return out;
  }
  function __gtUpdateBadge(enabled) {
    try {
      if (__gtRawChrome && __gtRawChrome.action) {
        if (__gtRawChrome.action.setBadgeBackgroundColor) {
          __gtRawChrome.action.setBadgeBackgroundColor({ color: '#3a3a44' });
        }
        if (__gtRawChrome.action.setBadgeText) {
          __gtRawChrome.action.setBadgeText({ text: enabled ? '' : 'OFF' });
        }
      }
    } catch {}
  }
  function __gtEmitStorageChanges(changes) {
    if (!changes || !Object.keys(changes).length) return;
    if (Object.prototype.hasOwnProperty.call(changes, 'enabled')) {
      __gtUpdateBadge(changes.enabled.newValue !== false);
    }
    __gtStorageListeners.forEach((fn) => { try { fn(changes, 'sync'); } catch {} });
  }
  function __gtSyncStorageArea() {
    return {
      async get(keys) {
        let store = __gtReadStore();
        try {
          if (__gtRawChrome && __gtRawChrome.storage && __gtRawChrome.storage.local && __gtRawChrome.storage.local.get) {
            const p = {}; p[__GT_STORE_KEY] = store;
            const res = await __gtRawChrome.storage.local.get(p);
            if (res && res[__GT_STORE_KEY] && typeof res[__GT_STORE_KEY] === 'object') {
              store = Object.assign({}, res[__GT_STORE_KEY], store);
            }
          }
        } catch {}
        return __gtFilterGet(store, keys);
      },
      async set(items) {
        const store = __gtReadStore();
        const changes = {};
        Object.entries(items || {}).forEach(([k, v]) => {
          changes[k] = { oldValue: store[k], newValue: v };
          store[k] = v;
        });
        __gtWriteStore(store);
        __gtEmitStorageChanges(changes);
      },
      async remove(keys) {
        const list = Array.isArray(keys) ? keys : [keys];
        const store = __gtReadStore();
        const changes = {};
        list.forEach((k) => {
          if (Object.prototype.hasOwnProperty.call(store, k)) {
            changes[k] = { oldValue: store[k] };
            delete store[k];
          }
        });
        __gtWriteStore(store);
        __gtEmitStorageChanges(changes);
      },
    };
  }
  const __gtSyncArea = __gtSyncStorageArea();
  (async () => {
    try {
      const s = await __gtSyncArea.get({ enabled: true });
      __gtUpdateBadge(s.enabled !== false);
    } catch { __gtUpdateBadge(true); }
  })();
  window.addEventListener('storage', (e) => {
    if (!e || e.key !== __GT_STORE_KEY) return;
    try {
      const prev = e.oldValue ? JSON.parse(e.oldValue) : {};
      const next = e.newValue ? JSON.parse(e.newValue) : {};
      const changes = {};
      new Set([...Object.keys(prev), ...Object.keys(next)]).forEach((k) => {
        if (JSON.stringify(prev[k]) !== JSON.stringify(next[k])) {
          changes[k] = { oldValue: prev[k], newValue: next[k] };
        }
      });
      __gtEmitStorageChanges(changes);
    } catch {}
  });
  try {
    if (__gtRawChrome && __gtRawChrome.storage && __gtRawChrome.storage.onChanged && __gtRawChrome.storage.onChanged.addListener) {
      __gtRawChrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local' && area !== 'sync') return;
        const entry = changes && changes[__GT_STORE_KEY];
        if (!entry) return;
        const prev = (entry.oldValue && typeof entry.oldValue === 'object') ? entry.oldValue : {};
        const next = (entry.newValue && typeof entry.newValue === 'object') ? entry.newValue : {};
        const diff = {};
        new Set([...Object.keys(prev), ...Object.keys(next)]).forEach((k) => {
          if (JSON.stringify(prev[k]) !== JSON.stringify(next[k])) {
            diff[k] = { oldValue: prev[k], newValue: next[k] };
          }
        });
        if (Object.keys(diff).length) {
          try { localStorage.setItem(__GT_STORE_KEY, JSON.stringify(next)); } catch {}
          __gtEmitStorageChanges(diff);
        }
      });
    }
  } catch {}
  const chrome = {
    runtime: {
      getManifest: () => ({ name: 'GlassTube', version: '1.0.3' }),
      getURL: (p) => {
        const clean = String(p || '').replace(/^\.\//, '').replace(/^\/+/, '');
        if (__GT_ICONS[clean]) return __GT_ICONS[clean];
        try {
          if (__gtRawChrome && __gtRawChrome.runtime && __gtRawChrome.runtime.getURL) {
            return __gtRawChrome.runtime.getURL(clean);
          }
        } catch {}
        return clean;
      },
    },
    storage: {
      sync: __gtSyncArea,
      local: __gtSyncArea,
      onChanged: {
        addListener(fn) { if (typeof fn === 'function' && !__gtStorageListeners.includes(fn)) __gtStorageListeners.push(fn); },
        removeListener(fn) { const i = __gtStorageListeners.indexOf(fn); if (i >= 0) __gtStorageListeners.splice(i, 1); },
      },
    },
    action: (__gtRawChrome && __gtRawChrome.action) || { onClicked: { addListener() {} } },
  };

/* === content/bridge.js === */
/**
 * GlassTube bridge — runs in the page's MAIN world.
 *
 * The isolated content scripts cannot see YouTube's JavaScript objects, so this small script:
 *   1. forwards page data (ytInitialData, SPA navigation responses and renderer data such as
 *      the home grid after it pages in more items) to the content scripts,
 *   2. performs native single-page navigations, and
 *   3. exposes a handful of player commands (seek, volume, playback rate, storyboards).
 * It never reads cookies, never talks to any server and only relays data YouTube already loaded.
 */
(() => {
  if (window.__glassTubeBridge) return;
  window.__glassTubeBridge = true;

  const OUT = 'glasstube:bridge';
  const IN = 'glasstube:content';
  const WATCHED = /\/youtubei\/v1\/(browse|next|search)(\?|$)/;
  const last = {};

  const send = (payload) => {
    try {
      window.postMessage({ source: OUT, ...payload }, location.origin);
    } catch {
      /* non-cloneable payloads are dropped */
    }
  };

  const summarize = (body) => {
    try {
      const json = typeof body === 'string' ? JSON.parse(body) : null;
      if (!json) return {};
      return {
        browseId: json.browseId || null,
        continuation: json.continuation || null,
        videoId: json.videoId || null,
        query: json.query || null,
      };
    } catch {
      return {};
    }
  };

  const publish = (endpoint, request, data) => {
    const msg = { type: 'data', endpoint, request, data, url: location.href, at: Date.now() };
    last[endpoint === 'initial' ? 'initial' : `${endpoint}:${request.browseId || ''}`] = msg;
    send(msg);
  };

  // ── Capture innertube responses (SPA navigations + continuations) ─────────
  const nativeFetch = window.fetch;
  window.fetch = function glassTubeFetch(input, init) {
    const promise = nativeFetch.apply(this, arguments);
    try {
      const url = typeof input === 'string' ? input : input?.url || String(input);
      const match = url && url.match(WATCHED);
      if (match) {
        const bodyPromise =
          init && typeof init.body === 'string'
            ? Promise.resolve(init.body)
            : input instanceof Request
              ? input
                  .clone()
                  .text()
                  .catch(() => '')
              : Promise.resolve('');
        promise
          .then((res) => res.clone().json())
          .then(async (data) => publish(match[1], summarize(await bodyPromise), data))
          .catch(() => {});
      }
    } catch {
      /* never interfere with the page's own request */
    }
    return promise;
  };

  const xhrOpen = XMLHttpRequest.prototype.open;
  const xhrSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (method, url) {
    this.__gtUrl = String(url);
    return xhrOpen.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function (body) {
    const match = this.__gtUrl && this.__gtUrl.match(WATCHED);
    if (match) {
      this.addEventListener('load', () => {
        try {
          const data =
            this.responseType === 'json' ? this.response : JSON.parse(this.responseText || 'null');
          if (data) publish(match[1], summarize(body), data);
        } catch {
          /* ignore */
        }
      });
    }
    return xhrSend.apply(this, arguments);
  };

  // Every SPA navigation (including back / forward) hands over the full innertube response.
  document.addEventListener('yt-navigate-finish', (e) => {
    const d = e.detail;
    const data = d?.response?.response;
    if (data) publish('navigate', { page: d.pageType || d.response.page || null }, data);
  });

  /** A renderer's current data as plain JSON (renderers mutate it as continuations arrive). */
  const rendererData = (selector) => {
    const data = document.querySelector(selector)?.data;
    if (!data) return null;
    try {
      return JSON.parse(JSON.stringify(data));
    } catch {
      return null;
    }
  };

  const publishInitial = () => {
    if (window.ytInitialData) publish('initial', {}, window.ytInitialData);
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', publishInitial, { once: true });
  } else {
    publishInitial();
  }

  // ── Native SPA navigation ──────────────────────────────────────────────────
  const endpointFor = (u, meta) => {
    const url = u.pathname + u.search;
    const cmd = (webPageType, rootVe, extra) => ({
      commandMetadata: { webCommandMetadata: { url, webPageType, rootVe } },
      ...extra,
    });
    if (u.pathname === '/watch' && u.searchParams.get('v')) {
      const watchEndpoint = { videoId: u.searchParams.get('v') };
      if (u.searchParams.get('list')) watchEndpoint.playlistId = u.searchParams.get('list');
      if (u.searchParams.get('index'))
        watchEndpoint.index = Number(u.searchParams.get('index')) - 1;
      const t = parseInt(u.searchParams.get('t') || '', 10);
      if (t) watchEndpoint.startTimeSeconds = t;
      return cmd('WEB_PAGE_TYPE_WATCH', 3832, { watchEndpoint });
    }
    // A bare /shorts/ID endpoint opens a single, unscrollable Short; without YouTube's own
    // endpoint (with its sequence params) a full page load gives the proper Shorts feed.
    if (u.pathname.startsWith('/shorts')) return null;
    if (u.pathname === '/results' && u.searchParams.get('search_query')) {
      return cmd('WEB_PAGE_TYPE_SEARCH', 4724, {
        searchEndpoint: { query: u.searchParams.get('search_query') },
      });
    }
    const browse = {
      '/': 'FEwhat_to_watch',
      '/feed/subscriptions': 'FEsubscriptions',
      '/feed/you': 'FElibrary',
      '/feed/library': 'FElibrary',
      '/feed/history': 'FEhistory',
      '/feed/playlists': 'FEplaylist_aggregation',
    }[u.pathname];
    if (browse) return cmd('WEB_PAGE_TYPE_BROWSE', 3854, { browseEndpoint: { browseId: browse } });
    if (u.pathname === '/playlist' && u.searchParams.get('list')) {
      return cmd('WEB_PAGE_TYPE_PLAYLIST', 5754, {
        browseEndpoint: { browseId: 'VL' + u.searchParams.get('list') },
      });
    }
    if (meta && meta.channelId) {
      return cmd('WEB_PAGE_TYPE_CHANNEL', 3611, {
        browseEndpoint: { browseId: meta.channelId, canonicalBaseUrl: u.pathname },
      });
    }
    return null;
  };

  const navigate = (href, meta) => {
    const u = new URL(href, location.origin);
    if (u.origin !== location.origin) return location.assign(u.href);
    const app = document.querySelector('ytd-app');
    // Tabs hand over YouTube's own endpoint (it carries tab params we cannot rebuild).
    const endpoint = meta?.endpoint || endpointFor(u, meta);
    if (!app || !endpoint) return location.assign(u.href);
    const before = location.href;
    app.dispatchEvent(
      new CustomEvent('yt-navigate', { bubbles: true, composed: true, detail: { endpoint } }),
    );
    // If YouTube ignored the event, fall back to a regular page load.
    setTimeout(() => {
      const now = new URL(location.href);
      const arrived =
        now.pathname === u.pathname &&
        (u.pathname !== '/watch' || now.searchParams.get('v') === u.searchParams.get('v'));
      if (!arrived && location.href === before) location.assign(u.href);
    }, 1800);
  };

  // ── Player commands ──────────────────────────────────────────────────────
  const player = () => document.getElementById('movie_player');
  const commands = {
    navigate: (href, meta) => navigate(href, meta),
    seekTo: (t) => player()?.seekTo?.(t, true),
    getVolume: () => player()?.getVolume?.(),
    setVolume: (v) => {
      const p = player();
      if (!p) return;
      p.setVolume?.(v);
      if (v > 0 && p.isMuted?.()) p.unMute?.();
    },
    isMuted: () => player()?.isMuted?.(),
    mute: () => player()?.mute?.(),
    unMute: () => player()?.unMute?.(),
    getPlaybackRate: () => player()?.getPlaybackRate?.(),
    setPlaybackRate: (r) => player()?.setPlaybackRate?.(r),
    getAvailablePlaybackRates: () => player()?.getAvailablePlaybackRates?.(),
    nextVideo: () => player()?.nextVideo?.(),
    getVideoData: () => {
      const d = player()?.getVideoData?.();
      return d ? { title: d.title, author: d.author, videoId: d.video_id, isLive: d.isLive } : null;
    },
    getStoryboard: () => {
      const r = player()?.getPlayerResponse?.();
      return {
        spec: r?.storyboards?.playerStoryboardSpecRenderer?.spec || null,
        duration: Number(r?.videoDetails?.lengthSeconds) || null,
        videoId: r?.videoDetails?.videoId || null,
      };
    },
    getHomeGrid: () => rendererData('ytd-browse[page-subtype="home"] ytd-rich-grid-renderer'),
    getPageData: () =>
      rendererData('ytd-page-manager > ytd-browse:not([hidden])') ||
      rendererData('ytd-page-manager > ytd-search:not([hidden])'),
    getRelated: () => rendererData('ytd-watch-flexy ytd-watch-next-secondary-results-renderer'),
    replay: () => {
      Object.values(last).forEach((msg) => send(msg));
      return Object.keys(last).length;
    },
  };

  window.addEventListener('message', (e) => {
    if (e.source !== window || !e.data || e.data.source !== IN) return;
    const { type, id, command, args, url, meta } = e.data;
    if (type === 'navigate') return navigate(url, meta);
    if (type !== 'command' || !Object.hasOwn(commands, command)) return;
    let value;
    try {
      value = commands[command](...(args || []));
    } catch {
      value = undefined;
    }
    Promise.resolve(value).then((v) => send({ type: 'reply', id, value: v ?? null }));
  });
})();


/* === content/core.js === */
/**
 * GlassTube core: shared namespace, settings, routing, DOM helpers and the bridge to the
 * page's main world (see bridge.js). Every other content script builds on this file.
 */
(() => {
  const GT = (globalThis.GlassTube = globalThis.GlassTube || {});

  GT.VERSION = chrome.runtime.getManifest().version;

  // ── Settings ──────────────────────────────────────────────────────────────
  GT.DEFAULTS = Object.freeze({
    enabled: true,
    home: true,
    watch: true,
    controls: true,
    pip: true,
    heroRotate: true,
    tilt: true,
    exploreRows: true,
    pages: true,
    shorts: true,
    reduceTransparency: false,
    heroStyle: 'calm',
  });

  GT.settings = { ...GT.DEFAULTS };
  const settingsListeners = new Set();

  GT.loadSettings = async () => {
    try {
      const stored = await chrome.storage.sync.get(GT.DEFAULTS);
      GT.settings = { ...GT.DEFAULTS, ...stored };
    } catch {
      GT.settings = { ...GT.DEFAULTS };
    }
    return GT.settings;
  };

  GT.onSettingsChange = (fn) => settingsListeners.add(fn);

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'sync') return;
    const prev = GT.settings;
    const next = { ...prev };
    for (const [key, { newValue }] of Object.entries(changes)) {
      if (key in GT.DEFAULTS) next[key] = newValue ?? GT.DEFAULTS[key];
    }
    GT.settings = next;
    settingsListeners.forEach((fn) => fn(next, prev));
  });

  // ── Routing ───────────────────────────────────────────────────────────────
  GT.route = (loc = location) => {
    const path = loc.pathname;
    if (path === '/' || path === '') return 'home';
    if (path === '/watch') return 'watch';
    if (path.startsWith('/shorts/')) return 'shorts';
    if (path === '/results') return 'search';
    return 'other';
  };

  const navListeners = new Set();
  GT.onNavigate = (fn) => navListeners.add(fn);
  let lastHref = null;
  const emitNavigate = () => {
    if (location.href === lastHref) return;
    lastHref = location.href;
    navListeners.forEach((fn) => fn(GT.route()));
  };
  // YouTube is a single-page app: it fires these on its own navigations.
  document.addEventListener('yt-navigate-finish', emitNavigate);
  document.addEventListener('yt-page-data-updated', emitNavigate);
  window.addEventListener('popstate', emitNavigate);
  // Belt and braces for navigations that skip the events above.
  setInterval(emitNavigate, 1000);
  GT.checkNavigation = emitNavigate;

  // ── DOM helpers ───────────────────────────────────────────────────────────
  /**
   * Tiny hyperscript: h('div.card#id', { onclick, dataset, style, ...attrs }, ...children)
   * Text children are always inserted as text nodes — never parsed as HTML.
   */
  GT.h = (spec, props, ...children) => {
    const [, tag = 'div', rest = ''] = spec.match(/^([a-z0-9-]*)(.*)$/i);
    const el = document.createElement(tag || 'div');
    for (const part of rest.match(/[.#][^.#]+/g) || []) {
      if (part[0] === '.') el.classList.add(part.slice(1));
      else el.id = part.slice(1);
    }
    if (props && (typeof props !== 'object' || props instanceof Node || Array.isArray(props))) {
      children.unshift(props);
      props = null;
    }
    for (const [key, value] of Object.entries(props || {})) {
      if (value == null || value === false) continue;
      if (key.startsWith('on') && typeof value === 'function') {
        el.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (key === 'dataset') Object.assign(el.dataset, value);
      else if (key === 'style' && typeof value === 'object') {
        for (const [p, v] of Object.entries(value)) el.style.setProperty(p, v);
      } else if (key === 'className') el.className = value;
      else if (key === 'html') el.append(GT.svg(value));
      else el.setAttribute(key, value === true ? '' : value);
    }
    for (const child of children.flat(Infinity)) {
      if (child == null || child === false) continue;
      el.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return el;
  };

  // ── Icons (SF Symbols-inspired, drawn from scratch) ─────────────────────
  const ICONS = {
    home: '<path d="M4 11.2 12 4.5l8 6.7V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
    search:
      '<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    subs: '<rect x="3" y="7" width="18" height="13" rx="3"/><rect x="6" y="3.5" width="12" height="2" rx="1"/><path d="m10 10.5 5 3-5 3z" fill="#000" fill-opacity=".55"/>',
    shorts:
      '<rect x="6.5" y="2.5" width="11" height="19" rx="3.5"/><path d="m10.5 9 4 3-4 3z" fill="#000" fill-opacity=".55"/>',
    library:
      '<rect x="3" y="4" width="4" height="16" rx="1.2"/><rect x="9" y="4" width="4" height="16" rx="1.2"/><rect x="15.2" y="4.4" width="4" height="16" rx="1.2" transform="rotate(-12 17.2 12.4)"/>',
    history:
      '<path d="M12 3.5a8.5 8.5 0 1 1-8.2 10.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 6v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    later:
      '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7.5V12l3.2 2.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    play: '<path d="M7 4.6v14.8a1 1 0 0 0 1.5.86l12.3-7.4a1 1 0 0 0 0-1.72L8.5 3.74A1 1 0 0 0 7 4.6z"/>',
    pause:
      '<rect x="5.5" y="4" width="4.5" height="16" rx="1.4"/><rect x="14" y="4" width="4.5" height="16" rx="1.4"/>',
    back10:
      '<path d="M12 5a7.5 7.5 0 1 1-7.5 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 1.8 8.3 5 12 8.2z"/><text x="12.2" y="15.8" font-size="7.4" font-weight="700" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif">10</text>',
    fwd10:
      '<path d="M12 5a7.5 7.5 0 1 0 7.5 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 1.8 15.7 5 12 8.2z"/><text x="11.8" y="15.8" font-size="7.4" font-weight="700" text-anchor="middle" font-family="-apple-system, system-ui, sans-serif">10</text>',
    volume:
      '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    mute: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z"/><path d="m15.5 9.5 5 5m0-5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    captions:
      '<rect x="2.5" y="5" width="19" height="14" rx="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.2 10.4a2.3 2.3 0 1 0 0 3.2M16.7 10.4a2.3 2.3 0 1 0 0 3.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    gear: '<path fill-rule="evenodd" d="M10.3 2.6h3.4l.5 2.6 1.6.9 2.5-.9 1.7 2.9-2 1.8v1.9l2 1.8-1.7 2.9-2.5-.9-1.6.9-.5 2.6h-3.4l-.5-2.6-1.6-.9-2.5.9-1.7-2.9 2-1.8v-1.9l-2-1.8 1.7-2.9 2.5.9 1.6-.9zM12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z"/>',
    pip: '<rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="11.5" y="11.5" width="7.5" height="5.5" rx="1.4"/>',
    pipExit:
      '<rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="m8 9 5 5m0-4.5V14H8.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    fullscreen:
      '<path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    speed:
      '<path d="M4.2 17.5a8.5 8.5 0 1 1 15.6 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="m12 14 4.5-5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="14" r="1.8"/>',
    chevronLeft:
      '<path d="m14.5 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    chevronRight:
      '<path d="m9.5 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    person:
      '<circle cx="12" cy="8" r="4.2"/><path d="M4 20.2c.6-4 3.8-6.2 8-6.2s7.4 2.2 8 6.2a.8.8 0 0 1-.8.8H4.8a.8.8 0 0 1-.8-.8z"/>',
    comments:
      '<path d="M4.5 4h15A1.5 1.5 0 0 1 21 5.5v10a1.5 1.5 0 0 1-1.5 1.5H10l-4.6 3.6a.6.6 0 0 1-1-.5V17h.1A1.5 1.5 0 0 1 3 15.5v-10A1.5 1.5 0 0 1 4.5 4z"/>',
    close:
      '<path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    grid: '<rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="2"/><rect x="13" y="13" width="7.5" height="7.5" rx="2"/>',
    live: '<circle cx="12" cy="12" r="3.2"/><path d="M7.2 7.2a6.8 6.8 0 0 0 0 9.6m9.6 0a6.8 6.8 0 0 0 0-9.6M4.4 4.4a10.8 10.8 0 0 0 0 15.2m15.2 0a10.8 10.8 0 0 0 0-15.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
    next: '<path d="M4.5 5.2v13.6a.9.9 0 0 0 1.4.75l9.6-6.8a.9.9 0 0 0 0-1.5L5.9 4.45a.9.9 0 0 0-1.4.75z"/><rect x="17" y="4.5" width="3" height="15" rx="1.2"/>',
    back: '<path d="M15 4.5 7.5 12l7.5 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    chevronDown:
      '<path d="m5 9.5 7 7 7-7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    playlist:
      '<rect x="3" y="5" width="12" height="2.2" rx="1.1"/><rect x="3" y="10" width="12" height="2.2" rx="1.1"/><rect x="3" y="15" width="8" height="2.2" rx="1.1"/><path d="M15 13.5v6.8a.7.7 0 0 0 1.05.6l5-3.4a.7.7 0 0 0 0-1.2l-5-3.4a.7.7 0 0 0-1.05.6z"/>',
    returnTab:
      '<rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 12h8m-3.5-3.5L16 12l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  };
  GT.ICONS = ICONS;

  /** Returns a fresh <svg> element for a named icon using createElementNS (Trusted Types safe). */
  GT.svg = (name, cls = 'gt-icon') => {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', cls);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    const markup = ICONS[name] || '';
    const tagRe = /<([a-zA-Z][\w-]*)\s*([^>]*?)(?:\/>|>([\s\S]*?)<\/\1>)/g;
    const attrRe = /([a-zA-Z_:][\w:.-]*)\s*=\s*"([^"]*)"/g;
    let m;
    while ((m = tagRe.exec(markup)) !== null) {
      const node = document.createElementNS(NS, m[1]);
      let am;
      attrRe.lastIndex = 0;
      while ((am = attrRe.exec(m[2])) !== null) {
        node.setAttribute(am[1], am[2]);
      }
      if (m[3]) node.textContent = m[3];
      svg.appendChild(node);
    }
    return svg;
  };

  GT.waitFor = (selector, { timeout = 15000, root = document } = {}) =>
    new Promise((resolve) => {
      const found = root.querySelector(selector);
      if (found) return resolve(found);
      const obs = new MutationObserver(() => {
        const el = root.querySelector(selector);
        if (el) {
          obs.disconnect();
          resolve(el);
        }
      });
      obs.observe(root.documentElement || root, { childList: true, subtree: true });
      setTimeout(() => {
        obs.disconnect();
        resolve(null);
      }, timeout);
    });

  GT.formatTime = (secs) => {
    if (!Number.isFinite(secs) || secs < 0) secs = 0;
    secs = Math.floor(secs);
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = String(secs % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
  };

  GT.isTyping = (e) => {
    const t = e.composedPath?.()[0] || e.target;
    return !!(
      t &&
      (t.isContentEditable ||
        /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) ||
        t.closest?.('[contenteditable]'))
    );
  };

  // ── Main-world bridge ─────────────────────────────────────────────────────
  const BRIDGE_IN = 'glasstube:bridge';
  const BRIDGE_OUT = 'glasstube:content';
  const dataListeners = new Set();
  let requestSeq = 0;
  const pending = new Map();

  window.addEventListener('message', (e) => {
    if (e.source !== window || !e.data || e.data.source !== BRIDGE_IN) return;
    const msg = e.data;
    if (msg.type === 'reply' && pending.has(msg.id)) {
      pending.get(msg.id)(msg.value);
      pending.delete(msg.id);
    } else if (msg.type === 'data') {
      dataListeners.forEach((fn) => fn(msg));
    }
  });

  const post = (payload) => window.postMessage({ source: BRIDGE_OUT, ...payload }, location.origin);

  /** Ask the main world to run a player command, resolving with its return value. */
  GT.bridge = (command, ...args) =>
    new Promise((resolve) => {
      const id = ++requestSeq;
      pending.set(id, resolve);
      post({ type: 'command', id, command, args });
      setTimeout(() => {
        if (pending.delete(id)) resolve(undefined);
      }, 2000);
    });

  /** Subscribe to page data (ytInitialData / innertube responses) captured by the bridge. */
  GT.onPageData = (fn) => dataListeners.add(fn);

  /** SPA-navigate like a native YouTube link; falls back to a full load. */
  GT.navigate = (url, meta = {}) => {
    post({ type: 'navigate', url: new URL(url, location.origin).href, meta });
  };

  /** Attach SPA navigation to a link while keeping middle-click / modifier-click behaviour. */
  GT.linkify = (anchor, meta) => {
    anchor.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      e.preventDefault();
      GT.navigate(anchor.href, typeof meta === 'function' ? meta() : meta);
    });
    return anchor;
  };

  GT.post = post;
})();


/* === content/registry.js === */
/** Module registry — loaded right after core.js so feature files can register themselves. */
(() => {
  const GT = globalThis.GlassTube;
  GT.modules = [];
  /**
   * @param {{ name: string, active: (settings: object, route: string) => boolean,
   *           mount: (route: string) => void, unmount: () => void, update?: (route: string) => void }} mod
   */
  GT.register = (mod) => GT.modules.push(mod);
})();


/* === content/data.js === */
/**
 * GlassTube data layer.
 *
 * YouTube ships its page data as JSON (ytInitialData on first load, innertube responses on
 * SPA navigations). Its shape shifts often, so instead of hard-coding paths this walks the
 * tree and normalises every renderer it recognises into a flat `Item`:
 *
 *   { id, kind: 'video'|'live'|'short'|'channel', title, channel, channelUrl, channelId,
 *     avatar, thumb, duration, views, age, progress, url, selected }
 *
 * The parsing half is pure and unit-tested in Node; the fetching half only runs in the page.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else {
    const GT = (root.GlassTube = root.GlassTube || {});
    GT.data = Object.assign(GT.data || {}, api, browserApi(api));
  }

  function browserApi(api) {
    const cache = new Map();
    const TTL = 10 * 60 * 1000;

    /** Loads a youtube.com page and returns its ytInitialData (same-origin, user's session). */
    const fetchInitialData = async (path, { signal, ttl = TTL } = {}) => {
      const hit = cache.get(path);
      if (hit && Date.now() - hit.at < ttl) return hit.data;
      const res = await fetch(path, { credentials: 'same-origin', signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = api.parseInitialData(await res.text());
      if (data) cache.set(path, { at: Date.now(), data });
      return data;
    };

    const fetchItems = async (path, opts) => {
      const data = await fetchInitialData(path, opts);
      return data ? api.extractItems(data) : [];
    };

    return { fetchInitialData, fetchItems, clearCache: () => cache.clear() };
  }
})(globalThis, function () {
  const THUMB_HOST = 'https://i.ytimg.com/vi/';
  const SKIP_KEYS = new Set([
    'adSlotRenderer',
    'promotedSparklesWebRenderer',
    'inFeedAdLayoutRenderer',
    'frameworkUpdates',
    'topbar',
    'microformat',
  ]);

  const text = (t) => {
    if (t == null) return '';
    if (typeof t === 'string') return t;
    if (typeof t.simpleText === 'string') return t.simpleText;
    if (typeof t.content === 'string') return t.content;
    if (Array.isArray(t.runs)) return t.runs.map((r) => r.text || '').join('');
    return '';
  };

  const bestImage = (src) => {
    const list = Array.isArray(src) ? src : src?.thumbnails || src?.sources || src?.image?.sources;
    if (!Array.isArray(list) || !list.length) return '';
    const best = list.reduce((a, b) => ((b.width || 0) > (a.width || 0) ? b : a));
    let url = best.url || '';
    if (url.startsWith('//')) url = 'https:' + url;
    return url;
  };

  /** Depth-first search for the first value satisfying `test(value, key)`. */
  const find = (node, test, depth = 0) => {
    if (!node || typeof node !== 'object' || depth > 24) return undefined;
    for (const [key, value] of Object.entries(node)) {
      if (test(value, key)) return value;
      if (value && typeof value === 'object') {
        const hit = find(value, test, depth + 1);
        if (hit !== undefined) return hit;
      }
    }
    return undefined;
  };
  const findAll = (node, test, out = [], depth = 0) => {
    if (!node || typeof node !== 'object' || depth > 24) return out;
    for (const [key, value] of Object.entries(node)) {
      if (test(value, key)) out.push(value);
      else if (value && typeof value === 'object') findAll(value, test, out, depth + 1);
    }
    return out;
  };

  const channelFrom = (node) => {
    const endpoint = find(node, (v, k) => k === 'browseEndpoint' && v && v.browseId);
    return {
      channelId: endpoint?.browseId?.startsWith('UC') ? endpoint.browseId : null,
      channelUrl:
        endpoint?.canonicalBaseUrl ||
        (endpoint?.browseId?.startsWith('UC') ? `/channel/${endpoint.browseId}` : null),
    };
  };

  const parseDuration = (s) => {
    if (!s || !/^\d+(:\d{2}){1,2}$/.test(s)) return null;
    return s.split(':').reduce((acc, n) => acc * 60 + Number(n), 0);
  };

  const isLiveText = (s) => /^(live|live now)$/i.test(String(s || '').trim());

  // ── Renderer adapters ────────────────────────────────────────────────────
  const fromVideoRenderer = (r) => {
    if (!r || !r.videoId) return null;
    const byline = r.ownerText || r.shortBylineText || r.longBylineText || r.bylineText;
    const overlays = r.thumbnailOverlays || [];
    const timeStatus = overlays.find(
      (o) => o.thumbnailOverlayTimeStatusRenderer,
    )?.thumbnailOverlayTimeStatusRenderer;
    const live =
      timeStatus?.style === 'LIVE' ||
      (r.badges || []).some((b) => /LIVE/.test(b.metadataBadgeRenderer?.style || '')) ||
      isLiveText(text(timeStatus?.text));
    const resume = overlays.find(
      (o) => o.thumbnailOverlayResumePlaybackRenderer,
    )?.thumbnailOverlayResumePlaybackRenderer;
    const avatarSrc =
      r.channelThumbnailSupportedRenderers?.channelThumbnailWithLinkRenderer?.thumbnail ||
      r.channelThumbnail;
    const duration = text(r.lengthText) || (live ? '' : text(timeStatus?.text));
    return {
      id: r.videoId,
      kind: live ? 'live' : 'video',
      title: text(r.title) || text(r.headline),
      channel: text(byline),
      ...channelFrom(byline),
      avatar: bestImage(avatarSrc),
      thumb: bestImage(r.thumbnail),
      duration: parseDuration(duration.trim()) != null ? duration.trim() : '',
      views:
        text(r.shortViewCountText) ||
        text(r.viewCountText) ||
        text(r.metadataText).split(' · ')[0] ||
        '',
      age: text(r.publishedTimeText) || text(r.metadataText).split(' · ')[1] || '',
      progress: resume?.percentDurationWatched ?? null,
      url:
        r.navigationEndpoint?.commandMetadata?.webCommandMetadata?.url || `/watch?v=${r.videoId}`,
      selected: !!r.selected,
    };
  };

  const fromLockup = (l) => {
    if (!l || !l.contentId) return null;
    if (l.contentType && l.contentType !== 'LOCKUP_CONTENT_TYPE_VIDEO')
      return fromCollectionLockup(l);
    const meta = l.metadata?.lockupMetadataViewModel || {};
    const rows = meta.metadata?.contentMetadataViewModel?.metadataRows || [];
    const parts = rows.map((row) =>
      (row.metadataParts || []).map((p) => text(p.text)).filter(Boolean),
    );
    // Feeds put the channel on its own first row; a channel's own pages omit it and start
    // straight with "views · age", so a lone row is never treated as the channel.
    const [channel = ''] = parts.length > 1 ? parts[0] : [];
    const [views = '', age = ''] = (parts.length > 1 ? parts.slice(1) : parts).flat();
    const badges = findAll(l.contentImage, (v, k) => k === 'thumbnailBadgeViewModel');
    const badgeTexts = badges.map((b) => text(b.text));
    const live = badges.some((b) => /LIVE/.test(b.badgeStyle || '')) || badgeTexts.some(isLiveText);
    const duration = badgeTexts.find((t) => parseDuration(t) != null) || '';
    const progress = find(l.contentImage, (v, k) => k === 'startPercent' && typeof v === 'number');
    const url = find(
      l.rendererContext,
      (v, k) => k === 'url' && typeof v === 'string' && v.startsWith('/watch'),
    );
    return {
      id: l.contentId,
      kind: live ? 'live' : 'video',
      title: text(meta.title),
      channel,
      ...(meta.image ? channelFrom(meta.image) : channelFrom(meta.metadata)),
      avatar: bestImage(find(meta.image, (v, k) => k === 'sources' && Array.isArray(v))),
      thumb: bestImage(l.contentImage?.thumbnailViewModel?.image),
      duration,
      views,
      age,
      progress: progress ?? null,
      url: url || `/watch?v=${l.contentId}`,
      selected: false,
    };
  };

  const COLLECTION_TYPES = /PLAYLIST|ALBUM|PODCAST|MIX/;

  /** Playlists, mixes, albums and podcasts rendered as lockups. */
  const fromCollectionLockup = (l) => {
    if (!COLLECTION_TYPES.test(l.contentType || '')) return null;
    const meta = l.metadata?.lockupMetadataViewModel || {};
    const rows = meta.metadata?.contentMetadataViewModel?.metadataRows || [];
    const parts = rows.flatMap((row) =>
      (row.metadataParts || []).map((p) => text(p.text)).filter(Boolean),
    );
    const badges = findAll(l.contentImage, (v, k) => k === 'thumbnailBadgeViewModel').map((b) =>
      text(b.text),
    );
    const urls = findAll(l, (v, k) => k === 'url' && typeof v === 'string' && v.startsWith('/'));
    const image = find(l.contentImage, (v, k) => k === 'image' && Array.isArray(v?.sources));
    return {
      id: l.contentId,
      kind: 'playlist',
      title: text(meta.title),
      channel: parts.find((p) => !/view|video|episode|updated|playlist/i.test(p)) || '',
      ...channelFrom(meta.metadata),
      thumb: bestImage(image),
      duration: badges.find(Boolean) || '',
      views: parts.find((p) => /video|episode|track/i.test(p)) || '',
      age: parts.find((p) => /updated|ago/i.test(p)) || '',
      url:
        urls.find((u) => u.startsWith('/playlist')) ||
        urls.find((u) => u.startsWith('/watch')) ||
        `/playlist?list=${l.contentId}`,
    };
  };

  const fromPlaylistRenderer = (r) => {
    if (!r || !r.playlistId) return null;
    const count = text(r.videoCountText) || (r.videoCount ? `${r.videoCount} videos` : '');
    return {
      id: r.playlistId,
      kind: 'playlist',
      title: text(r.title),
      channel: text(r.shortBylineText || r.longBylineText),
      ...channelFrom(r.shortBylineText || r.longBylineText),
      thumb: bestImage(r.thumbnail || r.thumbnails?.[0] || r.thumbnailRenderer),
      duration: count,
      views: count,
      url:
        r.navigationEndpoint?.commandMetadata?.webCommandMetadata?.url ||
        `/playlist?list=${r.playlistId}`,
    };
  };

  const fromReel = (r) => {
    if (!r || !r.videoId) return null;
    return {
      id: r.videoId,
      kind: 'short',
      title: text(r.headline),
      views: text(r.viewCountText),
      thumb: bestImage(r.thumbnail),
      url: `/shorts/${r.videoId}`,
      // YouTube's own endpoint carries the sequence params that make Shorts scrollable.
      endpoint: r.navigationEndpoint?.reelWatchEndpoint ? r.navigationEndpoint : null,
    };
  };

  const fromShortsLockup = (s) => {
    const id =
      s?.onTap?.innertubeCommand?.reelWatchEndpoint?.videoId ||
      (s?.entityId || '').replace(/^shorts-shelf-item-/, '');
    if (!id) return null;
    return {
      id,
      kind: 'short',
      title: text(s.overlayMetadata?.primaryText) || text(s.accessibilityText).split(',')[0],
      views: text(s.overlayMetadata?.secondaryText),
      thumb: bestImage(s.thumbnail || s.thumbnailViewModel?.thumbnailViewModel?.image),
      url: `/shorts/${id}`,
      endpoint: s.onTap?.innertubeCommand?.reelWatchEndpoint ? s.onTap.innertubeCommand : null,
    };
  };

  const fromChannel = (c) => {
    if (!c || !c.channelId) return null;
    return {
      id: c.channelId,
      kind: 'channel',
      title: text(c.title),
      channelId: c.channelId,
      channelUrl:
        c.navigationEndpoint?.browseEndpoint?.canonicalBaseUrl || `/channel/${c.channelId}`,
      avatar: bestImage(c.thumbnail),
      views: text(c.subscriberCountText) || text(c.videoCountText),
      url: c.navigationEndpoint?.browseEndpoint?.canonicalBaseUrl || `/channel/${c.channelId}`,
    };
  };

  const ADAPTERS = {
    videoRenderer: fromVideoRenderer,
    gridVideoRenderer: fromVideoRenderer,
    compactVideoRenderer: fromVideoRenderer,
    playlistVideoRenderer: fromVideoRenderer,
    playlistPanelVideoRenderer: fromVideoRenderer,
    lockupViewModel: fromLockup,
    reelItemRenderer: fromReel,
    shortsLockupViewModel: fromShortsLockup,
    channelRenderer: fromChannel,
    gridChannelRenderer: fromChannel,
    videoCardRenderer: fromVideoRenderer,
    playlistRenderer: fromPlaylistRenderer,
    gridPlaylistRenderer: fromPlaylistRenderer,
  };
  const SHELVES = new Set(['richShelfRenderer', 'shelfRenderer', 'reelShelfRenderer']);

  const walk = (node, onItem, onShelf, depth = 0) => {
    if (!node || typeof node !== 'object' || depth > 60) return;
    if (Array.isArray(node)) {
      for (const child of node) walk(child, onItem, onShelf, depth + 1);
      return;
    }
    for (const [key, value] of Object.entries(node)) {
      if (SKIP_KEYS.has(key)) continue;
      if (ADAPTERS[key]) {
        const item = ADAPTERS[key](value);
        if (item && item.title) onItem(item);
      } else if (onShelf && SHELVES.has(key)) {
        onShelf(value);
      } else if (value && typeof value === 'object') {
        walk(value, onItem, onShelf, depth + 1);
      }
    }
  };

  const dedupe = () => {
    const seen = new Set();
    return (item) => {
      const key = `${item.kind === 'short' ? 's' : 'v'}:${item.id}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    };
  };

  /** Every recognised item in `node`, flattened and de-duplicated, in document order. */
  const extractItems = (node) => {
    const out = [];
    const fresh = dedupe();
    walk(node, (item) => fresh(item) && out.push(item));
    return out;
  };

  /** Main feed items plus titled shelves (Shorts, Breaking news…) kept separate. */
  const extractFeed = (node) => {
    const items = [];
    const shelves = [];
    const fresh = dedupe();
    walk(
      node,
      (item) => fresh(item) && items.push(item),
      (shelf) => {
        const shelfItems = extractItems(shelf.contents || shelf.content || shelf.items || shelf);
        if (!shelfItems.length) return;
        shelves.push({
          title: text(shelf.title) || (shelfItems.every((i) => i.kind === 'short') ? 'Shorts' : ''),
          shorts: shelfItems.every((i) => i.kind === 'short'),
          items: shelfItems,
        });
      },
    );
    return { items, shelves };
  };

  /** Related videos and playlist entries from a watch page (ytInitialData or /next). */
  const extractWatch = (data) => {
    const results = data?.contents?.twoColumnWatchNextResults;
    const continuation = data?.onResponseReceivedEndpoints;
    const playlist = results?.playlist?.playlist;
    return {
      videoId: data?.currentVideoEndpoint?.watchEndpoint?.videoId || null,
      related: extractItems(results?.secondaryResults || continuation || {}).filter(
        (i) => i.kind !== 'channel',
      ),
      playlist: playlist
        ? {
            title: text(playlist.title),
            id: playlist.playlistId,
            items: extractItems(playlist.contents || []),
          }
        : null,
      isContinuation: !results && !!continuation,
    };
  };

  // ── Whole pages (channels, playlists, feeds, search, hubs) ─────────────
  const metaRowsText = (vm) =>
    (vm?.contentMetadataViewModel?.metadataRows || [])
      .flatMap((row) => (row.metadataParts || []).map((p) => text(p.text)).filter(Boolean))
      .join(' · ');

  const extractHeader = (data) => {
    const h = data?.header || {};
    const vm = find(h, (v, k) => k === 'pageHeaderViewModel');
    const c4 = h.c4TabbedHeaderRenderer;
    const pl = h.playlistHeaderRenderer;
    const meta =
      data?.metadata?.channelMetadataRenderer || data?.metadata?.playlistMetadataRenderer;
    const header = {
      title: '',
      subtitle: '',
      description: '',
      avatar: '',
      banner: '',
      hero: '',
    };
    if (vm) {
      header.title = text(vm.title?.dynamicTextViewModel?.text) || text(vm.title);
      header.subtitle = metaRowsText(vm.metadata);
      header.description = text(vm.description?.descriptionPreviewViewModel?.description);
      header.avatar = bestImage(find(vm.image, (v, k) => k === 'sources' && Array.isArray(v)));
      header.banner = bestImage(vm.banner?.imageBannerViewModel?.image);
      header.hero = bestImage(vm.heroImage?.contentPreviewImageViewModel?.image);
    } else if (c4) {
      header.title = text(c4.title);
      header.subtitle = [
        text(c4.channelHandleText),
        text(c4.subscriberCountText),
        text(c4.videosCountText),
      ]
        .filter(Boolean)
        .join(' · ');
      header.avatar = bestImage(c4.avatar);
      header.banner = bestImage(c4.banner);
    } else if (pl) {
      header.title = text(pl.title);
      header.subtitle = [text(pl.ownerText), text(pl.numVideosText), text(pl.viewCountText)]
        .filter(Boolean)
        .join(' · ');
      header.description = text(pl.descriptionText);
    } else {
      const titled = find(h, (v, k) => k === 'title' && text(v));
      header.title = text(titled);
    }
    header.channelId = data?.metadata?.channelMetadataRenderer?.externalId || null;
    if (!header.title && meta) header.title = meta.title || '';
    if (meta?.description && meta.description.length > header.description.length) {
      header.description = meta.description;
    }
    if (!header.avatar && meta?.avatar) header.avatar = bestImage(meta.avatar);
    return header;
  };

  const extractTabs = (data) =>
    (data?.contents?.twoColumnBrowseResultsRenderer?.tabs || [])
      .map((t) => t.tabRenderer)
      .filter((t) => t && t.title)
      .map((t) => ({
        title: t.title,
        selected: !!t.selected,
        url: t.endpoint?.commandMetadata?.webCommandMetadata?.url || null,
        endpoint: t.endpoint || null,
      }));

  const sectionTitle = (header) => {
    if (!header) return '';
    const titled = find(header, (v, k) => k === 'title' && text(v));
    return text(titled);
  };
  const hasShelf = (node) => !!find(node, (v, k) => SHELVES.has(k));

  /**
   * Splits a page's contents into ordered sections. Titled shelves become rows; titled item
   * sections (e.g. history days) and loose items become grids.
   */
  const extractSections = (root) => {
    const sections = [];
    let loose = null;
    const flush = () => {
      if (loose?.items.length) sections.push(loose);
      loose = null;
    };
    const addLoose = (item) => {
      if (!loose) loose = { title: '', layout: 'grid', items: [] };
      if (!loose.items.some((i) => i.id === item.id && i.kind === item.kind))
        loose.items.push(item);
    };
    const visit = (node, depth = 0) => {
      if (!node || typeof node !== 'object' || depth > 60) return;
      if (Array.isArray(node)) return node.forEach((n) => visit(n, depth + 1));
      for (const [key, value] of Object.entries(node)) {
        if (SKIP_KEYS.has(key) || key === 'header' || key === 'engagementPanels') continue;
        if (SHELVES.has(key)) {
          flush();
          const items = extractItems(value.contents || value.content || value.items || value);
          if (items.length) {
            const shorts = items.every((i) => i.kind === 'short');
            sections.push({
              title: text(value.title) || (shorts ? 'Shorts' : ''),
              layout: 'row',
              items,
            });
          }
        } else if (key === 'itemSectionRenderer') {
          const title = sectionTitle(value.header);
          if (title && !hasShelf(value.contents)) {
            flush();
            const items = extractItems(value.contents || []);
            if (items.length) sections.push({ title, layout: 'grid', items });
          } else {
            visit(value.contents, depth + 1);
          }
        } else if (
          /(List|Grid|Carousel)Renderer$/.test(key) &&
          value?.header &&
          sectionTitle(value.header) &&
          !hasShelf(value.items || value.cards || value.contents)
        ) {
          // Titled lists (hub pages, channel grids) read as shelves.
          flush();
          const items = extractItems(value.items || value.cards || value.contents || []);
          if (items.length)
            sections.push({ title: sectionTitle(value.header), layout: 'row', items });
        } else if (key === 'richListHeaderRenderer') {
          // Hub pages title the items that follow with a separate header renderer.
          flush();
          loose = { title: text(value.title), layout: 'grid', items: [] };
        } else if (key === 'channelVideoPlayerRenderer') {
          flush();
          const item = fromVideoRenderer(value);
          if (item?.title) sections.push({ title: '', layout: 'featured', items: [item] });
        } else if (ADAPTERS[key]) {
          const item = ADAPTERS[key](value);
          if (item && item.title) addLoose(item);
        } else if (value && typeof value === 'object') {
          visit(value, depth + 1);
        }
      }
    };
    visit(root);
    flush();
    return sections;
  };

  const pageKind = (url) => {
    const u = new URL(url, 'https://www.youtube.com');
    const p = u.pathname;
    if (/^\/(@|channel\/|c\/|user\/)/.test(p)) return 'channel';
    if (p === '/playlist') return 'playlist';
    if (p === '/results') return 'search';
    if (p === '/feed/history') return 'history';
    if (p === '/feed/subscriptions') return 'subscriptions';
    if (p === '/feed/you' || p === '/feed/library') return 'library';
    if (p === '/feed/playlists') return 'playlists';
    if (p === '/feed/channels') return 'channels';
    if (p.startsWith('/hashtag/')) return 'hashtag';
    return 'hub';
  };

  /** Header, tabs and sections for any browse / search page. */
  const extractPage = (data, url) => {
    const contents =
      data?.contents?.twoColumnSearchResultsRenderer?.primaryContents ||
      data?.contents?.twoColumnBrowseResultsRenderer?.tabs?.find((t) => t.tabRenderer?.selected)
        ?.tabRenderer?.content ||
      data?.contents ||
      data?.onResponseReceivedActions;
    const kind = pageKind(url);
    const header = extractHeader(data);
    if (kind === 'search') {
      header.title = new URL(url, 'https://www.youtube.com').searchParams.get('search_query') || '';
    }
    return { kind, header, tabs: extractTabs(data), sections: extractSections(contents) };
  };

  /** Pulls `ytInitialData` out of a youtube.com HTML document. */
  const parseInitialData = (html) => {
    const markers = ['var ytInitialData = ', 'window["ytInitialData"] = ', 'ytInitialData = '];
    for (const marker of markers) {
      const start = html.indexOf(marker);
      if (start === -1) continue;
      const from = start + marker.length;
      const end = html.indexOf(';</script>', from);
      if (end === -1) continue;
      let raw = html.slice(from, end).trim();
      if (raw.startsWith("'")) {
        // Some variants ship the JSON as an escaped JS string literal.
        raw = raw
          .slice(1, -1)
          .replace(/\\x([0-9a-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
      }
      try {
        return JSON.parse(raw);
      } catch {
        /* try the next marker */
      }
    }
    return null;
  };

  const thumbUrl = (id, quality = 'hqdefault') => `${THUMB_HOST}${id}/${quality}.jpg`;

  /**
   * Parses a player storyboard spec ("url|w#h#count#cols#rows#intervalMs#name#sigh|…") into
   * levels of sprite sheets used for scrubbing previews. Highest resolution last.
   */
  const parseStoryboard = (spec) => {
    if (typeof spec !== 'string' || !spec.includes('|')) return null;
    const [base, ...rawLevels] = spec.split('|');
    const levels = rawLevels
      .map((raw, index) => {
        const [w, h, count, cols, rows, interval, name, sigh] = raw.split('#');
        const level = {
          index,
          width: Number(w),
          height: Number(h),
          count: Number(count),
          cols: Number(cols),
          rows: Number(rows),
          interval: Number(interval),
          name,
          sigh,
        };
        return level.width && level.count && level.cols && level.rows ? level : null;
      })
      .filter(Boolean);
    return levels.length ? { base, levels } : null;
  };

  /** Sprite URL and offsets of the preview frame for time `t` (seconds). */
  const storyboardFrame = (board, t, duration, maxWidth = 320) => {
    if (!board) return null;
    const usable = board.levels.filter((l) => l.width <= maxWidth);
    const level = (usable.length ? usable : board.levels).at(-1);
    const frame = Math.max(
      0,
      Math.min(
        level.count - 1,
        level.interval > 0
          ? Math.floor((t * 1000) / level.interval)
          : Math.floor((t / Math.max(1, duration)) * level.count),
      ),
    );
    const perSheet = level.cols * level.rows;
    const sheet = Math.floor(frame / perSheet);
    const cell = frame % perSheet;
    let url = board.base
      .replace('$L', String(level.index))
      .replace('$N', level.name.replace('$M', String(sheet)));
    if (level.sigh) url += `${url.includes('?') ? '&' : '?'}sigh=${encodeURIComponent(level.sigh)}`;
    return {
      url,
      x: (cell % level.cols) * level.width,
      y: Math.floor(cell / level.cols) * level.height,
      width: level.width,
      height: level.height,
      sheetWidth: level.cols * level.width,
      sheetHeight: level.rows * level.height,
    };
  };

  return {
    text,
    bestImage,
    parseDuration,
    extractItems,
    extractFeed,
    extractWatch,
    extractPage,
    pageKind,
    parseInitialData,
    thumbUrl,
    parseStoryboard,
    storyboardFrame,
  };
});


/* === content/store.js === */
/**
 * GlassTube store: accumulates the page data relayed by the bridge into the home feed and the
 * current watch page's related videos / playlist, and notifies subscribers when either changes.
 */
(() => {
  const GT = globalThis.GlassTube;
  const { extractFeed, extractWatch } = GT.data;

  const state = {
    home: { items: [], shelves: [], at: 0 },
    watch: { videoId: null, related: [], playlist: null, at: 0 },
    page: { url: null, data: null, at: 0 },
  };
  const listeners = { home: new Set(), watch: new Set(), page: new Set() };
  const emit = (key) => listeners[key].forEach((fn) => fn(state[key]));

  const keyOf = (i) => `${i.kind === 'short' ? 's' : 'v'}:${i.id}`;
  const mergeItems = (into, add) => {
    const seen = new Set(into.map(keyOf));
    return into.concat(add.filter((i) => !seen.has(keyOf(i)) && seen.add(keyOf(i))));
  };

  const setHome = (feed, append) => {
    const h = state.home;
    if (!append) {
      state.home = { items: feed.items, shelves: feed.shelves, at: Date.now() };
    } else {
      h.items = mergeItems(h.items, feed.items);
      h.shelves = h.shelves.concat(feed.shelves);
      h.at = Date.now();
    }
    emit('home');
  };

  const setWatch = (watch) => {
    if (watch.isContinuation) {
      state.watch.related = mergeItems(state.watch.related, watch.related);
    } else {
      state.watch = {
        videoId: watch.videoId,
        related: watch.related,
        playlist: watch.playlist,
        at: Date.now(),
      };
    }
    emit('watch');
  };

  const setPage = (url, data) => {
    state.page = { url, data, at: Date.now() };
    emit('page');
  };

  GT.onPageData(({ endpoint, request, data, url }) => {
    if (!data) return;
    const route = GT.route(new URL(url));
    if (endpoint === 'initial' || endpoint === 'navigate') {
      if (route === 'home') setHome(extractFeed(data), false);
      else if (route === 'watch') setWatch(extractWatch(data));
      else if (route !== 'shorts') setPage(url, data);
    } else if (endpoint === 'browse') {
      if (request.browseId === 'FEwhat_to_watch') setHome(extractFeed(data), false);
      else if (request.continuation && route === 'home') setHome(extractFeed(data), true);
    } else if (endpoint === 'next') {
      if (request.continuation && route !== 'watch') return;
      setWatch(extractWatch(data));
    }
  });

  GT.store = {
    get home() {
      return state.home;
    },
    get watch() {
      return state.watch;
    },
    get page() {
      return state.page;
    },
    /** Re-reads the current browse / search page from YouTube (it grows as more loads). */
    syncPage: async () => {
      const data = await GT.bridge('getPageData');
      if (data) setPage(location.href, data);
      return !!data;
    },
    subscribe: (key, fn) => {
      listeners[key].add(fn);
      return () => listeners[key].delete(fn);
    },
    /** Ask the bridge to re-send anything captured before we were listening. */
    replay: () => GT.bridge('replay'),
    /** Re-reads YouTube's home grid (it grows as the hidden native feed pages in). */
    syncHomeGrid: async () => {
      const grid = await GT.bridge('getHomeGrid');
      if (!grid) return false;
      const feed = extractFeed(grid);
      const before = state.home.items.length;
      if (feed.items.length > before) setHome({ items: feed.items, shelves: feed.shelves }, false);
      return state.home.items.length > before;
    },
    /** Re-reads the related list (it grows as YouTube loads more). */
    syncRelated: async () => {
      const related = await GT.bridge('getRelated');
      if (!related) return;
      const items = extractWatch({ onResponseReceivedEndpoints: related }).related;
      if (items.length > state.watch.related.length) {
        state.watch.related = items;
        emit('watch');
      }
    },
  };
})();


/* === content/ui.js === */
/**
 * GlassTube UI kit: tvOS-style cards, shelves (rows), the floating sidebar, the parallax
 * "focus" tilt and a remote-style spatial focus engine for arrow-key navigation.
 */
(() => {
  const GT = globalThis.GlassTube;
  const { h, svg } = GT;

  // ── Images ───────────────────────────────────────────────────────────────
  /** <img> that walks a list of candidate URLs until one loads with real content. */
  const img = (sources, { cls = '', eager = false, minWidth = 121 } = {}) => {
    const list = sources.filter(Boolean);
    const el = h('img', {
      class: cls,
      alt: '',
      decoding: 'async',
      loading: eager ? 'eager' : 'lazy',
      referrerpolicy: 'no-referrer',
    });
    let i = 0;
    const next = () => {
      if (i < list.length) el.src = list[i++];
      else el.classList.add('gt-img-missing');
    };
    el.addEventListener('error', next);
    // YouTube answers a missing maxres thumbnail with a 120×90 grey placeholder.
    el.addEventListener('load', () => {
      if (el.naturalWidth && el.naturalWidth < minWidth && i < list.length) next();
      else el.classList.add('gt-img-ready');
    });
    next();
    return el;
  };

  const thumbSources = (item, hero = false) => {
    if (item.kind === 'channel') return [item.avatar];
    const t = GT.data.thumbUrl;
    if (item.kind === 'short') return [item.thumb, t(item.id, 'oar2'), t(item.id, 'hqdefault')];
    return hero
      ? [t(item.id, 'maxresdefault'), item.thumb, t(item.id, 'hqdefault')]
      : [item.thumb, t(item.id, 'hqdefault')];
  };

  const metaLine = (item) =>
    [item.kind === 'short' ? null : item.channel, item.views, item.age].filter(Boolean).join(' · ');

  // ── Cards ───────────────────────────────────────────────────────────────
  const variantOf = (item) =>
    ({ short: 'short', channel: 'channel', playlist: 'playlist' })[item.kind] || 'standard';

  const card = (item, { variant = variantOf(item) } = {}) => {
    const art = h(
      'div.gt-card-art',
      img(thumbSources(item)),
      item.kind === 'live' && h('span.gt-badge.gt-badge-live', 'LIVE'),
      item.duration &&
        h('span.gt-badge', item.kind === 'playlist' && svg('playlist'), item.duration),
      item.progress > 0 &&
        h('div.gt-progress', h('i', { style: { width: `${Math.min(100, item.progress)}%` } })),
      h('div.gt-glare'),
    );
    const el = h(
      'a.gt-card.gt-focusable',
      {
        href: new URL(item.url || `/watch?v=${item.id}`, location.origin).href,
        dataset: { id: item.id, variant },
        title: item.title,
      },
      art,
      h(
        'div.gt-card-info',
        h('div.gt-card-title', item.title),
        h(
          'div.gt-card-sub',
          variant === 'channel' || variant === 'playlist'
            ? [item.channel, variant === 'channel' ? item.views : ''].filter(Boolean).join(' · ')
            : metaLine(item),
        ),
      ),
    );
    el.classList.add(`gt-card-${variant}`);
    if (item.selected) el.classList.add('gt-card-current');
    const meta = item.endpoint
      ? { endpoint: item.endpoint }
      : item.channelId
        ? { channelId: item.channelId }
        : undefined;
    return GT.linkify(el, meta);
  };

  // ── Rows ────────────────────────────────────────────────────────────────
  const scrollTrack = (track, dir) => {
    track.scrollBy({ left: dir * track.clientWidth * 0.82, behavior: 'smooth' });
  };

  const updateArrows = (row) => {
    const track = row.querySelector('.gt-row-track');
    const max = track.scrollWidth - track.clientWidth - 4;
    row.classList.toggle('gt-can-prev', track.scrollLeft > 4);
    row.classList.toggle('gt-can-next', track.scrollLeft < max);
  };

  /** A titled, horizontally scrolling shelf. */
  /** The card shape shared by every item in a list (for row / grid sizing), else 'standard'. */
  const listVariant = (items) => {
    const kinds = new Set(items.map(variantOf));
    return kinds.size === 1 ? [...kinds][0] : 'standard';
  };

  const row = ({ key, title, items, variant = listVariant(items), href, subtitle }) => {
    const track = h('div.gt-row-track', { role: 'list' });
    const el = h(
      'section.gt-row',
      { dataset: { key, variant: variant || 'standard' } },
      h(
        'header.gt-row-head',
        href
          ? GT.linkify(
              h(
                'a.gt-row-title.gt-focusable',
                { href },
                title,
                svg('chevronRight', 'gt-icon gt-chev'),
              ),
            )
          : h('h2.gt-row-title', title),
        subtitle && h('span.gt-row-subtitle', subtitle),
      ),
      h(
        'div.gt-row-viewport',
        h(
          'button.gt-row-nav.gt-prev',
          {
            type: 'button',
            'aria-label': 'Scroll left',
            tabindex: '-1',
            onclick: () => scrollTrack(track, -1),
          },
          svg('chevronLeft'),
        ),
        track,
        h(
          'button.gt-row-nav.gt-next',
          {
            type: 'button',
            'aria-label': 'Scroll right',
            tabindex: '-1',
            onclick: () => scrollTrack(track, 1),
          },
          svg('chevronRight'),
        ),
      ),
    );
    track.addEventListener('scroll', () => updateArrows(el), { passive: true });
    setRowItems(el, items, variant);
    return el;
  };

  /** Updates a row in place: appends when the new list extends the old one, else rebuilds. */
  const setRowItems = (rowEl, items, variant) => {
    const track = rowEl.querySelector('.gt-row-track');
    const current = [...track.children].map((c) => c.dataset.id);
    const next = items.map((i) => i.id);
    const isPrefix = current.length && current.every((id, i) => next[i] === id);
    if (isPrefix && current.length === next.length) return;
    const opts = variant === 'channel' ? { variant } : undefined;
    if (isPrefix) {
      items.slice(current.length).forEach((i) => track.append(card(i, opts)));
    } else {
      track.replaceChildren(...items.map((i) => card(i, opts)));
    }
    requestAnimationFrame(() => updateArrows(rowEl));
  };

  // ── Grids and episode lists ─────────────────────────────────────────────
  const appendOrReplace = (container, items, make) => {
    const current = [...container.children].map((c) => c.dataset.id);
    const next = items.map((i) => i.id);
    const isPrefix = current.length && current.every((id, i) => next[i] === id);
    if (isPrefix && current.length === next.length) return;
    if (isPrefix)
      items.slice(current.length).forEach((i, n) => container.append(make(i, current.length + n)));
    else container.replaceChildren(...items.map((i, n) => make(i, n)));
  };

  /** A titled, wrapping tvOS grid ("Library" style). */
  const grid = ({ key, title, items, subtitle }) => {
    const body = h('div.gt-grid', { dataset: { variant: listVariant(items) } });
    const el = h(
      'section.gt-grid-section',
      { dataset: { key } },
      title &&
        h(
          'header.gt-row-head',
          h('h2.gt-row-title', title),
          subtitle && h('span.gt-row-subtitle', subtitle),
        ),
      body,
    );
    appendOrReplace(body, items, (i) => card(i));
    return el;
  };
  const setGridItems = (el, items) => {
    const body = el.querySelector('.gt-grid');
    body.dataset.variant = listVariant(items);
    appendOrReplace(body, items, (i) => card(i));
  };

  /** A numbered episode row, as in the TV app's season lists (playlists). */
  const episode = (item, index) =>
    GT.linkify(
      h(
        'a.gt-episode.gt-focusable',
        {
          href: new URL(item.url || `/watch?v=${item.id}`, location.origin).href,
          dataset: { id: item.id },
        },
        h('span.gt-ep-index', String(index + 1)),
        h(
          'div.gt-card-art',
          img(thumbSources(item)),
          item.duration && h('span.gt-badge', item.duration),
          item.progress > 0 &&
            h('div.gt-progress', h('i', { style: { width: `${Math.min(100, item.progress)}%` } })),
          h('div.gt-glare'),
        ),
        h('div.gt-ep-info', h('div.gt-ep-title', item.title), h('div.gt-card-sub', metaLine(item))),
      ),
    );

  const episodes = ({ key, items }) => {
    const body = h('div.gt-episodes');
    const el = h('section.gt-episode-section', { dataset: { key } }, body);
    appendOrReplace(body, items, episode);
    return el;
  };
  const setEpisodeItems = (el, items) =>
    appendOrReplace(el.querySelector('.gt-episodes'), items, episode);

  // ── Sidebar ─────────────────────────────────────────────────────────────
  const NAV = [
    { id: 'search', label: 'Search', icon: 'search', action: () => GT.search?.open() },
    { id: 'home', label: 'Home', icon: 'home', href: '/' },
    { id: 'subs', label: 'Subscriptions', icon: 'subs', href: '/feed/subscriptions' },
    { id: 'shorts', label: 'Shorts', icon: 'shorts', href: '/shorts' },
    { sep: true },
    { id: 'you', label: 'You', icon: 'person', href: '/feed/you' },
    { id: 'history', label: 'History', icon: 'history', href: '/feed/history' },
    { id: 'later', label: 'Watch Later', icon: 'later', href: '/playlist?list=WL' },
  ];

  const sidebar = ({ current = 'home', extra = [] } = {}) =>
    h(
      'nav.gt-sidebar',
      { 'aria-label': 'GlassTube' },
      [...NAV, ...extra].map((item) => {
        if (item.sep) return h('div.gt-sidebar-sep');
        const content = [svg(item.icon), h('span', item.label)];
        const attrs = { 'aria-current': item.id === current ? 'page' : null, title: item.label };
        if (item.href) {
          return GT.linkify(
            h('a.gt-side-item.gt-focusable', { href: item.href, ...attrs }, content),
          );
        }
        return h(
          'button.gt-side-item.gt-focusable',
          { type: 'button', onclick: item.action, ...attrs },
          content,
        );
      }),
    );

  // ── Parallax focus tilt ─────────────────────────────────────────────────
  const enableTilt = (root) => {
    let active = null;
    const reset = (el) => {
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
      el.style.removeProperty('--gx');
      el.style.removeProperty('--gy');
    };
    const onMove = (e) => {
      if (!GT.settings.tilt) return;
      const el = e.target.closest?.('.gt-card');
      if (active && active !== el) reset(active);
      active = el;
      if (!el) return;
      const r = el.querySelector('.gt-card-art').getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
      el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
    };
    root.addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('pointerleave', () => active && reset(active));
  };

  // ── Spatial focus engine (arrow keys behave like a Siri Remote) ─────────
  const DIRS = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' };

  const groupOf = (el) => (el.closest('.gt-sidebar') ? 'side' : 'main');

  const findNext = (root, from, dir, lastMain) => {
    const fromGroup = groupOf(from);
    // The sidebar widens while focused, so geometry would skip the hero: jump back instead.
    if (fromGroup === 'side' && dir === 'right') {
      return lastMain?.isConnected ? lastMain : root.querySelector('.gt-hero .gt-focusable');
    }
    const a = from.getBoundingClientRect();
    const ax = a.left + a.width / 2;
    const ay = a.top + a.height / 2;
    let best = null;
    let bestScore = Infinity;
    for (const el of root.querySelectorAll('.gt-focusable')) {
      if (el === from || !el.offsetParent) continue;
      if ((dir === 'up' || dir === 'down') && groupOf(el) !== fromGroup) continue;
      const b = el.getBoundingClientRect();
      const bx = b.left + b.width / 2;
      const by = b.top + b.height / 2;
      let primary;
      let secondary;
      if (dir === 'right') {
        if (b.left < a.right - a.width * 0.5) continue;
        primary = bx - ax;
        secondary = Math.abs(by - ay) * 4;
      } else if (dir === 'left') {
        if (b.right > a.left + a.width * 0.5) continue;
        primary = ax - bx;
        secondary = Math.abs(by - ay) * 4;
      } else if (dir === 'down') {
        if (b.top < a.bottom - 8) continue;
        primary = by - ay;
        secondary = Math.abs(bx - ax) * 0.8;
      } else {
        if (b.bottom > a.top + 8) continue;
        primary = ay - by;
        secondary = Math.abs(bx - ax) * 0.8;
      }
      const score = primary + secondary;
      if (score < bestScore) {
        bestScore = score;
        best = el;
      }
    }
    return best;
  };

  // Only the most recently opened surface (home, search…) answers the arrow keys.
  const engines = [];

  const focusEngine = (root, { onFocus } = {}) => {
    let lastMain = null;
    const onKey = (e) => {
      if (engines[engines.length - 1] !== onKey) return;
      const dir = DIRS[e.key];
      if (!dir || GT.isTyping(e) || e.metaKey || e.ctrlKey || e.altKey) return;
      const current = root.contains(document.activeElement) ? document.activeElement : null;
      const target = current
        ? findNext(root, current, dir, lastMain)
        : root.querySelector('.gt-hero .gt-focusable') || root.querySelector('.gt-focusable');
      e.preventDefault();
      e.stopPropagation();
      root.classList.add('gt-kbd');
      if (!target) return;
      target.focus({ preventScroll: true });
      if (groupOf(target) === 'main') {
        lastMain = target;
        target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' });
      }
      onFocus?.(target);
    };
    const onPointer = () => root.classList.remove('gt-kbd');
    engines.push(onKey);
    document.addEventListener('keydown', onKey, true);
    root.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      engines.splice(engines.indexOf(onKey), 1);
      document.removeEventListener('keydown', onKey, true);
    };
  };

  GT.ui = {
    img,
    thumbSources,
    metaLine,
    card,
    row,
    setRowItems,
    grid,
    setGridItems,
    episodes,
    setEpisodeItems,
    sidebar,
    enableTilt,
    focusEngine,
  };
})();


/* === content/search.js === */
/**
 * GlassTube search: a full-screen, tvOS-style search surface. Results stream in as you type
 * (videos, channels and Shorts rows); Return opens YouTube's full results page.
 */
(() => {
  const GT = globalThis.GlassTube;
  const { h, svg } = GT;
  const RECENT_KEY = 'recentSearches';
  const MAX_RECENT = 12;

  let layer = null;
  let releaseFocus = null;
  let lastFocus = null;
  let controller = null;
  let debounce = 0;

  const getRecent = async () => {
    try {
      return (await chrome.storage.local.get({ [RECENT_KEY]: [] }))[RECENT_KEY];
    } catch {
      return [];
    }
  };
  const saveRecent = async (q) => {
    const list = (await getRecent()).filter((x) => x.toLowerCase() !== q.toLowerCase());
    list.unshift(q);
    try {
      await chrome.storage.local.set({ [RECENT_KEY]: list.slice(0, MAX_RECENT) });
    } catch {
      /* extension context may be gone after an update */
    }
  };

  const submit = (q) => {
    q = q.trim();
    if (!q) return;
    saveRecent(q);
    close();
    GT.navigate(`/results?search_query=${encodeURIComponent(q)}`);
  };

  const renderRecent = async () => {
    const box = layer?.querySelector('.gt-search-recent');
    if (!box) return;
    const list = await getRecent();
    box.hidden = !list.length;
    box.replaceChildren(
      h(
        'header.gt-row-head',
        h('h2.gt-row-title', 'Recent Searches'),
        h(
          'button.gt-link',
          {
            type: 'button',
            onclick: async () => {
              await chrome.storage.local.set({ [RECENT_KEY]: [] });
              renderRecent();
            },
          },
          'Clear',
        ),
      ),
      h(
        'div.gt-chips',
        list.map((q) =>
          h(
            'button.gt-chip.gt-focusable',
            {
              type: 'button',
              onclick: () => {
                const input = layer.querySelector('.gt-search-input');
                input.value = q;
                runQuery(q);
                input.focus();
              },
            },
            svg('history'),
            q,
          ),
        ),
      ),
    );
  };

  const runQuery = (q) => {
    clearTimeout(debounce);
    const results = layer.querySelector('.gt-search-results');
    const recent = layer.querySelector('.gt-search-recent');
    q = q.trim();
    if (q.length < 2) {
      results.replaceChildren();
      layer.classList.remove('gt-searching');
      recent.hidden = false;
      renderRecent();
      return;
    }
    debounce = setTimeout(async () => {
      controller?.abort();
      controller = new AbortController();
      layer.classList.add('gt-searching');
      try {
        const items = await GT.data.fetchItems(`/results?search_query=${encodeURIComponent(q)}`, {
          signal: controller.signal,
          ttl: 60_000,
        });
        if (!layer) return;
        recent.hidden = true;
        const videos = items.filter((i) => i.kind === 'video' || i.kind === 'live');
        const channels = items.filter((i) => i.kind === 'channel');
        const shorts = items.filter((i) => i.kind === 'short');
        const playlists = items.filter((i) => i.kind === 'playlist');
        results.replaceChildren(
          ...[
            videos.length && GT.ui.row({ key: 'videos', title: 'Top Results', items: videos }),
            channels.length &&
              GT.ui.row({
                key: 'channels',
                title: 'Channels',
                items: channels,
                variant: 'channel',
              }),
            shorts.length &&
              GT.ui.row({ key: 'shorts', title: 'Shorts', items: shorts, variant: 'short' }),
            playlists.length &&
              GT.ui.row({ key: 'playlists', title: 'Playlists', items: playlists }),
          ].filter(Boolean),
        );
        if (!items.length) {
          results.replaceChildren(h('p.gt-empty', `No results for “${q}”.`));
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          results.replaceChildren(h('p.gt-empty', 'Search is unavailable right now.'));
        }
      } finally {
        layer?.classList.remove('gt-searching');
      }
    }, 380);
  };

  const onKey = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  };

  const open = (initial = '') => {
    if (layer) return layer.querySelector('.gt-search-input').focus();
    lastFocus = document.activeElement;
    const input = h('input.gt-search-input', {
      type: 'search',
      placeholder: 'Search YouTube',
      autocomplete: 'off',
      spellcheck: 'false',
      'aria-label': 'Search YouTube',
    });
    input.value = initial;
    input.addEventListener('input', () => runQuery(input.value));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submit(input.value);
      else if (e.key === 'ArrowDown') {
        const first = layer.querySelector('.gt-search-body .gt-focusable');
        if (first) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    layer = h(
      'div#gt-search.gt-layer.gt-surface.gt-search',
      { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Search' },
      h(
        'div.gt-search-bar',
        h(
          'label.gt-search-field',
          svg('search'),
          input,
          h('span.gt-spinner', { 'aria-hidden': 'true' }),
        ),
        h(
          'button.gt-btn.gt-btn-round.gt-focusable',
          { type: 'button', 'aria-label': 'Close search', onclick: () => close() },
          svg('close'),
        ),
      ),
      h(
        'div.gt-search-body',
        h('section.gt-search-recent'),
        h('div.gt-search-results'),
        h('p.gt-search-hint', 'Press Return to see all results on YouTube · Esc to close'),
      ),
    );
    layer.addEventListener('keydown', onKey);
    document.body.append(layer);
    GT.ui.enableTilt(layer);
    releaseFocus = GT.ui.focusEngine(layer);
    requestAnimationFrame(() => layer?.classList.add('gt-open'));
    input.focus();
    renderRecent();
    if (initial) runQuery(initial);
  };

  const close = () => {
    if (!layer) return;
    controller?.abort();
    clearTimeout(debounce);
    releaseFocus?.();
    const el = layer;
    layer = null;
    el.classList.remove('gt-open');
    setTimeout(() => el.remove(), 250);
    lastFocus?.focus?.({ preventScroll: true });
  };

  GT.search = { open, close, isOpen: () => !!layer };
})();


/* === content/home.js === */
/**
 * GlassTube home: a full-screen, Apple TV-style layer over youtube.com/ — a rotating Top Shelf
 * hero followed by horizontally scrolling shelves. YouTube's own home keeps running
 * underneath (hidden) so its infinite feed can still be paged in as you scroll.
 */
(() => {
  const GT = globalThis.GlassTube;
  const { h, svg } = GT;
  const CLASSIC_KEY = 'glasstube:classic-home';
  const HERO_COUNT = 5;
  const HERO_INTERVAL = 9000;
  const CHUNK = 12;
  const MORE_TITLES = ['Recommended', 'More to Watch', 'Discover Something New', 'Picked for You'];
  const EXPLORE = [
    { key: 'music', title: 'Music', q: 'music' },
    { key: 'gaming', title: 'Gaming', q: 'gaming' },
    { key: 'news', title: 'News', q: 'news today' },
    { key: 'tech', title: 'Tech', q: 'tech review' },
    { key: 'trailers', title: 'Movie Trailers', q: 'official trailer' },
    { key: 'sports', title: 'Sports Highlights', q: 'sports highlights' },
    { key: 'podcasts', title: 'Podcasts', q: 'podcast full episode' },
    { key: 'learning', title: 'Learning', q: 'explained documentary' },
  ];

  let layer = null;
  let pill = null;
  let cleanup = [];
  let heroIds = '';
  let heroIndex = 0;
  let heroTimer = 0;
  let feedEmpty = false;
  let savedScroll = { at: 0, top: 0 };
  const lazy = { history: null, subs: null, later: null, explore: {} };

  const isClassic = () => {
    try {
      return sessionStorage.getItem(CLASSIC_KEY) === '1';
    } catch {
      return false;
    }
  };
  const setClassic = (on) => {
    try {
      if (on) sessionStorage.setItem(CLASSIC_KEY, '1');
      else sessionStorage.removeItem(CLASSIC_KEY);
    } catch {
      /* private mode */
    }
    teardown();
    build();
  };

  const isVideo = (i) => i.kind === 'video' || i.kind === 'live';

  // ── Row model ──────────────────────────────────────────────────────────
  const heroItems = () => {
    const pool = GT.store.home.items.filter((i) => i.kind === 'video');
    if (pool.length) return pool.slice(0, HERO_COUNT);
    // No personal feed: take the lead item from each Explore shelf for a varied Top Shelf.
    const explore = EXPLORE.map((x) => lazy.explore[x.key]?.[0]);
    const fallback = [...explore, ...(lazy.subs || [])].filter((i) => i?.kind === 'video');
    return fallback.slice(0, HERO_COUNT);
  };

  const sections = () => {
    const feed = GT.store.home;
    const videos = feed.items.filter(isVideo);
    const hero = new Set(heroItems().map((i) => i.id));
    const rest = videos.filter((i) => !hero.has(i.id));
    const out = [];
    const push = (s) => s.items.length && out.push(s);

    const resume = (lazy.history || []).filter((i) => i.progress > 2 && i.progress < 95);
    push({
      key: 'continue',
      title: 'Continue Watching',
      items: resume.slice(0, 20),
      href: '/feed/history',
    });
    push({ key: 'top', title: 'Top Picks for You', items: rest.slice(0, CHUNK) });
    push({
      key: 'subs',
      title: 'From Your Subscriptions',
      items: (lazy.subs || []).filter(isVideo).slice(0, 24),
      href: '/feed/subscriptions',
    });
    const shorts = [
      ...feed.shelves.filter((s) => s.shorts).flatMap((s) => s.items),
      ...feed.items.filter((i) => i.kind === 'short'),
    ];
    push({ key: 'shorts', title: 'Shorts', items: shorts, variant: 'short', href: '/shorts' });
    push({
      key: 'playlists',
      title: 'Mixes & Playlists',
      items: feed.items.filter((i) => i.kind === 'playlist'),
    });
    const live = videos.filter((i) => i.kind === 'live');
    if (live.length >= 3) push({ key: 'live', title: 'Live Now', items: live });
    feed.shelves
      .filter((s) => !s.shorts && s.title)
      .forEach((s, n) => push({ key: `shelf-${n}-${s.title}`, title: s.title, items: s.items }));
    push({
      key: 'later',
      title: 'Watch Later',
      items: (lazy.later || []).filter(isVideo).slice(0, 24),
      href: '/playlist?list=WL',
    });
    for (const x of EXPLORE) {
      const items = lazy.explore[x.key];
      if (items) push({ key: `x-${x.key}`, title: x.title, subtitle: 'Explore', items });
    }
    for (let n = 0, i = CHUNK; i < rest.length; n++, i += CHUNK) {
      push({
        key: `more-${n}`,
        title: MORE_TITLES[n % MORE_TITLES.length] + (n >= MORE_TITLES.length ? ` ${n + 1}` : ''),
        items: rest.slice(i, i + CHUNK),
      });
    }
    return out;
  };

  // ── Hero (Top Shelf) ────────────────────────────────────────────────────
  // Soft, dark gradients for the "Calm" Top Shelf — picked per video so slides still vary.
  const CALM = [
    ['#1b2a4a', '#3c3160', '#0f1a2e'],
    ['#12303a', '#1f5160', '#0b1d24'],
    ['#2a1f3d', '#553a5e', '#160f22'],
    ['#1c2e2a', '#35584a', '#0e1a17'],
    ['#2e2530', '#5a4150', '#18121a'],
    ['#1a2238', '#2e4b70', '#0d1322'],
  ];
  const calmColors = (item) => {
    let hash = 0;
    for (const ch of item.id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    const [a, b, c] = CALM[hash % CALM.length];
    return { '--gt-calm-a': a, '--gt-calm-b': b, '--gt-calm-c': c };
  };
  const isCalm = () => GT.settings.heroStyle === 'calm';

  const heroSlide = (item) => {
    const art = GT.ui.img(GT.ui.thumbSources(item, true), {
      cls: 'gt-hero-img',
      eager: true,
      minWidth: 400,
    });
    if (!isCalm()) return art;
    return h(
      'div.gt-hero-calm',
      { style: calmColors(item) },
      h('div.gt-hero-poster', art, h('div.gt-glare')),
    );
  };

  const renderHeroContent = () => {
    const items = heroItems();
    const item = items[heroIndex];
    const hero = layer?.querySelector('.gt-hero');
    if (!hero || !item) return;
    hero
      .querySelectorAll('.gt-hero-slide')
      .forEach((s, i) => s.classList.toggle('is-active', i === heroIndex));
    hero.querySelectorAll('.gt-hero-dot').forEach((d, i) => {
      d.classList.toggle('is-active', i === heroIndex);
      d.setAttribute('aria-current', i === heroIndex ? 'true' : 'false');
    });
    const ambient = layer.querySelector('.gt-ambient');
    ambient.replaceChildren(
      isCalm()
        ? h('div.gt-ambient-calm', { style: calmColors(item) })
        : GT.ui.img([GT.data.thumbUrl(item.id, 'mqdefault'), item.thumb]),
    );

    const watch = new URL(item.url || `/watch?v=${item.id}`, location.origin).href;
    const content = h(
      'div.gt-hero-content',
      h(
        'div.gt-hero-eyebrow',
        item.avatar && GT.ui.img([item.avatar], { cls: 'gt-avatar', minWidth: 1 }),
        h('span', item.channel || 'Top Pick'),
      ),
      h('h1.gt-hero-title', item.title),
      h(
        'div.gt-hero-meta',
        item.kind === 'live' && h('span.gt-badge.gt-badge-live', 'LIVE'),
        item.duration && h('span.gt-pill', item.duration),
        [item.views, item.age].filter(Boolean).join(' · '),
      ),
      h(
        'div.gt-hero-actions',
        GT.linkify(h('a.gt-btn.gt-btn-primary.gt-focusable', { href: watch }, svg('play'), 'Play')),
        item.channelUrl &&
          GT.linkify(
            h(
              'a.gt-btn.gt-focusable',
              { href: new URL(item.channelUrl, location.origin).href },
              svg('person'),
              'Channel',
            ),
            item.channelId ? { channelId: item.channelId } : undefined,
          ),
      ),
    );
    const old = hero.querySelector('.gt-hero-content');
    const hadFocus = old?.contains(document.activeElement);
    old ? old.replaceWith(content) : hero.append(content);
    if (hadFocus) content.querySelector('.gt-focusable')?.focus({ preventScroll: true });
  };

  const goHero = (i) => {
    const n = heroItems().length;
    if (!n) return;
    heroIndex = (i + n) % n;
    renderHeroContent();
    restartHeroTimer();
  };

  const restartHeroTimer = () => {
    clearInterval(heroTimer);
    const hero = layer?.querySelector('.gt-hero');
    if (!hero) return;
    hero.style.setProperty('--gt-hero-interval', `${HERO_INTERVAL}ms`);
    hero.classList.toggle('gt-rotating', GT.settings.heroRotate);
    if (!GT.settings.heroRotate) return;
    heroTimer = setInterval(() => {
      const paused =
        document.hidden ||
        hero.matches(':hover') ||
        hero.contains(document.activeElement) ||
        layer.scrollTop > hero.offsetHeight * 0.6 ||
        GT.search?.isOpen();
      if (!paused) goHero(heroIndex + 1);
    }, HERO_INTERVAL);
  };

  const renderHero = () => {
    const items = heroItems();
    const ids = items.map((i) => i.id).join() + `|${GT.settings.heroStyle}`;
    const hero = layer.querySelector('.gt-hero');
    hero.classList.toggle('gt-hero-calm-mode', isCalm());
    hero.classList.toggle('gt-hero-empty', !items.length);
    if (ids === heroIds) return;
    heroIds = ids;
    heroIndex = 0;
    hero
      .querySelector('.gt-hero-slides')
      .replaceChildren(...items.map((item) => h('div.gt-hero-slide', heroSlide(item))));
    hero.querySelector('.gt-hero-dots').replaceChildren(
      ...items.map((item, i) =>
        h(
          'button.gt-hero-dot',
          {
            type: 'button',
            'aria-label': `Show ${item.title}`,
            tabindex: '-1',
            onclick: () => goHero(i),
          },
          h('i'),
        ),
      ),
    );
    renderHeroContent();
    restartHeroTimer();
  };

  // ── Rows ────────────────────────────────────────────────────────────────
  const renderRows = () => {
    const container = layer.querySelector('.gt-rows');
    const existing = new Map(
      [...container.children].filter((c) => c.dataset.key).map((c) => [c.dataset.key, c]),
    );
    const wanted = sections().map((s) => {
      const el = existing.get(s.key);
      if (!el) return GT.ui.row(s);
      GT.ui.setRowItems(el, s.items, s.variant);
      return el;
    });
    const order = [...container.children].filter((c) => c.dataset.key);
    const same = order.length === wanted.length && order.every((el, i) => el === wanted[i]);
    if (!same) {
      const focused = document.activeElement;
      container.replaceChildren(...wanted);
      if (focused && container.contains(focused)) focused.focus({ preventScroll: true });
    }
    const note = layer.querySelector('.gt-empty-note');
    note.hidden = !(feedEmpty && !GT.store.home.items.length);
  };

  const render = () => {
    if (!layer) return;
    renderHero();
    renderRows();
  };

  // ── Data loading ────────────────────────────────────────────────────────
  const loadLazy = async (key, path, opts) => {
    if (lazy[key]) return;
    try {
      lazy[key] = await GT.data.fetchItems(path, opts);
    } catch {
      lazy[key] = [];
    }
    render();
  };

  const loadExplore = async (count) => {
    const targets = EXPLORE.slice(0, count).filter((x) => !lazy.explore[x.key]);
    await Promise.all(
      targets.map(async (x) => {
        try {
          const items = await GT.data.fetchItems(
            `/results?search_query=${encodeURIComponent(x.q)}&sp=EgIQAQ%253D%253D`,
          );
          lazy.explore[x.key] = items.filter((i) => i.kind === 'video').slice(0, 20);
        } catch {
          lazy.explore[x.key] = [];
        }
      }),
    );
    render();
  };

  let lastMore = 0;
  const requestMore = () => {
    // Nudge YouTube's hidden native feed so it fetches its next page (captured by the bridge).
    if (Date.now() - lastMore < 2500 || !GT.store.home.items.length) return;
    lastMore = Date.now();
    window.scrollTo(0, document.documentElement.scrollHeight);
    [1200, 3000, 6000].forEach((ms) => setTimeout(() => layer && GT.store.syncHomeGrid(), ms));
  };

  // ── Lifecycle ───────────────────────────────────────────────────────────
  const buildPill = () => {
    pill = h(
      'button.gt-return-pill.gt-glass',
      { type: 'button', onclick: () => setClassic(false) },
      h('img', { src: chrome.runtime.getURL('icons/icon32.png'), alt: '' }),
      'GlassTube Home',
    );
    document.body.append(pill);
  };

  const build = () => {
    if (isClassic()) return buildPill();
    document.documentElement.classList.add('gt-home-active');

    layer = h(
      'div#gt-home.gt-layer.gt-surface.gt-home',
      h('div.gt-ambient', { 'aria-hidden': 'true' }),
      GT.ui.sidebar({
        current: 'home',
        extra: [
          { sep: true },
          { id: 'classic', label: 'Classic Home', icon: 'grid', action: () => setClassic(true) },
        ],
      }),
      h(
        'section.gt-hero',
        { 'aria-label': 'Top Shelf' },
        h('div.gt-hero-slides'),
        h('div.gt-hero-scrim'),
        h('div.gt-hero-dots'),
      ),
      h(
        'div.gt-rows-wrap',
        h(
          'div.gt-empty-note.gt-glass',
          { hidden: true },
          h('strong', 'Your home feed is empty.'),
          ' Sign in or turn on watch history for personal picks — meanwhile, here’s what’s popular.',
          h('button.gt-link', { type: 'button', onclick: () => GT.search.open() }, 'Search'),
        ),
        h('div.gt-rows'),
      ),
      h('div.gt-sentinel'),
      h('footer.gt-home-foot', `GlassTube ${GT.VERSION}`),
    );
    document.body.append(layer);

    const unsub = GT.store.subscribe('home', render);
    const releaseFocus = GT.ui.focusEngine(layer);
    GT.ui.enableTilt(layer);

    const hero = layer.querySelector('.gt-hero');
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (!layer) return;
        const y = layer.scrollTop;
        const k = Math.min(1, y / hero.offsetHeight);
        hero.style.setProperty('--gt-hero-shift', `${(y * 0.35).toFixed(1)}px`);
        hero.style.setProperty('--gt-hero-fade', (1 - k * 0.9).toFixed(3));
        layer.classList.toggle('gt-scrolled', y > 40);
      });
    };
    layer.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver((entries) => entries[0].isIntersecting && requestMore(), {
      root: layer,
      rootMargin: '900px 0px',
    });
    io.observe(layer.querySelector('.gt-sentinel'));

    const onKey = (e) => {
      if (e.key === '/' && !GT.isTyping(e) && !GT.search.isOpen()) {
        e.preventDefault();
        e.stopPropagation();
        GT.search.open();
      }
    };
    document.addEventListener('keydown', onKey, true);

    cleanup = [
      unsub,
      releaseFocus,
      () => io.disconnect(),
      () => document.removeEventListener('keydown', onKey, true),
    ];

    render();
    if (!GT.store.home.items.length) GT.store.replay();
    GT.store.syncHomeGrid();
    if (savedScroll.at === GT.store.home.at && savedScroll.top) layer.scrollTop = savedScroll.top;

    loadLazy('history', '/feed/history', { ttl: 0 });
    loadLazy('subs', '/feed/subscriptions');
    loadLazy('later', '/playlist?list=WL');
    const emptyCheck = setTimeout(() => {
      feedEmpty = !GT.store.home.items.length;
      if (GT.settings.exploreRows || feedEmpty) loadExplore(feedEmpty ? EXPLORE.length : 3);
      render();
    }, 2500);
    cleanup.push(() => clearTimeout(emptyCheck));
  };

  const teardown = () => {
    clearInterval(heroTimer);
    cleanup.forEach((fn) => fn?.());
    cleanup = [];
    if (layer) savedScroll = { at: GT.store.home.at, top: layer.scrollTop };
    layer?.remove();
    pill?.remove();
    layer = pill = null;
    heroIds = '';
    document.documentElement.classList.remove('gt-home-active');
  };

  GT.register({
    name: 'home',
    active: (s, route) => s.home && route === 'home',
    mount: build,
    unmount: teardown,
    update: () => {
      if (!layer) return;
      renderHero(); // picks up a changed Top Shelf style
      restartHeroTimer();
    },
  });

  // Personal rows go stale when the user watches something; refresh them on return.
  GT.onNavigate((route) => {
    if (route !== 'home') lazy.history = null;
  });
})();


/* === content/controls.js === */
/**
 * GlassTube player controls: a tvOS-style glass control layer drawn over YouTube's player —
 * title, thick scrubber with storyboard previews, elapsed / remaining time and capsule buttons.
 * YouTube's own controls stay in the DOM (hidden) so captions, settings and ads keep working.
 */
(() => {
  const GT = globalThis.GlassTube;
  const { h, svg } = GT;
  const IDLE_MS = 2800;
  const RATES = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

  let ui = null;
  let cleanup = [];

  const player = () => document.getElementById('movie_player');
  const currentVideo = () =>
    GT.pip?.video?.() ||
    player()?.querySelector('video.html5-main-video') ||
    player()?.querySelector('video');
  const native = (sel) => player()?.querySelector(sel);
  const isShown = (el) => !!el && getComputedStyle(el).display !== 'none';

  const button = (icon, label, onclick, cls = '') =>
    h(
      `button.gt-cbtn${cls}`,
      { type: 'button', title: label, 'aria-label': label, onclick },
      svg(icon),
    );

  // ── State helpers ───────────────────────────────────────────────────────
  const setIcon = (btn, icon) => btn.replaceChildren(svg(icon));

  const flash = (icon) => {
    if (!ui || Date.now() - ui.lastInput > 900) return;
    const glyph = ui.glyph;
    glyph.replaceChildren(svg(icon));
    glyph.classList.remove('gt-flash');
    void glyph.offsetWidth;
    glyph.classList.add('gt-flash');
  };

  const show = (sticky = false) => {
    if (!ui) return;
    ui.player.classList.add('gt-ctl-visible');
    document.documentElement.classList.remove('gt-idle');
    clearTimeout(ui.idleTimer);
    if (sticky) return;
    ui.idleTimer = setTimeout(() => {
      const v = currentVideo();
      if (!ui || !v || v.paused || ui.dragging || ui.root.matches(':hover') || ui.menuOpen) return;
      ui.player.classList.remove('gt-ctl-visible');
      document.documentElement.classList.add('gt-idle');
    }, IDLE_MS);
  };

  const togglePlay = () => {
    const v = currentVideo();
    if (!v) return;
    ui.lastInput = Date.now();
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const skip = (delta) => {
    const v = currentVideo();
    if (!v) return;
    ui.lastInput = Date.now();
    const t = Math.max(0, Math.min((v.duration || Infinity) - 0.5, v.currentTime + delta));
    GT.bridge('seekTo', t);
    flash(delta < 0 ? 'back10' : 'fwd10');
  };

  // ── Scrubber ────────────────────────────────────────────────────────────
  const scrubTime = (clientX) => {
    const r = ui.track.getBoundingClientRect();
    const k = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    return { k, t: k * (currentVideo()?.duration || 0) };
  };

  const showPreview = (clientX) => {
    const { k, t } = scrubTime(clientX);
    const v = currentVideo();
    ui.scrub.style.setProperty('--gt-hover', k);
    ui.previewTime.textContent = GT.formatTime(t);
    const frame = GT.data.storyboardFrame(ui.board, t, v?.duration || 0, 320);
    const img = ui.previewImg;
    if (frame) {
      const scale = 256 / frame.width;
      img.hidden = false;
      img.style.width = `${frame.width * scale}px`;
      img.style.height = `${frame.height * scale}px`;
      img.style.backgroundImage = `url("${frame.url}")`;
      img.style.backgroundSize = `${frame.sheetWidth * scale}px ${frame.sheetHeight * scale}px`;
      img.style.backgroundPosition = `${-frame.x * scale}px ${-frame.y * scale}px`;
    } else {
      img.hidden = true;
    }
    const r = ui.track.getBoundingClientRect();
    const half = (frame ? 128 : 30) + 8;
    const x = Math.max(half, Math.min(r.width - half, k * r.width));
    ui.preview.style.transform = `translateX(${x}px) translateX(-50%)`;
  };

  const bindScrubber = () => {
    const { scrub } = ui;
    scrub.addEventListener('pointerenter', () => scrub.classList.add('gt-hovering'));
    scrub.addEventListener(
      'pointerleave',
      () => !ui.dragging && scrub.classList.remove('gt-hovering'),
    );
    scrub.addEventListener('pointermove', (e) => {
      showPreview(e.clientX);
      if (ui.dragging) paint(scrubTime(e.clientX).k);
    });
    scrub.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      scrub.setPointerCapture(e.pointerId);
      ui.dragging = true;
      scrub.classList.add('gt-dragging', 'gt-hovering');
      paint(scrubTime(e.clientX).k);
      showPreview(e.clientX);
    });
    const end = (e) => {
      if (!ui.dragging) return;
      ui.dragging = false;
      scrub.classList.remove('gt-dragging');
      if (!scrub.matches(':hover')) scrub.classList.remove('gt-hovering');
      GT.bridge('seekTo', scrubTime(e.clientX).t);
      show();
    };
    scrub.addEventListener('pointerup', end);
    scrub.addEventListener('pointercancel', end);
    scrub.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        skip(e.key === 'ArrowLeft' ? -10 : 10);
      }
    });
  };

  const paint = (k) => ui.scrub.style.setProperty('--gt-played', Math.max(0, Math.min(1, k)));

  // ── Menus ───────────────────────────────────────────────────────────────
  const closeMenu = () => {
    ui?.menu?.remove();
    if (ui) {
      ui.menu = null;
      ui.menuOpen = false;
    }
  };

  const openSpeedMenu = async (anchor) => {
    if (ui.menuOpen) return closeMenu();
    const current = (await GT.bridge('getPlaybackRate')) || currentVideo()?.playbackRate || 1;
    const menu = h(
      'div.gt-menu',
      { role: 'menu' },
      h('div.gt-menu-title', 'Playback Speed'),
      RATES.map((r) =>
        h(
          'button.gt-menu-item',
          {
            type: 'button',
            role: 'menuitemradio',
            'aria-checked': String(r === current),
            onclick: () => {
              GT.bridge('setPlaybackRate', r);
              closeMenu();
            },
          },
          r === 1 ? 'Normal' : `${r}×`,
        ),
      ),
    );
    const pr = ui.root.getBoundingClientRect();
    const ar = anchor.getBoundingClientRect();
    menu.style.right = `${pr.right - ar.right}px`;
    menu.style.bottom = `${pr.bottom - ar.top + 12}px`;
    ui.root.append(menu);
    ui.menu = menu;
    ui.menuOpen = true;
    show(true);
  };

  // ── Rendering ───────────────────────────────────────────────────────────
  const refreshMeta = () => {
    const md = navigator.mediaSession?.metadata;
    const title =
      document.querySelector('ytd-watch-metadata #title h1')?.textContent?.trim() ||
      md?.title ||
      '';
    const channel =
      document.querySelector('ytd-watch-metadata #owner ytd-channel-name a')?.textContent?.trim() ||
      md?.artist ||
      '';
    if (ui.title.textContent !== title) ui.title.textContent = title;
    if (ui.channel.textContent !== channel) ui.channel.textContent = channel;
  };

  const refresh = () => {
    const v = currentVideo();
    if (!ui || !v) return;
    const d = v.duration;
    const live = ui.live || !Number.isFinite(d);
    ui.root.classList.toggle('gt-live', live);
    if (!ui.dragging && Number.isFinite(d) && d > 0) paint(v.currentTime / d);
    if (v.buffered.length && Number.isFinite(d) && d > 0) {
      ui.scrub.style.setProperty('--gt-buffered', v.buffered.end(v.buffered.length - 1) / d);
    }
    ui.elapsed.textContent = GT.formatTime(v.currentTime);
    ui.remaining.textContent = Number.isFinite(d) ? `−${GT.formatTime(d - v.currentTime)}` : '';
    setIcon(ui.playBtn, v.paused ? 'play' : 'pause');
    ui.playBtn.setAttribute('aria-label', v.paused ? 'Play' : 'Pause');
    ui.root.classList.toggle('gt-paused', v.paused);
    if (v.paused) show(true);
  };

  const refreshToggles = async () => {
    if (!ui) return;
    const cc = native('.ytp-subtitles-button');
    ui.ccBtn.hidden = !isShown(cc);
    ui.ccBtn.classList.toggle('gt-on', cc?.getAttribute('aria-pressed') === 'true');
    const fs = !!document.fullscreenElement;
    setIcon(ui.fsBtn, fs ? 'pipExit' : 'fullscreen');
    ui.fsBtn.setAttribute('aria-label', fs ? 'Exit full screen' : 'Full screen');
    const rate = currentVideo()?.playbackRate || 1;
    ui.speedLabel.textContent = rate === 1 ? '' : `${rate}×`;
    ui.pipBtn.hidden = !GT.settings.pip;
    ui.pipBtn.classList.toggle('gt-on', !!GT.pip?.isOpen?.());
    const muted = await GT.bridge('isMuted');
    const vol = await GT.bridge('getVolume');
    if (!ui) return;
    setIcon(ui.volBtn, muted || vol === 0 ? 'mute' : 'volume');
    if (typeof vol === 'number' && document.activeElement !== ui.volSlider) {
      ui.volSlider.value = muted ? 0 : vol;
      ui.volSlider.style.setProperty('--gt-vol', (muted ? 0 : vol) / 100);
    }
  };

  const onVideoChange = async () => {
    ui.board = null;
    ui.live = false;
    const [sb, info] = await Promise.all([GT.bridge('getStoryboard'), GT.bridge('getVideoData')]);
    if (!ui) return;
    ui.board = GT.data.parseStoryboard(sb?.spec);
    ui.live = !!info?.isLive;
    refreshMeta();
    refresh();
  };

  const attachVideo = (v) => {
    if (!v || ui.video === v) return;
    ui.detachVideo?.();
    ui.video = v;
    const on = {
      timeupdate: refresh,
      progress: refresh,
      durationchange: refresh,
      play: () => {
        refresh();
        flash('play');
        show();
      },
      pause: () => {
        refresh();
        flash('pause');
      },
      loadedmetadata: onVideoChange,
      volumechange: refreshToggles,
      ratechange: refreshToggles,
    };
    Object.entries(on).forEach(([ev, fn]) => v.addEventListener(ev, fn));
    ui.detachVideo = () => Object.entries(on).forEach(([ev, fn]) => v.removeEventListener(ev, fn));
    onVideoChange();
  };

  const build = (p) => {
    const stop = (e) => e.stopPropagation();
    const title = h('h2.gt-ctl-title');
    const channel = h('div.gt-ctl-channel');
    const playBtn = button('pause', 'Pause', () => togglePlay(), '.gt-cbtn-play');
    const volSlider = h('input.gt-vol', {
      type: 'range',
      min: '0',
      max: '100',
      step: '1',
      'aria-label': 'Volume',
    });
    volSlider.addEventListener('input', () => {
      volSlider.style.setProperty('--gt-vol', volSlider.value / 100);
      GT.bridge('setVolume', Number(volSlider.value));
    });
    const volBtn = button('volume', 'Mute', async () => {
      (await GT.bridge('isMuted')) ? GT.bridge('unMute') : GT.bridge('mute');
      setTimeout(refreshToggles, 60);
    });
    const ccBtn = button('captions', 'Subtitles', () => {
      native('.ytp-subtitles-button')?.click();
      setTimeout(refreshToggles, 60);
    });
    const speedLabel = h('span.gt-cbtn-label');
    const speedBtn = button('speed', 'Playback speed', (e) => openSpeedMenu(e.currentTarget));
    speedBtn.append(speedLabel);
    const gearBtn = button('gear', 'Settings', () => {
      closeMenu();
      native('.ytp-settings-button')?.click();
      show(true);
    });
    const pipBtn = button('pip', 'Picture in Picture', () => {
      if (GT.pip?.toggle) GT.pip.toggle();
      else
        currentVideo()
          ?.requestPictureInPicture?.()
          .catch(() => {});
    });
    const fsBtn = button('fullscreen', 'Full screen', () =>
      native('.ytp-fullscreen-button')?.click(),
    );
    const nextBtn = button('next', 'Next video', () => GT.bridge('nextVideo'));

    const previewImg = h('div.gt-preview-img', { hidden: true });
    const previewTime = h('span.gt-preview-time');
    const preview = h('div.gt-preview', previewImg, previewTime);
    const track = h(
      'div.gt-scrub-track',
      h('i.gt-buffered'),
      h('i.gt-played'),
      h('i.gt-hoverfill'),
    );
    const scrub = h(
      'div.gt-scrub',
      { role: 'slider', tabindex: '0', 'aria-label': 'Seek' },
      track,
      h('div.gt-knob'),
      preview,
    );
    const elapsed = h('span.gt-elapsed');
    const remaining = h('span.gt-remaining');
    const glyph = h('div.gt-glyph', { 'aria-hidden': 'true' });

    const bar = h(
      'div.gt-ctl-bar',
      h(
        'div.gt-ctl-head',
        h('div.gt-ctl-meta', channel, title),
        h(
          'div.gt-ctl-buttons',
          h(
            'div.gt-cgroup',
            button('back10', 'Back 10 seconds', () => skip(-10)),
            playBtn,
            button('fwd10', 'Forward 10 seconds', () => skip(10)),
            nextBtn,
          ),
          h('div.gt-cgroup.gt-cgroup-vol', volBtn, volSlider),
          h('div.gt-cgroup', ccBtn, speedBtn, gearBtn, pipBtn, fsBtn),
        ),
      ),
      scrub,
      h('div.gt-times', elapsed, h('span.gt-live-pill', svg('live'), 'LIVE'), remaining),
    );
    const root = h('div.gt-controls', glyph, h('div.gt-ctl-scrim'), bar);
    for (const ev of ['click', 'dblclick', 'pointerdown', 'mousedown', 'wheel']) {
      bar.addEventListener(ev, stop);
    }
    p.append(root);

    ui = {
      root,
      player: p,
      bar,
      glyph,
      title,
      channel,
      playBtn,
      volBtn,
      volSlider,
      ccBtn,
      speedBtn,
      speedLabel,
      gearBtn,
      pipBtn,
      fsBtn,
      scrub,
      track,
      preview,
      previewImg,
      previewTime,
      elapsed,
      remaining,
      lastInput: 0,
      board: null,
      live: false,
      dragging: false,
      menuOpen: false,
      idleTimer: 0,
    };
    bindScrubber();

    const onMove = () => show();
    const onLeave = () => {
      const v = currentVideo();
      if (v && !v.paused && !ui.dragging && !ui.menuOpen) {
        clearTimeout(ui.idleTimer);
        ui.idleTimer = setTimeout(() => ui?.player.classList.remove('gt-ctl-visible'), 600);
      }
    };
    const onKey = (e) => {
      if (GT.isTyping(e)) return;
      if (e.key === 'Escape' && ui.menuOpen) return closeMenu();
      ui.lastInput = Date.now();
      show();
    };
    const onDocClick = (e) => {
      if (ui?.menuOpen && !ui.menu.contains(e.target) && !ui.speedBtn.contains(e.target))
        closeMenu();
    };
    const onPlayerPointer = () => (ui.lastInput = Date.now());
    p.addEventListener('pointermove', onMove, { passive: true });
    p.addEventListener('pointerleave', onLeave);
    p.addEventListener('pointerdown', onPlayerPointer, true);
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('click', onDocClick, true);
    document.addEventListener('fullscreenchange', refreshToggles);

    const tick = setInterval(() => {
      if (!ui) return;
      attachVideo(currentVideo());
      refreshMeta();
      refreshToggles();
    }, 1000);

    cleanup = [
      () => p.removeEventListener('pointermove', onMove),
      () => p.removeEventListener('pointerleave', onLeave),
      () => p.removeEventListener('pointerdown', onPlayerPointer, true),
      () => document.removeEventListener('keydown', onKey, true),
      () => document.removeEventListener('click', onDocClick, true),
      () => document.removeEventListener('fullscreenchange', refreshToggles),
      () => clearInterval(tick),
    ];

    attachVideo(currentVideo());
    refreshToggles();
    show();
  };

  let mountToken = 0;
  const mount = async () => {
    const token = ++mountToken;
    document.documentElement.classList.add('gt-controls-on');
    const p = await GT.waitFor('#movie_player video');
    if (token !== mountToken || !p) return;
    build(player());
  };

  const unmount = () => {
    mountToken++;
    document.documentElement.classList.remove('gt-controls-on', 'gt-idle');
    if (!ui) return;
    clearTimeout(ui.idleTimer);
    ui.detachVideo?.();
    cleanup.forEach((fn) => fn());
    cleanup = [];
    closeMenu();
    ui.player.classList.remove('gt-ctl-visible');
    ui.root.remove();
    ui = null;
  };

  GT.register({
    name: 'controls',
    active: (s, route) => s.watch && s.controls && route === 'watch',
    mount,
    unmount,
    update: () => {
      if (!ui) return;
      if (!ui.root.isConnected) {
        unmount();
        mount();
      } else {
        onVideoChange();
        show();
      }
    },
  });

  GT.controls = { show, refresh: () => ui && refreshToggles() };
})();


/* === content/watch.js === */
/**
 * GlassTube watch page: a cinematic layout — the player fills the screen, and below it sit
 * the title and actions, a playlist shelf, an Up Next shelf, the description and a collapsible
 * glass comments panel. A floating glass pill gives quick access to Home and Search.
 */
(() => {
  const GT = globalThis.GlassTube;
  const { h, svg } = GT;
  const root = document.documentElement;

  let active = false;
  let weEnabledTheater = false;
  let nav = null;
  let shelf = null;
  let shortsShelf = null;
  let commentsToggle = null;
  let unsub = null;
  let keepAlive = 0;

  const flexy = () => document.querySelector('ytd-watch-flexy');
  const currentId = () => new URL(location.href).searchParams.get('v');

  const nudgeLayout = () => {
    // YouTube sizes the <video> on resize; let it re-measure after our layout change.
    [30, 250, 800].forEach((ms) => setTimeout(() => window.dispatchEvent(new Event('resize')), ms));
  };

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  let theaterBusy = false;
  /** Switches YouTube to theater mode (full-bleed player) once the player is ready. */
  const ensureTheater = async () => {
    if (theaterBusy) return;
    theaterBusy = true;
    try {
      await GT.waitFor('ytd-watch-flexy #movie_player video', { timeout: 20000 });
      for (let attempt = 0; attempt < 4 && active; attempt++) {
        const f = flexy();
        const btn = document.querySelector('#movie_player .ytp-size-button');
        const v = document.querySelector('#movie_player video');
        if (!f || document.fullscreenElement || f.hasAttribute('theater')) break;
        // The size button ignores clicks until the player has initialised.
        if (btn && v && v.readyState > 0) {
          btn.click();
          weEnabledTheater = true;
        }
        await sleep(900);
      }
      nudgeLayout();
    } finally {
      theaterBusy = false;
    }
  };

  /** Only hand theater mode back when the feature is switched off on the watch page itself. */
  const restoreTheater = () => {
    if (GT.route() !== 'watch') return;
    const f = flexy();
    if (weEnabledTheater && f?.hasAttribute('theater')) {
      document.querySelector('#movie_player .ytp-size-button')?.click();
    }
    weEnabledTheater = false;
  };

  // ── Up Next / playlist shelves ──────────────────────────────────────────
  const renderShelves = () => {
    if (!shelf) return;
    const w = GT.store.watch;
    const fresh = w.videoId === currentId() || !w.videoId;
    const rows = [];
    if (fresh && w.playlist?.items?.length) {
      rows.push({
        key: 'playlist',
        title: w.playlist.title || 'Playlist',
        subtitle: `${w.playlist.items.length} videos`,
        items: w.playlist.items,
      });
    }
    const related = fresh ? w.related.filter((i) => i.id !== currentId()) : [];
    const shorts = related.filter((i) => i.kind === 'short');
    const videos = related.filter((i) => i.kind !== 'short');
    if (videos.length) rows.push({ key: 'upnext', title: 'Up Next', items: videos });
    // Tall Shorts cards get their own shelf after the comments so Up Next stays compact.
    const fill = (container, list) => {
      const existing = new Map([...container.children].map((c) => [c.dataset.key, c]));
      container.replaceChildren(
        ...list.map((r) => {
          const el = existing.get(r.key);
          if (!el) return GT.ui.row(r);
          GT.ui.setRowItems(el, r.items);
          return el;
        }),
      );
    };
    fill(shelf, rows);
    fill(shortsShelf, shorts.length ? [{ key: 'shorts', title: 'Shorts', items: shorts }] : []);
    const current = shelf.querySelector('.gt-card-current');
    current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  };

  /** Order below the title: Up Next → Comments (toggle + panel) → Shorts. */
  const placeShelf = () => {
    const meta = document.querySelector('ytd-watch-flexy #below ytd-watch-metadata');
    if (!meta) return false;
    if (shelf.previousElementSibling !== meta) meta.after(shelf);
    if (commentsToggle.previousElementSibling !== shelf) shelf.after(commentsToggle);
    const comments = document.querySelector('ytd-watch-flexy #comments');
    const tail = comments || commentsToggle;
    if (comments && comments.previousElementSibling !== commentsToggle)
      commentsToggle.after(comments);
    if (shortsShelf.previousElementSibling !== tail) tail.after(shortsShelf);
    return true;
  };

  const setComments = (open) => {
    root.classList.toggle('gt-comments-open', open);
    if (!commentsToggle) return;
    commentsToggle.setAttribute('aria-expanded', String(open));
    commentsToggle.lastChild.replaceWith(svg(open ? 'chevronDown' : 'chevronRight'));
  };

  // ── Lifecycle ──────────────────────────────────────────────────────────
  const mount = async () => {
    active = true;
    root.classList.add('gt-watch-active');
    root.classList.remove('gt-comments-open');

    nav = h(
      'nav.gt-watch-nav.gt-glass',
      { 'aria-label': 'GlassTube' },
      GT.linkify(h('a.gt-wnav-btn', { href: '/', title: 'Home' }, svg('back'), h('span', 'Home'))),
      h(
        'button.gt-wnav-btn.gt-wnav-icon',
        {
          type: 'button',
          title: 'Search',
          'aria-label': 'Search',
          onclick: () => GT.search.open(),
        },
        svg('search'),
      ),
    );
    document.body.append(nav);

    shelf = h('section#gt-upnext.gt-surface', { 'aria-label': 'Up Next' });
    shortsShelf = h('section#gt-upnext-shorts.gt-surface', { 'aria-label': 'Shorts' });
    GT.ui.enableTilt(shelf);
    GT.ui.enableTilt(shortsShelf);
    commentsToggle = h(
      'button.gt-btn.gt-comments-toggle',
      {
        type: 'button',
        onclick: () => setComments(!root.classList.contains('gt-comments-open')),
        'aria-expanded': 'false',
      },
      svg('comments'),
      'Comments',
      svg('chevronRight'),
    );

    unsub = GT.store.subscribe('watch', renderShelves);
    const onScroll = () => root.classList.toggle('gt-watch-scrolled', window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    keepAlive = setInterval(() => active && placeShelf(), 1000);
    const unscroll = () => window.removeEventListener('scroll', onScroll);
    mount.cleanup = [unscroll];

    await GT.waitFor('ytd-watch-flexy #below ytd-watch-metadata');
    if (!active) return;
    placeShelf();
    renderShelves();
    if (!GT.store.watch.related.length) GT.store.replay();
    ensureTheater();
    setTimeout(() => active && GT.store.syncRelated(), 4000);
  };

  const unmount = () => {
    active = false;
    clearInterval(keepAlive);
    unsub?.();
    (mount.cleanup || []).forEach((fn) => fn());
    nav?.remove();
    shelf?.remove();
    shortsShelf?.remove();
    commentsToggle?.remove();
    nav = shelf = shortsShelf = commentsToggle = null;
    restoreTheater();
    root.classList.remove('gt-watch-active', 'gt-comments-open', 'gt-watch-scrolled');
    nudgeLayout();
  };

  GT.register({
    name: 'watch',
    active: (s, route) => s.watch && route === 'watch',
    mount,
    unmount,
    update: () => {
      // New video inside the watch page: collapse comments and refresh the shelves.
      setComments(false);
      renderShelves();
      ensureTheater();
      setTimeout(() => active && GT.store.syncRelated(), 4000);
    },
  });
})();


/* === content/pip.js === */
/**
 * GlassTube Picture in Picture: moves YouTube's <video> into a Document Picture-in-Picture
 * window dressed with tvOS-style glass controls (−10 s / play / +10 s, scrubber, mute and
 * "back to tab"). Falls back to the browser's standard video PiP where the API is missing.
 */
(() => {
  const GT = globalThis.GlassTube;
  const { h, svg } = GT;
  const IDLE_MS = 2200;

  let win = null;
  let video = null;
  let origin = null;
  let placeholder = null;
  let nativeButton = null;
  let cleanup = [];

  const findVideo = () =>
    document.querySelector('#movie_player video.html5-main-video') ||
    document.querySelector('#movie_player video');
  const supported = () => 'documentPictureInPicture' in window;

  const PIP_CSS = `
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    html, body { margin: 0; height: 100%; background: #000; overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Inter, system-ui, sans-serif;
      color: #fff; -webkit-font-smoothing: antialiased; user-select: none; }
    .stage { position: fixed; inset: 0; background: #000; }
    .stage video { position: absolute !important; inset: 0 !important; left: 0 !important; top: 0 !important;
      width: 100% !important; height: 100% !important; object-fit: contain; }
    .ui { position: fixed; inset: 0; opacity: 0; transition: opacity .35s cubic-bezier(.2,.8,.2,1); }
    body.show .ui, body.paused .ui { opacity: 1; }
    body.idle { cursor: none; }
    .scrim { position: absolute; inset: 0; pointer-events: none;
      background: linear-gradient(180deg, rgba(0,0,0,.55), rgba(0,0,0,.1) 30%, rgba(0,0,0,.1) 60%, rgba(0,0,0,.7)); }
    .top { position: absolute; top: 10px; left: 10px; right: 10px; display: flex; justify-content: space-between; }
    .center { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 22px; pointer-events: none; }
    .center > * { pointer-events: auto; }
    .bottom { position: absolute; left: 14px; right: 14px; bottom: 10px; }
    .title { font-size: 13px; font-weight: 600; margin-bottom: 8px; white-space: nowrap; overflow: hidden;
      text-overflow: ellipsis; text-shadow: 0 1px 8px rgba(0,0,0,.6); }
    .title small { display: block; font-size: 11px; font-weight: 600; color: rgba(235,235,245,.7); }
    .btn { all: unset; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%;
      font-size: 20px; cursor: pointer; background: rgba(60,60,70,.45);
      backdrop-filter: blur(24px) saturate(180%); -webkit-backdrop-filter: blur(24px) saturate(180%);
      border: 1px solid rgba(255,255,255,.14); box-shadow: inset 0 1px 0 rgba(255,255,255,.18);
      transition: transform .3s cubic-bezier(.34,1.4,.64,1), background .2s, color .2s; }
    .btn:hover, .btn:focus-visible { background: rgba(255,255,255,.92); color: #000; transform: scale(1.08); outline: none; }
    .btn.big { width: 60px; height: 60px; font-size: 28px; }
    .btn svg { width: 1em; height: 1em; display: block; }
    .scrub { position: relative; height: 16px; display: flex; align-items: center; cursor: pointer; touch-action: none; }
    .track { position: relative; width: 100%; height: 5px; border-radius: 99px; overflow: hidden;
      background: rgba(255,255,255,.25); transition: height .2s; }
    .scrub:hover .track, .scrub.drag .track { height: 8px; }
    .track i { position: absolute; inset: 0; transform-origin: left; }
    .buf { background: rgba(255,255,255,.25); transform: scaleX(var(--buf, 0)); }
    .played { background: #fff; transform: scaleX(var(--played, 0)); }
    .times { display: flex; justify-content: space-between; margin-top: 2px; font-size: 11px; font-weight: 600;
      font-variant-numeric: tabular-nums; color: rgba(235,235,245,.75); }
    .live .scrub, .live .remaining { visibility: hidden; }
    .glyph { position: absolute; top: 50%; left: 50%; width: 72px; height: 72px; margin: -36px 0 0 -36px;
      display: grid; place-items: center; border-radius: 50%; font-size: 30px; pointer-events: none; opacity: 0;
      background: rgba(40,40,48,.45); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
    .glyph svg { width: 1em; height: 1em; }
    .glyph.flash { animation: glyph .7s cubic-bezier(.2,.8,.2,1) both; }
    @keyframes glyph { 0% { opacity: 0; transform: scale(.7) } 25% { opacity: 1; transform: scale(1) } 100% { opacity: 0; transform: scale(1.15) } }
    body.solid .btn, body.solid .glyph { background: #2c2c32; backdrop-filter: none; -webkit-backdrop-filter: none; }
    body.solid .scrim { background: linear-gradient(180deg, rgba(0,0,0,.8), rgba(0,0,0,.3) 30%, rgba(0,0,0,.3) 60%, rgba(0,0,0,.9)); }
    @media (max-height: 200px) { .center { gap: 12px } .btn.big { width: 46px; height: 46px; font-size: 22px } .title { display: none } }
  `;

  const titleInfo = () => {
    const md = navigator.mediaSession?.metadata;
    return {
      title:
        md?.title ||
        document.querySelector('ytd-watch-metadata #title h1')?.textContent?.trim() ||
        'YouTube',
      channel:
        md?.artist ||
        document
          .querySelector('ytd-watch-metadata #owner ytd-channel-name a')
          ?.textContent?.trim() ||
        '',
    };
  };

  const buildWindow = (w, v) => {
    const d = w.document;
    const style = d.createElement('style');
    style.textContent = PIP_CSS;
    d.head.append(style);

    const icon = (name) => d.adoptNode(svg(name, ''));
    const btn = (name, label, onclick, cls = '') => {
      const b = d.createElement('button');
      b.className = `btn ${cls}`.trim();
      b.type = 'button';
      b.title = label;
      b.setAttribute('aria-label', label);
      b.append(icon(name));
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        onclick();
      });
      return b;
    };
    const el = (tag, cls, ...kids) => {
      const n = d.createElement(tag);
      if (cls) n.className = cls;
      n.append(...kids);
      return n;
    };

    d.body.classList.toggle('solid', !!GT.settings.reduceTransparency);
    const stage = el('div', 'stage');
    stage.append(v);

    const playBtn = btn(
      'pause',
      'Pause',
      () => (v.paused ? v.play().catch(() => {}) : v.pause()),
      'big',
    );
    const muteBtn = btn('volume', 'Mute', () => {
      GT.bridge(v.muted ? 'unMute' : 'mute');
    });
    const backBtn = btn('returnTab', 'Back to tab', () => w.close());
    const title = el('div', 'title');
    const played = el('i', 'played');
    const buf = el('i', 'buf');
    const track = el('div', 'track', buf, played);
    const scrub = el('div', 'scrub', track);
    const elapsed = el('span', 'elapsed');
    const remaining = el('span', 'remaining');
    const glyph = el('div', 'glyph');
    const ui = el(
      'div',
      'ui',
      el('div', 'scrim'),
      el('div', 'top', backBtn, muteBtn),
      el(
        'div',
        'center',
        btn('back10', 'Back 10 seconds', () => skip(-10)),
        playBtn,
        btn('fwd10', 'Forward 10 seconds', () => skip(10)),
      ),
      el('div', 'bottom', title, scrub, el('div', 'times', elapsed, remaining)),
    );
    d.body.append(stage, ui, glyph);

    let lastInput = 0;
    const flash = (name) => {
      if (Date.now() - lastInput > 900) return;
      glyph.replaceChildren(icon(name));
      glyph.classList.remove('flash');
      void glyph.offsetWidth;
      glyph.classList.add('flash');
    };
    const skip = (delta) => {
      lastInput = Date.now();
      GT.bridge('seekTo', Math.max(0, v.currentTime + delta));
      flash(delta < 0 ? 'back10' : 'fwd10');
    };

    let idle = 0;
    const show = () => {
      d.body.classList.add('show');
      d.body.classList.remove('idle');
      clearTimeout(idle);
      idle = setTimeout(() => {
        if (dragging) return;
        d.body.classList.remove('show');
        d.body.classList.add('idle');
      }, IDLE_MS);
    };

    const refresh = () => {
      const dur = v.duration;
      const live = !Number.isFinite(dur);
      ui.classList.toggle('live', live);
      if (!dragging && dur > 0 && !live) ui.style.setProperty('--played', v.currentTime / dur);
      if (v.buffered.length && dur > 0 && !live) {
        ui.style.setProperty('--buf', v.buffered.end(v.buffered.length - 1) / dur);
      }
      elapsed.textContent = live ? 'LIVE' : GT.formatTime(v.currentTime);
      remaining.textContent = live ? '' : `−${GT.formatTime(dur - v.currentTime)}`;
      playBtn.replaceChildren(icon(v.paused ? 'play' : 'pause'));
      playBtn.setAttribute('aria-label', v.paused ? 'Play' : 'Pause');
      d.body.classList.toggle('paused', v.paused);
      muteBtn.replaceChildren(icon(v.muted ? 'mute' : 'volume'));
      const info = titleInfo();
      if (d.title !== info.title) {
        d.title = info.title;
        title.replaceChildren(el('small', null, info.channel), info.title);
      }
    };

    let dragging = false;
    const timeAt = (x) => {
      const r = track.getBoundingClientRect();
      const k = Math.max(0, Math.min(1, (x - r.left) / r.width));
      return { k, t: k * (v.duration || 0) };
    };
    scrub.addEventListener('pointerdown', (e) => {
      dragging = true;
      scrub.setPointerCapture(e.pointerId);
      scrub.classList.add('drag');
      ui.style.setProperty('--played', timeAt(e.clientX).k);
    });
    scrub.addEventListener('pointermove', (e) => {
      if (dragging) ui.style.setProperty('--played', timeAt(e.clientX).k);
    });
    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      scrub.classList.remove('drag');
      GT.bridge('seekTo', timeAt(e.clientX).t);
      show();
    };
    scrub.addEventListener('pointerup', endDrag);
    scrub.addEventListener('pointercancel', endDrag);

    d.addEventListener('pointermove', show);
    d.addEventListener('keydown', (e) => {
      lastInput = Date.now();
      show();
      if (e.key === ' ' || e.key === 'k') {
        e.preventDefault();
        v.paused ? v.play().catch(() => {}) : v.pause();
      } else if (e.key === 'ArrowLeft' || e.key === 'j') skip(-10);
      else if (e.key === 'ArrowRight' || e.key === 'l') skip(10);
      else if (e.key === 'm') GT.bridge(v.muted ? 'unMute' : 'mute');
      else if (e.key === 'Escape') w.close();
    });
    stage.addEventListener('click', () => {
      lastInput = Date.now();
      v.paused ? v.play().catch(() => {}) : v.pause();
    });
    stage.addEventListener('dblclick', () => w.close());

    const events = {
      timeupdate: refresh,
      progress: refresh,
      durationchange: refresh,
      volumechange: refresh,
      loadedmetadata: refresh,
      play: () => {
        refresh();
        flash('play');
      },
      pause: () => {
        refresh();
        flash('pause');
      },
    };
    Object.entries(events).forEach(([ev, fn]) => v.addEventListener(ev, fn));
    const metaTimer = setInterval(refresh, 1000);
    cleanup.push(() => {
      Object.entries(events).forEach(([ev, fn]) => v.removeEventListener(ev, fn));
      clearInterval(metaTimer);
      clearTimeout(idle);
    });
    refresh();
    show();
  };

  const showPlaceholder = () => {
    const player = document.getElementById('movie_player');
    if (!player) return;
    placeholder = h(
      'div.gt-pip-placeholder',
      h(
        'div.gt-pip-card.gt-glass',
        svg('pip'),
        h('strong', 'Playing in Picture in Picture'),
        h(
          'button.gt-btn',
          { type: 'button', onclick: () => close() },
          svg('pipExit'),
          'Bring Back',
        ),
      ),
    );
    player.append(placeholder);
  };

  const restore = () => {
    cleanup.forEach((fn) => fn());
    cleanup = [];
    if (video && origin) {
      const { parent, next } = origin;
      if (parent?.isConnected) {
        if (next && next.parentNode === parent) parent.insertBefore(video, next);
        else parent.append(video);
      } else {
        document.querySelector('#movie_player .html5-video-container')?.append(video);
      }
    }
    placeholder?.remove();
    placeholder = null;
    win = null;
    video = null;
    origin = null;
    document.documentElement.classList.remove('gt-pip-open');
    GT.controls?.refresh();
    [30, 300].forEach((ms) => setTimeout(() => window.dispatchEvent(new Event('resize')), ms));
  };

  const open = async () => {
    if (win) return win.focus();
    const v = findVideo();
    if (!v) return;
    if (!supported()) {
      // Standard video PiP: unstyled, but better than nothing.
      if (document.pictureInPictureElement) return document.exitPictureInPicture();
      return v.requestPictureInPicture?.().catch(() => {});
    }
    const ratio = v.videoWidth && v.videoHeight ? v.videoWidth / v.videoHeight : 16 / 9;
    const width = 560;
    let w;
    try {
      w = await documentPictureInPicture.requestWindow({
        width,
        height: Math.round(width / ratio),
      });
    } catch (err) {
      console.warn('[GlassTube] Picture in Picture was blocked', err);
      return;
    }
    win = w;
    video = v;
    origin = { parent: v.parentNode, next: v.nextSibling };
    const wasPlaying = !v.paused;
    buildWindow(w, v);
    if (wasPlaying && v.paused) v.play().catch(() => {});
    showPlaceholder();
    document.documentElement.classList.add('gt-pip-open');
    GT.controls?.refresh();
    w.addEventListener('pagehide', restore, { once: true });
  };

  const close = () => win?.close();
  const toggle = () => (win ? close() : open());

  // YouTube's own control bar gets a GlassTube PiP button when our controls are switched off.
  const injectNativeButton = async () => {
    const controls = await GT.waitFor('#movie_player .ytp-right-controls');
    if (!controls || nativeButton?.isConnected) return;
    nativeButton = h(
      'button.ytp-button.gt-ytp-pip',
      {
        type: 'button',
        title: 'Picture in Picture (GlassTube)',
        'aria-label': 'Picture in Picture',
      },
      svg('pip'),
    );
    nativeButton.addEventListener('click', toggle);
    controls.prepend(nativeButton);
  };

  const onKey = (e) => {
    if (e.altKey && (e.code === 'KeyP' || e.key === 'p') && !GT.isTyping(e)) {
      e.preventDefault();
      e.stopPropagation();
      toggle();
    }
  };

  GT.register({
    name: 'pip',
    active: (s, route) => s.pip && route === 'watch',
    mount: () => {
      document.addEventListener('keydown', onKey, true);
      if (!document.documentElement.classList.contains('gt-controls-on')) injectNativeButton();
    },
    update: () => {
      const ours = document.documentElement.classList.contains('gt-controls-on');
      if (ours) nativeButton?.remove();
      else injectNativeButton();
    },
    unmount: () => {
      document.removeEventListener('keydown', onKey, true);
      nativeButton?.remove();
      nativeButton = null;
    },
  });

  GT.pip = { open, close, toggle, isOpen: () => !!win, video: () => video, supported };
})();


/* === content/browse.js === */
/**
 * GlassTube browse pages: channels, playlists (Watch Later, Liked…), Subscriptions, History,
 * You, Playlists, search results, hashtags and hub pages (Gaming, Music, News…) rendered as
 * Apple TV-style pages — a page header, glass tab pills, shelves, grids and episode lists.
 *
 * Built from the page's own JSON. Pages that don't parse into any items (settings, Posts…)
 * stay native (still themed), and "Classic View" hands any page back to YouTube's layout.
 */
(() => {
  const GT = globalThis.GlassTube;
  const { h, svg } = GT;
  const CLASSIC_KEY = 'glasstube:classic-pages';
  const SIDEBAR_FOR = {
    subscriptions: 'subs',
    history: 'history',
    library: 'you',
    playlists: 'you',
  };

  let layer = null;
  let pill = null;
  let cleanup = [];
  let renderedUrl = '';
  let subscribeTimer = 0;
  let channelsRow = null;

  const isClassic = () => {
    try {
      return sessionStorage.getItem(CLASSIC_KEY) === '1';
    } catch {
      return false;
    }
  };
  const setClassic = (on) => {
    try {
      if (on) sessionStorage.setItem(CLASSIC_KEY, '1');
      else sessionStorage.removeItem(CLASSIC_KEY);
    } catch {
      /* private mode */
    }
    teardown();
    build();
  };

  const samePage = (a, b) => {
    if (!a || !b) return false;
    const x = new URL(a, location.origin);
    const y = new URL(b, location.origin);
    return x.pathname === y.pathname && x.search === y.search;
  };

  const currentPage = () => {
    const p = GT.store.page;
    if (!p.data || !samePage(p.url, location.href)) return null;
    return GT.data.extractPage(p.data, location.href);
  };

  const hasItems = (page) => page?.sections.some((s) => s.items.length);

  // ── Headers ─────────────────────────────────────────────────────────────
  const nativeSubscribe = () =>
    document.querySelector(
      'ytd-page-manager > ytd-browse:not([hidden]) :is(yt-subscribe-button-view-model, ytd-subscribe-button-renderer) button',
    );

  const subscribeProxy = () => {
    const btn = h('button.gt-btn.gt-btn-primary.gt-focusable.gt-subscribe', {
      type: 'button',
      hidden: true,
      onclick: () => nativeSubscribe()?.click(),
    });
    const sync = () => {
      const native = nativeSubscribe();
      btn.hidden = !native;
      const label = native?.textContent?.trim() || 'Subscribe';
      if (btn.textContent !== label) btn.textContent = label;
      btn.classList.toggle('gt-btn-primary', !/subscribed/i.test(label));
    };
    clearInterval(subscribeTimer);
    subscribeTimer = setInterval(sync, 800);
    setTimeout(sync, 50);
    return btn;
  };

  const classicButton = (label = 'Classic View') =>
    h(
      'button.gt-btn.gt-focusable',
      {
        type: 'button',
        onclick: () => setClassic(true),
        title: 'Use YouTube’s own layout for this page',
      },
      svg('grid'),
      label,
    );

  /** Description clamped to two lines, with a More / Less toggle when there is more to read. */
  const description = (text) => {
    if (!text) return null;
    const p = h('p.gt-page-desc', text);
    const label = h('span', 'More');
    const toggle = h(
      'button.gt-desc-toggle.gt-focusable',
      {
        type: 'button',
        'aria-expanded': 'false',
        onclick: () => {
          const open = p.classList.toggle('is-open');
          toggle.setAttribute('aria-expanded', String(open));
          label.textContent = open ? 'Less' : 'More';
          if (!open) p.scrollTop = 0;
        },
      },
      label,
      svg('chevronDown'),
    );
    // Only offer the toggle when the two-line clamp actually hides something.
    toggle.hidden = true;
    requestAnimationFrame(() => {
      toggle.hidden = p.scrollHeight <= p.clientHeight + 2;
    });
    return h('div.gt-desc', p, toggle);
  };

  const channelHeader = (page) => {
    const { header } = page;
    return h(
      'header.gt-page-head.gt-channel-head',
      h(
        'div.gt-channel-banner',
        header.banner ? GT.ui.img([header.banner], { eager: true, minWidth: 1 }) : null,
      ),
      h(
        'div.gt-channel-id',
        header.avatar &&
          GT.ui.img([header.avatar], { cls: 'gt-channel-avatar', eager: true, minWidth: 1 }),
        h(
          'div.gt-channel-text',
          h('h1.gt-page-title', header.title),
          header.subtitle && h('p.gt-page-sub', header.subtitle),
          description(header.description),
          h('div.gt-page-actions', subscribeProxy()),
        ),
      ),
    );
  };

  const playlistHeader = (page) => {
    const { header } = page;
    const items = page.sections
      .flatMap((s) => s.items)
      .filter((i) => i.kind === 'video' || i.kind === 'live');
    const list = new URL(location.href).searchParams.get('list');
    const first = items[0];
    const playUrl = first
      ? new URL(
          first.url?.includes('list=') ? first.url : `/watch?v=${first.id}&list=${list}`,
          location.origin,
        ).href
      : null;
    const art = header.hero || (first ? GT.data.thumbUrl(first.id, 'maxresdefault') : '');
    return h(
      'header.gt-page-head.gt-collection-head',
      h(
        'div.gt-collection-art',
        art &&
          GT.ui.img([art, first && GT.data.thumbUrl(first.id, 'hqdefault')], {
            eager: true,
            minWidth: 121,
          }),
      ),
      h(
        'div.gt-collection-info',
        h(
          'div.gt-eyebrow',
          list === 'WL' ? 'Watch Later' : list === 'LL' ? 'Liked Videos' : 'Playlist',
        ),
        h('h1.gt-page-title', header.title),
        header.subtitle && h('p.gt-page-sub', header.subtitle),
        description(header.description),
        h(
          'div.gt-page-actions',
          playUrl &&
            GT.linkify(
              h('a.gt-btn.gt-btn-primary.gt-focusable', { href: playUrl }, svg('play'), 'Play All'),
            ),
          classicButton('Edit'),
        ),
      ),
    );
  };

  const TITLES = {
    subscriptions: 'Subscriptions',
    history: 'History',
    library: 'You',
    playlists: 'Playlists',
    channels: 'Channels',
  };

  const simpleHeader = (page) => {
    const { header, kind } = page;
    const title = TITLES[kind] || header.title || document.title.replace(/ - YouTube$/, '');
    return h(
      'header.gt-page-head.gt-simple-head',
      kind === 'search' && h('div.gt-eyebrow', 'Results for'),
      h('h1.gt-page-title', kind === 'search' ? `“${title}”` : title),
      header.subtitle && h('p.gt-page-sub', header.subtitle),
      (kind === 'history' || kind === 'subscriptions') &&
        h(
          'div.gt-page-actions',
          classicButton(kind === 'history' ? 'Manage History' : 'Classic View'),
        ),
    );
  };

  const headerFor = (page) =>
    page.kind === 'channel'
      ? channelHeader(page)
      : page.kind === 'playlist'
        ? playlistHeader(page)
        : simpleHeader(page);

  const tabsFor = (page) => {
    const tabs = page.tabs.filter((t) => t.url);
    if (tabs.length < 2) return null;
    // Trust the URL over the payload's `selected` flag (stale after quick tab switches).
    const here = location.pathname.replace(/\/$/, '');
    const matches = (t) => new URL(t.url, location.origin).pathname.replace(/\/$/, '') === here;
    const byUrl = tabs.some(matches);
    return h(
      'nav.gt-tabs.gt-glass',
      { 'aria-label': 'Sections' },
      tabs.map((t) =>
        GT.linkify(
          h(
            'a.gt-tab.gt-focusable',
            {
              href: new URL(t.url, location.origin).href,
              'aria-current': (byUrl ? matches(t) : t.selected) ? 'page' : null,
            },
            t.title,
          ),
          { endpoint: t.endpoint },
        ),
      ),
    );
  };

  // ── Sections ────────────────────────────────────────────────────────────
  const featured = (item) =>
    h(
      'section.gt-featured',
      { dataset: { key: 'featured' } },
      GT.ui.card(item),
      h(
        'div.gt-featured-info',
        h('div.gt-eyebrow', 'Featured'),
        h('h2.gt-featured-title', item.title),
        h('p.gt-page-sub', [item.views, item.age].filter(Boolean).join(' · ')),
        GT.linkify(
          h(
            'a.gt-btn.gt-btn-primary.gt-focusable',
            { href: new URL(item.url || `/watch?v=${item.id}`, location.origin).href },
            svg('play'),
            'Play',
          ),
        ),
      ),
    );

  /** Mixed grids (search results, hubs) keep channels and Shorts on shelves of their own. */
  const splitMixed = (s) => {
    if (s.layout !== 'grid') return [s];
    const shorts = s.items.filter((i) => i.kind === 'short');
    const channels = s.items.filter((i) => i.kind === 'channel');
    const rest = s.items.filter((i) => i.kind !== 'short' && i.kind !== 'channel');
    if (!rest.length) return [s];
    return [
      channels.length && { title: 'Channels', layout: 'row', items: channels },
      { ...s, items: rest },
      shorts.length && { title: 'Shorts', layout: 'row', items: shorts },
    ].filter(Boolean);
  };

  const renderSections = (page) => {
    const container = layer.querySelector('.gt-sections');
    const existing = new Map([...container.children].map((c) => [c.dataset.key, c]));
    const els = page.sections
      .flatMap(splitMixed)
      .filter((s) => s.items.length)
      .map((s, i) => {
        const layout = page.kind === 'playlist' && s.layout === 'grid' ? 'episodes' : s.layout;
        const key = `${i}:${layout}:${s.title}`;
        const el = existing.get(key);
        if (layout === 'featured') return el || featured(s.items[0]);
        if (layout === 'row') {
          if (el) GT.ui.setRowItems(el, s.items);
          return el || GT.ui.row({ key, title: s.title, items: s.items });
        }
        if (layout === 'episodes') {
          if (el) GT.ui.setEpisodeItems(el, s.items);
          return el || GT.ui.episodes({ key, items: s.items });
        }
        if (el) GT.ui.setGridItems(el, s.items);
        return el || GT.ui.grid({ key, title: s.title, items: s.items });
      });
    if (channelsRow) els.unshift(channelsRow);
    const same =
      els.length === container.children.length &&
      els.every((el, i) => container.children[i] === el);
    if (!same) container.replaceChildren(...els);
  };

  // The Subscriptions page opens with a row of your channels, like the TV app's channel strip.
  const loadChannels = async () => {
    try {
      const items = (await GT.data.fetchItems('/feed/channels')).filter(
        (i) => i.kind === 'channel',
      );
      if (!layer || !items.length || GT.data.pageKind(location.href) !== 'subscriptions') return;
      channelsRow = GT.ui.row({
        key: 'channels',
        title: 'Your Channels',
        items,
        href: '/feed/channels',
      });
      render();
    } catch {
      /* optional */
    }
  };

  const render = () => {
    if (!layer) return;
    const page = currentPage();
    if (!page) return;
    if (!hasItems(page)) {
      // Nothing we can draw (e.g. a channel's Posts tab) — let YouTube's page show.
      layer.hidden = true;
      document.documentElement.classList.remove('gt-browse-active');
      return;
    }
    layer.hidden = false;
    document.documentElement.classList.add('gt-browse-active');
    layer.dataset.kind = page.kind;
    if (renderedUrl !== location.href) {
      renderedUrl = location.href;
      channelsRow = null;
      layer
        .querySelector('.gt-page')
        .replaceChildren(headerFor(page), tabsFor(page) || '', h('div.gt-sections'));
      layer.scrollTop = 0;
      const art =
        page.header.banner ||
        page.header.hero ||
        page.header.avatar ||
        page.sections.flatMap((s) => s.items).find((i) => i.thumb)?.thumb;
      layer
        .querySelector('.gt-ambient')
        .replaceChildren(art ? GT.ui.img([art], { minWidth: 1 }) : '');
      if (page.kind === 'subscriptions') loadChannels();
    }
    renderSections(page);
  };

  // ── Paging ──────────────────────────────────────────────────────────────
  let lastMore = 0;
  const requestMore = () => {
    if (Date.now() - lastMore < 2500) return;
    lastMore = Date.now();
    window.scrollTo(0, document.documentElement.scrollHeight);
    [1200, 3000, 6000].forEach((ms) => setTimeout(() => layer && GT.store.syncPage(), ms));
  };

  // ── Lifecycle ───────────────────────────────────────────────────────────
  const buildPill = () => {
    pill = h(
      'button.gt-return-pill.gt-glass',
      { type: 'button', onclick: () => setClassic(false) },
      h('img', { src: chrome.runtime.getURL('icons/icon32.png'), alt: '' }),
      'GlassTube View',
    );
    document.body.append(pill);
  };

  let builtFor = '';
  const build = () => {
    builtFor = location.href;
    if (isClassic()) return buildPill();
    const kind = GT.data.pageKind(location.href);
    layer = h(
      'div#gt-browse.gt-layer.gt-surface.gt-browse',
      { hidden: true },
      h('div.gt-ambient', { 'aria-hidden': 'true' }),
      GT.ui.sidebar({
        current: SIDEBAR_FOR[kind] || (location.search.includes('list=WL') ? 'later' : ''),
        extra: [
          { sep: true },
          { id: 'classic', label: 'Classic View', icon: 'grid', action: () => setClassic(true) },
        ],
      }),
      h('div.gt-page'),
      h('div.gt-sentinel'),
      h('footer.gt-home-foot', `GlassTube ${GT.VERSION}`),
    );
    document.body.append(layer);
    const unsub = GT.store.subscribe('page', render);
    const releaseFocus = GT.ui.focusEngine(layer);
    GT.ui.enableTilt(layer);
    const io = new IntersectionObserver((e) => e[0].isIntersecting && requestMore(), {
      root: layer,
      rootMargin: '900px 0px',
    });
    io.observe(layer.querySelector('.gt-sentinel'));
    const onKey = (e) => {
      if (e.key === '/' && !GT.isTyping(e) && !GT.search.isOpen() && !layer.hidden) {
        e.preventDefault();
        e.stopPropagation();
        GT.search.open();
      }
    };
    document.addEventListener('keydown', onKey, true);
    cleanup = [
      unsub,
      releaseFocus,
      () => io.disconnect(),
      () => document.removeEventListener('keydown', onKey, true),
    ];

    render();
    if (!currentPage()) GT.store.syncPage();
  };

  const teardown = () => {
    cleanup.forEach((fn) => fn?.());
    cleanup = [];
    clearInterval(subscribeTimer);
    layer?.remove();
    pill?.remove();
    layer = pill = channelsRow = null;
    renderedUrl = '';
    document.documentElement.classList.remove('gt-browse-active');
  };

  GT.register({
    name: 'browse',
    active: (s, route) => s.pages && (route === 'other' || route === 'search'),
    mount: build,
    unmount: teardown,
    update: () => {
      // Moving between browse pages (tabs, channels, playlists): rebuild for the new page.
      if (builtFor === location.href) return;
      teardown();
      build();
    },
  });
})();


/* === content/shorts.js === */
/**
 * GlassTube Shorts: keeps YouTube's own Shorts player (swipe, scroll and gestures intact) but
 * stages it cinematically — an ambient glow from the current Short, glass action buttons,
 * no masthead or guide, and the GlassTube sidebar for navigation.
 */
(() => {
  const GT = globalThis.GlassTube;
  const { h } = GT;
  const root = document.documentElement;

  let stage = null;
  let lastId = '';

  const currentId = () => location.pathname.split('/')[2] || '';

  const refreshAmbient = () => {
    const id = currentId();
    if (!stage || !id || id === lastId) return;
    lastId = id;
    const ambient = stage.querySelector('.gt-ambient');
    const img = GT.ui.img([GT.data.thumbUrl(id, 'oar2'), GT.data.thumbUrl(id, 'hqdefault')], {
      minWidth: 1,
    });
    ambient.append(img);
    // Crossfade: drop older frames once the new one has faded in.
    img.addEventListener('load', () => {
      setTimeout(() => [...ambient.children].slice(0, -1).forEach((n) => n.remove()), 1200);
    });
  };

  const mount = () => {
    root.classList.add('gt-shorts-active');
    stage = h(
      'div#gt-shorts-stage',
      h('div.gt-ambient', { 'aria-hidden': 'true' }),
      GT.ui.sidebar({ current: 'shorts' }),
    );
    document.body.append(stage);
    lastId = '';
    refreshAmbient();
  };

  const unmount = () => {
    root.classList.remove('gt-shorts-active');
    stage?.remove();
    stage = null;
  };

  GT.register({
    name: 'shorts',
    active: (s, route) => s.shorts && route === 'shorts',
    mount,
    unmount,
    update: refreshAmbient,
  });
})();


/* === content/main.js === */
/**
 * GlassTube boot: applies root classes and mounts / unmounts feature modules as the
 * route or the user's settings change. Modules register with GlassTube.register().
 */
(() => {
  const GT = globalThis.GlassTube;
  const root = document.documentElement;
  const mounted = new Set();

  const domReady = new Promise((resolve) => {
    if (document.readyState !== 'loading') resolve();
    else document.addEventListener('DOMContentLoaded', resolve, { once: true });
  });

  // GlassTube is a dark interface: switch YouTube's own components to their dark theme too,
  // and hand the page back untouched when GlassTube is turned off.
  let addedDark = false;
  const applyDark = (on) => {
    if (on && !root.hasAttribute('dark')) {
      root.setAttribute('dark', 'true');
      addedDark = true;
    } else if (!on && addedDark) {
      root.removeAttribute('dark');
      addedDark = false;
    }
  };
  new MutationObserver(() => applyDark(GT.settings.enabled)).observe(root, {
    attributes: true,
    attributeFilter: ['dark'],
  });

  const applyClasses = (s, route) => {
    applyDark(s.enabled);
    root.classList.toggle('gt-on', s.enabled);
    root.classList.toggle('gt-solid', s.enabled && s.reduceTransparency);
    for (const cls of [...root.classList]) {
      if (cls.startsWith('gt-route-')) root.classList.remove(cls);
    }
    root.classList.add(`gt-route-${route}`);
  };

  const sync = async () => {
    const s = GT.settings;
    const route = GT.route();
    applyClasses(s, route);
    await domReady;
    for (const mod of GT.modules) {
      const want = s.enabled && mod.active(s, route);
      try {
        if (want && !mounted.has(mod)) {
          mounted.add(mod);
          mod.mount(route);
        } else if (!want && mounted.has(mod)) {
          mounted.delete(mod);
          mod.unmount();
        } else if (want) {
          mod.update?.(route);
        }
      } catch (err) {
        console.warn(`[GlassTube] ${mod.name} failed`, err);
      }
    }
  };

  GT.sync = sync;

  (async () => {
    // Paint the base theme immediately on first load, then apply stored settings.
    applyClasses(GT.settings, GT.route());
    await GT.loadSettings();
    GT.onSettingsChange(sync);
    GT.onNavigate(sync);
    sync();
  })();
})();


/* === Embedded 1:1 GlassTube Popup UI (Shadow DOM) === */
(() => {
  const GT = globalThis.GlassTube;
  if (!GT) return;
  const GROUPS = [
    {
      title: 'Experience',
      options: [
        { key: 'home', label: 'Top Shelf Home', hint: 'Hero, shelves and remote-style navigation' },
        { key: 'watch', label: 'Cinematic Watch Page', hint: 'Full-screen player, Up Next shelf' },
        { key: 'controls', label: 'tvOS Player Controls', hint: 'Glass controls with scrub previews', requires: 'watch' },
        { key: 'pages', label: 'tvOS Browse Pages', hint: 'Channels, playlists, library, search' },
        { key: 'shorts', label: 'Cinematic Shorts', hint: 'Ambient glow and glass actions' },
        { key: 'pip', label: 'Picture in Picture', hint: 'Floating player with glass controls' },
      ],
    },
    {
      title: 'Home',
      options: [
        { key: 'heroStyle', label: 'Top Shelf Background', hint: 'Full artwork, or a calm colour with a framed poster', choices: [['artwork', 'Artwork'], ['calm', 'Calm']], requires: 'home' },
        { key: 'heroRotate', label: 'Auto-rotate Top Shelf', hint: 'Cycle featured videos', requires: 'home' },
        { key: 'exploreRows', label: 'Explore Rows', hint: 'Music, Gaming and News shelves', requires: 'home' },
        { key: 'tilt', label: 'Parallax Tilt', hint: 'Cards tilt and glint under the cursor' },
      ],
    },
    {
      title: 'Display',
      options: [
        { key: 'reduceTransparency', label: 'Reduce Transparency', hint: 'Solid surfaces instead of Liquid Glass' },
      ],
    },
  ];
  const SHORTCUTS = [
    ['← ↑ → ↓', 'Move around Home'],
    ['/', 'Search'],
    ['Alt P', 'Picture in Picture'],
    ['K · J · L', 'Play · −10 s · +10 s'],
    ['Alt+Shift+G', 'Toggle this popup'],
  ];

  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (k === 'className') node.className = v;
      else if (k === 'textContent') node.textContent = v;
      else if (k === 'href') node.setAttribute('href', v);
      else if (k === 'target') node.setAttribute('target', v);
      else if (k === 'rel') node.setAttribute('rel', v);
      else if (k === 'type') node.setAttribute('type', v);
      else if (k === 'src') node.setAttribute('src', v);
      else if (k === 'alt') node.setAttribute('alt', v);
      else if (k === 'width') node.setAttribute('width', String(v));
      else if (k === 'height') node.setAttribute('height', String(v));
      else if (k === 'title') node.setAttribute('title', v);
      else if (k === 'role') node.setAttribute('role', v);
      else if (k === 'id') node.id = v;
      else if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    });
    node.append(...children);
    return node;
  };

  let host = null;
  let onOutsideClick = null;
  const closePopup = () => {
    if (onOutsideClick) {
      document.removeEventListener('pointerdown', onOutsideClick, true);
      onOutsideClick = null;
    }
    if (host) {
      host.remove();
      host = null;
    }
  };

  const openPopup = async () => {
    if (host) return closePopup();
    const settings = { ...GT.DEFAULTS, ...(await chrome.storage.sync.get(GT.DEFAULTS)) };

    host = document.createElement('div');
    host.id = 'arch-glasstube-popup-host';
    host.style.cssText = 'all:initial;position:fixed;top:14px;right:14px;z-index:2147483647;';
    const shadow = host.attachShadow({ mode: 'open' });

    const styleEl = el('style', {
      textContent: __GT_POPUP_CSS +
        '\n.gt-pop-root { border-radius: 20px; border: 1px solid rgba(255,255,255,0.18); box-shadow: 0 28px 68px rgba(0,0,0,0.65); overflow: hidden; max-height: calc(100vh - 28px); overflow-y: auto; position: relative; }' +
        '\n.gt-pop-close { flex: none; margin-left: 0; width: 26px; height: 26px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.1); color: #fff; font-size: 16px; line-height: 1; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }' +
        '\n.gt-pop-close:hover { background: rgba(255,255,255,0.22); }',
    });

    const root = el('div', { className: 'gt-pop-root' + (settings.enabled ? '' : ' is-off') });
    const masterHint = el('small', {
      id: 'master-hint',
      textContent: settings.enabled ? 'The tvOS look is on for YouTube' : 'Paused — YouTube looks like YouTube',
    });
    const groupsEl = el('main', { id: 'groups' });

    const reflectDeps = () => {
      root.querySelectorAll('[data-requires]').forEach((row) => {
        row.classList.toggle('is-disabled', !settings[row.dataset.requires]);
      });
    };
    const reflectMaster = (on) => {
      root.classList.toggle('is-off', !on);
      masterHint.textContent = on ? 'The tvOS look is on for YouTube' : 'Paused — YouTube looks like YouTube';
    };

    const masterSwitch = el('input', { type: 'checkbox', className: 'switch' });
    masterSwitch.checked = !!settings.enabled;
    masterSwitch.addEventListener('change', () => {
      settings.enabled = masterSwitch.checked;
      chrome.storage.sync.set({ enabled: masterSwitch.checked });
      reflectMaster(masterSwitch.checked);
      reflectDeps();
    });

    const closeBtn = el('button', { type: 'button', className: 'gt-pop-close', title: 'Close (Esc)', textContent: '×' });
    closeBtn.addEventListener('click', closePopup);

    const manualLink = el('a', {
      className: 'manual',
      href: 'https://github.com/theysap/GlassTube/blob/master/USERMANUAL.md',
      target: '_blank',
      rel: 'noopener',
      title: 'How to use every GlassTube option',
      textContent: 'Read manual',
    });

    const head = el('header', { className: 'head' },
      el('img', { className: 'logo', src: chrome.runtime.getURL('icons/icon48.png'), alt: '', width: 40, height: 40 }),
      el('div', {},
        el('h1', { textContent: 'GlassTube' }),
        el('p', { className: 'version', textContent: 'Version ' + chrome.runtime.getManifest().version }),
      ),
      manualLink,
      closeBtn,
    );

    const masterRow = el('label', { className: 'row master glass' },
      el('span', { className: 'row-text' }, el('strong', { textContent: 'GlassTube' }), masterHint),
      masterSwitch,
    );

    GROUPS.forEach((group) => {
      const card = el('div', { className: 'card glass' });
      group.options.forEach((opt) => {
        if (opt.choices) {
          const segs = el('div', { className: 'segmented', role: 'radiogroup', 'aria-label': opt.label });
          opt.choices.forEach(([value, label]) => {
            const b = el('button', { type: 'button', className: 'seg', role: 'radio', 'aria-checked': String(settings[opt.key] === value), textContent: label });
            b.addEventListener('click', () => {
              settings[opt.key] = value;
              chrome.storage.sync.set({ [opt.key]: value });
              segs.querySelectorAll('.seg').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
            });
            segs.append(b);
          });
          const row = el('div', { className: 'row row-choice' },
            el('span', { className: 'row-text' }, el('strong', { textContent: opt.label }), el('small', { textContent: opt.hint })),
            segs,
          );
          if (opt.requires) row.dataset.requires = opt.requires;
          card.append(row);
        } else {
          const input = el('input', { type: 'checkbox', className: 'switch' });
          input.checked = !!settings[opt.key];
          input.addEventListener('change', () => {
            settings[opt.key] = input.checked;
            chrome.storage.sync.set({ [opt.key]: input.checked });
            reflectDeps();
          });
          const row = el('label', { className: 'row' },
            el('span', { className: 'row-text' }, el('strong', { textContent: opt.label }), el('small', { textContent: opt.hint })),
            input,
          );
          if (opt.requires) row.dataset.requires = opt.requires;
          card.append(row);
        }
      });
      groupsEl.append(el('section', { className: 'group' }, el('h2', { textContent: group.title }), card));
    });

    const keysCard = el('div', { className: 'card glass keys' });
    SHORTCUTS.forEach(([k, what]) => keysCard.append(el('div', { className: 'key-row' }, el('kbd', { textContent: k }), el('span', { textContent: what }))));
    groupsEl.append(el('section', { className: 'group' }, el('h2', { textContent: 'Shortcuts' }), keysCard));

    const foot = el('footer', { className: 'foot' },
      el('a', { href: 'https://github.com/theysap/GlassTube', target: '_blank', rel: 'noopener', textContent: 'GitHub' }),
      el('span', { 'aria-hidden': 'true', textContent: '·' }),
      el('a', { href: 'https://github.com/theysap/GlassTube/blob/master/USERMANUAL.md', target: '_blank', rel: 'noopener', textContent: 'User manual' }),
      el('span', { 'aria-hidden': 'true', textContent: '·' }),
      el('a', { href: 'https://github.com/theysap/GlassTube/issues/new/choose', target: '_blank', rel: 'noopener', textContent: 'Report an issue' }),
    );

    root.append(el('div', { className: 'ambient', 'aria-hidden': 'true' }), head, masterRow, groupsEl, foot);
    shadow.append(styleEl, root);
    document.documentElement.append(host);
    reflectDeps();
    onOutsideClick = (e) => {
      if (!host) return;
      const path = (e && typeof e.composedPath === 'function') ? e.composedPath() : [];
      if (!path.includes(host) && e.target !== host) closePopup();
    };
    setTimeout(() => {
      if (host && onOutsideClick) document.addEventListener('pointerdown', onOutsideClick, true);
    }, 0);
  };

  window.__archGlassTubeTogglePopup = openPopup;
  try {
    if (__gtRawChrome && __gtRawChrome.action && __gtRawChrome.action.onClicked && __gtRawChrome.action.onClicked.addListener) {
      __gtRawChrome.action.onClicked.addListener(() => openPopup());
    }
  } catch {}
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && host) { e.preventDefault(); closePopup(); }
    else if (e.altKey && e.shiftKey && (e.key === 'g' || e.key === 'G')) { e.preventDefault(); openPopup(); }
  }, true);
})();
})(typeof chrome !== 'undefined' ? chrome : null);