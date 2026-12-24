/* Hyle Entertainment — Hash-routed SPA */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const REDUCED_MOTION = matchMedia('(prefers-reduced-motion: reduce)').matches;

const ARROW_SVG = `<svg class="icon-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const RANGER_LINES = [
  'If this world catches your eye, add it to your wishlist when the store page goes live.',
  'Hylē means raw matter — the beginning of every world worth exploring.',
  'Join the dispatch list below for occasional studio notes and devlogs.'
];

const newsletterBand = () => `
<section class="newsletter-band" data-reveal>
  <div class="container newsletter-grid">
    <div>
      <p class="eyebrow eyebrow--light">LET THE SPARK TRAVEL</p>
      <h2>Notes from worlds still being made.</h2>
      <p class="newsletter-sub">Occasional studio news, progress, and announcements. No spam, no false promises.</p>
    </div>
    <div>
      <form data-newsletter novalidate>
        <div class="newsletter-form-row">
          <label class="skip-link" for="nl-email">Email address</label>
          <input id="nl-email" type="email" required placeholder="Your email address" autocomplete="email">
          <button class="btn btn--gold" type="submit">Join the list ${ARROW_SVG}</button>
        </div>
        <p class="newsletter-helper">Demo form · connect your newsletter provider before launch.</p>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>
</section>`;

const portfolioCards = () => `
<div class="card-grid-3">
  <a class="game-card" href="#/games/featured">
    <div class="card-art">
      <span class="card-art-label">GAME ART PLACEHOLDER</span>
      <span class="card-art-study">STUDY / 01</span>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span>[GENRE]</span>
        <span class="card-pill">[CONFIRM: RELEASED / IN DEVELOPMENT / COMING SOON]</span>
      </div>
      <h3>[Featured game title]</h3>
      <p>[Add a one-sentence player-facing summary.]</p>
      <div class="card-foot">
        <span>Explore project</span>
        ${ARROW_SVG}
      </div>
    </div>
  </a>

  <article class="game-card">
    <div class="card-art card-art--muted">
      <span class="card-art-label">GAME ART PLACEHOLDER</span>
      <span class="card-art-study">STUDY / 02</span>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span>[GENRE / VIBE]</span>
        <span class="card-pill">[STATUS — CONFIRM]</span>
      </div>
      <h3>[Add another title, if applicable]</h3>
      <p>[Replace this portfolio slot with approved game copy, or remove it.]</p>
      <div class="card-foot card-foot--slot">PORTFOLIO SLOT · REPLACE OR REMOVE</div>
    </div>
  </article>

  <article class="game-card">
    <div class="card-art card-art--muted">
      <span class="card-art-label">GAME ART PLACEHOLDER</span>
      <span class="card-art-study">STUDY / 03</span>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span>[GENRE / VIBE]</span>
        <span class="card-pill">[STATUS — CONFIRM]</span>
      </div>
      <h3>[Add another title, if applicable]</h3>
      <p>[Replace this portfolio slot with approved game copy, or remove it.]</p>
      <div class="card-foot card-foot--slot">PORTFOLIO SLOT · REPLACE OR REMOVE</div>
    </div>
  </article>
</div>`;

const newsCards = () => `
<div class="card-grid-3">
  <article class="news-card">
    <div class="news-art">
      <span>DEVLOG SLOT</span>
      <span>STUDIO NOTES</span>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span>[DEVLOG / STUDIO NEWS]</span>
        <span>|</span>
        <span>[DATE TO ADD]</span>
      </div>
      <h3>[Add latest update headline]</h3>
      <p>[Add a short approved summary of the update.]</p>
      <div class="card-foot card-foot--slot">DRAFT SLOT · REPLACE BEFORE LAUNCH</div>
    </div>
  </article>

  <article class="news-card">
    <div class="news-art">
      <span>DEVLOG SLOT</span>
      <span>STUDIO NOTES</span>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span>[DEVLOG / STUDIO NEWS]</span>
        <span>|</span>
        <span>[DATE TO ADD]</span>
      </div>
      <h3>[Add another update headline]</h3>
      <p>[Add a short approved summary of the update.]</p>
      <div class="card-foot card-foot--slot">DRAFT SLOT · REPLACE BEFORE LAUNCH</div>
    </div>
  </article>

  <article class="news-card">
    <div class="news-art">
      <span>DEVLOG SLOT</span>
      <span>STUDIO NOTES</span>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span>[DEVLOG / STUDIO NEWS]</span>
        <span>|</span>
        <span>[DATE TO ADD]</span>
      </div>
      <h3>[Add another update headline]</h3>
      <p>[Add a short approved summary of the update.]</p>
      <div class="card-foot card-foot--slot">DRAFT SLOT · REPLACE BEFORE LAUNCH</div>
    </div>
  </article>
