/* Hyle Entertainment — Admin CMS Logic (Supabase) */
(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const TAB_TITLES = {
    brand: 'Brand & Theme',
    hero: 'Hero & Mascot',
    featured: 'Featured Project',
    portfolio: 'Portfolio Games',
    about: 'About & Story',
    news: 'News & Devlogs',
    community: 'Community & Contact',
    legal: 'Legal Pages',
    inbox: 'Messages & List',
    backup: 'Backup / JSON'
  };

  let sb = null;
  let session = null;
  let activeTab = 'brand';
  let draft = structuredClone(window.DEFAULT_SITE_CONFIG);
  let messages = [];
  let subscribers = [];
  let toastTimer = null;

  const esc = str =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  function showToast(msg, kind = 'info') {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.className = `toast is-open ${kind === 'error' ? 'is-error' : kind === 'ok' ? 'is-ok' : ''}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-open'), 3400);
  }

  function getByPath(obj, path) {
    return path.split('.').reduce((acc, k) => (acc == null ? undefined : acc[k]), obj);
  }

  function setByPath(obj, path, value) {
    const keys = path.split('.');
    const last = keys.pop();
    const target = keys.reduce((acc, k) => {
      if (acc[k] == null) acc[k] = {};
      return acc[k];
    }, obj);
    target[last] = value;
  }

  function textField(label, path, full = false, type = 'text') {
    const val = getByPath(draft, path) ?? '';
    return `
      <div class="field ${full ? 'field--full' : ''}">
        <label for="f-${esc(path)}">${esc(label)}</label>
        <input id="f-${esc(path)}" type="${type}" data-path="${esc(path)}" value="${esc(val)}">
      </div>`;
  }

  function textareaField(label, path, full = true) {
    const val = getByPath(draft, path) ?? '';
    return `
      <div class="field ${full ? 'field--full' : ''}">
        <label for="f-${esc(path)}">${esc(label)}</label>
        <textarea id="f-${esc(path)}" data-path="${esc(path)}">${esc(val)}</textarea>
      </div>`;
  }

  function colorField(label, path) {
    const val = getByPath(draft, path) || '#211e34';
    return `
      <div class="field">
        <label for="f-${esc(path)}">${esc(label)}</label>
        <div class="color-row">
          <input type="color" data-color-for="${esc(path)}" value="${esc(val)}">
          <input id="f-${esc(path)}" type="text" data-path="${esc(path)}" value="${esc(val)}">
        </div>
      </div>`;
  }

  function imageField(label, path) {
    const val = getByPath(draft, path) ?? '';
    const preview = val ? `<img class="image-preview" src="${esc(val)}" alt="${esc(label)}">` : `<div class="image-preview" aria-hidden="true"></div>`;
    return `
      <div class="field field--full">
        <label for="f-${esc(path)}">${esc(label)}</label>
        <div class="image-field">
          ${preview}
          <input id="f-${esc(path)}" type="text" data-path="${esc(path)}" value="${esc(val)}" placeholder="assets/... or https://...">
          <label class="btn btn--ghost btn--sm file-btn">
            Upload image
            <input type="file" accept="image/*" data-upload-path="${esc(path)}">
          </label>
          ${val ? `<button type="button" class="btn btn--danger" data-clear-path="${esc(path)}">Clear</button>` : ''}
        </div>
      </div>`;
  }

  /* ===== Panel Renderers ===== */
  function renderBrand() {
    return `
      <section class="editor-card">
        <div class="editor-card-head"><h3>Studio Identity &amp; Footer</h3></div>
        <div class="field-grid">
          ${textField('Studio name', 'brand.studioName')}
          ${textField('Browser title suffix', 'brand.titleSuffix')}
          ${textField('Tagline', 'brand.tagline', true)}
          ${textareaField('Meta description (SEO)', 'brand.metaDescription')}
          ${textField('Footer matter label', 'brand.matterLabel')}
          ${textField('Location', 'brand.location')}
          ${textField('General email (display)', 'brand.generalEmail')}
          ${textField('General email (mailto)', 'brand.generalEmailHref')}
          ${textField('Press email (display)', 'brand.pressEmail')}
          ${textField('Press email (mailto)', 'brand.pressEmailHref')}
          ${textField('Footer back-to-top link text', 'brand.footerBackLabel', true)}
          ${imageField('Header wordmark image', 'brand.wordmarkUrl')}
          ${imageField('Footer logo image', 'brand.footerLogoUrl')}
        </div>
      </section>

      <section class="editor-card">
        <div class="editor-card-head"><h3>Color Palette</h3></div>
        <div class="field-grid field-grid--3">
          ${colorField('Midnight (dark)', 'theme.midnight')}
          ${colorField('Slate blue', 'theme.slateBlue')}
          ${colorField('Ranger gold (accent)', 'theme.rangerGold')}
          ${colorField('Sky', 'theme.sky')}
          ${colorField('Mist (light bg)', 'theme.mist')}
          ${colorField('White', 'theme.white')}
        </div>
      </section>`;
  }

  function renderHero() {
    const lines = Array.isArray(draft.hero.rangerLines) ? draft.hero.rangerLines : [];
    return `
      <section class="editor-card">
        <div class="editor-card-head"><h3>Hero Copy &amp; Buttons</h3></div>
        <div class="field-grid">
          ${textField('Eyebrow label', 'hero.eyebrow', true)}
          ${textField('Headline line 1', 'hero.titleLine1')}
          ${textField('Headline line 2 (italic)', 'hero.titleLine2')}
          ${textareaField('Lead paragraph (HTML allowed, e.g. <strong>)', 'hero.lead')}
          ${textField('Primary button label', 'hero.primaryCtaLabel')}
          ${textField('Primary button link', 'hero.primaryCtaHref')}
          ${textField('Secondary button label', 'hero.secondaryCtaLabel')}
          ${textField('Secondary button link', 'hero.secondaryCtaHref')}
          ${textField('Bottom note', 'hero.note', true)}
          ${imageField('Mascot character image', 'hero.mascotUrl')}
          ${textField('Mascot alt text', 'hero.mascotAlt', true)}
        </div>
      </section>

      <section class="editor-card">
        <div class="editor-card-head">
          <h3>Ranger Mascot Chat Lines</h3>
          <button type="button" class="btn btn--ghost btn--sm" data-add-line>+ Add line</button>
        </div>
        ${lines.length
          ? lines.map((line, i) => `
            <div class="line-row">
              <div class="field" style="flex:1">
                <input type="text" data-line-index="${i}" value="${esc(line)}" aria-label="Chat line ${i + 1}">
              </div>
              <button type="button" class="btn btn--danger" data-remove-line="${i}">Remove</button>
            </div>`).join('')
          : '<p class="empty-state">No chat lines yet. Add one above.</p>'}
      </section>`;
  }

  function renderFeatured() {
    return `
      <section class="editor-card">
        <div class="editor-card-head"><h3>Section Header</h3></div>
        <div class="field-grid">
          ${textField('Eyebrow', 'featured.sectionEyebrow')}
          ${textField('Section button label', 'featured.sectionCtaLabel')}
          ${textField('Heading', 'featured.sectionTitle', true)}
          ${textareaField('Subtitle', 'featured.sectionSub')}
        </div>
      </section>

      <section class="editor-card">
        <div class="editor-card-head"><h3>Featured Game Details</h3></div>
        <div class="field-grid">
          ${textField('Project title', 'featured.title')}
          ${textField('Genre', 'featured.genre')}
          ${textField('Status badge', 'featured.status', true)}
          ${textField('Hook line', 'featured.hook', true)}
          ${textareaField('Summary', 'featured.summary')}
          ${textField('Platforms', 'featured.platforms')}
          ${textField('Release', 'featured.release')}
          ${textField('Price', 'featured.price')}
          ${textField('Button label', 'featured.ctaLabel')}
          ${textField('Corner label (left)', 'featured.cornerLeft')}
          ${textField('Corner label (right)', 'featured.cornerRight')}
          ${textField('Placeholder art label', 'featured.artLabel', true)}
          ${imageField('Featured game artwork', 'featured.artImageUrl')}
          ${textareaField('Project page notice', 'featured.notice')}
        </div>
      </section>`;
  }

  function renderPortfolio() {
    const cards = Array.isArray(draft.portfolio.cards) ? draft.portfolio.cards : [];
    return `
      <section class="editor-card">
        <div class="editor-card-head"><h3>Portfolio Section &amp; Page</h3></div>
        <div class="field-grid">
          ${textField('Home eyebrow', 'portfolio.sectionEyebrow')}
          ${textField('Home CTA label', 'portfolio.sectionCtaLabel')}
          ${textField('Home heading', 'portfolio.sectionTitle', true)}
          ${textareaField('Home subtitle', 'portfolio.sectionSub')}
          ${textField('Games page eyebrow', 'portfolio.pageEyebrow')}
          ${textField('Games page heading', 'portfolio.pageTitle')}
          ${textareaField('Games page subtitle', 'portfolio.pageSub')}
          ${textareaField('Games page notice box', 'portfolio.pageNotice')}
        </div>
      </section>

      <section class="editor-card">
        <div class="editor-card-head">
          <h3>Game Cards (${cards.length})</h3>
          <button type="button" class="btn btn--gold btn--sm" data-add-game>+ Add game</button>
        </div>
        ${cards.map((card, i) => `
          <div class="repeat-item">
            <div class="repeat-head">
              <span>GAME #${i + 1}</span>
              <button type="button" class="btn btn--danger" data-remove-game="${i}">Remove</button>
            </div>
            <div class="field-grid">
              ${textField('Title', `portfolio.cards.${i}.title`)}
              ${textField('Genre', `portfolio.cards.${i}.genre`)}
              ${textField('Status badge', `portfolio.cards.${i}.status`, true)}
              ${textareaField('Summary', `portfolio.cards.${i}.summary`)}
              ${textField('Link URL (leave blank for static slot)', `portfolio.cards.${i}.href`)}
              ${textField('Footer / CTA label', `portfolio.cards.${i}.ctaLabel`)}
              ${textField('Art label', `portfolio.cards.${i}.artLabel`)}
              ${textField('Study label', `portfolio.cards.${i}.studyLabel`)}
              ${imageField('Card artwork image', `portfolio.cards.${i}.imageUrl`)}
              <div class="field field--full">
                <label class="checkbox-row">
                  <input type="checkbox" data-check-path="portfolio.cards.${i}.muted" ${card.muted ? 'checked' : ''}>
                  Use muted placeholder art style
                </label>
              </div>
            </div>
          </div>`).join('')}
      </section>`;
  }

  function renderAbout() {
    return `
      <section class="editor-card">
        <div class="editor-card-head"><h3>Home “Why Hyle?” Band</h3></div>
        <div class="field-grid">
          ${textField('Eyebrow', 'about.bandEyebrow')}
          ${textField('Button label', 'about.bandCtaLabel')}
          ${textField('Heading', 'about.bandTitle', true)}
          ${textareaField('Body copy (HTML allowed)', 'about.bandCopy')}
          ${textField('Callout eyebrow', 'about.calloutEyebrow')}
          ${textField('Callout word', 'about.calloutWord')}
          ${textField('Callout caption', 'about.calloutCap', true)}
        </div>
      </section>

      <section class="editor-card">
        <div class="editor-card-head"><h3>About Page</h3></div>
        <div class="field-grid">
          ${textField('Page eyebrow', 'about.pageEyebrow')}
          ${textField('Story heading', 'about.storyHeading')}
          ${textField('Page heading', 'about.pageTitle', true)}
          ${textareaField('Page subtitle', 'about.pageSub')}
          ${textareaField('Story paragraph', 'about.storyBody')}
          ${textField('Focus (At a glance)', 'about.focus')}
          ${textField('Name origin (HTML allowed)', 'about.nameOrigin')}
        </div>
      </section>`;
  }

  function renderNews() {
    const cards = Array.isArray(draft.news.cards) ? draft.news.cards : [];
    return `
      <section class="editor-card">
        <div class="editor-card-head"><h3>News Section &amp; Page</h3></div>
        <div class="field-grid">
          ${textField('Home eyebrow', 'news.sectionEyebrow')}
          ${textField('Home CTA label', 'news.sectionCtaLabel')}
          ${textField('Home heading', 'news.sectionTitle', true)}
          ${textareaField('Home subtitle', 'news.sectionSub')}
          ${textField('News page eyebrow', 'news.pageEyebrow')}
          ${textField('News page heading', 'news.pageTitle')}
          ${textareaField('News page subtitle', 'news.pageSub')}
          ${textareaField('News page notice box', 'news.pageNotice')}
        </div>
      </section>

      <section class="editor-card">
        <div class="editor-card-head">
          <h3>News Cards (${cards.length})</h3>
          <button type="button" class="btn btn--gold btn--sm" data-add-news>+ Add post</button>
        </div>
        ${cards.map((card, i) => `
          <div class="repeat-item">
            <div class="repeat-head">
              <span>POST #${i + 1}</span>
              <button type="button" class="btn btn--danger" data-remove-news="${i}">Remove</button>
            </div>
            <div class="field-grid">
              ${textField('Category', `news.cards.${i}.category`)}
              ${textField('Date', `news.cards.${i}.date`)}
              ${textField('Headline', `news.cards.${i}.title`, true)}
              ${textareaField('Summary', `news.cards.${i}.summary`)}
              ${textField('Art top label', `news.cards.${i}.artTop`)}
              ${textField('Art bottom label', `news.cards.${i}.artBottom`)}
              ${textField('Card footer label', `news.cards.${i}.footer`, true)}
              ${imageField('Card cover image', `news.cards.${i}.imageUrl`)}
            </div>
          </div>`).join('')}
      </section>`;
  }

  function renderCommunity() {
    return `
      <section class="editor-card">
        <div class="editor-card-head"><h3>Community Page</h3></div>
        <div class="field-grid">
          ${textField('Page eyebrow', 'community.pageEyebrow')}
          ${textField('Page heading', 'community.pageTitle')}
          ${textareaField('Page subtitle', 'community.pageSub')}
          ${textField('Channels eyebrow', 'community.channelsEyebrow')}
          ${textField('Channels heading', 'community.channelsTitle')}
          ${textareaField('Channels copy', 'community.channelsBody')}
          ${textField('Primary button label', 'community.discordLabel')}
          ${textField('Primary button link', 'community.discordHref')}
          ${textField('Secondary button label', 'community.secondaryLabel')}
          ${textField('Secondary button link', 'community.secondaryHref')}
          ${textField('Guidelines eyebrow', 'community.guidelinesEyebrow')}
          ${textField('Guidelines heading', 'community.guidelinesTitle')}
          ${textareaField('Guidelines copy', 'community.guidelinesBody')}
        </div>
      </section>

      <section class="editor-card">
        <div class="editor-card-head"><h3>Contact Page</h3></div>
        <div class="field-grid">
          ${textField('Page eyebrow', 'contact.pageEyebrow')}
          ${textField('Page heading', 'contact.pageTitle')}
          ${textareaField('Page subtitle', 'contact.pageSub')}
          ${textField('Direct channels eyebrow', 'contact.channelsEyebrow')}
          ${textField('Submit button label', 'contact.submitLabel')}
        </div>
      </section>

      <section class="editor-card">
        <div class="editor-card-head"><h3>Newsletter Band</h3></div>
        <div class="field-grid">
          ${textField('Eyebrow', 'newsletter.eyebrow')}
          ${textField('Button label', 'newsletter.buttonLabel')}
          ${textField('Heading', 'newsletter.title', true)}
          ${textareaField('Subtitle', 'newsletter.sub')}
          ${textField('Input placeholder', 'newsletter.placeholder')}
          ${textField('Helper note', 'newsletter.helper')}
        </div>
      </section>`;
  }

  function renderLegal() {
    return `
      <section class="editor-card">
        <div class="editor-card-head"><h3>Privacy Policy</h3></div>
        <div class="field-grid">
          ${textField('Title', 'legal.privacyTitle', true)}
          ${textareaField('Subtitle', 'legal.privacySub')}
          ${textareaField('Body text (HTML allowed)', 'legal.privacyBody')}
        </div>
      </section>
      <section class="editor-card">
        <div class="editor-card-head"><h3>Terms of Use</h3></div>
        <div class="field-grid">
          ${textField('Title', 'legal.termsTitle', true)}
          ${textareaField('Subtitle', 'legal.termsSub')}
          ${textareaField('Body text (HTML allowed)', 'legal.termsBody')}
        </div>
      </section>
      <section class="editor-card">
        <div class="editor-card-head"><h3>Cookie Policy</h3></div>
        <div class="field-grid">
          ${textField('Title', 'legal.cookiesTitle', true)}
          ${textareaField('Subtitle', 'legal.cookiesSub')}
          ${textareaField('Body text (HTML allowed)', 'legal.cookiesBody')}
        </div>
      </section>`;
  }

  function renderInbox() {
    return `
      <section class="editor-card">
        <div class="editor-card-head">
          <h3>Contact Messages (${messages.length})</h3>
          <button type="button" class="btn btn--ghost btn--sm" data-refresh-inbox>Refresh</button>
        </div>
        ${messages.length
          ? `<table class="data-table">
              <thead><tr><th>Name</th><th>Email</th><th>Message</th><th>Date</th><th></th></tr></thead>
              <tbody>
                ${messages.map(m => `
                  <tr>
                    <td>${esc(m.name)}</td>
                    <td><a href="mailto:${esc(m.email)}">${esc(m.email)}</a></td>
                    <td>${esc(m.message)}</td>
                    <td>${esc(new Date(m.created_at).toLocaleString())}</td>
                    <td><button type="button" class="btn btn--danger" data-delete-msg="${esc(m.id)}">Delete</button></td>
                  </tr>`).join('')}
              </tbody>
            </table>`
          : '<p class="empty-state">No contact messages yet.</p>'}
      </section>

      <section class="editor-card">
        <div class="editor-card-head">
          <h3>Newsletter Subscribers (${subscribers.length})</h3>
        </div>
        ${subscribers.length
          ? `<table class="data-table">
              <thead><tr><th>Email</th><th>Subscribed</th><th></th></tr></thead>
              <tbody>
                ${subscribers.map(s => `
                  <tr>
                    <td>${esc(s.email)}</td>
                    <td>${esc(new Date(s.created_at).toLocaleString())}</td>
                    <td><button type="button" class="btn btn--danger" data-delete-sub="${esc(s.id)}">Remove</button></td>
                  </tr>`).join('')}
              </tbody>
            </table>`
          : '<p class="empty-state">No newsletter subscribers yet.</p>'}
      </section>`;
  }

  function renderBackup() {
    return `
      <section class="editor-card">
        <div class="editor-card-head">
          <h3>Raw Configuration JSON</h3>
          <div style="display:flex;gap:0.5rem">
            <button type="button" class="btn btn--ghost btn--sm" data-copy-json>Copy JSON</button>
            <button type="button" class="btn btn--gold btn--sm" data-apply-json>Apply JSON</button>
          </div>
        </div>
        <textarea id="json-editor" class="json-box">${esc(JSON.stringify(draft, null, 2))}</textarea>
        <p class="save-meta" style="margin-top:0.65rem">Click “Apply JSON” to load edits into the form, then “Save &amp; publish” to push to Supabase.</p>
      </section>`;
  }

  function renderPanel() {
    const root = $('#panel-root');
    const title = $('#panel-title');
    if (!root || !title) return;
    title.textContent = TAB_TITLES[activeTab] || 'Admin';

    $$('.nav-tab').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.tab === activeTab);
    });

    const renderers = {
      brand: renderBrand,
      hero: renderHero,
      featured: renderFeatured,
      portfolio: renderPortfolio,
      about: renderAbout,
      news: renderNews,
      community: renderCommunity,
      legal: renderLegal,
      inbox: renderInbox,
      backup: renderBackup
    };

    root.innerHTML = (renderers[activeTab] || renderBrand)();
  }

  /* ===== Supabase Data Operations ===== */
  async function loadSiteConfig() {
    if (!sb) return;
    const { data, error } = await sb
      .from('site_settings')
      .select('data, updated_at')
      .eq('id', 'main')
      .maybeSingle();

    if (error) {
      showToast(`Load failed: ${error.message}`, 'error');
      return;
    }

    if (data && data.data && Object.keys(data.data).length > 0) {
      draft = window.deepMergeSiteConfig(window.DEFAULT_SITE_CONFIG, data.data);
    } else {
      draft = structuredClone(window.DEFAULT_SITE_CONFIG);
    }

    const meta = $('#save-meta');
    if (meta) {
      meta.textContent = data?.updated_at
        ? `Last published ${new Date(data.updated_at).toLocaleString()}`
        : 'Using defaults · ready to publish';
    }
  }

  async function saveSiteConfig() {
    if (!sb) {
      showToast('Supabase is not configured yet.', 'error');
      return;
    }
    const saveBtn = $('#save-btn');
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving…';
    }
    const { error } = await sb
      .from('site_settings')
      .upsert({ id: 'main', data: draft }, { onConflict: 'id' });

    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.textContent = 'Save & publish';
    }

    if (error) {
      showToast(`Save failed: ${error.message}`, 'error');
      return;
    }

    const meta = $('#save-meta');
    if (meta) meta.textContent = `Last published ${new Date().toLocaleString()}`;
    showToast('Published live to Supabase!', 'ok');
  }

  async function loadInbox() {
    if (!sb) return;
    const [mRes, sRes] = await Promise.all([
      sb.from('contact_messages').select('*').order('created_at', { ascending: false }),
      sb.from('newsletter_subscribers').select('*').order('created_at', { ascending: false })
    ]);
    if (mRes.error) showToast(`Messages error: ${mRes.error.message}`, 'error');
    else messages = mRes.data || [];
    if (sRes.error) showToast(`Subscribers error: ${sRes.error.message}`, 'error');
    else subscribers = sRes.data || [];
    if (activeTab === 'inbox') renderPanel();
  }

  async function uploadAsset(file, path) {
    if (!sb || !file) return;
    const bucket = window.HYLE_SUPABASE.bucket || 'site-assets';
    const ext = (file.name.split('.').pop() || 'png').toLowerCase().replace(/[^a-z0-9]/g, '');
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const filePath = `uploads/${fileName}`;

    showToast('Uploading image…');
    const { error } = await sb.storage.from(bucket).upload(filePath, file, { upsert: true });
    if (error) {
      showToast(`Upload failed: ${error.message}`, 'error');
      return;
    }
    const { data } = sb.storage.from(bucket).getPublicUrl(filePath);
    if (data?.publicUrl) {
      setByPath(draft, path, data.publicUrl);
      renderPanel();
      showToast('Image uploaded! Click “Save & publish” to apply.', 'ok');
    }
  }

  /* ===== Auth & View Switching ===== */
  function showLogin() {
    $('#login-view').hidden = false;
    $('#app-view').hidden = true;
  }

  async function showApp(activeSession) {
    session = activeSession;
    $('#login-view').hidden = true;
    $('#app-view').hidden = false;
    $('#admin-user-email').textContent = session?.user?.email || 'Admin';
    await loadSiteConfig();
    renderPanel();
    await loadInbox();
  }

  /* ===== Events ===== */
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.path) {
      setByPath(draft, t.dataset.path, t.value);
      const colorPair = document.querySelector(`[data-color-for="${CSS.escape(t.dataset.path)}"]`);
      if (colorPair && /^#[0-9a-f]{6}$/i.test(t.value)) colorPair.value = t.value;
    } else if (t.dataset.colorFor) {
      setByPath(draft, t.dataset.colorFor, t.value);
      const textPair = document.querySelector(`[data-path="${CSS.escape(t.dataset.colorFor)}"]`);
      if (textPair) textPair.value = t.value;
    } else if (t.dataset.lineIndex !== undefined) {
      draft.hero.rangerLines[Number(t.dataset.lineIndex)] = t.value;
    }
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.checkPath) {
      setByPath(draft, t.dataset.checkPath, t.checked);
    } else if (t.dataset.uploadPath && t.files?.[0]) {
      uploadAsset(t.files[0], t.dataset.uploadPath);
    }
  });

  document.addEventListener('click', async e => {
    const tabBtn = e.target.closest('.nav-tab');
    if (tabBtn) {
      activeTab = tabBtn.dataset.tab;
      renderPanel();
      if (activeTab === 'inbox') await loadInbox();
      return;
    }

    if (e.target.closest('[data-clear-path]')) {
      const p = e.target.closest('[data-clear-path]').dataset.clearPath;
      setByPath(draft, p, '');
      renderPanel();
      return;
    }

    if (e.target.closest('[data-add-line]')) {
      draft.hero.rangerLines.push('New ranger message...');
      renderPanel();
      return;
    }

    if (e.target.closest('[data-remove-line]')) {
      const idx = Number(e.target.closest('[data-remove-line]').dataset.removeLine);
      draft.hero.rangerLines.splice(idx, 1);
      renderPanel();
      return;
    }

    if (e.target.closest('[data-add-game]')) {
      draft.portfolio.cards.push({
        title: '[New game title]',
        genre: '[GENRE]',
        status: '[IN DEVELOPMENT]',
        summary: '[One-sentence summary.]',
        artLabel: 'GAME ART PLACEHOLDER',
        studyLabel: `STUDY / 0${draft.portfolio.cards.length + 1}`,
        imageUrl: '',
        href: '',
        ctaLabel: 'Explore project',
        muted: false
      });
      renderPanel();
      return;
    }

    if (e.target.closest('[data-remove-game]')) {
      const idx = Number(e.target.closest('[data-remove-game]').dataset.removeGame);
      draft.portfolio.cards.splice(idx, 1);
      renderPanel();
      return;
    }

    if (e.target.closest('[data-add-news]')) {
      draft.news.cards.push({
        category: '[DEVLOG]',
        date: '[DATE]',
        title: '[New post headline]',
        summary: '[Short post summary.]',
        artTop: 'DEVLOG SLOT',
        artBottom: 'STUDIO NOTES',
        imageUrl: '',
        footer: 'STUDIO UPDATE'
      });
      renderPanel();
      return;
    }

    if (e.target.closest('[data-remove-news]')) {
      const idx = Number(e.target.closest('[data-remove-news]').dataset.removeNews);
      draft.news.cards.splice(idx, 1);
      renderPanel();
      return;
    }

    if (e.target.closest('[data-refresh-inbox]')) {
      await loadInbox();
      showToast('Inbox refreshed.');
      return;
    }

    if (e.target.closest('[data-delete-msg]')) {
      const id = e.target.closest('[data-delete-msg]').dataset.deleteMsg;
      const { error } = await sb.from('contact_messages').delete().eq('id', id);
      if (error) showToast(error.message, 'error');
      else {
        messages = messages.filter(m => m.id !== id);
        renderPanel();
        showToast('Message deleted.', 'ok');
      }
      return;
    }

    if (e.target.closest('[data-delete-sub]')) {
      const id = e.target.closest('[data-delete-sub]').dataset.deleteSub;
      const { error } = await sb.from('newsletter_subscribers').delete().eq('id', id);
      if (error) showToast(error.message, 'error');
      else {
        subscribers = subscribers.filter(s => s.id !== id);
        renderPanel();
        showToast('Subscriber removed.', 'ok');
      }
      return;
    }

    if (e.target.closest('[data-copy-json]')) {
      const val = $('#json-editor')?.value || '';
      await navigator.clipboard?.writeText(val);
      showToast('JSON copied to clipboard.', 'ok');
      return;
    }

    if (e.target.closest('[data-apply-json]')) {
      try {
        const parsed = JSON.parse($('#json-editor').value);
        draft = window.deepMergeSiteConfig(window.DEFAULT_SITE_CONFIG, parsed);
        showToast('JSON applied! Click “Save & publish” to update Supabase.', 'ok');
      } catch (err) {
        showToast(`Invalid JSON: ${err.message}`, 'error');
      }
    }
  });

  $('#save-btn')?.addEventListener('click', saveSiteConfig);

  $('#reset-btn')?.addEventListener('click', () => {
    if (!confirm('Reset all fields in the editor to the built-in defaults? (Click “Save & publish” afterward to apply live.)')) return;
    draft = structuredClone(window.DEFAULT_SITE_CONFIG);
    renderPanel();
    showToast('Defaults loaded into editor.');
  });

  $('#sign-out-btn')?.addEventListener('click', async () => {
    if (sb) await sb.auth.signOut();
    showLogin();
    showToast('Signed out.');
  });

  $('#login-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const errEl = $('#login-error');
    const submitBtn = $('#login-submit');
    errEl.textContent = '';

    if (!sb) {
      errEl.textContent = 'Please configure SUPABASE URL and anon key in supabase-config.js first.';
      return;
    }

    const email = $('#login-email').value.trim();
    const password = $('#login-password').value;
    if (!email || !password) {
      errEl.textContent = 'Enter both your admin email and password.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in…';
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    submitBtn.disabled = false;
    submitBtn.textContent = 'Sign in';

    if (error) {
      errEl.textContent = error.message;
      return;
    }

    await showApp(data.session);
  });

  /* ===== Boot ===== */
  async function init() {
    sb = window.createHyleSupabase();
    if (!sb) {
      $('#setup-banner').hidden = false;
      showLogin();
      return;
    }
    const { data } = await sb.auth.getSession();
    if (data?.session) {
      await showApp(data.session);
    } else {
      showLogin();
    }
  }

  init();
})();
