// Builds the app into dist/ (website + Android app web assets).
// `node scripts/build.js --single <dir>` writes index.html + words.json with fonts from Google (for a quick preview).
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..'), r = p => path.join(root, p);
const pkg = JSON.parse(fs.readFileSync(r('package.json'), 'utf8'));
const now = new Date(), pad = n => String(n).padStart(2, '0');
const buildDate = `${pad(now.getDate())}.${pad(now.getMonth() + 1)}.${now.getFullYear()}`;
let html = fs.readFileSync(r('src/index.html'), 'utf8')
  .replace('__VERSION__', pkg.version).replace('__DATE__', buildDate);

const single = process.argv.indexOf('--single');
if (single > 0) {
  const out = process.argv[single + 1];
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'index.html'), html.replace('<!--PWA-->', '').replace('<!--SW-->', ''));
  fs.copyFileSync(r('data/words.json'), path.join(out, 'words.json'));
  fs.copyFileSync(r('data/sentences.json'), path.join(out, 'sentences.json'));
  console.log('wrote', out);
  process.exit(0);
}

const dist = r('dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'fonts'), { recursive: true });

// Fonts bundled locally so the app works fully offline (latin + latin-ext for Polish letters).
const FONTS = { arimo: [400, 700], inter: [400, 500, 600, 700] };
let css = '';
for (const [fam, weights] of Object.entries(FONTS)) for (const w of weights) {
  const dir = r(`node_modules/@fontsource/${fam}`);
  const src = fs.readFileSync(path.join(dir, `${w}.css`), 'utf8');
  for (const block of src.split('/*').slice(1)) {
    const name = block.slice(0, block.indexOf('*/')).trim();
    if (!/-(latin|latin-ext)-/.test(name)) continue;
    const file = (block.match(/url\(\.\/files\/([^)]+\.woff2)\)/) || [])[1];
    if (!file) continue;
    fs.copyFileSync(path.join(dir, 'files', file), path.join(dist, 'fonts', file));
    css += block.slice(block.indexOf('@font-face'))
      .replace(/src:[^;]+;/, `src:url(./${file}) format('woff2');`) + '\n';
  }
}
fs.writeFileSync(path.join(dist, 'fonts/fonts.css'), css);

html = html
  .replace(/<link rel="preconnect"[^>]*>\n/, '')
  .replace(/<link rel="stylesheet" href="https:\/\/fonts.googleapis.com[^>]*>/, '<link rel="stylesheet" href="fonts/fonts.css">')
  .replace('<!--PWA-->', '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="icon-192.png">')
  .replace('<!--SW-->', "<script>if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && !window.Capacitor) addEventListener('load', () => { const had = !!navigator.serviceWorker.controller; let done = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !done) { done = true; location.reload(); } }); navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {}); });</script>");
fs.writeFileSync(path.join(dist, 'index.html'), html);
fs.copyFileSync(r('data/words.json'), path.join(dist, 'words.json'));
fs.copyFileSync(r('data/sentences.json'), path.join(dist, 'sentences.json'));
for (const f of fs.readdirSync(r('public'))) if (f !== 'sw.js') fs.copyFileSync(r('public/' + f), path.join(dist, f));

// Service worker: precache every built file; cache name changes whenever content changes.
const files = [];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => e.isDirectory() ? walk(path.join(d, e.name)) : files.push(path.relative(dist, path.join(d, e.name)).split(path.sep).join('/')));
walk(dist);
const hash = crypto.createHash('sha1');
files.sort().forEach(f => hash.update(fs.readFileSync(path.join(dist, f))));
const sw = fs.readFileSync(r('public/sw.js'), 'utf8')
  .replace('__VERSION__', hash.digest('hex').slice(0, 10))
  .replace('__FILES__', JSON.stringify(['./', ...files.map(f => './' + f)]));
fs.writeFileSync(path.join(dist, 'sw.js'), sw);
console.log(`built dist/ (${files.length + 1} files)`);