</div>`;

const pageBanner = (eyebrow, title, subtitle) => `
<section class="page-banner">
  <div class="container">
    <p class="eyebrow">${eyebrow}</p>
    <h1>${title}</h1>
    <p>${subtitle}</p>
  </div>
</section>`;

const PAGES = {
  home: () => `
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">INDEPENDENT GAME STUDIO / [CITY, COUNTRY]</p>
      <h1 class="hero-title">Worlds forged <em>from raw imagination.</em></h1>
      <p class="hero-lead">Hyle Entertainment is an independent game studio creating <strong>[Genre / vibe — replace]</strong>. Every great world begins as raw matter — and a spark worth following.</p>
      <div class="hero-ctas">
        <a class="btn btn--gold" href="#/games">Explore the games ${ARROW_SVG}</a>
        <a class="btn btn--outline" href="#/about">Meet the studio ${ARROW_SVG}</a>
      </div>
      <p class="hero-note">Studio details and project copy are marked where they still need your input.</p>
    </div>

    <div class="hero-stage">
      <p class="mascot-bubble" id="mascot-bubble" aria-live="polite"></p>
      <button class="mascot-btn" id="mascot-btn" type="button" aria-label="The Hyle Ranger mascot. Click to chat.">
        <img src="assets/hyle-cat-mascot.webp" width="590" height="590" alt="The Hyle Ranger, a purple-cloaked cat character with a blue cheek mark and gold collar clasp">
      </button>
    </div>
  </div>
</section>

<section class="section-featured">
  <div class="container">
    <div class="section-head" data-reveal>
      <div>
        <p class="eyebrow">ON THE ANVIL</p>
        <h2>A world is taking shape.</h2>
        <p class="section-sub">Our featured project is ready for its reveal. Add approved details below when the time is right.</p>
      </div>
      <a class="btn btn--outline" href="#/games/featured">View game details ${ARROW_SVG}</a>
    </div>

    <article class="featured-card" data-reveal>
      <div class="featured-art">
        <span class="art-center-label">FEATURED GAME ART · PLACEHOLDER</span>
        <div class="art-corners" aria-hidden="true">
          <span>PROJECT / 01</span>
          <span>STUDY / 01</span>
        </div>
      </div>
      <div class="featured-body">
        <div class="meta-row">
          <span class="meta-genre">[GENRE]</span>
          <span class="status-badge">[CONFIRM: RELEASED / IN DEVELOPMENT / COMING SOON]</span>
        </div>
        <h3>[Featured game title]</h3>
        <p class="featured-hook">[Add the game hook here]</p>
        <p class="featured-summary">[Add a one-sentence player-facing summary.]</p>
        <div class="spec-grid">
          <div>
            <span class="spec-label">PLATFORMS</span>
            <span class="spec-val">[Platform(s)]</span>
          </div>
          <div>
            <span class="spec-label">RELEASE</span>
            <span class="spec-val">[Date or TBA]</span>
          </div>
          <div>
            <span class="spec-label">PRICE</span>
            <span class="spec-val">[Price / TBA]</span>
          </div>
        </div>
        <div>
          <a class="btn btn--gold" href="#/games/featured">Discover the project ${ARROW_SVG}</a>
        </div>
      </div>
    </article>
  </div>
</section>

