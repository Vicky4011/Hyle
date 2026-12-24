/* Hyle Entertainment — Hash-routed SPA (Supabase-powered) */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const REDUCED_MOTION = matchMedia('(prefers-reduced-motion: reduce)').matches;

const ARROW_SVG = `<svg class="icon-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const sbClient = typeof window.createHyleSupabase === 'function' ? window.createHyleSupabase() : null;
let SITE = structuredClone(window.DEFAULT_SITE_CONFIG);

const esc = str =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

function applyGlobalBrandAndTheme() {
  const { brand, theme } = SITE;
  const root = document.documentElement;
  if (theme) {
    if (theme.midnight) root.style.setProperty('--midnight', theme.midnight);
    if (theme.slateBlue) root.style.setProperty('--slate-blue', theme.slateBlue);
    if (theme.rangerGold) root.style.setProperty('--ranger-gold', theme.rangerGold);
    if (theme.sky) root.style.setProperty('--sky', theme.sky);
    if (theme.mist) root.style.setProperty('--mist', theme.mist);
    if (theme.white) root.style.setProperty('--white', theme.white);
  }

  const metaDesc = $('meta[name="description"]');
  if (metaDesc && brand.metaDescription) metaDesc.setAttribute('content', brand.metaDescription);

  const ogTitle = $('meta[property="og:title"]');
  if (ogTitle && brand.studioName) ogTitle.setAttribute('content', brand.studioName);

  const ogDesc = $('meta[property="og:description"]');
  if (ogDesc && brand.tagline) ogDesc.setAttribute('content', brand.tagline);

  const headerImg = $('.brand img');
  if (headerImg && brand.wordmarkUrl) headerImg.src = brand.wordmarkUrl;

  const footerImg = $('.footer-logo img');
  if (footerImg && brand.footerLogoUrl) footerImg.src = brand.footerLogoUrl;

  const tagline = $('.footer-tagline');
  if (tagline) tagline.textContent = brand.tagline;

  const matter = $('.footer-matter');
  if (matter) matter.textContent = brand.matterLabel;

  const mailLinks = $$('.footer-col a[href^="mailto:"]');
  if (mailLinks[0]) {
    mailLinks[0].href = `mailto:${brand.generalEmailHref || brand.generalEmail}`;
    mailLinks[0].textContent = brand.generalEmail;
  }
  if (mailLinks[1]) {
    mailLinks[1].href = `mailto:${brand.pressEmailHref || brand.pressEmail}`;
    mailLinks[1].textContent = brand.pressEmail;
  }

  const locEl = $('.footer-muted');
  if (locEl) locEl.textContent = brand.location;

  const bottomSpans = $$('.footer-bottom span');
  if (bottomSpans[0]) {
    bottomSpans[0].innerHTML = `&copy; <span id="yr">${new Date().getFullYear()}</span> ${esc(brand.studioName)}`;
  }
  if (bottomSpans[2]) bottomSpans[2].textContent = brand.tagline;

  const backLink = $('.footer-bottom a');
  if (backLink) {
    backLink.innerHTML = `${esc(brand.footerBackLabel || 'Back to the beginning')} <span aria-hidden="true">→</span>`;
  }
}

const newsletterBand = () => {
  const nl = SITE.newsletter;
  return `
<section class="newsletter-band" data-reveal>
  <div class="container newsletter-grid">
    <div>
      <p class="eyebrow eyebrow--light">${esc(nl.eyebrow)}</p>
      <h2>${esc(nl.title)}</h2>
      <p class="newsletter-sub">${esc(nl.sub)}</p>
    </div>
    <div>
      <form data-newsletter novalidate>
        <div class="newsletter-form-row">
          <label class="skip-link" for="nl-email">Email address</label>
          <input id="nl-email" type="email" required placeholder="${esc(nl.placeholder)}" autocomplete="email">
          <button class="btn btn--gold" type="submit">${esc(nl.buttonLabel)} ${ARROW_SVG}</button>
        </div>
        <p class="newsletter-helper">${esc(sbClient ? 'Updates sent straight from our Supabase mailing list.' : nl.helper)}</p>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>
