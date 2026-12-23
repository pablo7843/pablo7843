// Dibuja los SVG de assets/. Uso: node tools/build.mjs (Node 23.6 o superior, sin dependencias).
// sprites.ts es una copia del portfolio: src/scripts/pixel/sprites.ts
import { writeFileSync } from 'node:fs';
import { PAL as C, S } from './sprites.ts';

// Fuente 3×5 del portfolio (kit.ts): cada cifra es una fila en octal.
const F = { A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227', J: '11152', K: '55655', L: '44447', M: '57755', N: '65555', O: '75557', P: '65644', Q: '25563', R: '65655', S: '34216', T: '72222', U: '55557', V: '55552', W: '55575', X: '55255', Y: '55222', Z: '71247', 0: '75557', 1: '26227', 2: '71747', 3: '71717', 4: '55711', 5: '74717', 6: '74757', 7: '71122', 8: '75757', 9: '75717', '.': '00002', ',': '00024', ':': '02020', '/': '11244', '-': '00700', _: '00007', '!': '22202', '?': '71202', '>': '42124', '#': '57575', '%': '51245', '+': '02720', '=': '07070', '·': '00200', $: '36236', "'": '22000' };
// M, N y W más anchas que en la web: a 3 píxeles se confunden con otras letras. Cada fila es un número en binario.
const WIDE = { M: [5, 17, 27, 21, 17, 17], N: [4, 9, 13, 11, 9, 9], W: [5, 17, 17, 21, 27, 17] };
const tw = (s, k = 1) => ([...s.toUpperCase()].reduce((n, ch) => n + (WIDE[ch]?.[0] ?? 3) + 1, 0) - 1) * k;
const rng = s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;

/** Capa de píxeles. Al volcarla, une los píxeles iguales en rectángulos. */
class L {
  constructor(dx = 0, dy = 0) { this.dx = dx; this.dy = dy; this.m = new Map(); }
  px(x, y, c) { this.m.set((y + this.dy + 500) * 4096 + x + this.dx + 500, c); }
  r(x, y, w, h, c) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c); return this; }
  box(x, y, w, h, c, hi, lo, line = C.k) { this.r(x, y, w, h, line).r(x + 1, y + 1, w - 2, h - 2, c); if (hi) this.r(x + 1, y + 1, w - 2, 1, hi); if (lo) this.r(x + 1, y + h - 2, w - 2, 1, lo); return this; }
  frame(x, y, w, h, c) { return this.r(x, y, w, 1, c).r(x, y + h - 1, w, 1, c).r(x, y, 1, h, c).r(x + w - 1, y, 1, h, c); }
  dots(x, y, w, h, c, step = 2) { for (let j = 0; j < h; j++) for (let i = (j * step / 2) % step | 0; i < w; i += step) this.px(Math.round(x) + i, Math.round(y) + j, c); return this; }
  spr(n, x, y, { flip, col = C.n, k = 1, ink = C.k } = {}) { const w = S[n][0].length; S[n].forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') this.r(x + (flip ? w - 1 - i : i) * k, y + j * k, k, k, ch === 'x' ? col : ch === 'k' ? ink : C[ch]); })); return this; }
  t(s, x, y, c, k = 1) { for (const ch of s.toUpperCase()) { const W = WIDE[ch], g = F[ch]; if (W) { for (let j = 0; j < 5; j++) for (let i = 0; i < W[0]; i++) if (W[j + 1] >> (W[0] - 1 - i) & 1) this.r(x + i * k, y + j * k, k, k, c); x += (W[0] + 1) * k; continue; } if (g) for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (+g[j] & (4 >> i)) this.r(x + i * k, y + j * k, k, k, c); x += 4 * k; } return this; }
  tc(s, cx, y, c, k = 1) { return this.t(s, Math.round(cx - tw(s, k) / 2), y, c, k); }
  line(x0, y0, x1, y1, c) { const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) this.px(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), c); return this; }
  disc(cx, cy, r, c, sx = 1) { for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y + r * 0.6) * sx); this.r(cx - w, cy + y, w * 2 + 1, 1, c); } return this; }
  toString() {
    const by = {}, seen = new Set();
    for (const key of [...this.m.keys()].sort((a, b) => a - b)) {
      if (seen.has(key)) continue; const c = this.m.get(key); let w = 1, h = 1;
      const ok = k => this.m.get(k) === c && !seen.has(k);
      while (ok(key + w)) w++;
      grow: while (true) { for (let i = 0; i < w; i++) if (!ok(key + h * 4096 + i)) break grow; h++; }
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) seen.add(key + j * 4096 + i);
      by[c] = (by[c] ?? '') + `M${key % 4096 - 500} ${Math.floor(key / 4096) - 500}h${w}v${h}h-${w}z`;
    }
    return Object.entries(by).map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join('');
  }
}
const draw = (f, dx, dy) => { const l = new L(dx, dy); f(l); return l; };