<section class="section-games">
  <div class="container">
    <div class="section-head" data-reveal>
      <div>
        <p class="eyebrow">THE PORTFOLIO</p>
        <h2>Worlds in the making.</h2>
        <p class="section-sub">Each bracketed title is an editable portfolio slot, not an announced project.</p>
      </div>
      <a class="btn btn--outline" href="#/games">All projects ${ARROW_SVG}</a>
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
      <p class="eyebrow eyebrow--light">WHY HYLE?</p>
      <h2>Before a world has a name, it is raw matter.</h2>
      <p>Hyle takes its name from Greek <em>hylē</em> (ὕλη): raw matter, the beginning of what might be. We make room for that first spark — then shape it into a place worth getting lost in.</p>
      <a class="btn btn--sky" href="#/about">Our story ${ARROW_SVG}</a>
    </div>
    <aside class="about-callout" data-reveal="right">
      <p class="eyebrow">THE NAME</p>
      <p class="hyle-word">hylē</p>
      <p class="about-callout-cap">raw matter · the starting point</p>
    </aside>
  </div>
</section>

<section class="section-news">
  <div class="container">
    <div class="section-head" data-reveal>
      <div>
        <p class="eyebrow">FIELD NOTES</p>
        <h2>From the forge.</h2>
        <p class="section-sub">Replace these clearly marked draft cards with real studio updates.</p>
      </div>
      <a class="btn btn--outline" href="#/news">All news ${ARROW_SVG}</a>
    </div>
    ${newsCards()}
  </div>
</section>

${newsletterBand()}`,

  games: () => `
${pageBanner('THE PORTFOLIO', 'Games made from possibility.', 'Every bracketed entry below is a structured slot ready for approved project details.')}
<section class="page-section page-section--mist">
  <div class="container">
    <div class="notice-box">Content note: Replace placeholder titles, genres, and statuses before publishing.</div>
    ${portfolioCards()}
  </div>
</section>
${newsletterBand()}`,

  featured: () => `
${pageBanner('PROJECT / 01', '[Featured game title]', '[Add the game hook here]')}
<section class="page-section">
  <div class="container">
    <div class="notice-box">Placeholder project page — replace bracketed fields with approved store links, trailer, and specifications.</div>
    <div class="two-col">
      <div class="featured-art" style="min-height:360px">
        <span class="art-center-label">FEATURED GAME ART · PLACEHOLDER</span>
        <div class="art-corners" aria-hidden="true"><span>PROJECT / 01</span><span>STUDY / 01</span></div>
      </div>
      <div>
        <p class="eyebrow">OVERVIEW</p>
        <h2 style="font-size:2.4rem;margin-bottom:1rem">About the project</h2>
        <p>[Add a one-sentence player-facing summary.]</p>
        <table class="info-table" style="margin:1.5rem 0 2rem">
          <tr><th>Genre</th><td>[GENRE]</td></tr>
          <tr><th>Status</th><td>[CONFIRM: RELEASED / IN DEVELOPMENT / COMING SOON]</td></tr>
          <tr><th>Platforms</th><td>[Platform(s)]</td></tr>
          <tr><th>Release</th><td>[Date or TBA]</td></tr>
          <tr><th>Price</th><td>[Price / TBA]</td></tr>
        </table>
        <div class="hero-ctas">
          <a class="btn btn--gold" href="#/contact">Request press info ${ARROW_SVG}</a>
          <a class="btn btn--outline" href="#/games">Back to games ${ARROW_SVG}</a>
        </div>
      </div>
    </div>
  </div>
</section>
${newsletterBand()}`,

  about: () => `