</section>`;
};

const artBgStyle = url =>
  url ? ` style="background-image:linear-gradient(to top, rgba(33,30,52,0.52), rgba(33,30,52,0.08)), url('${esc(url)}');background-size:cover;background-position:center;"` : '';

const portfolioCards = () => `
<div class="card-grid-3">
  ${(SITE.portfolio.cards || []).map(card => {
    const isLink = Boolean(card.href);
    const tagOpen = isLink ? `<a class="game-card" href="${esc(card.href)}">` : `<article class="game-card">`;
    const tagClose = isLink ? `</a>` : `</article>`;
    const foot = isLink
      ? `<div class="card-foot"><span>${esc(card.ctaLabel || 'Explore project')}</span>${ARROW_SVG}</div>`
      : `<div class="card-foot card-foot--slot">${esc(card.ctaLabel || 'PORTFOLIO SLOT · REPLACE OR REMOVE')}</div>`;
    return `
  ${tagOpen}
    <div class="card-art ${card.muted ? 'card-art--muted' : ''}"${artBgStyle(card.imageUrl)}>
      ${card.imageUrl ? '' : `<span class="card-art-label">${esc(card.artLabel)}</span>`}
      <span class="card-art-study">${esc(card.studyLabel)}</span>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span>${esc(card.genre)}</span>
        <span class="card-pill">${esc(card.status)}</span>
      </div>
      <h3>${esc(card.title)}</h3>
      <p>${esc(card.summary)}</p>
      ${foot}
    </div>
  ${tagClose}`;
  }).join('')}
</div>`;

const newsCards = () => `
<div class="card-grid-3">
  ${(SITE.news.cards || []).map(card => `
  <article class="news-card">
    <div class="news-art"${artBgStyle(card.imageUrl)}>
      ${card.imageUrl ? '' : `<span>${esc(card.artTop)}</span><span>${esc(card.artBottom)}</span>`}
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span>${esc(card.category)}</span>
        <span>|</span>
        <span>${esc(card.date)}</span>
      </div>
      <h3>${esc(card.title)}</h3>
      <p>${esc(card.summary)}</p>
      <div class="card-foot card-foot--slot">${esc(card.footer)}</div>
    </div>
  </article>`).join('')}
</div>`;

const pageBanner = (eyebrow, title, subtitle) => `
<section class="page-banner">
  <div class="container">
    <p class="eyebrow">${esc(eyebrow)}</p>
    <h1>${esc(title)}</h1>
    <p>${esc(subtitle)}</p>
  </div>
</section>`;

const PAGES = {
  home: () => {
    const h = SITE.hero;
    const f = SITE.featured;
    const p = SITE.portfolio;
    const a = SITE.about;
    const n = SITE.news;
    return `
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${esc(h.eyebrow)}</p>
      <h1 class="hero-title">${esc(h.titleLine1)} <em>${esc(h.titleLine2)}</em></h1>
      <p class="hero-lead">${h.lead}</p>
      <div class="hero-ctas">
        <a class="btn btn--gold" href="${esc(h.primaryCtaHref)}">${esc(h.primaryCtaLabel)} ${ARROW_SVG}</a>
        <a class="btn btn--outline" href="${esc(h.secondaryCtaHref)}">${esc(h.secondaryCtaLabel)} ${ARROW_SVG}</a>
      </div>
      <p class="hero-note">${esc(h.note)}</p>
    </div>

    <div class="hero-stage">
      <p class="mascot-bubble" id="mascot-bubble" aria-live="polite"></p>
      <button class="mascot-btn" id="mascot-btn" type="button" aria-label="The Hyle Ranger mascot. Click to chat.">
        <img src="${esc(h.mascotUrl)}" width="590" height="590" alt="${esc(h.mascotAlt)}">
      </button>
    </div>
  </div>
</section>

