/**
 * seiza Official Website — Common UI & Framework
 * SVGスプライト、固定左バー、ME/NUドロワー、SPヘッダー、フッター、モーダル、スクロール監視
 */
(function () {
  'use strict';

  const DATA = window.SEIZA_DATA;
  const BASE = document.documentElement.dataset.base || './';
  const PAGE = document.body.dataset.page || 'top';

  const NAV_ITEMS = [
    { key: 'top', en: 'TOP', ja: 'トップ', href: '' },
    { key: 'news', en: 'NEWS', ja: 'お知らせ', href: 'news/' },
    { key: 'live', en: 'LIVE', ja: 'ライブ', href: 'live/' },
    { key: 'movie', en: 'MOVIE', ja: '演奏動画', href: 'movie/' },
    { key: 'biography', en: 'BIOGRAPHY', ja: 'プロフィール', href: 'biography/' },
    { key: 'shop', en: 'SHOP', ja: '公式ショップ', href: 'shop/' },
    { key: 'contact', en: 'CONTACT', ja: 'お問い合わせ', href: 'contact/' }
  ];

  const PAGE_CRUMBS = {
    news: 'NEWS',
    'news-detail': 'NEWS',
    live: 'LIVE',
    movie: 'MOVIE',
    biography: 'BIOGRAPHY',
    shop: 'OFFICIAL SHOP',
    contact: 'CONTACT'
  };

  function resolvePath(rel) {
    if (!rel) return BASE;
    if (/^https?:\/\//i.test(rel)) return rel;
    return BASE + rel.replace(/^\.?\//, '');
  }

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(iso) {
    if (!iso) return '';
    return iso.replace(/-/g, '.');
  }

  function formatDay(iso) {
    if (!iso) return '';
    const parts = iso.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    return days[d.getDay()] || '';
  }

  function isUpcoming(iso) {
    if (!iso) return false;
    const parts = iso.split('-').map(Number);
    const eventDate = new Date(parts[0], parts[1] - 1, parts[2], 23, 59, 59);
    const now = new Date();
    return eventDate >= now;
  }

  function iconUse(id, cls) {
    return `<svg class="${cls || ''}" aria-hidden="true"><use href="#icon-${id}"></use></svg>`;
  }

  function injectSvgSprite() {
    if (document.getElementById('seiza-svg-sprite')) return;
    const sprite = document.createElement('div');
    sprite.id = 'seiza-svg-sprite';
    sprite.className = 'svg-sprite';
    sprite.setAttribute('aria-hidden', 'true');
    sprite.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg">
        <!-- Yorushika-style sharp angled single-bar arrows -->
        <symbol id="icon-arrow-next" viewBox="0 0 40 10">
          <polyline points="0,8.5 38,8.5 30,1.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="square" stroke-linejoin="miter"/>
        </symbol>
        <symbol id="icon-arrow-prev" viewBox="0 0 40 10">
          <polyline points="40,8.5 2,8.5 10,1.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="square" stroke-linejoin="miter"/>
        </symbol>
        <symbol id="icon-play" viewBox="0 0 16 18">
          <polygon points="2,1 15,9 2,17" fill="currentColor"/>
        </symbol>
        <symbol id="icon-star" viewBox="0 0 24 24">
          <path d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z" fill="currentColor"/>
        </symbol>
        <symbol id="icon-external" viewBox="0 0 24 24">
          <line x1="7" y1="17" x2="17" y2="7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          <polyline points="8 7 17 7 17 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>
        <symbol id="icon-youtube" viewBox="0 0 24 24">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor"/>
        </symbol>
        <symbol id="icon-instagram" viewBox="0 0 24 24">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5" fill="none" stroke="currentColor" stroke-width="1.7"/>
          <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.7"/>
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
        </symbol>
        <symbol id="icon-tiktok" viewBox="0 0 24 24">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </symbol>
        <symbol id="icon-shop" viewBox="0 0 24 24">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" stroke-width="1.7"/>
          <path d="M16 10a4 4 0 0 1-8 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        </symbol>
      </svg>
    `;
    document.body.prepend(sprite);
  }

  function getActiveNavKey() {
    if (PAGE === 'news-detail') return 'news';
    return PAGE;
  }

  function renderFrame() {
    const activeKey = getActiveNavKey();
    const sns = DATA.site.sns;

    const menuToggleMarkup = `
      <button type="button" class="menu-toggle" data-menu-toggle aria-label="メニューを開閉" aria-expanded="false">
        <span class="menu-toggle-label menu-toggle-label--open" aria-hidden="true"><span>ME</span><span>NU</span></span>
        <span class="menu-toggle-label menu-toggle-label--close" aria-hidden="true"><span>CL</span><span>SE</span></span>
      </button>
    `;

    const drawerLinksHtml = NAV_ITEMS.map((item) => {
      const activeCls = item.key === activeKey ? 'is-active' : '';
      return `
        <li class="nav-drawer-item">
          <a href="${resolvePath(item.href)}" class="nav-drawer-link ${activeCls}" data-nav-link>
            <span>${item.en}</span>
            <span class="nav-drawer-ja">${item.ja}</span>
          </a>
        </li>
      `;
    }).join('');

    const snsIconsHtml = (cls) => `
      <a href="${sns.youtube.url}" target="_blank" rel="noopener noreferrer" class="${cls}" aria-label="YouTube" title="YouTube">
        ${iconUse('youtube')}
      </a>
      <a href="${sns.instagram.url}" target="_blank" rel="noopener noreferrer" class="${cls}" aria-label="Instagram" title="Instagram">
        ${iconUse('instagram')}
      </a>
      <a href="${sns.tiktok.url}" target="_blank" rel="noopener noreferrer" class="${cls}" aria-label="TikTok" title="TikTok">
        ${iconUse('tiktok')}
      </a>
      <a href="${sns.shop.url}" target="_blank" rel="noopener noreferrer" class="${cls}" aria-label="Official Shop (BOOTH)" title="Official Shop (BOOTH)">
        ${iconUse('shop')}
      </a>
    `;

    // Build Frame Elements
    const frameFragment = document.createElement('div');
    frameFragment.id = 'seiza-frame-root';
    frameFragment.innerHTML = `
      <!-- Page Transition Curtain -->
      <div class="page-curtain" aria-hidden="true"></div>

      <!-- PC Fixed Left 60px Sidebar -->
      <aside class="side-bar" aria-label="サイドナビゲーション">
        ${menuToggleMarkup}
        <div class="side-bar-meta" aria-hidden="true">
          ${iconUse('star', 'side-bar-star')}
          <span class="side-bar-vertical">SEIZA OFFICIAL</span>
        </div>
      </aside>

      <!-- SP Fixed Top Header -->
      <header class="sp-header">
        <a href="${resolvePath('')}" class="sp-header-logo" data-nav-link aria-label="seiza トップページへ">
          <img src="${resolvePath('logo.png')}" alt="seiza">
          <span>OFFICIAL</span>
        </a>
        <div class="sp-header-right">
          <a href="${resolvePath('shop/')}" class="sp-shop-mini" data-nav-link>SHOP</a>
          ${menuToggleMarkup}
        </div>
      </header>

      <!-- Drawer Overlay & Panel -->
      <div class="nav-overlay" data-menu-close aria-hidden="true"></div>
      <nav class="nav-drawer" aria-label="グローバルメニュー">
        <div>
          <a href="${resolvePath('')}" class="nav-drawer-brand" data-nav-link>
            <img src="${resolvePath('logo.png')}" alt="seiza">
            <span>OFFICIAL WEBSITE</span>
          </a>
          <ul class="nav-drawer-list">
            ${drawerLinksHtml}
          </ul>
        </div>
        <div class="nav-drawer-footer">
          <div class="nav-drawer-time" aria-label="時間帯テーマ切替">
            <span class="nav-drawer-time-label">SKY</span>
            <button type="button" class="drawer-time-btn" data-set-time="auto">AUTO</button>
            <button type="button" class="drawer-time-btn" data-set-time="morning">朝</button>
            <button type="button" class="drawer-time-btn" data-set-time="day">昼</button>
            <button type="button" class="drawer-time-btn" data-set-time="evening">夕</button>
            <button type="button" class="drawer-time-btn" data-set-time="night">夜</button>
          </div>
          <div class="nav-drawer-sns">
            ${snsIconsHtml('nav-drawer-sns-link')}
          </div>
          <p class="nav-drawer-copy">${DATA.site.copyright}</p>
        </div>
      </nav>

      <!-- Fixed Bottom-Right SNS Box (PC) -->
      <div class="fixed-sns-box" aria-label="公式SNSリンク">
        ${snsIconsHtml('fixed-sns-link')}
      </div>
    `;

    // Insert right after svg-sprite (and #loading if present)
    const loadingEl = document.getElementById('loading');
    if (loadingEl && loadingEl.parentNode) {
      loadingEl.parentNode.insertBefore(frameFragment, loadingEl.nextSibling);
    } else {
      document.body.prepend(frameFragment);
    }

    // Sub-page top header
    const subHeaderSlot = document.getElementById('sub-header-slot');
    if (subHeaderSlot) {
      const isTransparent = subHeaderSlot.dataset.transparent === 'true';
      const crumb = PAGE_CRUMBS[PAGE] || '';
      const quickNav = NAV_ITEMS.filter((i) => i.key !== 'top').map((item) => {
        const activeCls = item.key === activeKey ? 'is-active' : '';
        return `<a href="${resolvePath(item.href)}" class="${activeCls}" data-nav-link>${item.en}</a>`;
      }).join('');

      subHeaderSlot.innerHTML = `
        <header class="sub-header ${isTransparent ? 'sub-header--transparent' : ''}">
          <a href="${resolvePath('')}" class="sub-header-brand" data-nav-link>
            <img src="${resolvePath('logo.png')}" alt="seiza">
            <span class="sub-header-crumb">${crumb}</span>
          </a>
          <nav class="sub-header-nav" aria-label="ページナビゲーション">
            ${quickNav}
          </nav>
        </header>
      `;
    }

    // Footer
    const footerSlot = document.getElementById('footer-slot');
    if (footerSlot) {
      const isTop = PAGE === 'top';
      const footerBannersHtml = isTop
        ? `
          <div class="footer-banners inview">
            <a href="${resolvePath('shop/')}" class="footer-bnr-card" data-nav-link>
              <div>
                <p class="footer-bnr-en">OFFICIAL SHOP</p>
                <p class="footer-bnr-desc">seizaオリジナルグッズ・アイテムをBOOTH公式ショップにて展開中。</p>
              </div>
              <div class="footer-bnr-foot">
                <span>BOOTH STORE</span>
                ${iconUse('arrow-next', 'icon-arrow')}
              </div>
            </a>
            <a href="${resolvePath('biography/')}" class="footer-bnr-card" data-nav-link>
              <div>
                <p class="footer-bnr-en">BIOGRAPHY</p>
                <p class="footer-bnr-desc">岡山・作陽学園高校発インディーズバンド seiza の軌跡とメンバー紹介。</p>
              </div>
              <div class="footer-bnr-foot">
                <span>PROFILE &amp; MEMBERS</span>
                ${iconUse('arrow-next', 'icon-arrow')}
              </div>
            </a>
            <a href="${resolvePath('contact/')}" class="footer-bnr-card" data-nav-link>
              <div>
                <p class="footer-bnr-en">CONTACT / SNS</p>
                <p class="footer-bnr-desc">出演依頼・お問い合わせはInstagram DMより。各種SNSで最新情報を発信中。</p>
              </div>
              <div class="footer-bnr-foot">
                <span>GET IN TOUCH</span>
                ${iconUse('arrow-next', 'icon-arrow')}
              </div>
            </a>
          </div>
        `
        : '';

      const footerNavHtml = NAV_ITEMS.map((item) => {
        return `<a href="${resolvePath(item.href)}" data-nav-link>${item.en}</a>`;
      }).join('');

      footerSlot.innerHTML = `
        <footer class="site-footer">
          ${footerBannersHtml}
          <div class="footer-bottom">
            <nav class="footer-nav" aria-label="フッターナビゲーション">
              ${footerNavHtml}
            </nav>
            <div class="footer-zodiac" aria-hidden="true">
              <span>♈&#xFE0E;</span><span>♉&#xFE0E;</span><span>♊&#xFE0E;</span><span>♋&#xFE0E;</span><span>♌&#xFE0E;</span><span>♍&#xFE0E;</span><span>♎&#xFE0E;</span><span>♏&#xFE0E;</span><span>♐&#xFE0E;</span><span>♑&#xFE0E;</span><span>♒&#xFE0E;</span><span>♓&#xFE0E;</span>
            </div>
            <p class="footer-copy">${DATA.site.copyright}</p>
          </div>
        </footer>
      `;
    }
  }

  function bindMenu() {
    const toggleBtns = document.querySelectorAll('[data-menu-toggle]');
    const closeTargets = document.querySelectorAll('[data-menu-close]');

    function setOpen(open) {
      document.body.classList.toggle('menu-open', open);
      toggleBtns.forEach((btn) => btn.setAttribute('aria-expanded', open ? 'true' : 'false'));
    }

    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setOpen(!document.body.classList.contains('menu-open'));
      });
    });

    closeTargets.forEach((el) => {
      el.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (document.body.classList.contains('modal-open')) {
          closeModal();
        } else if (document.body.classList.contains('menu-open')) {
          setOpen(false);
        }
      }
    });
  }

  function bindPageTransitions() {
    // Handle bfcache restore gracefully
    window.addEventListener('pageshow', () => {
      document.body.classList.remove('is-leaving');
    });

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-nav-link]');
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || link.target === '_blank') return;

      // Mark internal navigation so TOP loader can run smoothly
      try {
        sessionStorage.setItem('seiza_internal_nav', '1');
      } catch (_) {}

      e.preventDefault();
      document.body.classList.remove('menu-open');
      document.body.classList.add('is-leaving');
      setTimeout(() => {
        window.location.href = href;
      }, 240);
    });
  }

  // Intersection Observer for .inview elements
  let inviewObserver = null;

  function observeInview(root) {
    const scope = root || document;
    const targets = scope.querySelectorAll('.inview:not(.is-visible)');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (!inviewObserver) {
      inviewObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              inviewObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px 120px 0px', threshold: 0.01 }
      );
    }

    targets.forEach((el) => inviewObserver.observe(el));
  }

  // Unified Media Modal (YouTube Video & Flyer Image)
  let modalEl = null;

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement('div');
    modalEl.className = 'media-modal';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.innerHTML = `
      <div class="media-modal-box">
        <div class="media-modal-top">
          <p class="media-modal-title" id="media-modal-title"></p>
          <button type="button" class="media-modal-close" data-modal-close>CLOSE ×</button>
        </div>
        <div class="media-modal-stage" id="media-modal-stage"></div>
        <div class="media-modal-foot" id="media-modal-foot"></div>
      </div>
    `;
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl || e.target.closest('[data-modal-close]')) {
        closeModal();
      }
    });
    document.body.appendChild(modalEl);
    return modalEl;
  }

  function openVideoModal(videoId, title) {
    const modal = ensureModal();
    const titleEl = modal.querySelector('#media-modal-title');
    const stageEl = modal.querySelector('#media-modal-stage');
    const footEl = modal.querySelector('#media-modal-foot');

    titleEl.textContent = title || 'seiza Official Movie';
    stageEl.className = 'media-modal-stage';
    stageEl.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0"
        title="${escapeHtml(title || 'YouTube video player')}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    `;
    footEl.innerHTML = `
      <a href="https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}" target="_blank" rel="noopener noreferrer" class="media-modal-yt">
        WATCH ON YOUTUBE ↗
      </a>
    `;

    document.body.classList.add('modal-open');
    requestAnimationFrame(() => modal.classList.add('is-open'));
  }

  function openImageModal(src, alt) {
    const modal = ensureModal();
    const titleEl = modal.querySelector('#media-modal-title');
    const stageEl = modal.querySelector('#media-modal-stage');
    const footEl = modal.querySelector('#media-modal-foot');

    titleEl.textContent = alt || '';
    stageEl.className = 'media-modal-stage media-modal-stage--image';
    stageEl.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt || '')}">`;
    footEl.innerHTML = '';

    document.body.classList.add('modal-open');
    requestAnimationFrame(() => modal.classList.add('is-open'));
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      const stageEl = modalEl && modalEl.querySelector('#media-modal-stage');
      if (stageEl) stageEl.innerHTML = '';
    }, 320);
  }

  // Global delegate for [data-video-id] and [data-zoom-img]
  function bindMediaDelegates() {
    document.addEventListener('click', (e) => {
      const videoTrigger = e.target.closest('[data-video-id]');
      if (videoTrigger) {
        e.preventDefault();
        openVideoModal(videoTrigger.dataset.videoId, videoTrigger.dataset.videoTitle || '');
        return;
      }

      const imgTrigger = e.target.closest('[data-zoom-img]');
      if (imgTrigger) {
        e.preventDefault();
        openImageModal(imgTrigger.dataset.zoomImg, imgTrigger.dataset.zoomAlt || '');
      }
    });
  }

  function getYtThumb(videoId) {
    return `https://img.youtube.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
  }

  // Time-of-Day Theme Switcher & Live System Clock Sync
  function bindTimeTheme() {
    const T = window.SeizaTime;
    if (!T) return;

    const LABELS = {
      morning: 'MORNING',
      day: 'DAY',
      evening: 'EVENING',
      night: 'NIGHT'
    };

    const KV_ALTS = {
      morning: '淡い朝霧と夜明けの光、静かな湖面',
      day: '淡い星霧の空と三日月、静かな湖面',
      evening: '薄茜と藤紫の夕暮れの空、細い三日月と一番星、静かな湖面',
      night: '満天の星空と三日月、星を映す静かな湖面'
    };

    const switcher = document.getElementById('time-switcher');
    const triggerBtn = document.getElementById('time-switch-trigger');
    const triggerLabel = document.getElementById('time-switch-label');
    const kvBg = document.querySelector('.kv-bg-img');

    function syncUI() {
      const currentTime = T.getTime();
      const currentMode = T.getMode();
      const activeKey = currentMode === 'auto' ? 'auto' : currentTime;

      if (triggerLabel) {
        triggerLabel.textContent = LABELS[currentTime] || 'DAY';
      }
      if (kvBg && KV_ALTS[currentTime]) {
        kvBg.setAttribute('aria-label', KV_ALTS[currentTime]);
      }

      document.querySelectorAll('[data-set-time]').forEach((btn) => {
        const val = btn.dataset.setTime;
        const isActive = val === activeKey;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
    }

    function applyWithFade(nextVal) {
      if (kvBg) {
        kvBg.classList.add('is-switching');
        setTimeout(() => {
          T.setTime(nextVal === 'auto' ? null : nextVal);
          requestAnimationFrame(() => kvBg.classList.remove('is-switching'));
        }, 160);
      } else {
        T.setTime(nextVal === 'auto' ? null : nextVal);
      }
    }

    if (switcher && triggerBtn) {
      triggerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = !switcher.classList.contains('is-open');
        switcher.classList.toggle('is-open', open);
        triggerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      document.addEventListener('click', (e) => {
        if (!switcher.contains(e.target)) {
          switcher.classList.remove('is-open');
          triggerBtn.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && switcher.classList.contains('is-open')) {
          switcher.classList.remove('is-open');
          triggerBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-set-time]');
      if (!btn) return;
      applyWithFade(btn.dataset.setTime);
      if (switcher && triggerBtn) {
        switcher.classList.remove('is-open');
        triggerBtn.setAttribute('aria-expanded', 'false');
      }
    });

    window.addEventListener('seiza:timechange', syncUI);
    syncUI();

    // Auto-update when system clock crosses morning/day/evening/night boundary
    setInterval(() => {
      if (T.getMode() === 'auto') {
        const detected = T.detectSystemTime();
        if (detected !== T.getTime()) {
          applyWithFade('auto');
        }
      }
    }, 60000);
  }

  // Expose public helpers
  window.SeizaUI = {
    BASE,
    PAGE,
    resolvePath,
    escapeHtml,
    formatDate,
    formatDay,
    isUpcoming,
    iconUse,
    observeInview,
    openVideoModal,
    openImageModal,
    closeModal,
    getYtThumb
  };

  document.addEventListener('DOMContentLoaded', () => {
    injectSvgSprite();
    renderFrame();
    bindMenu();
    bindPageTransitions();
    bindMediaDelegates();
    bindTimeTheme();
    observeInview();
  });
})();