${pageBanner('WHY HYLE?', 'Before a world has a name, it is raw matter.', 'Hyle takes its name from Greek hylē (ὕλη): raw matter, the starting point of what might be.')}
<section class="page-section">
  <div class="container two-col">
    <div>
      <p class="eyebrow">THE STUDIO</p>
      <h2 style="font-size:2.4rem;margin-bottom:1rem">Our story</h2>
      <p>Hyle Entertainment is an independent game studio based in [City, country]. We start from raw matter — rough prototypes, quiet questions, and small sparks — and shape them into worlds worth getting lost in.</p>
    </div>
    <div>
      <p class="eyebrow">AT A GLANCE</p>
      <table class="info-table">
        <tr><th>Studio</th><td>Hyle Entertainment</td></tr>
        <tr><th>Location</th><td>[City, country]</td></tr>
        <tr><th>Focus</th><td>[Genre / vibe — replace]</td></tr>
        <tr><th>Name origin</th><td>Greek <em>hylē</em> (ὕλη) — raw matter</td></tr>
      </table>
    </div>
  </div>
</section>
${newsletterBand()}`,

  news: () => `
${pageBanner('FIELD NOTES', 'From the forge.', 'Devlogs, studio announcements, and development milestones.')}
<section class="page-section">
  <div class="container">
    <div class="notice-box">Draft news slots — replace with approved devlogs and announcements before launch.</div>
    ${newsCards()}
  </div>
</section>
${newsletterBand()}`,

  community: () => `
${pageBanner('COMMUNITY', 'Gather around the spark.', 'Follow development, share feedback, and connect with other players.')}
<section class="page-section">
  <div class="container two-col">
    <div>
      <p class="eyebrow">CHANNELS</p>
      <h2 style="font-size:2.2rem;margin-bottom:1rem">Where to find us</h2>
      <p>Add your verified Discord invite and official social links before launch.</p>
      <div class="hero-ctas" style="margin-top:1.5rem">
        <a class="btn btn--gold" href="#/contact">Join Discord (placeholder) ${ARROW_SVG}</a>
        <a class="btn btn--outline" href="#/news">Read field notes ${ARROW_SVG}</a>
      </div>
    </div>
    <div>
      <p class="eyebrow">GUIDELINES</p>
      <h2 style="font-size:2.2rem;margin-bottom:1rem">Community ethos</h2>
      <p>Be kind, stay curious, and mark spoilers clearly when discussing story discoveries.</p>
    </div>
  </div>
</section>
${newsletterBand()}`,

  contact: () => `
${pageBanner('STAY IN TOUCH', 'Let’s talk.', 'Questions, press requests, or studio introductions — we read everything.')}
<section class="page-section">
  <div class="container two-col">
    <div>
      <p class="eyebrow">DIRECT CHANNELS</p>
      <table class="info-table">
        <tr><th>General</th><td>hello@[domain]</td></tr>
        <tr><th>Press</th><td>press@[domain]</td></tr>
        <tr><th>Location</th><td>[City, country]</td></tr>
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
          <button class="btn btn--gold" type="submit">Send message ${ARROW_SVG}</button>
        </div>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>
</section>`,

  legal: kind => {
    const titles = {
      privacy: 'Privacy policy',
      terms: 'Terms of use',
      cookies: 'Cookie policy'
    };
    const title = titles[kind] || 'Legal';
    return `
${pageBanner('SMALL PRINT', title, 'Replace this placeholder legal text with your approved policy before launch.')}
<section class="page-section">
  <div class="container">
    <div class="notice-box">Placeholder legal copy — consult your legal text before publishing.</div>
    <p>[Add your ${title.toLowerCase()} details here.]</p>
  </div>
