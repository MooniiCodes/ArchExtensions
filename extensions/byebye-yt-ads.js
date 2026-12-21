(function () {
  if (!/(^|\.)youtube\.com$|(^|\.)youtu\.be$/i.test(location.hostname)) return;
  if (window.__byebyeYtAdsActive) return;
  window.__byebyeYtAdsActive = true;

  const AD_SELECTORS = [
    'ytd-ad-slot-renderer',
    'ytd-banner-promo-renderer',
    'ytd-display-ad-renderer',
    'ytd-promoted-sparkles-web-renderer',
    'ytd-promoted-video-renderer',
    'ytd-compact-promoted-video-renderer',
    'ytd-in-feed-ad-layout-renderer',
    '#masthead-ad',
    '#player-ads',
    '.ytp-ad-overlay-container',
    '.ytp-ad-text-overlay',
    'ytd-mealbar-promo-renderer'
  ];

  let prevMuted = null;

  function cleanAds() {
    for (const sel of AD_SELECTORS) {
      document.querySelectorAll(sel).forEach((el) => {
        el.style.display = 'none';
      });
    }

    const player = document.querySelector('.html5-video-player');
    const video = document.querySelector('video.html5-main-video');
    const isAd = player && (player.classList.contains('ad-showing') || player.classList.contains('ad-interrupting'));

    if (isAd) {
      const skipBtn = document.querySelector(
        '.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-skip-ad-button__text'
      );
      if (skipBtn) skipBtn.click();

      if (video) {
        if (prevMuted === null) prevMuted = video.muted;
        video.muted = true;
        if (Number.isFinite(video.duration) && video.duration > 0.2) {
          video.currentTime = Math.max(0, video.duration - 0.1);
        }
        video.playbackRate = 16;
      }
    } else if (video && prevMuted !== null) {
      video.muted = prevMuted;
      video.playbackRate = 1;
      prevMuted = null;
    }

    const enforcement = document.querySelector('ytd-enforcement-message-view-model');
    if (enforcement) {
      const dialog = enforcement.closest('tp-yt-paper-dialog');
      if (dialog) dialog.remove();
      if (video && video.paused) video.play().catch(() => {});
    }
  }

  new MutationObserver(cleanAds).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class']
  });
  setInterval(cleanAds, 450);
  cleanAds();
})();