// Animación: solo CSS dentro del SVG. Sin animación queda el estado base, que es lo que se ve con «menos movimiento».
let css = '', id = 0;
const pc = v => +(v * 100).toFixed(2) + '%';
/** Visible solo en los tramos [a, b] (0 a 1) del ciclo. */
function show(body, dur, spans, base = true, delay = 0) {
  const n = 'a' + id++, on = v => spans.some(([a, b]) => v >= a && v < b), at = [...new Set([0, ...spans.flat()])].filter(v => v < 1).sort((a, b) => a - b);
  css += `@keyframes ${n}{${at.map(v => `${pc(v)}{opacity:${+on(v)}}`).join('')}to{opacity:${+on(at.at(-1))}}}.${n}{opacity:${+base};animation:${n} ${dur}s steps(1) -${delay}s infinite}`;
  return `<g class="${n}">${body}</g>`;
}
const frames = (list, dur, delay = 0) => list.map((b, i) => show(b, dur, [[i / list.length, (i + 1) / list.length]], !i, delay)).join('');
/** Recorre puntos [momento, x, y] a saltos de un píxel. */
function move(body, dur, pts, base, delay = 0) {
  const n = 'a' + id++; let k = '';
  pts.forEach(([v, x, y], i) => { const q = pts[i + 1], d = q ? Math.max(1, Math.round(Math.max(Math.abs(q[1] - x), Math.abs(q[2] - y)))) : 1; k += `${pc(v)}{transform:translate(${x}px,${y}px);animation-timing-function:steps(${d})}`; });
  css += `@keyframes ${n}{${k}}.${n}{transform:translate(${base[0]}px,${base[1]}px);animation:${n} ${dur}s linear -${delay}s infinite}`;
  return `<g class="${n}">${body}</g>`;
}
const clip = (x, y, w, h, body) => { const n = 'c' + id++; return `<clipPath id="${n}"><path d="M${x} ${y}h${w}v${h}h-${w}z"/></clipPath><g clip-path="url(#${n})">${body}</g>`; };
const spr = (n, o) => draw(l => l.spr(n, 0, 0, o));
const run = flip => frames([spr('run1', { flip }), spr('run2', { flip })], .26);
const zzz = (x, y, col = C.s) => frames([draw(l => l.t('Z', x, y, col)), draw(l => l.t('Z', x, y, col).t('Z', x + 4, y - 6, col)), draw(l => l.t('Z', x + 4, y - 6, col).t('Z', x + 9, y - 13, col))], 2.4);
function save(name, w, h, title, body) {
  const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 4}" height="${h * 4}" shape-rendering="crispEdges" role="img"><title>${title}</title><style>${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>${body}</svg>`;
  writeFileSync(new URL(`../assets/${name}.svg`, import.meta.url), out); console.log(name, Math.round(out.length / 1024) + ' KB'); css = ''; id = 0;
}