<section class="section-featured">
  <div class="container">
    <div class="section-head" data-reveal>
      <div>
        <p class="eyebrow">${esc(f.sectionEyebrow)}</p>
        <h2>${esc(f.sectionTitle)}</h2>
        <p class="section-sub">${esc(f.sectionSub)}</p>
      </div>
      <a class="btn btn--outline" href="#/games/featured">${esc(f.sectionCtaLabel)} ${ARROW_SVG}</a>
    </div>

    <article class="featured-card" data-reveal>
      <div class="featured-art"${artBgStyle(f.artImageUrl)}>
        ${f.artImageUrl ? '' : `<span class="art-center-label">${esc(f.artLabel)}</span>`}
        <div class="art-corners" aria-hidden="true">
          <span>${esc(f.cornerLeft)}</span>
          <span>${esc(f.cornerRight)}</span>
        </div>
      </div>
      <div class="featured-body">
        <div class="meta-row">
          <span class="meta-genre">${esc(f.genre)}</span>
          <span class="status-badge">${esc(f.status)}</span>
        </div>
        <h3>${esc(f.title)}</h3>
        <p class="featured-hook">${esc(f.hook)}</p>
        <p class="featured-summary">${esc(f.summary)}</p>
        <div class="spec-grid">
          <div>
            <span class="spec-label">PLATFORMS</span>
            <span class="spec-val">${esc(f.platforms)}</span>
          </div>
          <div>
            <span class="spec-label">RELEASE</span>
            <span class="spec-val">${esc(f.release)}</span>
          </div>
          <div>
            <span class="spec-label">PRICE</span>
            <span class="spec-val">${esc(f.price)}</span>
          </div>
        </div>
        <div>
          <a class="btn btn--gold" href="#/games/featured">${esc(f.ctaLabel)} ${ARROW_SVG}</a>
        </div>
      </div>
    </article>
  </div>
</section>

<section class="section-games">
  <div class="container">
    <div class="section-head" data-reveal>
      <div>
        <p class="eyebrow">${esc(p.sectionEyebrow)}</p>
        <h2>${esc(p.sectionTitle)}</h2>
        <p class="section-sub">${esc(p.sectionSub)}</p>
      </div>
      <a class="btn btn--outline" href="#/games">${esc(p.sectionCtaLabel)} ${ARROW_SVG}</a>
    </div>
    ${portfolioCards()}
  </div>
</section>

<section class="about-band">
  <div class="container about-grid">
    <div class="orbital-emblem" data-reveal="zoom" aria-hidden="true">
      <span class="orbital-ring"></span>
      <span class="orbital-ring orbital-ring--inner"></span>
      <span class="orbital-core"></span>
    </div>
    <div class="about-center" data-reveal>
      <p class="eyebrow eyebrow--light">${esc(a.bandEyebrow)}</p>
      <h2>${esc(a.bandTitle)}</h2>
      <p>${a.bandCopy}</p>
      <a class="btn btn--sky" href="#/about">${esc(a.bandCtaLabel)} ${ARROW_SVG}</a>
    </div>
    <aside class="about-callout" data-reveal="right">
      <p class="eyebrow">${esc(a.calloutEyebrow)}</p>
      <p class="hyle-word">${esc(a.calloutWord)}</p>
      <p class="about-callout-cap">${esc(a.calloutCap)}</p>
    </aside>
  </div>
</section>

<section class="section-news">
  <div class="container">
    <div class="section-head" data-reveal>
      <div>
        <p class="eyebrow">${esc(n.sectionEyebrow)}</p>
        <h2>${esc(n.sectionTitle)}</h2>
        <p class="section-sub">${esc(n.sectionSub)}</p>
      </div>
      <a class="btn btn--outline" href="#/news">${esc(n.sectionCtaLabel)} ${ARROW_SVG}</a>
    </div>
    ${newsCards()}
  </div>
</section>

${newsletterBand()}`;
  },

  games: () => {
    const p = SITE.portfolio;
    return `
${pageBanner(p.pageEyebrow, p.pageTitle, p.pageSub)}
<section class="page-section page-section--mist">
  <div class="container">
    <div class="notice-box">${esc(p.pageNotice)}</div>
    ${portfolioCards()}
  </div>
</section>
${newsletterBand()}`;
  },

  featured: () => {
    const f = SITE.featured;
    return `
