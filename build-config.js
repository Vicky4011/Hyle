// Generates `supabase-secrets.js` during Vercel builds from Environment Variables.
// Locally, if SUPABASE_URL / SUPABASE_ANON_KEY are not set, your existing local file is left untouched.
const fs = require('fs');
const path = require('path');

const url = (process.env.SUPABASE_URL || '').trim();
const anonKey = (process.env.SUPABASE_ANON_KEY || '').trim();
const bucket = (process.env.SUPABASE_BUCKET || 'site-assets').trim();

if (!url || !anonKey) {
  console.log('[build-config] SUPABASE_URL / SUPABASE_ANON_KEY not set — skipping supabase-secrets.js generation.');
  process.exit(0);
}

const outPath = path.join(__dirname, 'supabase-secrets.js');
const content = `// Auto-generated at build time from environment variables.
window.HYLE_SUPABASE = {
  url: ${JSON.stringify(url)},
  anonKey: ${JSON.stringify(anonKey)},
  bucket: ${JSON.stringify(bucket)}
};
`;

fs.writeFileSync(outPath, content, 'utf8');
console.log('[build-config] Generated supabase-secrets.js successfully.');
