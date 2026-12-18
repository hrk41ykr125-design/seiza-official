/**
 * seiza Official Website — Page-Specific Rendering & Interactions
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const DATA = window.SEIZA_DATA;
    const UI = window.SeizaUI;
    if (!DATA || !UI) return;

    const page = UI.PAGE;
    if (page === 'top') initTopPage(DATA, UI);
    if (page === 'news') initNewsListPage(DATA, UI);
    if (page === 'news-detail') initNewsDetailPage(DATA, UI);
    if (page === 'live') initLivePage(DATA, UI);
    if (page === 'movie') initMoviePage(DATA, UI);
    if (page === 'biography') initBiographyPage(DATA, UI);
    if (page === 'contact') initContactPage(DATA, UI);
  });

  /* ========================================================================
     1. TOP PAGE (Opening Logo Sequence, Star Canvas, Banners, News, Live, Movie)
     ======================================================================== */
  function initTopPage(DATA, UI) {
    initOpeningLoader();
    initStarfieldCanvas();
    renderTopBanners(DATA, UI);
    renderTopNews(DATA, UI);
    renderTopLive(DATA, UI);
    renderTopMovieCarousel(DATA, UI);
    UI.observeInview();
  }

  function initOpeningLoader() {
    const loader = document.getElementById('loading');
    if (!loader) {
      document.body.classList.add('is-loaded', 'is-load-finish');
      return;
    }

    let isInternal = false;
    try {
      isInternal = sessionStorage.getItem('seiza_internal_nav') === '1';
      sessionStorage.removeItem('seiza_internal_nav');
    } catch (_) {}

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minDuration = prefersReduced ? 100 : isInternal ? 550 : 1350;

    let finished = false;
    const finishLoader = () => {
      if (finished) return;
      finished = true;
      document.body.classList.add('is-loaded');
      setTimeout(() => {
        document.body.classList.add('is-load-finish');
      }, 900);
    };

    // Allow impatient click on loader to gracefully reveal immediately
    loader.addEventListener('click', finishLoader);

    const start = performance.now();
    const triggerAfterLoad = () => {
      const elapsed = performance.now() - start;
      const remain = Math.max(0, minDuration - elapsed);
      setTimeout(finishLoader, remain);
    };

    if (document.readyState === 'complete') {
      triggerAfterLoad();
    } else {
      window.addEventListener('load', triggerAfterLoad, { once: true });
      // Hard safety fallback
      setTimeout(finishLoader, minDuration + 1600);
    }
  }

  function initStarfieldCanvas() {
    const canvas = document.getElementById('kv-stars-canvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let stars = [];
    let rafId = null;

    function getCurrentTime() {
      return document.documentElement.dataset.time || 'day';
    }

    function getPalette(timeKey) {
      if (timeKey === 'night') {
        return {
          dot: [236, 244, 252],
          cross: [218, 234, 246],
          baseAlpha: 0.14,
          ampAlpha: 0.34,
          crossThreshold: 0.36
        };
      }
      if (timeKey === 'evening') {
        return {
          dot: [118, 120, 156],
          cross: [188, 162, 148],
          baseAlpha: 0.08,
          ampAlpha: 0.22,
          crossThreshold: 0.24
        };
      }
      if (timeKey === 'morning') {
        return {
          dot: [122, 162, 188],
          cross: [188, 174, 156],
          baseAlpha: 0.06,
          ampAlpha: 0.16,
          crossThreshold: 0.18
        };
      }
      // day
      return {
        dot: [90, 135, 160],
        cross: [110, 152, 178],
        baseAlpha: 0.08,
        ampAlpha: 0.22,
        crossThreshold: 0.26
      };
    }

    function buildStars() {
      const isNight = getCurrentTime() === 'night';
      const count = isNight
        ? Math.min(46, Math.max(22, Math.floor((width * height) / 27000)))
        : Math.min(34, Math.max(16, Math.floor((width * height) / 36000)));

      stars = Array.from({ length: count }, () => ({
        x: isNight ? Math.random() * width : width * (0.34 + Math.random() * 0.62),
        y: isNight ? Math.random() * height * 0.72 : height * (0.12 + Math.random() * 0.56),
        r: Math.random() * 1.45 + 0.6,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.011 + 0.004,
        isCross: Math.random() > (isNight ? 0.78 : 0.72)
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const pal = getPalette(getCurrentTime());
      for (const s of stars) {
        s.phase += s.speed;
        const alpha = pal.baseAlpha + (Math.sin(s.phase) + 1) * pal.ampAlpha;
        ctx.fillStyle = `rgba(${pal.dot[0]}, ${pal.dot[1]}, ${pal.dot[2]}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.isCross && alpha > pal.crossThreshold) {
          const arm = s.r * 4.4;
          ctx.strokeStyle = `rgba(${pal.cross[0]}, ${pal.cross[1]}, ${pal.cross[2]}, ${(alpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, s.y);
          ctx.lineTo(s.x + arm, s.y);
          ctx.moveTo(s.x, s.y - arm);
          ctx.lineTo(s.x, s.y + arm);
          ctx.stroke();
        }
      }
      rafId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('seiza:timechange', buildStars);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        draw();
      }
    });
  }

  function renderTopBanners(DATA, UI) {
    const track = document.getElementById('top-bnr-track');
    const dotsEl = document.getElementById('top-bnr-dots');
    const prevBtn = document.getElementById('top-bnr-prev');
    const nextBtn = document.getElementById('top-bnr-next');
    if (!track || !dotsEl) return;

    const items = DATA.banners;
    track.innerHTML = items.map((bnr) => {
      const imgSrc = UI.resolvePath(bnr.image);
      const href = UI.resolvePath(bnr.href);
      const isMist = bnr.theme === 'mist-logo';
      const logoHtml = (bnr.theme === 'night-logo' || isMist)
        ? `<img src="${UI.resolvePath('logo.png')}" alt="" class="bnr-card-logo" aria-hidden="true">`
        : '';

      return `
        <a href="${href}" class="bnr-card ${isMist ? 'bnr-card--mist' : ''}" data-nav-link>
          <img src="${imgSrc}" alt="${UI.escapeHtml(bnr.title)}" class="bnr-card-bg" loading="lazy">
          <span class="bnr-card-shade" aria-hidden="true"></span>
          ${logoHtml}
          <div class="bnr-card-body">
            <span class="bnr-card-label">${UI.escapeHtml(bnr.label)}</span>
            <p class="bnr-card-title">${UI.escapeHtml(bnr.title)}</p>
            <p class="bnr-card-sub">${UI.escapeHtml(bnr.sub)}</p>
          </div>
        </a>
      `;
    }).join('');

    let currentIndex = 0;
    let timer = null;

    function getMaxIndex() {
      const visible = window.innerWidth <= 960 ? 1 : 3;
      return Math.max(0, items.length - visible);
    }

    function renderDots() {
      const maxIdx = getMaxIndex();
      dotsEl.innerHTML = Array.from({ length: maxIdx + 1 }, (_, i) => {
        return `<button type="button" class="bnr-dot ${i === currentIndex ? 'is-active' : ''}" data-bnr-dot="${i}" aria-label="スライド ${i + 1}"></button>`;
      }).join('');
    }

    function updatePosition(animate) {
      const maxIdx = getMaxIndex();
      if (currentIndex > maxIdx) currentIndex = 0;
      if (currentIndex < 0) currentIndex = maxIdx;

      const card = track.querySelector('.bnr-card');
      if (!card) return;
      const gap = 24;
      const step = card.getBoundingClientRect().width + gap;
      if (animate) track.classList.add('is-sliding');
      track.style.transform = `translateX(${-currentIndex * step}px)`;

      dotsEl.querySelectorAll('.bnr-dot').forEach((d, idx) => {
        d.classList.toggle('is-active', idx === currentIndex);
      });
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(() => {
        currentIndex = currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;
        updatePosition(true);
      }, 5500);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    dotsEl.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-bnr-dot]');
      if (!dot) return;
      currentIndex = Number(dot.dataset.bnrDot);
      updatePosition(true);
      startAuto();
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentIndex -= 1;
        updatePosition(true);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentIndex += 1;
        updatePosition(true);
        startAuto();
      });
    }

    track.addEventListener('mouseenter', stopAuto);
    track.addEventListener('mouseleave', startAuto);

    renderDots();
    window.addEventListener('resize', () => {
      renderDots();
      updatePosition(false);
    });

    // Wait until initial entrance finishes before activating slide transitions
    setTimeout(() => {
      startAuto();
    }, 2400);
  }

  function renderTopNews(DATA, UI) {
    const listEl = document.getElementById('top-news-list');
    if (!listEl) return;

    const latest = DATA.news.slice(0, 4);
    listEl.innerHTML = latest.map((item) => `
      <li class="news-row">
        <a href="${UI.resolvePath('news/detail.html?id=' + encodeURIComponent(item.id))}" class="news-row-link" data-nav-link>
          <time class="news-row-date" datetime="${item.date}">${UI.formatDate(item.date)}</time>
          <span class="cat-badge">${UI.escapeHtml(item.category)}</span>
          <span class="news-row-title">${UI.escapeHtml(item.title)}</span>
          <span class="news-row-arrow">${UI.iconUse('arrow-next', 'icon-arrow')}</span>
        </a>
      </li>
    `).join('');
  }

  function renderTopLive(DATA, UI) {
    const listEl = document.getElementById('top-live-list');
    if (!listEl) return;

    const latest = DATA.lives.slice(0, 3);
    listEl.innerHTML = latest.map((live) => buildLiveRowHtml(live, UI)).join('');
  }

  function renderTopMovieCarousel(DATA, UI) {
    const track = document.getElementById('top-movie-track');
    const prevBtn = document.getElementById('top-movie-prev');
    const nextBtn = document.getElementById('top-movie-next');
    const counterEl = document.getElementById('top-movie-counter');
    if (!track) return;

    const videos = DATA.videos.slice(0, 8);
    track.innerHTML = videos.map((v) => `
      <div class="movie-slide">
        <button type="button" class="movie-card" data-video-id="${UI.escapeHtml(v.id)}" data-video-title="${UI.escapeHtml(v.title)}">
          <div class="movie-thumb-shell">
            <div class="movie-thumb-frame">
              <img src="${UI.getYtThumb(v.id)}" alt="${UI.escapeHtml(v.title)}" class="movie-thumb-img" loading="lazy">
              <span class="movie-play-circle" aria-hidden="true">${UI.iconUse('play')}</span>
            </div>
          </div>
          <div class="movie-card-meta">
            <p class="movie-card-sub">${UI.escapeHtml(v.sub)}</p>
            <p class="movie-card-title">${UI.escapeHtml(v.title)}</p>
          </div>
        </button>
      </div>
    `).join('');

    let idx = 0;
    function getMax() {
      return window.innerWidth <= 960 ? videos.length - 1 : Math.max(0, videos.length - 2);
    }

    function pad2(n) {
      return String(n).padStart(2, '0');
    }

    function update() {
      const max = getMax();
      if (idx > max) idx = 0;
      if (idx < 0) idx = max;
      const slide = track.querySelector('.movie-slide');
      if (!slide) return;
      const gap = 32;
      const step = slide.getBoundingClientRect().width + gap;
      track.style.transform = `translateX(${-idx * step}px)`;
      if (counterEl) {
        counterEl.textContent = `${pad2(idx + 1)} / ${pad2(videos.length)}`;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        idx -= 1;
        update();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        idx += 1;
        update();
      });
    }

    // Touch swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        idx += diff > 0 ? 1 : -1;
        update();
      }
    }, { passive: true });

    window.addEventListener('resize', update);
    update();
  }

  /* ========================================================================
     2. NEWS LIST PAGE
     ======================================================================== */
  function initNewsListPage(DATA, UI) {
    const listEl = document.getElementById('news-list-container');
    const filterEl = document.getElementById('news-filter-list');
    const pagerEl = document.getElementById('news-pager');
    const countEl = document.getElementById('news-count');
    if (!listEl || !filterEl) return;

    const categories = ['ALL', 'LIVE', 'SHOP', 'MOVIE', 'INFO'];
    const perPage = 6;
    let activeCat = 'ALL';
    let currentPage = 1;

    function renderFilters() {
      filterEl.innerHTML = categories.map((cat) => `
        <button type="button" class="filter-btn ${cat === activeCat ? 'is-active' : ''}" data-cat="${cat}">
          ${cat}
        </button>
      `).join('');
    }

    function renderList() {
      const filtered = activeCat === 'ALL'
        ? DATA.news
        : DATA.news.filter((n) => n.category === activeCat);

      const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      if (currentPage > totalPages) currentPage = 1;

      const slice = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

      if (countEl) {
        countEl.textContent = `${filtered.length} ARTICLES`;
      }

      listEl.innerHTML = slice.map((item) => `
        <li class="news-row">
          <a href="${UI.resolvePath('news/detail.html?id=' + encodeURIComponent(item.id))}" class="news-row-link" data-nav-link>
            <time class="news-row-date" datetime="${item.date}">${UI.formatDate(item.date)}</time>
            <span class="cat-badge">${UI.escapeHtml(item.category)}</span>
            <span class="news-row-title">${UI.escapeHtml(item.title)}</span>
            <span class="news-row-arrow">${UI.iconUse('arrow-next', 'icon-arrow')}</span>
          </a>
        </li>
      `).join('');

      if (pagerEl) {
        if (totalPages <= 1) {
          pagerEl.innerHTML = '';
        } else {
          const pagesHtml = Array.from({ length: totalPages }, (_, i) => {
            const p = i + 1;
            return `<button type="button" class="pager-btn ${p === currentPage ? 'is-active' : ''}" data-page="${p}">${p}</button>`;
          }).join('');

          pagerEl.innerHTML = `
            <button type="button" class="pager-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''} aria-label="前のページ">
              ${UI.iconUse('arrow-prev', 'icon-arrow')}
            </button>
            ${pagesHtml}
            <button type="button" class="pager-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''} aria-label="次のページ">
              ${UI.iconUse('arrow-next', 'icon-arrow')}
            </button>
          `;
        }
      }
    }

    filterEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      activeCat = btn.dataset.cat;
      currentPage = 1;
      renderFilters();
      renderList();
    });

    if (pagerEl) {
      pagerEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-page]');
        if (!btn || btn.disabled) return;
        currentPage = Number(btn.dataset.page);
        renderList();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    renderFilters();
    renderList();
  }

  /* ========================================================================
     3. NEWS DETAIL PAGE
     ======================================================================== */
  function initNewsDetailPage(DATA, UI) {
    const root = document.getElementById('news-detail-root');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const idx = Math.max(0, DATA.news.findIndex((n) => n.id === id));
    const article = DATA.news[idx] || DATA.news[0];
    const newer = idx > 0 ? DATA.news[idx - 1] : null;
    const older = idx < DATA.news.length - 1 ? DATA.news[idx + 1] : null;

    document.title = `${article.title} | NEWS | seiza Official Website`;

    const paragraphsHtml = (article.paragraphs || [])
      .map((p) => `<p>${UI.escapeHtml(p)}</p>`)
      .join('');

    const specsHtml = article.specs && article.specs.length
      ? `
        <div class="article-specs">
          <h2 class="article-specs-heading">■ ${UI.escapeHtml(article.specsHeading || '概要')}</h2>
          <dl class="article-specs-list">
            ${article.specs.map((s) => `
              <div class="article-spec-row">
                <dt class="article-spec-label">${UI.escapeHtml(s.label)}</dt>
                <dd>${UI.escapeHtml(s.value)}</dd>
              </div>
            `).join('')}
          </dl>
        </div>
      `
      : '';

    const imageHtml = article.image
      ? `
        <figure class="article-figure">
          <img
            src="${UI.resolvePath(article.image)}"
            alt="${UI.escapeHtml(article.imageAlt || article.title)}"
            data-zoom-img="${UI.resolvePath(article.image)}"
            data-zoom-alt="${UI.escapeHtml(article.title)}"
          >
          <figcaption class="article-figure-hint">CLICK IMAGE TO ENLARGE</figcaption>
        </figure>
      `
      : '';

    const videoHtml = article.videoId
      ? `
        <div class="article-video-embed">
          <iframe
            src="https://www.youtube.com/embed/${encodeURIComponent(article.videoId)}?rel=0"
            title="${UI.escapeHtml(article.title)}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
        </div>
      `
      : '';

    const linksHtml = article.links && article.links.length
      ? `
        <div class="article-links">
          ${article.links.map((lk) => {
            const iconKey = lk.type === 'youtube' ? 'youtube'
              : lk.type === 'instagram' ? 'instagram'
              : lk.type === 'shop' ? 'shop'
              : 'external';
            return `
              <a href="${lk.url}" target="_blank" rel="noopener noreferrer" class="article-ext-link">
                ${UI.iconUse(iconKey)}
                <span>${UI.escapeHtml(lk.label)}</span>
                ${UI.iconUse('external')}
              </a>
            `;
          }).join('')}
        </div>
      `
      : '';

    const adjHtml = `
      <div class="article-adj-links">
        ${newer ? `<a href="${UI.resolvePath('news/detail.html?id=' + encodeURIComponent(newer.id))}" class="article-adj-link" data-nav-link>${UI.iconUse('arrow-prev', 'icon-arrow')}<span>NEWER</span></a>` : ''}
        ${older ? `<a href="${UI.resolvePath('news/detail.html?id=' + encodeURIComponent(older.id))}" class="article-adj-link" data-nav-link><span>OLDER</span>${UI.iconUse('arrow-next', 'icon-arrow')}</a>` : ''}
      </div>
    `;

    root.innerHTML = `
      <article class="article-container inview is-visible">
        <div class="article-meta">
          <time class="article-date" datetime="${article.date}">${UI.formatDate(article.date)} ${UI.formatDay(article.date)}</time>
          <span class="cat-badge">${UI.escapeHtml(article.category)}</span>
        </div>
        <h1 class="article-title">${UI.escapeHtml(article.title)}</h1>
        <div class="article-body">
          ${paragraphsHtml}
          ${specsHtml}
          ${videoHtml}
          ${imageHtml}
          ${linksHtml}
        </div>
        <nav class="article-nav" aria-label="記事ナビゲーション">
          <a href="${UI.resolvePath('news/')}" class="back-link" data-nav-link>
            ${UI.iconUse('arrow-prev', 'icon-arrow')}
            <span>BACK TO NEWS</span>
          </a>
          ${adjHtml}
        </nav>
      </article>
    `;
  }

  /* ========================================================================
     4. LIVE PAGE
     ======================================================================== */
  function buildLiveRowHtml(live, UI) {
    const upcoming = UI.isUpcoming(live.date);
    const badgeHtml = upcoming
      ? `<span class="cat-badge cat-badge--upcoming">UPCOMING</span>`
      : `<span class="cat-badge cat-badge--outline">${UI.escapeHtml(live.area || 'LIVE')}</span>`;

    const actions = [];
    if (live.newsId) {
      actions.push(`
        <a href="${UI.resolvePath('news/detail.html?id=' + encodeURIComponent(live.newsId))}" class="live-mini-link" data-nav-link>
          <span>DETAIL</span>
        </a>
      `);
    }
    if (live.videoId) {
      actions.push(`
        <button type="button" class="live-mini-link" data-video-id="${UI.escapeHtml(live.videoId)}" data-video-title="${UI.escapeHtml(live.title)}">
          <span>MOVIE</span>
        </button>
      `);
    }
    if (live.flyer && !live.newsId) {
      actions.push(`
        <button type="button" class="live-mini-link" data-zoom-img="${UI.resolvePath(live.flyer)}" data-zoom-alt="${UI.escapeHtml(live.title)}">
          <span>FLYER</span>
        </button>
      `);
    }

    return `
      <li class="live-row">
        <div class="live-row-date-wrap">
          <div class="live-row-date">
            <time datetime="${live.date}">${UI.formatDate(live.date)}</time>
            <span class="live-row-day">${UI.formatDay(live.date)}</span>
          </div>
          <div class="live-row-meta">
            ${badgeHtml}
          </div>
        </div>
        <div>
          <p class="live-row-title">${UI.escapeHtml(live.title)}</p>
          <p class="live-row-venue">${UI.escapeHtml(live.venue)}${live.time ? ' ／ ' + UI.escapeHtml(live.time) : ''}</p>
          ${live.award ? `<span class="live-row-award">✦ ${UI.escapeHtml(live.award)}</span>` : ''}
        </div>
        <div class="live-row-actions">
          ${actions.join('')}
        </div>
      </li>
    `;
  }

  function initLivePage(DATA, UI) {
    const listEl = document.getElementById('live-list-container');
    const filterEl = document.getElementById('live-filter-list');
    const countEl = document.getElementById('live-count');
    if (!listEl || !filterEl) return;

    const filters = ['ALL', '2026', '2025'];
    let activeYear = 'ALL';

    function renderFilters() {
      filterEl.innerHTML = filters.map((y) => `
        <button type="button" class="filter-btn ${y === activeYear ? 'is-active' : ''}" data-year="${y}">
          ${y}
        </button>
      `).join('');
    }

    function renderList() {
      const filtered = activeYear === 'ALL'
        ? DATA.lives
        : DATA.lives.filter((l) => l.date.startsWith(activeYear));

      if (countEl) {
        countEl.textContent = `${filtered.length} SHOWS`;
      }
      listEl.innerHTML = filtered.map((live) => buildLiveRowHtml(live, UI)).join('');
    }

    filterEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-year]');
      if (!btn) return;
      activeYear = btn.dataset.year;
      renderFilters();
      renderList();
    });

    renderFilters();
    renderList();
  }

  /* ========================================================================
     5. MOVIE PAGE
     ======================================================================== */
  function initMoviePage(DATA, UI) {
    const gridEl = document.getElementById('movie-grid-container');
    const filterEl = document.getElementById('movie-filter-list');
    const countEl = document.getElementById('movie-count');
    if (!gridEl || !filterEl) return;

    const tags = ['ALL', 'LIVE', 'CONTEST'];
    let activeTag = 'ALL';

    function renderFilters() {
      filterEl.innerHTML = tags.map((tag) => `
        <button type="button" class="filter-btn ${tag === activeTag ? 'is-active' : ''}" data-tag="${tag}">
          ${tag}
        </button>
      `).join('');
    }

    function renderGrid() {
      const filtered = activeTag === 'ALL'
        ? DATA.videos
        : DATA.videos.filter((v) => v.tag === activeTag);

      if (countEl) {
        countEl.textContent = `${filtered.length} VIDEOS`;
      }

      gridEl.innerHTML = filtered.map((v) => `
        <button type="button" class="movie-grid-card" data-video-id="${UI.escapeHtml(v.id)}" data-video-title="${UI.escapeHtml(v.title)}">
          <div class="movie-grid-thumb">
            <img src="${UI.getYtThumb(v.id)}" alt="${UI.escapeHtml(v.title)}" loading="lazy">
            <div class="movie-grid-overlay">
              <span class="movie-grid-play" aria-hidden="true">${UI.iconUse('play')}</span>
            </div>
            <span class="movie-grid-tag">${UI.escapeHtml(v.tag)}</span>
          </div>
          <p class="movie-grid-sub">${UI.escapeHtml(v.sub)}</p>
          <p class="movie-grid-title">${UI.escapeHtml(v.title)}</p>
        </button>
      `).join('');
    }

    filterEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tag]');
      if (!btn) return;
      activeTag = btn.dataset.tag;
      renderFilters();
      renderGrid();
    });

    renderFilters();
    renderGrid();

    // Auto-open modal if ?play=VIDEO_ID is passed
    const playId = new URLSearchParams(window.location.search).get('play');
    if (playId) {
      const found = DATA.videos.find((v) => v.id === playId);
      if (found) {
        setTimeout(() => UI.openVideoModal(found.id, found.title), 300);
      }
    }
  }

  /* ========================================================================
     6. BIOGRAPHY PAGE
     ======================================================================== */
  function initBiographyPage(DATA, UI) {
    const bio = DATA.biography;
    const storyEl = document.getElementById('bio-story');
    const timelineEl = document.getElementById('bio-timeline');
    const currentEl = document.getElementById('bio-members-current');
    const oldEl = document.getElementById('bio-members-2025');
    const supportEl = document.getElementById('bio-members-support');

    if (storyEl) {
      storyEl.innerHTML = bio.intro.map((p) => `<p>${UI.escapeHtml(p)}</p>`).join('');
    }

    if (timelineEl) {
      timelineEl.innerHTML = bio.timeline.map((item) => `
        <li class="timeline-item">
          <div class="timeline-year">${UI.escapeHtml(item.year)}</div>
          <div class="timeline-text">${UI.escapeHtml(item.text)}</div>
        </li>
      `).join('');
    }

    const renderMemberCard = (m) => `
      <li class="member-card">
        <p class="member-role">${UI.escapeHtml(m.role)}</p>
        <div class="member-name-line">
          <span class="member-name">${UI.escapeHtml(m.name)}</span>
          <span class="member-romaji">${UI.escapeHtml(m.romaji)}</span>
        </div>
        <div class="member-sns-list">
          ${m.sns.map((s) => `
            <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="member-sns-pill">
              ${UI.iconUse(s.platform)}
              <span>${UI.escapeHtml(s.handle)}</span>
            </a>
          `).join('')}
        </div>
      </li>
    `;

    if (currentEl) {
      currentEl.innerHTML = bio.membersCurrent.map(renderMemberCard).join('');
    }

    if (oldEl) {
      oldEl.innerHTML = bio.members2025.map(renderMemberCard).join('');
    }

    if (supportEl) {
      supportEl.innerHTML = bio.supportMembers2025.map((s) => `
        <li class="support-card">
          <p class="support-name">${UI.escapeHtml(s.name)}</p>
          <p class="support-role">${UI.escapeHtml(s.role)}</p>
        </li>
      `).join('');
    }
  }

  /* ========================================================================
     7. CONTACT PAGE
     ======================================================================== */
  function initContactPage(DATA, UI) {
    const snsGrid = document.getElementById('contact-sns-grid');
    if (!snsGrid) return;

    const snsOrder = ['instagram', 'youtube', 'tiktok', 'shop'];
    snsGrid.innerHTML = snsOrder.map((key) => {
      const s = DATA.site.sns[key];
      return `
        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="contact-sns-card">
          <div class="contact-sns-left">
            <span class="contact-sns-icon">${UI.iconUse(key)}</span>
            <div>
              <p class="contact-sns-name">${UI.escapeHtml(s.label)}</p>
              <p class="contact-sns-handle">${UI.escapeHtml(s.handle)}</p>
            </div>
          </div>
          ${UI.iconUse('arrow-next', 'icon-arrow')}
        </a>
      `;
    }).join('');
  }
})();