function skyline(l, W, H, ground, seed) {
  const R = rng(seed), sky = ['#050a07', '#07120c', '#0a1c12', '#0d2819'], bh = Math.ceil(ground / 4);
  l.r(0, 0, W, H, sky[0]); sky.forEach((c, i) => { l.r(0, i * bh, W, bh, c); if (i) l.dots(0, i * bh - 3, W, 3, c).dots(0, i * bh - 6, W, 3, c, 4); });
  for (let i = 0; i < W / 4; i++) l.r(R() * W, R() * ground * .6, 1, 1, R() > .7 ? '#4eae6a' : '#1d4a31');
  for (const [min, max, col, win, q] of [[40, 80, '#0b1f15', ['#16432a'], .35], [18, 50, '#0f2c1d', ['#1f7a44', '#d8a657', '#2b5c40'], .3]])
    for (let x = -4; x < W;) { const w = 12 + Math.floor(R() * 18), h = min + Math.floor(R() * (max - min)), y = ground - h; l.r(x, y, w, h, col); if (R() > .6) l.r(x + w / 2, y - 7, 1, 7, col); for (let j = y + 4; j < ground - 4; j += 5) for (let i = x + 3; i < x + w - 3; i += 4) if (R() < q) l.r(i, j, 2, 2, win[Math.floor(R() * win.length)]); x += w + Math.floor(R() * 3); }
  l.r(0, ground, W, H - ground, '#0a140e');
}
const rain = (W, H, seed) => { const R = rng(seed), l = new L(); for (let i = 0; i < W / 4; i++) { const x = Math.floor(R() * W), y = Math.floor(R() * H); l.r(x, y, 1, 4, '#3d7a63').r(x, y - H, 1, 4, '#3d7a63'); } return move(l, .9, [[0, 0, 0], [1, 0, H]], [0, 0]); };
function heli(dur, W, y, ground) {
  const beam = draw(l => { for (let j = 11; j < ground - y; j += 2) { const w = 4 + j * .45; l.dots(13 - w / 2, j, w, 1, '#4d6b3a'); } });
  const blades = frames([draw(l => l.r(4, 0, 16, 1, C.s)), draw(l => l.r(10, 0, 6, 1, C.s))], .16);
  return move(beam + spr('heli') + blades, dur, [[0, -40, y], [.5, W / 2, y + 3], [1, W + 20, y]], [30, y]);
}
const police = () => spr('police') + frames([draw(l => l.r(12, 0, 2, 1, C.r).r(14, 0, 2, 1, C.c)), draw(l => l.r(12, 0, 2, 1, C.c).r(14, 0, 2, 1, C.r))], .8);
const slab = (l, y) => l.r(14, y, 228, 6, '#2a4a3a').r(14, y, 228, 1, '#4b7d62');
const ladder = (l, y0, y1) => { l.r(214, y0, 2, y1 - y0, '#8a5a2b').r(226, y0, 2, y1 - y0, '#8a5a2b'); for (let y = y0 + 3; y < y1; y += 7) l.r(216, y, 10, 2, '#6b431e'); };
const climb = (dur, a, b, y0, y1) => show(move(frames([spr('back'), spr('back', { flip: true })], .4), dur, [[0, 214, y0], [a, 214, y0], [b, 214, y1], [1, 214, y1]], [214, (y0 + y1) / 2 | 0]), dur, [[a, b]], true);

