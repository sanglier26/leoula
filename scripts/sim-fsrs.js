// Symulacja: klasyczne pudełka (jak w aplikacji) vs FSRS (kod skopiowany z aplikacji).
// Uczeń codziennie robi wszystkie powtórki z terminem + 10 nowych słów (2 kierunki = 2 karty pamięci).
// Prawdziwa pamięć ucznia = osobny model (GT), którego algorytm nie zna.
const fs = require('fs');
const src = fs.readFileSync('' + require("path").join(__dirname, "../src/index.html") + '', 'utf8').match(/\/\*FSRS-START\*\/([\s\S]*?)\/\*FSRS-END\*\//)[1];
const F = new Function(src + ';return {fNext,fR,fIvl,fD0,bFromS,FW};')();
const mkF = W => new Function(src.replace(/const FW=\[[^\]]*\];/, 'const FW=' + JSON.stringify(W) + ';') + ';return {fNext,fIvl};')();

function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---- modele prawdziwej pamięci
// A: model typu FSRS z prawdziwą trudnością słowa (nieznaną algorytmowi) i lekko innymi parametrami niż domyślne
function gtA(r) {
  const W = F.FW.map((w, i) => (i >= 4 && i <= 16) ? w * (0.85 + 0.3 * r()) : w); // uczeń ≠ średni użytkownik Anki
  return {
    W,
    name: 'A (pamięć typu FSRS, inne parametry ucznia)',
    init(item) { item.gS = Math.max(0.3, 2.3 * (11 - item.D) / 6); },
    p(item, t) { return Math.pow(1 + (Math.pow(0.9, 1 / -W[20]) - 1) * t / item.gS, -W[20]); },
    update(item, t, ok) {
      const s = item.gS, d = item.D, R = this.p(item, t);
      if (t === 0) return; // ta sama doba: bez zmiany trwałej pamięci
      if (ok) item.gS = s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - R) * W[10]) - 1));
      else item.gS = Math.max(0.2, Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - R) * W[14])));
    },
  };
}
// B: model półokresu (jak w badaniach Duolingo): P = 2^(-t/h); sukces wydłuża h tym bardziej, im trudniej było przypomnieć
function gtB(h0=2.5,g0=1.6,g1=2.5) {
  return {
    name: 'B (półokres pamięci, inny kształt zapominania)',
    init(item) { item.h = h0 * item.a; },
    p(item, t) { return Math.pow(2, -t / item.h); },
    update(item, t, ok) {
      if (t === 0) return;
      const P = this.p(item, t);
      if (ok) item.h *= g0 + g1 * item.a * Math.pow(1 - P, 0.6);
      else item.h = Math.max(0.4, item.h * 0.3);
    },
  };
}