${pageBanner(f.cornerLeft, f.title, f.hook)}
<section class="page-section">
  <div class="container">
    <div class="notice-box">${esc(f.notice)}</div>
    <div class="two-col">
      <div class="featured-art" style="min-height:360px${f.artImageUrl ? `;background-image:url('${esc(f.artImageUrl)}');background-size:cover;background-position:center;` : ''}">
        ${f.artImageUrl ? '' : `<span class="art-center-label">${esc(f.artLabel)}</span>`}
        <div class="art-corners" aria-hidden="true"><span>${esc(f.cornerLeft)}</span><span>${esc(f.cornerRight)}</span></div>
      </div>
      <div>
        <p class="eyebrow">OVERVIEW</p>
        <h2 style="font-size:2.4rem;margin-bottom:1rem">About the project</h2>
        <p>${esc(f.summary)}</p>
        <table class="info-table" style="margin:1.5rem 0 2rem">
          <tr><th>Genre</th><td>${esc(f.genre)}</td></tr>
          <tr><th>Status</th><td>${esc(f.status)}</td></tr>
          <tr><th>Platforms</th><td>${esc(f.platforms)}</td></tr>
          <tr><th>Release</th><td>${esc(f.release)}</td></tr>
          <tr><th>Price</th><td>${esc(f.price)}</td></tr>
        </table>
        <div class="hero-ctas">
          <a class="btn btn--gold" href="#/contact">Request press info ${ARROW_SVG}</a>
          <a class="btn btn--outline" href="#/games">Back to games ${ARROW_SVG}</a>
        </div>
      </div>
    </div>
  </div>
</section>
${newsletterBand()}`;
  },

  about: () => {
    const a = SITE.about;
    const b = SITE.brand;
    return `
${pageBanner(a.pageEyebrow, a.pageTitle, a.pageSub)}
<section class="page-section">
  <div class="container two-col">
    <div>
      <p class="eyebrow">THE STUDIO</p>
      <h2 style="font-size:2.4rem;margin-bottom:1rem">${esc(a.storyHeading)}</h2>
      <p>${esc(a.storyBody)}</p>
    </div>
    <div>
      <p class="eyebrow">AT A GLANCE</p>
      <table class="info-table">
        <tr><th>Studio</th><td>${esc(b.studioName)}</td></tr>
        <tr><th>Location</th><td>${esc(b.location)}</td></tr>
        <tr><th>Focus</th><td>${esc(a.focus)}</td></tr>
        <tr><th>Name origin</th><td>${a.nameOrigin}</td></tr>
      </table>
    </div>
  </div>
</section>
${newsletterBand()}`;
  },

  news: () => {
    const n = SITE.news;
    return `
${pageBanner(n.pageEyebrow, n.pageTitle, n.pageSub)}
<section class="page-section">
  <div class="container">
    <div class="notice-box">${esc(n.pageNotice)}</div>
    ${newsCards()}
  </div>
</section>
${newsletterBand()}`;
  },

  community: () => {
    const c = SITE.community;
    return `
${pageBanner(c.pageEyebrow, c.pageTitle, c.pageSub)}
<section class="page-section">
  <div class="container two-col">
    <div>
      <p class="eyebrow">${esc(c.channelsEyebrow)}</p>
      <h2 style="font-size:2.2rem;margin-bottom:1rem">${esc(c.channelsTitle)}</h2>
      <p>${esc(c.channelsBody)}</p>
      <div class="hero-ctas" style="margin-top:1.5rem">
        <a class="btn btn--gold" href="${esc(c.discordHref)}">${esc(c.discordLabel)} ${ARROW_SVG}</a>
        <a class="btn btn--outline" href="${esc(c.secondaryHref)}">${esc(c.secondaryLabel)} ${ARROW_SVG}</a>
      </div>
    </div>
    <div>
      <p class="eyebrow">${esc(c.guidelinesEyebrow)}</p>
      <h2 style="font-size:2.2rem;margin-bottom:1rem">${esc(c.guidelinesTitle)}</h2>
      <p>${esc(c.guidelinesBody)}</p>
    </div>
  </div>
</section>
${newsletterBand()}`;
  },

  contact: () => {
    const c = SITE.contact;
    const b = SITE.brand;
    return `