// ───────── El edificio: azotea, guarida, servidores y láseres en un solo dibujo
{
  const W = 256, ROOF = 124, DEN = 132, SRV = 216, LAS = 336, H = 432; let o = '';
  // Azotea
  o += draw(l => { skyline(l, W, SRV, SRV - 6, 7); l.disc(24, 22, 11, '#dfe8c8').disc(28, 19, 9, '#050a07'); });
  o += clip(0, 0, W, SRV - 6, heli(17, W, 6, 124) + rain(W, 216, 3));
  o += draw(l => {
    for (const x of [62, 126, 190]) l.r(x, 86, 3, 38, '#1d3529').r(x, 86, 1, 38, '#3f6b54'); l.line(64, 122, 126, 90, '#1d3529').line(128, 122, 190, 90, '#1d3529');
    l.box(36, 18, 184, 70, '#07120c', '#1b4432', '#1b4432', C.G); l.frame(39, 21, 178, 64, '#16432a');
    l.tc('PABLO CLIMENT', 129, 29, C.e, 3).r(60, 50, 136, 1, C.G).tc('FULL-STACK DEV', 128, 55, C.A, 2).tc('CYBERSECURITY', 128, 70, C.w, 2);
    l.r(22, 108, 3, 16, C.S).disc(23, 102, 8, C.k).disc(23, 102, 6, '#8fa79a').disc(25, 101, 4, '#c3d3c8').line(23, 102, 32, 95, C.k).r(31, 93, 3, 3, C.r);
    slab(l, ROOF); l.r(14, ROOF + 6, 228, 2, '#16291f'); for (let x = 18; x < 240; x += 9) l.r(x, ROOF + 2, 5, 2, '#1d3529');
    l.r(212, ROOF, 18, 8, C.k); ladder(l, 114, DEN);
  });
  o += show(draw(l => l.tc('PABLO CLIMENT', 128, 29, C.n, 3)), 7, [[0, .42], [.44, .47], [.5, .86], [.88, 1]]);
  o += show(draw(l => l.r(31, 93, 3, 3, '#ff9aa6').frame(35, 88, 3, 5, C.n).r(39, 84, 1, 8, C.n)), 1.6, [[0, .5]]);
  { const T = 11; o += clip(0, 0, W, DEN, show(move(run(), T, [[0, -16, 107], [.6, 213, 107], [1, 213, 107]], [150, 107]), T, [[0, .6]]) + show(move(frames([spr('back'), spr('back', { flip: true })], .4), T, [[0, 214, 107], [.6, 214, 107], [.78, 214, 133], [1, 214, 133]], [214, 107]), T, [[.6, .78]], false)); }

  // Guarida (coordenadas de den.ts, desplazadas)
  const dx = 10, dy = 81;
  o += draw(p => {
    p.r(4, 51, 228, 77, '#1d3529').r(8, 51, 220, 77, C.k).r(9, 51, 218, 77, '#0f2219');
    for (let y = 51, n = 0; y < 128; y += 5, n++) { p.r(9, y, 218, 1, '#0b1a13'); for (let x = 9 + (n % 2) * 6; x < 227; x += 12) p.r(x, y, 1, Math.min(5, 128 - y), '#0b1a13'); }
    p.box(13, 61, 52, 32, '#a5762f', '#c8963f', '#7a5520').dots(15, 63, 48, 28, '#96692a', 4);
    [[17, 65], [33, 64], [50, 66], [18, 79], [34, 80], [50, 79]].forEach(([x, y], i) => p.r(x, y, 11, 10, '#e9e4cf').r(x + 1, y + 1, 9, 5, ['#4a2f86', '#1f7a44', '#1f5f8f', '#2f8fae', '#3a46a8', '#0c6b60'][i]).r(x + 1, y + 7, 7, 1, '#8a8570').r(x + 5, y - 1, 2, 2, C.r));
    p.line(23, 65, 39, 64, C.r).line(39, 64, 24, 79, C.r).line(24, 79, 56, 79, C.r).line(56, 66, 40, 80, C.r);
    p.r(72, 60, 24, 32, C.k).r(73, 61, 22, 30, '#dcc894').tc('FOUND', 84, 63, '#5a3b1a').r(77, 70, 14, 13, '#0f2219').r(80, 71, 8, 9, C.h).r(81, 74, 6, 5, C.k).r(82, 75, 1, 2, C.n).r(85, 75, 1, 2, C.n).r(78, 79, 12, 4, C.H).tc('$1337', 84, 85, C.R);
    p.box(136, 56, 66, 18, '#07120c', '#1b4432').tc('PC//SEC', 170, 60, C.e, 2);
    p.box(97, 107, 100, 5, '#8a5a2b', C.a, '#5a3717').r(101, 112, 5, 16, '#5a3717').box(176, 112, 18, 16, '#6b431e', '#8a5a2b').r(181, 116, 8, 1, C.a).r(181, 122, 8, 1, C.a);
    p.r(104, 101, 3, 18, C.k).r(105, 119, 17, 3, C.k).r(112, 122, 2, 4, C.S).r(106, 126, 14, 2, C.k);
    p.r(118, 51, 1, 9, C.k).r(111, 60, 15, 2, C.k).r(113, 58, 11, 2, C.G).r(115, 62, 7, 2, '#7fd69a'); for (let i = 0; i < 43; i += 2) { const w = 7 + i * 1.5; p.dots(118 - w / 2, 64 + i, w, 1, '#1b4432', 3); }
    p.r(153, 104, 8, 3, C.k).box(140, 80, 38, 25, C.s, C.w, C.S).r(142, 82, 34, 20, '#04120a').r(127, 104, 7, 3, C.k).box(122, 91, 17, 14, C.S, C.s).r(124, 93, 13, 9, '#04120a');
    p.r(128, 106, 14, 1, C.k).r(192, 98, 3, 9, C.n).r(192, 98, 3, 1, C.L).spr('folder', 98, 99); p.spr('hacker', 104, 94);
    p.box(20, 116, 18, 12, '#9a6c35', '#c08c4a', '#6e4a20').r(27, 117, 3, 10, '#c9a468');
  }, dx, dy);
  const d = f => draw(f, dx, dy);
  o += show(d(p => p.tc('PC//SEC', 169, 60, C.n, 2)), 5, [[0, .6], [.63, .66], [.7, 1]]);
  o += show(d(p => p.r(111, 99, 2, 2, C.n).r(115, 99, 2, 2, C.n).r(113, 102, 2, 1, C.G)), 4, [[0, .94]]);
  o += frames([d(p => p.r(120, 109, 2, 1, C.m)), d(p => p.r(122, 108, 2, 1, C.m))], .3);
  o += frames([0, 1, 2, 3].map(f => d(p => { const R = rng(9); const rows = [...Array(10)].map((_, i) => [R(), R(), R(), i % 4 === 0]); for (let i = 0; i < 7; i++) { const [a, b, c, cmd] = rows[(i + f) % 10]; let x = 143; for (const w of [3 + a * 6, 3 + b * 9, 2 + c * 7]) { if (x < 173) p.r(x, 83 + i * 3 - (i > 5 ? 1 : 0), Math.min(w, 174 - x), 1, cmd ? C.A : C.n); x += Math.round(w) + 2; } } })), 2.4);
  o += frames([0, 1, 2, 3].map(f => d(p => { for (let i = 0; i < 6; i++) { const v = 1 + Math.round(Math.abs(Math.sin(f * 1.3 + i * 1.7)) * 7); p.r(125 + i * 2, 102 - v, 1, v, i % 2 ? C.c : C.n); } })), 1.6);
  o += move(spr('ball'), 3, [[0, 88, 202], [.12, 88, 188], [.24, 88, 202], [.34, 88, 194], [.44, 88, 202], [1, 88, 202]], [88, 202]);
  o += frames([spr('catsit', { ink: '#4d6b5a' })], 9).replace('<g ', `<g transform="translate(35 188)" `).replace(/ class="a\d+"/, '');
  o += clip(14, DEN, 228, SRV - DEN, String(draw(l => ladder(l, DEN, SRV))) + climb(9, .1, .75, 114, 218));

  // Sótano: tierra a los lados
  o += draw(l => {
    l.r(0, SRV - 6, W, H - SRV + 6, '#14110b'); const R = rng(4); for (let i = 0; i < 260; i++) l.r(R() * W, SRV + R() * (H - SRV), 1 + R() * 3, 1, R() > .5 ? '#2a2114' : '#0b0906');
    l.r(0, SRV - 6, W, 2, '#3f6b54').r(14, SRV - 6, 228, H - SRV + 6, '#1d3529').r(18, SRV, 220, LAS - SRV - 6, '#0b1812');
    for (let x = 18; x < 238; x += 22) l.r(x, SRV, 1, 114, C.k); for (let y = SRV + 8; y < LAS - 6; y += 17) l.r(18, y, 220, 1, '#081009');
    slab(l, SRV - 6); slab(l, LAS - 6); l.r(212, SRV - 6, 18, 6, '#0b1812');
  });
  // Servidores
  const rows = [['REACT ANGULAR KOTLIN', C.c], ['PYTHON NODE JAVA PHP', C.n], ['CSHARP .NET SQL IIS', C.p], ['DOCKER LINUX AWS', C.A], ['BURP WIRESHARK OWASP', C.r]];
  o += draw(l => {
    l.box(22, 228, 184, 102, '#101c17', C.S);
    rows.forEach(([s, c], i) => { const y = 231 + i * 19; l.box(25, y, 178, 18, '#1b2a23', '#3c574a', '#0d1712').r(26, y + 1, 2, 16, c).r(29, y + 2, 172, 11, '#050a07').t(s, 32, y + 3, c, 2); for (let x = 32; x < 180; x += 5) l.r(x, y + 14, 3, 2, '#0a120e'); });
    l.spr('catsleep', 40, 223, { ink: '#4d6b5a' }); ladder(l, SRV - 6, LAS - 6);
  });
  o += zzz(56, 221);
  rows.forEach(([, c], i) => {
    o += frames([0, 1, 2].map(f => draw(l => { for (let j = 0; j < 4; j++) l.r(184 + j * 4, 245 + i * 19, 2, 2, (j * 2 + f + i) % 3 ? [C.n, C.A, C.c][(i + j) % 3] : C.e); })), .9 + i * .23);
    o += show(draw(l => l.frame(24, 230 + i * 19, 180, 20, c)), 10, [[.1 + i * .15, .25 + i * .15]], false);
  });
  o += clip(14, SRV - 6, 228, LAS - SRV, climb(10, .06, .9, SRV - 20, LAS - 4));

  // Láseres
  const Fy = 424;
  o += draw(l => {
    l.r(18, LAS, 220, Fy - LAS, '#101a24'); for (let x = 18; x < 238; x += 28) l.r(x, LAS, 1, Fy - LAS, '#0b131b').r(x + 8, LAS + 6, 12, 2, '#1d2e3d');
    slab(l, Fy); l.r(18, Fy - 5, 220, 1, '#1d2e3d').r(212, LAS - 6, 18, 6, '#101a24'); ladder(l, LAS - 6, Fy);
    l.box(20, 392, 22, 32, C.k, '#3a5468').r(22, 394, 18, 30, '#0a120e').r(37, 408, 2, 3, C.a); l.box(20, 378, 42, 11, C.k, C.S).t('ARCHIVE', 23, 381, C.n);
    l.box(82, 352, 62, 32, C.y, '#fff3a8', '#c9a83a').r(110, 349, 5, 5, C.r).t('PASSWORD:', 86, 357, '#5a3b1a').t('YELLOW', 86, 367, '#5a3b1a', 2);
    l.spr('robot', 48, 410).r(53, 416, 2, 1, C.k).r(57, 416, 2, 1, C.k).r(53, 419, 6, 1, C.k).r(55, 419, 2, 1, C.n); for (const x of [74, 146, 196]) l.r(x - 2, LAS, 5, 4, C.S).r(x - 2, Fy - 3, 5, 3, C.S); for (const x of [110, 171]) l.r(x - 9, Fy - 8, 2, 8, C.S).r(x + 8, Fy - 8, 2, 8, C.S);
    l.r(170, LAS, 3, 6, C.k);
  });
  o += zzz(64, 403, C.c);
  o += frames([draw(l => l.box(164, 341, 13, 7, C.S, C.s).r(166, 344, 2, 2, C.r)), draw(l => l.box(167, 341, 13, 7, C.S, C.s).r(169, 344, 2, 2, C.R))], 2);
  { const T = 9, a = .16, b = .86, X0 = 213, X1 = 24, at = x => a + (X0 - x) / (X0 - X1) * (b - a);
    for (const x of [74, 146, 196]) o += show(draw(l => l.r(x, LAS + 4, 1, Fy - LAS - 7, C.r).r(x + 1, LAS + 4, 1, Fy - LAS - 7, '#5a1420')), T, [[0, at(x + 9)], [at(x - 23), 1]]);
    o += draw(l => { for (const x of [110, 171]) l.r(x - 7, Fy - 6, 15, 1, C.r).r(x - 7, Fy - 5, 15, 1, '#5a1420'); });
    const hop = [[0, 0, 0]]; for (const x of [171, 110]) for (let q = -24; q <= 24; q += 6) hop.push([at(x - 7 - q), 0, -Math.round(Math.cos(q / 24 * Math.PI / 2) * 17)]); hop.push([1, 0, 0]);
    o += clip(18, LAS - 6, 220, Fy - LAS + 6, climb(T, 0, a, LAS - 22, Fy - 17).replace(/opacity:1/, 'opacity:0') + show(move(move(run(true), T, hop, [0, 0]), T, [[0, X0, Fy - 17], [a, X0, Fy - 17], [b, X1, Fy - 17], [1, X1, Fy - 17]], [122, Fy - 17]), T, [[a, b]]));
  }
  save('building', W, H, 'Pixel-art cutaway of a hacker den at night: rooftop sign reading Pablo Climent, full-stack dev, cybersecurity; the den; a server room; and a corridor with lasers', o);
}

