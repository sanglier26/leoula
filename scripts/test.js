// Checks the word list: format, genders, categories, duplicates, ranks.
const fs = require('fs'), path = require('path');
const words = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/words.json'), 'utf8'));
const CATS = 'LCDJMPTWURSOKA';
const errors = [];
const seen = new Set(), ranks = new Set();
for (const a of words) {
  const [w, g, t, c, p, r, po] = a;
  const id = JSON.stringify(a);
  if (typeof w !== 'string' || !w.trim()) errors.push('brak słowa: ' + id);
  if (g !== 'm' && g !== 'f') errors.push('zły rodzaj: ' + id);
  if (typeof t !== 'string' || !t.trim()) errors.push('brak tłumaczenia: ' + id);
  if (c.length !== 1 || !CATS.includes(c)) errors.push('zła kategoria: ' + id);
  if (typeof p !== 'string' || !p.trim()) errors.push('brak liczby mnogiej: ' + id);
  if (!Number.isInteger(r) || r < 1) errors.push('zły ranking: ' + id);
  if (po !== undefined && po !== 1) errors.push('zła flaga l.mn.: ' + id);
  if (seen.has(w)) errors.push('duplikat: ' + w);
  if (ranks.has(r)) errors.push('powtórzony ranking: ' + r);
  seen.add(w); ranks.add(r);
}
for (let i = 1; i <= words.length; i++) if (!ranks.has(i)) { errors.push('dziura w rankingu: ' + i); break; }
const html = fs.readFileSync(path.join(__dirname, '../src/index.html'), 'utf8');
for (const mark of ['<!--PWA-->', '<!--SW-->', "fetch('words.json')"]) if (!html.includes(mark)) errors.push('index.html: brak ' + mark);
if (errors.length) { console.error(errors.slice(0, 50).join('\n')); console.error(`${errors.length} błędów`); process.exit(1); }
const m = words.filter(a => a[1] === 'm').length;
console.log(`OK: ${words.length} słów (${m} m, ${words.length - m} f)`);