${pageBanner(c.pageEyebrow, c.pageTitle, c.pageSub)}
<section class="page-section">
  <div class="container two-col">
    <div>
      <p class="eyebrow">${esc(c.channelsEyebrow)}</p>
      <table class="info-table">
        <tr><th>General</th><td>${esc(b.generalEmail)}</td></tr>
        <tr><th>Press</th><td>${esc(b.pressEmail)}</td></tr>
        <tr><th>Location</th><td>${esc(b.location)}</td></tr>
      </table>
    </div>
    <div>
      <form class="contact-form" data-contact novalidate>
        <div>
          <label for="c-name">Name</label>
          <input id="c-name" type="text" required autocomplete="name">
        </div>
        <div>
          <label for="c-email">Email</label>
          <input id="c-email" type="email" required autocomplete="email">
        </div>
        <div>
          <label for="c-msg">Message</label>
          <textarea id="c-msg" rows="4" required></textarea>
        </div>
        <div>
          <button class="btn btn--gold" type="submit">${esc(c.submitLabel)} ${ARROW_SVG}</button>
        </div>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>
</section>`;
  },

  legal: kind => {
    const l = SITE.legal;
    const map = {
      privacy: { title: l.privacyTitle, sub: l.privacySub, body: l.privacyBody },
      terms: { title: l.termsTitle, sub: l.termsSub, body: l.termsBody },
      cookies: { title: l.cookiesTitle, sub: l.cookiesSub, body: l.cookiesBody }
    };
    const item = map[kind] || { title: 'Legal', sub: 'Replace this placeholder legal text.', body: '' };
    return `
${pageBanner('SMALL PRINT', item.title, item.sub)}
<section class="page-section">
  <div class="container">
    <div class="notice-box">Placeholder legal copy — consult your legal text before publishing.</div>
    <div>${item.body}</div>
  </div>