// ───────── Expedientes
[['secdash', 'SECDASH', C.c], ['qr-shield', 'QR SHIELD', C.n], ['starwars', 'STAR WARS NEXUS', C.y], ['oficina-viva', 'OFICINA VIVA', C.p]].forEach(([f, name, c], i, all) => {
  let o = draw(l => {
    l.box(0, 0, 240, 28, '#357055', '#5da07d', '#22503b').frame(3, 3, 234, 22, '#22503b').r(1, 1, 3, 26, c);
    l.spr('folder', 9, 6, { k: 2 }); l.r(39, 5, tw(name, 2) + 8, 18, C.k).t(name, 43, 9, c, 2);
    const x = 39 + tw(name, 2) + 14; for (let k = x; k < 194; k += 14) l.r(k, 9, Math.min(11, 194 - k), 3, '#22503b').r(k, 16, Math.min(8, 194 - k), 3, '#22503b'); l.box(200, 6, 33, 16, '#f0ead2', C.w).t(`EV-0${i + 1}`, 205, 11, '#5a3b1a');
  });
  o += show(draw(l => l.frame(0, 0, 240, 28, C.L).frame(1, 1, 238, 26, c)), all.length * 1.5, [[i / all.length, (i + 1) / all.length]], false);
  save('file-' + f, 240, 28, `Evidence 0${i + 1}: ${name}`, o);
});

