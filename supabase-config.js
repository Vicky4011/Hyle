/* Hyle Entertainment — Shared Supabase Config & Site Defaults */

// Credentials are loaded from `supabase-secrets.js` (gitignored so `git add .` won't commit them).
window.HYLE_SUPABASE = window.HYLE_SUPABASE || {
  url: '',
  anonKey: '',
  bucket: 'site-assets'
};

window.isSupabaseConfigured = function () {
  const cfg = window.HYLE_SUPABASE;
  if (!cfg || !cfg.url || !cfg.anonKey) return false;
  if (cfg.url.includes('YOUR_PROJECT_REF') || cfg.anonKey.includes('YOUR_SUPABASE_ANON_KEY')) return false;
  return /^https?:\/\//.test(cfg.url);
};

window.createHyleSupabase = function () {
  if (!window.isSupabaseConfigured()) return null;
  if (!window.supabase || typeof window.supabase.createClient !== 'function') return null;
  return window.supabase.createClient(window.HYLE_SUPABASE.url, window.HYLE_SUPABASE.anonKey);
};

window.DEFAULT_SITE_CONFIG = {
  brand: {
    studioName: 'Hyle Entertainment',
    titleSuffix: 'Hyle Entertainment',
    metaDescription: 'Hyle Entertainment is an independent game studio. Every great world begins as raw matter — and a spark worth following.',
    tagline: 'Worlds forged from raw imagination.',
    matterLabel: 'HYLĒ / RAW MATTER',
    location: '[City, country]',
    generalEmail: 'hello@[domain]',
    generalEmailHref: 'hello@example.com',
    pressEmail: 'press@[domain]',
    pressEmailHref: 'press@example.com',
    wordmarkUrl: 'assets/hyle-wordmark-dark.webp',
    footerLogoUrl: 'assets/hyle-wordmark-dark.webp',
    footerBackLabel: 'Back to the beginning'
  },
  theme: {
    midnight: '#211e34',
    slateBlue: '#526b98',
    rangerGold: '#dba950',
    sky: '#b9cdf1',
    mist: '#eef3fb',
    white: '#ffffff'
  },
  hero: {
    eyebrow: 'INDEPENDENT GAME STUDIO / [CITY, COUNTRY]',
    titleLine1: 'Worlds forged',
    titleLine2: 'from raw imagination.',
    lead: 'Hyle Entertainment is an independent game studio creating <strong>[Genre / vibe — replace]</strong>. Every great world begins as raw matter — and a spark worth following.',
    primaryCtaLabel: 'Explore the games',
    primaryCtaHref: '#/games',
    secondaryCtaLabel: 'Meet the studio',
    secondaryCtaHref: '#/about',
    note: 'Studio details and project copy are marked where they still need your input.',
    mascotUrl: 'assets/hyle-cat-mascot.webp',
    mascotAlt: 'The Hyle Ranger, a purple-cloaked cat character with a blue cheek mark and gold collar clasp',
    rangerLines: [
      'If this world catches your eye, add it to your wishlist when the store page goes live.',
      'Hylē means raw matter — the beginning of every world worth exploring.',
      'Join the dispatch list below for occasional studio notes and devlogs.'
    ]
  },
  featured: {
    sectionEyebrow: 'ON THE ANVIL',
    sectionTitle: 'A world is taking shape.',
    sectionSub: 'Our featured project is ready for its reveal. Add approved details below when the time is right.',
    sectionCtaLabel: 'View game details',
    artLabel: 'FEATURED GAME ART · PLACEHOLDER',
    artImageUrl: '',
    cornerLeft: 'PROJECT / 01',
    cornerRight: 'STUDY / 01',
    genre: '[GENRE]',
    status: '[CONFIRM: RELEASED / IN DEVELOPMENT / COMING SOON]',
    title: '[Featured game title]',
    hook: '[Add the game hook here]',
    summary: '[Add a one-sentence player-facing summary.]',
    platforms: '[Platform(s)]',
    release: '[Date or TBA]',
    price: '[Price / TBA]',
    ctaLabel: 'Discover the project',
    notice: 'Placeholder project page — replace bracketed fields with approved store links, trailer, and specifications.'
  },
  portfolio: {
    sectionEyebrow: 'THE PORTFOLIO',
    sectionTitle: 'Worlds in the making.',
    sectionSub: 'Each bracketed title is an editable portfolio slot, not an announced project.',
    sectionCtaLabel: 'All projects',
    pageEyebrow: 'THE PORTFOLIO',
    pageTitle: 'Games made from possibility.',
    pageSub: 'Every bracketed entry below is a structured slot ready for approved project details.',
    pageNotice: 'Content note: Replace placeholder titles, genres, and statuses before publishing.',
    cards: [
      {
        title: '[Featured game title]',
        genre: '[GENRE]',
        status: '[CONFIRM: RELEASED / IN DEVELOPMENT / COMING SOON]',
        summary: '[Add a one-sentence player-facing summary.]',
        artLabel: 'GAME ART PLACEHOLDER',
        studyLabel: 'STUDY / 01',
        imageUrl: '',
        href: '#/games/featured',
        ctaLabel: 'Explore project',
        muted: false
      },
      {
        title: '[Add another title, if applicable]',
        genre: '[GENRE / VIBE]',
        status: '[STATUS — CONFIRM]',
        summary: '[Replace this portfolio slot with approved game copy, or remove it.]',
        artLabel: 'GAME ART PLACEHOLDER',
        studyLabel: 'STUDY / 02',
        imageUrl: '',
        href: '',
        ctaLabel: 'PORTFOLIO SLOT · REPLACE OR REMOVE',
        muted: true
      },
      {
        title: '[Add another title, if applicable]',
        genre: '[GENRE / VIBE]',
        status: '[STATUS — CONFIRM]',
        summary: '[Replace this portfolio slot with approved game copy, or remove it.]',
        artLabel: 'GAME ART PLACEHOLDER',
        studyLabel: 'STUDY / 03',
        imageUrl: '',
        href: '',
        ctaLabel: 'PORTFOLIO SLOT · REPLACE OR REMOVE',
        muted: true
      }
    ]
  },
  about: {
    bandEyebrow: 'WHY HYLE?',
    bandTitle: 'Before a world has a name, it is raw matter.',
    bandCopy: 'Hyle takes its name from Greek <em>hylē</em> (ὕλη): raw matter, the beginning of what might be. We make room for that first spark — then shape it into a place worth getting lost in.',
    bandCtaLabel: 'Our story',
    calloutEyebrow: 'THE NAME',
    calloutWord: 'hylē',
    calloutCap: 'raw matter · the starting point',
    pageEyebrow: 'WHY HYLE?',
    pageTitle: 'Before a world has a name, it is raw matter.',
    pageSub: 'Hyle takes its name from Greek hylē (ὕλη): raw matter, the starting point of what might be.',
    storyHeading: 'Our story',
    storyBody: 'Hyle Entertainment is an independent game studio based in [City, country]. We start from raw matter — rough prototypes, quiet questions, and small sparks — and shape them into worlds worth getting lost in.',
    focus: '[Genre / vibe — replace]',
    nameOrigin: 'Greek <em>hylē</em> (ὕλη) — raw matter'
  },
  news: {
    sectionEyebrow: 'FIELD NOTES',
    sectionTitle: 'From the forge.',
    sectionSub: 'Replace these clearly marked draft cards with real studio updates.',
    sectionCtaLabel: 'All news',
    pageEyebrow: 'FIELD NOTES',
    pageTitle: 'From the forge.',
    pageSub: 'Devlogs, studio announcements, and development milestones.',
    pageNotice: 'Draft news slots — replace with approved devlogs and announcements before launch.',
    cards: [
      {
        category: '[DEVLOG / STUDIO NEWS]',
        date: '[DATE TO ADD]',
        title: '[Add latest update headline]',
        summary: '[Add a short approved summary of the update.]',
        artTop: 'DEVLOG SLOT',
        artBottom: 'STUDIO NOTES',
        imageUrl: '',
        footer: 'DRAFT SLOT · REPLACE BEFORE LAUNCH'
      },
      {
        category: '[DEVLOG / STUDIO NEWS]',
        date: '[DATE TO ADD]',
        title: '[Add another update headline]',
        summary: '[Add a short approved summary of the update.]',
        artTop: 'DEVLOG SLOT',
        artBottom: 'STUDIO NOTES',
        imageUrl: '',
        footer: 'DRAFT SLOT · REPLACE BEFORE LAUNCH'
      },
      {
        category: '[DEVLOG / STUDIO NEWS]',
        date: '[DATE TO ADD]',
        title: '[Add another update headline]',
        summary: '[Add a short approved summary of the update.]',
        artTop: 'DEVLOG SLOT',
        artBottom: 'STUDIO NOTES',
        imageUrl: '',
        footer: 'DRAFT SLOT · REPLACE BEFORE LAUNCH'
      }
    ]
  },
  community: {
    pageEyebrow: 'COMMUNITY',
    pageTitle: 'Gather around the spark.',
    pageSub: 'Follow development, share feedback, and connect with other players.',
    channelsEyebrow: 'CHANNELS',
    channelsTitle: 'Where to find us',
    channelsBody: 'Add your verified Discord invite and official social links before launch.',
    discordLabel: 'Join Discord (placeholder)',
    discordHref: '#/contact',
    secondaryLabel: 'Read field notes',
    secondaryHref: '#/news',
    guidelinesEyebrow: 'GUIDELINES',
    guidelinesTitle: 'Community ethos',
    guidelinesBody: 'Be kind, stay curious, and mark spoilers clearly when discussing story discoveries.'
  },
  contact: {
    pageEyebrow: 'STAY IN TOUCH',
    pageTitle: 'Let’s talk.',
    pageSub: 'Questions, press requests, or studio introductions — we read everything.',
    channelsEyebrow: 'DIRECT CHANNELS',
    submitLabel: 'Send message'
  },
  newsletter: {
    eyebrow: 'LET THE SPARK TRAVEL',
    title: 'Notes from worlds still being made.',
    sub: 'Occasional studio news, progress, and announcements. No spam, no false promises.',
    placeholder: 'Your email address',
    buttonLabel: 'Join the list',
    helper: 'Demo form · connect your newsletter provider before launch.'
  },
  legal: {
    privacyTitle: 'Privacy policy',
    privacySub: 'Replace this placeholder legal text with your approved policy before launch.',
    privacyBody: '[Add your privacy policy details here.]',
    termsTitle: 'Terms of use',
    termsSub: 'Replace this placeholder legal text with your approved policy before launch.',
    termsBody: '[Add your terms of use details here.]',
    cookiesTitle: 'Cookie policy',
    cookiesSub: 'Replace this placeholder legal text with your approved policy before launch.',
    cookiesBody: '[Add your cookie policy details here.]'
  }
};

window.deepMergeSiteConfig = function (base, override) {
  if (!override || typeof override !== 'object') return structuredClone(base);
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const key of Object.keys(override)) {
    const bv = base ? base[key] : undefined;
    const ov = override[key];
    if (Array.isArray(ov)) {
      out[key] = structuredClone(ov);
    } else if (ov && typeof ov === 'object' && bv && typeof bv === 'object' && !Array.isArray(bv)) {
      out[key] = window.deepMergeSiteConfig(bv, ov);
    } else if (ov !== undefined) {
      out[key] = ov;
    }
  }
  return out;
};