</section>`;
  }
};

/* ===== Router & Lifecycle ===== */
const mainEl = $('#main-content');
let revealObserver = null;

function setupReveal() {
  if (revealObserver) revealObserver.disconnect();

  $$('.card-grid-3', mainEl).forEach(grid => {
    $$(':scope > *', grid).forEach((card, i) => {
      if (!card.hasAttribute('data-reveal')) {
        card.setAttribute('data-reveal', '');
      }
      card.style.setProperty('--reveal-delay', `${i * 110}ms`);
    });
  });

  const featuredCard = $('.featured-card[data-reveal]', mainEl);
  if (featuredCard) featuredCard.style.setProperty('--reveal-delay', '90ms');
  const aboutCallout = $('.about-callout[data-reveal]', mainEl);
  if (aboutCallout) aboutCallout.style.setProperty('--reveal-delay', '160ms');

  const targets = $$('[data-reveal]', mainEl);
  if (REDUCED_MOTION || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  targets.forEach(el => revealObserver.observe(el));
}

function setupMascot() {
  const btn = $('#mascot-btn');
  const bubble = $('#mascot-bubble');
  if (!btn || !bubble) return;
  const lines = SITE.hero.rangerLines?.length ? SITE.hero.rangerLines : window.DEFAULT_SITE_CONFIG.hero.rangerLines;
  let idx = 0;
  let hideTimer = null;

  btn.addEventListener('click', () => {
    bubble.textContent = lines[idx % lines.length];
    idx += 1;
    bubble.classList.add('is-open');
    if (!REDUCED_MOTION) {
      btn.classList.remove('is-hopping');
      void btn.offsetWidth;
      btn.classList.add('is-hopping');
    }
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => bubble.classList.remove('is-open'), 4500);
  });
}

function getCurrentRoutePath() {
  const params = new URLSearchParams(location.search);
  const pageParam = params.get('page');
  if (pageParam) return pageParam.replace(/^\/+|\/+$/g, '');
  if (location.hash && location.hash.startsWith('#/')) {
    const clean = location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');
    const nextUrl = clean ? `${location.pathname}?page=${encodeURIComponent(clean)}` : location.pathname;
    history.replaceState({ route: clean }, '', nextUrl);
    return clean;
  }
  return '';
}

function navigateTo(route) {
  const clean = String(route || '').replace(/^#\/?/, '').replace(/^\/+|\/+$/g, '');
  const nextUrl = clean ? `${location.pathname}?page=${encodeURIComponent(clean)}` : location.pathname;
  if (location.pathname + location.search + location.hash !== nextUrl) {
    history.pushState({ route: clean }, '', nextUrl);
  }
  render();
}

function resolveRoute() {
  const route = getCurrentRoutePath();
  const parts = route.split('/').filter(Boolean);
  const [section = '', sub = ''] = parts;
  const s = SITE.brand.titleSuffix || 'Hyle Entertainment';

  if (!section) return { html: PAGES.home(), title: `${SITE.brand.studioName} | ${SITE.brand.tagline}`, active: '#/' };
  if (section === 'games' && sub === 'featured') return { html: PAGES.featured(), title: `${SITE.featured.title} | ${s}`, active: '#/games' };
  if (section === 'games') return { html: PAGES.games(), title: `Games | ${s}`, active: '#/games' };
  if (section === 'about') return { html: PAGES.about(), title: `About | ${s}`, active: '#/about' };
  if (section === 'news') return { html: PAGES.news(), title: `News | ${s}`, active: '#/news' };
  if (section === 'community') return { html: PAGES.community(), title: `Community | ${s}`, active: '#/community' };
  if (section === 'contact') return { html: PAGES.contact(), title: `Contact | ${s}`, active: '#/contact' };
  if (section === 'legal') return { html: PAGES.legal(sub), title: `Legal | ${s}`, active: '' };
  return { html: PAGES.home(), title: `${SITE.brand.studioName} | ${SITE.brand.tagline}`, active: '#/' };
}

function setDrawerOpen(open) {
  const drawer = $('#nav-drawer');
  const burger = $('.burger');
  const header = $('.site-header');
  if (!drawer || !burger || !header) return;
  drawer.classList.toggle('is-open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  burger.setAttribute('aria-expanded', String(open));
  header.classList.toggle('menu-open', open);
  if (open) {
    headerOffset = 0;
    header.classList.remove('is-hidden');
    header.style.setProperty('--header-y', '0px');
    header.style.setProperty('--header-opacity', '1');
  }
}

let scrollRaf = null;
let lastScrollY = window.scrollY;
let headerOffset = 0;

function updateHeaderScroll(isResize = false) {
  const header = $('.site-header');
  if (!header) return;
  const doc = document.documentElement;
  const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
  const y = Math.min(maxScroll, Math.max(0, window.scrollY));
  const delta = y - lastScrollY;
  const h = header.offsetHeight || 80;
  header.classList.toggle('is-scrolled', y > 36);

  if (header.classList.contains('menu-open') || y <= 16) {
    headerOffset = 0;
  } else if (maxScroll > h && y >= maxScroll - 32) {
    headerOffset = -h;
  } else if (!isResize && Math.abs(delta) > 0.5) {
    headerOffset = Math.max(-h, Math.min(0, headerOffset - delta * 0.65));
  }

  const vis = 1 + headerOffset / h;
  header.style.setProperty('--header-y', `${headerOffset.toFixed(1)}px`);
  header.style.setProperty('--header-opacity', `${Math.max(0, Math.min(1, vis)).toFixed(3)}`);
  header.classList.toggle('is-hidden', vis < 0.08);
  $('#scroll-top')?.classList.toggle('is-visible', y > 280);
  lastScrollY = y;

  if (REDUCED_MOTION) return;

  const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
  header.style.setProperty('--scroll-progress', progress.toFixed(4));

  const hero = $('.hero', mainEl);
  if (hero) {
    const heroH = hero.offsetHeight || 760;
    const t = Math.min(1, Math.max(0, y / heroH));
    hero.style.setProperty('--hero-copy-y', `${(t * -52).toFixed(1)}px`);
    hero.style.setProperty('--hero-copy-opacity', `${(1 - t * 0.55).toFixed(3)}`);
    hero.style.setProperty('--hero-mascot-y', `${(t * 72).toFixed(1)}px`);
  }

  const about = $('.about-band', mainEl);
  if (about) {
    const rect = about.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const p = (vh - rect.top) / (vh + rect.height);
    const clamped = Math.min(1.2, Math.max(-0.2, p));
    about.style.setProperty('--orbit-rot', `${(clamped * 220).toFixed(1)}`);
    const scale = 0.92 + Math.sin(Math.min(1, Math.max(0, p)) * Math.PI) * 0.22;
    about.style.setProperty('--orbit-scale', `${scale.toFixed(3)}`);
  }
}

function scheduleScrollUpdate(isResize = false) {
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = null;
    updateHeaderScroll(isResize);
  });
}

function render() {
  const { html, title, active } = resolveRoute();
  mainEl.classList.add('route-transition');
  document.body.classList.toggle('is-home', active === '#/');

  setTimeout(() => {
    mainEl.innerHTML = html;
    mainEl.classList.remove('route-transition');
    document.title = title;
    window.scrollTo(0, 0);
    lastScrollY = 0;
    headerOffset = 0;
    $('.site-header')?.classList.remove('is-hidden');
    updateHeaderScroll();

    $$('#primary-nav a, #nav-drawer a').forEach(link => {
      if (link.getAttribute('href') === active) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    setDrawerOpen(false);
    setupReveal();
    setupMascot();
  }, REDUCED_MOTION ? 0 : 140);
}

addEventListener('popstate', render);
addEventListener('hashchange', render);
addEventListener('scroll', () => scheduleScrollUpdate(false), { passive: true });
addEventListener('resize', () => scheduleScrollUpdate(true), { passive: true });

/* ===== Global Interactions ===== */
$('.burger')?.addEventListener('click', () => {
  const drawer = $('#nav-drawer');
  if (!drawer) return;
  setDrawerOpen(!drawer.classList.contains('is-open'));
});

document.addEventListener('click', e => {
  const routeLink = e.target.closest('a[href^="#/"]');
  if (routeLink && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    setDrawerOpen(false);
    navigateTo(routeLink.getAttribute('href'));
    return;
  }
  if (e.target.closest('[data-drawer-close]') || e.target.closest('#nav-drawer a')) {
    setDrawerOpen(false);
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setDrawerOpen(false);
});

$('#scroll-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
});

document.addEventListener('submit', async e => {
  const form = e.target;
  if (!form.matches('[data-newsletter], [data-contact]')) return;
  e.preventDefault();
  const status = $('.form-status', form);
  if (!form.checkValidity()) {
    if (status) status.textContent = 'Please fill in all required fields with a valid email address.';
    return;
  }

  const submitBtn = $('button[type="submit"]', form);
  if (submitBtn) submitBtn.disabled = true;

  try {
    if (form.hasAttribute('data-newsletter')) {
      const email = $('#nl-email', form)?.value.trim();
      if (sbClient) {
        const { error } = await sbClient.from('newsletter_subscribers').insert({ email });
        if (error && error.code !== '23505') throw error;
        if (status) status.textContent = error?.code === '23505'
          ? 'You’re already on the list!'
          : 'Thanks for subscribing! You’re on the list.';
      } else {
        if (status) status.textContent = 'Thanks! (Demo form — configure Supabase to save subscribers.)';
      }
    } else {
      const name = $('#c-name', form)?.value.trim();
      const email = $('#c-email', form)?.value.trim();
      const message = $('#c-msg', form)?.value.trim();
      if (sbClient) {
        const { error } = await sbClient.from('contact_messages').insert({ name, email, message });
        if (error) throw error;
        if (status) status.textContent = 'Thanks! Your message has been sent.';
      } else {
        if (status) status.textContent = 'Thanks! (Demo form — configure Supabase to save messages.)';
      }
    }
    form.reset();
  } catch (err) {
    if (status) status.textContent = `Could not submit: ${err.message || 'Please try again.'}`;
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

/* ===== Boot ===== */
async function boot() {
  applyGlobalBrandAndTheme();
  render();

  if (sbClient) {
    const { data, error } = await sbClient
      .from('site_settings')
      .select('data')
      .eq('id', 'main')
      .maybeSingle();

    if (!error && data && data.data && Object.keys(data.data).length > 0) {
      SITE = window.deepMergeSiteConfig(window.DEFAULT_SITE_CONFIG, data.data);
      applyGlobalBrandAndTheme();
      render();
    }
  }
}

boot();