// ---- algorytmy
const VIVd = [0, 1, 3, 7, 16, 40, 90], VIV2 = [0, 1, 3, 7, 16, 40, 90, 180, 365];
function run(gtMaker, algo, ret, seed, days = 240, npd = 10, maxW = 1e9) {
  const r = rng(seed), gt = gtMaker(rng(seed + 7));
  const FX = algo === 'fsrsOpt' ? mkF(gt.W) : F;
  const items = []; let cards = 0, dueRev = 0, dueOk = 0; const perDay = [];
  const rr = rng(seed + 99); // decyzje ucznia (te same dla obu algorytmów przy tym samym seedzie, bo kolejność losowań się różni — używamy skrótu z id)
  const coin = (it, k) => { const x = Math.sin(it.id * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  for (let day = 0; day < days; day++) {
    let c = 0;
    // nowe słowa: 2 kierunki, test tego samego dnia (po krótkiej chwili)
    for (let i = 0; i < npd && items.length < 2 * maxW; i++) {
      const D = 1.5 + 8 * r(), a = Math.exp((r() - 0.5) * 1.2) * (11 - D) / 5.5;
      for (let k = 0; k < 2; k++) {
        const it = { id: items.length, D: Math.min(10, Math.max(1, D + (r() - 0.5))), a: a * (0.85 + 0.3 * r()), last: day, n: 0 };
        gt.init(it); items.push(it);
        c += k === 0 ? 1.5 : 1; // karta wprowadzająca liczona jako pół + test
        const ok = coin(it, 0) < 0.85;
        if (algo === 'classic' || algo === 'classic2') { it.b = 1; it.due = day + 1; if (!ok) c += 1; }
        else { let st = FX.fNext(null, 0, ok ? 3 : 1); if (!ok) { st = FX.fNext(st, 0, 3); c += 1; } it.s = st.s; it.d = st.d; it.due = day + FX.fIvl(st.s, ret); }
        it.last = day;
      }
    }
    // powtórki z terminem
    for (const it of items) {
      if (it.due > day || it.last === day) continue;
      const t = day - it.last, P = gt.p(it, t);
      const ok = coin(it, ++it.n) < P;
      c++; dueRev++; if (ok) dueOk++;
      gt.update(it, t, ok);
      if (algo === 'classic' || algo === 'classic2') {
        const V = algo === 'classic2' ? VIV2 : VIVd;
        if (ok) { it.b = Math.min(V.length - 1, it.b + 1); it.due = day + V[it.b]; }
        else { it.b = 1; it.due = day + 1; c++; } // błąd → powtórka w sesji → jutro
      } else {
        const g = ok ? (P > 0.97 && coin(it, 1000 + it.n) < 0.5 ? 4 : coin(it, 2000 + it.n) < 0.08 ? 2 : 3) : 1;
        let st = FX.fNext({ s: it.s, d: it.d }, t, g);
        if (!ok) { st = FX.fNext(st, 0, 3); c++; }
        it.s = st.s; it.d = st.d; it.due = day + FX.fIvl(st.s, ret);
      }
      it.last = day;
    }
    cards += c; perDay.push(c);
  }
  // wiedza na koniec: średnia prawdziwa szansa przypomnienia (dziś i za 30 dni bez nauki)
  const end = days, know = items.reduce((s, it) => s + gt.p(it, end - it.last), 0) / items.length;
  const know30 = items.reduce((s, it) => s + gt.p(it, end + 30 - it.last), 0) / items.length;
  const sure = items.filter(it => gt.p(it, end - it.last) >= 0.9).length / items.length;
  const last60 = perDay.slice(-60), avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  return { cards, avgAll: avg(perDay), avg60: avg(last60), peak: Math.max(...perDay), hit: dueOk / dueRev, know, know30, sure, perDay };
}


if (process.argv[2] === 'long') {
  const [H0, G0, G1] = (process.env.BP || '12,2.5,6').split(',').map(Number);
  const L = [];
  for (const [g, gm] of [['A', r => gtA(r)], ['B', () => gtB(H0, G0, G1)]]) {
    for (const [label, algo, ret] of [['Klasyczny', 'classic', 0], ['Klasyczny +180/365', 'classic2', 0], ['FSRS 90%', 'fsrs', 0.9], ['FSRS 93%', 'fsrs', 0.93]].concat(g === 'A' ? [['FSRS dopasowany 90%', 'fsrsOpt', 0.9], ['FSRS dopasowany 93%', 'fsrsOpt', 0.93]] : [])) {
      const runs = [1, 2, 3].map(sd => run(gm, algo, ret, sd * 1000 + 17, 730, 10, 3368));
      const m = f => runs.reduce((s, x) => s + f(x), 0) / runs.length;
      const r = { g, label, cards: m(x => x.cards), learn: m(x => x.perDay.slice(0, 337).reduce((a, b) => a + b, 0) / 337), keep: m(x => x.perDay.slice(610).reduce((a, b) => a + b, 0) / 120), hit: m(x => x.hit), know30: m(x => x.know30), sure: m(x => x.sure),
        monthly: Array.from({ length: 24 }, (_, i) => m(x => x.perDay.slice(i * 30.4 | 0, (i + 1) * 30.4 | 0).reduce((a, b) => a + b, 0) / 30.4)) };
      L.push(r);
      console.log(`${g} ${label.padEnd(20)} kart ${Math.round(r.cards)} | nauka (1. rok) ${r.learn.toFixed(0)}/dzień | utrwalanie (ost. 4 mies.) ${r.keep.toFixed(0)}/dzień | trafność ${(100 * r.hit).toFixed(1)}% | wiedza za 30 dni ${(100 * r.know30).toFixed(1)}% | słów ≥90% ${(100 * r.sure).toFixed(1)}%`);
    }
  }
  fs.writeFileSync('./long.json', JSON.stringify(L));
  process.exit(0);
}
if (process.argv[2] === 'cal') {
  for (const h0 of [8, 12, 18]) for (const g0 of [2.5, 3.5, 4.5]) for (const g1 of [3, 6]) {
    const v = run(() => gtB(h0, g0, g1), 'classic', 0, 1017);
    console.log(h0, g0, g1, 'hit', (100 * v.hit).toFixed(1), 'cards/d', v.avg60.toFixed(0), 'know', (100 * v.know).toFixed(1));
  }
  process.exit(0);
}
const [H0, G0, G1] = (process.env.BP || '3,2,2').split(',').map(Number);
const models = [['A', r => gtA(r)], ['B', () => gtB(H0, G0, G1)]];
const out = [];
const avgRuns = (gm, algo, ret) => { const runs = [1, 2, 3, 4, 5, 6].map(sd => run(gm, algo, ret, sd * 1000 + 17)); const m = k => runs.reduce((s, x) => s + x[k], 0) / runs.length;
  return { cards: m('cards'), avgAll: m('avgAll'), avg60: m('avg60'), peak: m('peak'), hit: m('hit'), know: m('know'), know30: m('know30'), sure: m('sure'),
    weekly: Array.from({ length: 34 }, (_, w) => runs.reduce((s, x) => s + x.perDay.slice(w * 7, w * 7 + 7).reduce((a, b) => a + b, 0) / 7, 0) / runs.length) }; };
for (const [g, gm] of models) {
  const rows = { 'Klasyczny': avgRuns(gm, 'classic', 0) };
  for (const ret of [0.85, 0.9, 0.95]) rows['FSRS ' + Math.round(ret * 100) + '%'] = avgRuns(gm, 'fsrs', ret);
  // krzywa FSRS: jaka liczba kart daje tę samą wiedzę (za 30 dni) co klasyczny
  const curve = []; for (let r = 0.80; r <= 0.975; r += 0.005) { const v = avgRuns(gm, 'fsrs', r); curve.push({ r, cards: v.cards, know30: v.know30, know: v.know, hit: v.hit, avg60: v.avg60 }); }
  const c0 = rows['Klasyczny']; let eq = null;
  for (let i = 1; i < curve.length; i++) if (curve[i - 1].know30 <= c0.know30 && curve[i].know30 >= c0.know30) { const a = curve[i - 1], b = curve[i], f = (c0.know30 - a.know30) / (b.know30 - a.know30); eq = { r: a.r + f * (b.r - a.r), cards: a.cards + f * (b.cards - a.cards), avg60: a.avg60 + f * (b.avg60 - a.avg60) }; }
  out.push({ g, name: g === 'A' ? 'A (pamięć typu FSRS, parametry ucznia inne niż domyślne)' : 'B (półokres pamięci, inny kształt zapominania)', rows, curve, eq });
}
fs.writeFileSync('./sim.json', JSON.stringify(out));
for (const o of out) {
  console.log('\nModel pamięci ' + o.name);
  console.log('algorytm      | kart razem | /dzień | ost.60 dni | szczyt | trafność powt. | wiedza dziś | za 30 dni | słów ≥90%');
  for (const [k, v] of Object.entries(o.rows))
    console.log(`${k.padEnd(13)} | ${Math.round(v.cards).toString().padStart(10)} | ${v.avgAll.toFixed(0).padStart(6)} | ${v.avg60.toFixed(0).padStart(10)} | ${v.peak.toFixed(0).padStart(6)} | ${(100 * v.hit).toFixed(1).padStart(13)}% | ${(100 * v.know).toFixed(1).padStart(10)}% | ${(100 * v.know30).toFixed(1).padStart(8)}% | ${(100 * v.sure).toFixed(1).padStart(8)}%`);
  if (o.eq) console.log(`Ta sama wiedza za 30 dni co klasyczny: FSRS przy celu ${(100 * o.eq.r).toFixed(1)}% → ${Math.round(o.eq.cards)} kart (${(100 * (o.eq.cards / o.rows['Klasyczny'].cards - 1)).toFixed(0)}% vs klasyczny), ost. 60 dni ${o.eq.avg60.toFixed(0)}/dzień`);
  else console.log('Brak punktu równej wiedzy w zakresie 80–97,5%');
}