</section>`;
  }
};

/* ===== Router & Lifecycle ===== */
const mainEl = $('#main-content');
let revealObserver = null;

function setupReveal() {
  if (revealObserver) revealObserver.disconnect();

  // Auto-stagger cards inside grids across home and subpages
  $$('.card-grid-3', mainEl).forEach(grid => {
    $$(':scope > *', grid).forEach((card, i) => {
      if (!card.hasAttribute('data-reveal')) {
        card.setAttribute('data-reveal', '');
      }
      card.style.setProperty('--reveal-delay', `${i * 110}ms`);
    });
  });

  // Slight delay for paired elements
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
  let idx = 0;
  let hideTimer = null;

  btn.addEventListener('click', () => {
    bubble.textContent = RANGER_LINES[idx % RANGER_LINES.length];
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

function resolveRoute() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [section = '', sub = ''] = parts;

  if (!section) return { html: PAGES.home(), title: 'Hyle Entertainment | Worlds forged from raw imagination.', active: '#/' };
  if (section === 'games' && sub === 'featured') return { html: PAGES.featured(), title: 'Featured Project | Hyle Entertainment', active: '#/games' };
  if (section === 'games') return { html: PAGES.games(), title: 'Games | Hyle Entertainment', active: '#/games' };
  if (section === 'about') return { html: PAGES.about(), title: 'About | Hyle Entertainment', active: '#/about' };
  if (section === 'news') return { html: PAGES.news(), title: 'News | Hyle Entertainment', active: '#/news' };
  if (section === 'community') return { html: PAGES.community(), title: 'Community | Hyle Entertainment', active: '#/community' };
  if (section === 'contact') return { html: PAGES.contact(), title: 'Contact | Hyle Entertainment', active: '#/contact' };
  if (section === 'legal') return { html: PAGES.legal(sub), title: 'Legal | Hyle Entertainment', active: '' };
  return { html: PAGES.home(), title: 'Hyle Entertainment | Worlds forged from raw imagination.', active: '#/' };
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

function updateHeaderScroll() {
  const header = $('.site-header');
  if (!header) return;
  const y = Math.max(0, window.scrollY);
  const delta = y - lastScrollY;
  const h = header.offsetHeight || 80;
  header.classList.toggle('is-scrolled', y > 36);

  if (header.classList.contains('menu-open') || y <= 16) {
    headerOffset = 0;
  } else {
    headerOffset = Math.max(-h, Math.min(0, headerOffset - delta * 0.65));
  }

  const vis = 1 + headerOffset / h;
  header.style.setProperty('--header-y', `${headerOffset.toFixed(1)}px`);
  header.style.setProperty('--header-opacity', `${Math.max(0, Math.min(1, vis)).toFixed(3)}`);
  header.classList.toggle('is-hidden', vis < 0.08);
  $('#scroll-top')?.classList.toggle('is-visible', y > 280);
  lastScrollY = y;

  if (REDUCED_MOTION) return;

  const doc = document.documentElement;
  const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, y / maxScroll));
  header.style.setProperty('--scroll-progress', progress.toFixed(4));

  // Hero scroll parallax (home page only)
  const hero = $('.hero', mainEl);
  if (hero) {
    const heroH = hero.offsetHeight || 760;
    const t = Math.min(1, Math.max(0, y / heroH));
    hero.style.setProperty('--hero-copy-y', `${(t * -52).toFixed(1)}px`);
    hero.style.setProperty('--hero-copy-opacity', `${(1 - t * 0.55).toFixed(3)}`);
    hero.style.setProperty('--hero-mascot-y', `${(t * 72).toFixed(1)}px`);
  }

  // About band orbital emblem scroll rotation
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

function scheduleScrollUpdate() {
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = null;
    updateHeaderScroll();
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

addEventListener('hashchange', render);
addEventListener('scroll', scheduleScrollUpdate, { passive: true });
addEventListener('resize', scheduleScrollUpdate, { passive: true });

/* ===== Global Interactions ===== */
$('.burger')?.addEventListener('click', () => {
  const drawer = $('#nav-drawer');
  if (!drawer) return;
  setDrawerOpen(!drawer.classList.contains('is-open'));
});

document.addEventListener('click', e => {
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

document.addEventListener('submit', e => {
  const form = e.target;
  if (!form.matches('[data-newsletter], [data-contact]')) return;
  e.preventDefault();
  const status = $('.form-status', form);
  if (!form.checkValidity()) {
    if (status) status.textContent = 'Please fill in all required fields with a valid email address.';
    return;
  }
  if (status) {
    status.textContent = form.hasAttribute('data-newsletter')
      ? 'Thanks! (Demo form — connect your newsletter provider before launch.)'
      : 'Thanks! (Demo form — connect your mail endpoint before launch.)';
  }
  form.reset();
});

const yearEl = $('#yr');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

render();