// ───────── Cables
[['red', C.r, C.R], ['blue', C.c, C.C], ['yellow', C.y, C.a]].forEach(([n, c, lo], i) => {
  let o = draw(l => { l.box(0, 0, 240, 24, '#1b2822', C.S).box(4, 4, 14, 16, C.S, C.s).box(222, 4, 14, 16, C.S, C.s); for (let x = 18; x < 222; x++) { const y = 11 + Math.round(Math.sin(x / 13 + i * 2) * 3); l.r(x, y - 1, 1, 4, C.k).r(x, y, 1, 1, c).r(x, y + 1, 1, 1, lo); } });
  o += move(draw(l => l.r(0, 0, 3, 3, C.w)), 3, [[0, 20, 10], [1, 218, 10]], [-9, 0], i);
  const s = `CUT ${n}`, w = tw(s, 2) + 10 & ~1; o += draw(l => l.r(120 - w / 2, 4, w, 16, C.k).tc(s, 120, 7, c, 2));
  save('wire-' + n, 240, 24, `Cut the ${n} wire`, o);
});

// ───────── Caja fuerte
function vaultWall(l) { l.r(0, 0, 256, 132, '#14281e'); for (let y = 0; y < 116; y += 24) for (let x = -14; x < 256; x += 36) l.box(x, y, 36, 24, '#1b3428', '#28493a', '#10211a', '#0b1712').r(x + 3, y + 3, 2, 2, '#3a6651').r(x + 31, y + 3, 2, 2, '#3a6651'); l.r(0, 116, 256, 16, '#0d1a13').r(0, 116, 256, 1, C.G); for (let x = 0; x < 256; x += 14) l.r(x, 117, 7, 3, C.a).r(x + 7, 117, 7, 3, C.k); }
const ring = (l, cx, cy, r) => { l.disc(cx, cy, r + 6, C.k).disc(cx, cy, r + 5, '#4f7a66').disc(cx, cy, r + 1, '#22402f').disc(cx, cy, r, '#07110c'); for (let i = 0; i < 16; i++) { const a = i / 8 * Math.PI; l.r(cx + Math.cos(a) * (r + 3) - 1, cy + Math.sin(a) * (r + 3) - 1, 2, 2, C.A); } };
{
  const cx = 128, cy = 58, r = 46;
  let o = draw(l => { vaultWall(l); ring(l, cx, cy, r); l.disc(cx, cy, r - 1, '#356350').disc(cx, cy, r - 5, '#1d3a2c').disc(cx, cy, r - 7, '#2b5443'); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 - Math.PI / 2; l.r(cx + Math.cos(a) * 34 - 3, cy + Math.sin(a) * 34 - 3, 7, 7, C.k).r(cx + Math.cos(a) * 34 - 1, cy + Math.sin(a) * 34 - 1, 3, 3, C.R); }
    l.box(196, 34, 44, 48, '#24362d', C.S); l.r(200, 38, 36, 14, C.k); [[C.r, 204], [C.c, 216], [C.y, 228]].forEach(([c, x]) => l.r(x, 56, 3, 22, c).r(x - 1, 54, 5, 3, C.S).r(x - 1, 77, 5, 3, C.S)); l.line(196, 60, 178, 60, C.k);
    l.box(12, 22, 52, 30, C.k, C.S).tc('3 WIRES', 38, 27, C.A).tc('1 OPENS', 38, 35, C.n).tc('2 ALARMS', 38, 43, C.r); });
  o += frames([0, 1, 2, 3].map(f => draw(l => { for (let i = 0; i < 6; i++) { const a = f * Math.PI / 12 + i * Math.PI / 3; l.line(cx, cy, cx + Math.cos(a) * 18, cy + Math.sin(a) * 18, C.A).line(cx + 1, cy, cx + 1 + Math.cos(a) * 18, cy + Math.sin(a) * 18, C.A).r(cx + Math.cos(a) * 19 - 1, cy + Math.sin(a) * 19 - 1, 4, 4, C.r); } l.disc(cx, cy, 5, C.k).disc(cx, cy, 3, C.A); })), 1.6);
  o += frames(Array.from({ length: 9 }, (_, i) => draw(l => { const a = i / 9 * Math.PI * 2 - Math.PI / 2; l.r(cx + Math.cos(a) * 34 - 1, cy + Math.sin(a) * 34 - 1, 3, 3, C.r); })), 4.5);
  o += frames([draw(l => l.tc('LOCKED', 218, 43, C.r)), ''], 1.6);
  o += move(frames([spr('back'), spr('back', { flip: true })], 1.2), 8, [[0, 60, 99], [.3, 120, 99], [.5, 120, 99], [.85, 186, 99], [1, 186, 99]], [84, 99]);
  save('vault', 256, 132, 'A closed vault with a panel of three wires: one opens it, two set off the alarm', o);
}
{
  const cx = 128, cy = 58, r = 46;
  let o = String(draw(l => { vaultWall(l); ring(l, cx, cy, r); for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); l.r(cx - w, cy + y, w * 2, 1, '#0f3a22'); } l.disc(34, cy, r, C.k, .32).disc(34, cy, r - 1, '#2c5441', .3).disc(34, cy, r - 8, '#1d3a2c', .24).r(48, 36, 36, 5, C.S).r(48, 78, 36, 5, C.S); }));
  o += frames([0, 1, 2].map(f => draw(l => { for (let i = 0; i < 12; i++) { const a = (i + f / 3) / 12 * Math.PI * 2; for (let q = 14; q < 44; q++) l.dots(cx + Math.cos(a) * q, cy + Math.sin(a) * q, 2 + q / 12, 2, '#1f7a44'); } })), 1.2);
  o += draw(l => { for (let j = 0; j < 4; j++) for (let i = 0; i < 5 - j; i++) l.box(cx - 30 + i * 12 + j * 6, 88 - j * 7, 12, 7, C.a, C.y, C.b); });
  o += frames([0, 1].map(f => draw(l => l.r(cx - 42, 30 + f, 85, 20, C.k).r(cx - 41, 31 + f, 83, 18, C.n).tc("YOU'RE IN", cx, 35 + f, C.k, 2))), 1);
  o += frames([[100, 80], [140, 72], [152, 92], [118, 66]].map(([x, y]) => draw(l => l.r(x - 2, y, 5, 1, C.w).r(x, y - 2, 1, 5, C.w))), 2);
  o += move(spr('me', { k: 2 }), 1, [[0, 206, 84], [.5, 206, 81], [1, 206, 84]], [206, 84]);
  save('vault-open', 256, 132, "The vault is open and full of gold. A flag reads: you're in", o);
}
{ // Alarma: parpadeo lento (1 Hz) para no molestar a nadie
  let o = draw(l => { skyline(l, 256, 72, 62, 12); l.r(0, 62, 256, 1, C.G); for (let x = 0; x < 256; x += 18) l.r(x, 67, 9, 1, C.a); });
  o += frames([draw(l => l.frame(0, 0, 256, 72, C.r).frame(1, 1, 254, 70, C.r)), draw(l => l.frame(0, 0, 256, 72, C.R))], 1);
  o += draw(l => l.r(88, 8, 82, 24, C.k).tc('BUSTED!', 129, 13, C.R, 3).tc('BUSTED!', 128, 12, C.r, 3));
  o += move(police(), 4, [[0, -36, 51], [1, 262, 51]], [40, 51]) + move(run(), 4, [[0, 10, 46], [1, 308, 46]], [90, 46]);
  save('alarm', 256, 72, 'Busted! The alarm goes off and a police car gives chase', o);
}
{ // Huida
  let o = draw(l => skyline(l, 256, 112, 98, 21)) + heli(13, 256, 4, 98);
  o += draw(l => { for (const x of [40, 214]) l.r(x, 60, 3, 38, '#1d3529').r(x, 60, 1, 38, '#3f6b54'); l.box(12, 28, 232, 38, '#07120c', '#1b4432', '#1b4432', C.G).frame(15, 31, 226, 32, C.e).tc('PCLIMENT.IS-A.DEV', 129, 40, C.e, 3); l.r(0, 98, 256, 14, '#0a140e').r(0, 98, 256, 1, C.G); for (let x = 0; x < 256; x += 18) l.r(x, 106, 9, 1, C.a); l.spr('cat', 236, 91, { ink: '#4d6b5a' }); });
  o += show(draw(l => l.tc('PCLIMENT.IS-A.DEV', 128, 40, C.c, 3)), 6, [[0, .55], [.58, .61], [.65, 1]]);
  const T = 7; o += move(police(), T, [[0, -90, 90], [1, 268, 90]], [40, 90]) + move(police(), T, [[0, -130, 92], [1, 228, 92]], [0, 92]) + move(run(), T, [[0, -26, 82], [1, 332, 82]], [104, 82]);
  save('escape', 256, 112, 'The hacker escapes down the street chased by police, under a billboard reading pcliment.is-a.dev', o);
}
