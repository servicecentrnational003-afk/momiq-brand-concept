// Momiq — shared brand primitives (mark, wordmark, packaging)
const C = {
  cotton: '#FBF8F2', linen: '#F3ECE1', boll: '#EADBC8', petal: '#E4C7B7',
  sage: '#8C9A7E', seed: '#B08A64', cocoa: '#3A2F29'
};

const DROP = 'M50 42 C55 48 58 53 58 57.5 C58 62 54.5 65.5 50 65.5 C45.5 65.5 42 62 42 57.5 C42 53 45 48 50 42Z';

function mark(fill = C.boll, drop = C.cocoa, size = 100, extra = '') {
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" ${extra}><g fill="${fill}"><circle cx="50" cy="31" r="21"/><circle cx="29" cy="59" r="21"/><circle cx="71" cy="59" r="21"/></g><path d="${DROP}" fill="${drop}"/></svg>`;
}
// mark as nested svg element at x,y
function markAt(x, y, s, fill, drop) {
  return `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 100 100"><g fill="${fill}"><circle cx="50" cy="31" r="21"/><circle cx="29" cy="59" r="21"/><circle cx="71" cy="59" r="21"/></g><path d="${DROP}" fill="${drop}"/></svg>`;
}

// wordmark: dotless i + drop as the dot
function wordmark(cls = '') {
  return `<span class="wm ${cls}">mom<span class="wi">ı<i></i></span>q</span>`;
}

const SKUS = [
  { id: 'cleanser', en: 'Cleansing Oil', uz: 'Tozalovchi moy', ru: 'Гидрофильное масло', ml: '150 ml', type: 'pump2',
    body: C.boll, ink: C.cocoa, part: C.cocoa, note: 'cotton seed · chamomile' },
  { id: 'serum', en: 'Face Serum', uz: 'Yuz uchun zardob', ru: 'Сыворотка для лица', ml: '30 ml', type: 'dropper',
    body: C.petal, ink: C.cocoa, part: C.cocoa, bulb: C.cotton, note: 'cotton seed · rosehip' },
  { id: 'hand', en: 'Hand Cream', uz: "Qo'l kremi", ru: 'Крем для рук', ml: '75 ml', type: 'tube',
    body: C.sage, ink: C.cotton, part: C.cotton, note: 'cotton seed · shea' },
  { id: 'lotion', en: 'Body Lotion', uz: 'Tana losoni', ru: 'Лосьон для тела', ml: '250 ml', type: 'pump',
    body: C.cotton, ink: C.cocoa, part: C.boll, stroke: '#E2D6C5', note: 'cotton seed · oat' },
  { id: 'lip', en: 'Lip Balm', uz: 'Lab balzami', ru: 'Бальзам для губ', ml: '10 ml', type: 'lip',
    body: C.cocoa, ink: C.boll, part: C.boll, note: 'cotton seed · beeswax' },
];

function label(s, cx, top, scale = 1) {
  const k = scale;
  return `<g text-anchor="middle" fill="${s.ink}">
    ${markAt(cx - 13 * k, top, 26 * k, s.ink === C.cotton || s.ink === C.boll ? s.ink : C.cocoa, s.body)}
    <text x="${cx}" y="${top + 58 * k}" font-family="Fraunces" font-size="${30 * k}" style="font-variation-settings:'SOFT' 100,'opsz' 144" font-weight="340" letter-spacing="-0.5">momiq</text>
    <line x1="${cx - 18 * k}" x2="${cx + 18 * k}" y1="${top + 72 * k}" y2="${top + 72 * k}" stroke="${s.ink}" stroke-width="0.8" opacity=".5"/>
    <text x="${cx}" y="${top + 92 * k}" font-family="Fraunces" font-style="italic" font-size="${14 * k}" font-weight="350">${s.en}</text>
    <text x="${cx}" y="${top + 108 * k}" font-family="Manrope" font-size="${7.5 * k}" letter-spacing="1.6" opacity=".75">${s.uz.toUpperCase()}</text>
    <text x="${cx}" y="${top + 150 * k}" font-family="Manrope" font-size="${7 * k}" letter-spacing="1.4" opacity=".6">${s.ml.toUpperCase()}</text>
  </g>`;
}

// Packaging silhouettes: viewBox 0 0 300 520, ground at y=500
const TOPS = { pump: 92, pump2: 146, dropper: 226, tube: 124, lip: 312 };
function product(s, w = 300, crop = false) {
  const vy = crop ? TOPS[s.type] - 14 : 0, vh = 520 - vy;
  const st = s.stroke ? `stroke="${s.stroke}" stroke-width="1.5"` : '';
  let g = '';
  const shade = `<rect x="0" y="0" width="300" height="520" fill="url(#sh-${s.id})"/>`;
  if (s.type === 'pump') {
    g = `<rect x="145" y="108" width="10" height="44" fill="${s.part}"/>
      <path d="M108 96 h80 a10 10 0 0 1 10 10 v0 h22 v8 h-26 v2 a8 8 0 0 1 -8 8 h-78 a8 8 0 0 1 -8 -8 v-12 a8 8 0 0 1 8 -8z" fill="${s.part}"/>
      <rect x="120" y="148" width="60" height="24" rx="5" fill="${s.part}"/>
      <rect x="130" y="168" width="40" height="24" fill="${s.body}" ${st}/>
      <rect x="85" y="188" width="130" height="312" rx="24" fill="${s.body}" ${st}/>
      ${label(s, 150, 262, 1.15)}`;
  } else if (s.type === 'pump2') {
    g = `<rect x="146" y="162" width="8" height="40" fill="${s.part}"/>
      <path d="M118 150 h66 a8 8 0 0 1 8 8 h18 v7 h-22 a8 8 0 0 1 -8 6 h-62 a8 8 0 0 1 -8 -8 v-5 a8 8 0 0 1 8 -8z" fill="${s.part}"/>
      <rect x="124" y="198" width="52" height="22" rx="5" fill="${s.part}"/>
      <rect x="133" y="216" width="34" height="26" fill="${s.body}" ${st}/>
      <rect x="95" y="238" width="110" height="262" rx="20" fill="${s.body}" ${st}/>
      ${label(s, 150, 292, 1.02)}`;
  } else if (s.type === 'dropper') {
    g = `<path d="M136 304 v-40 a14 14 0 0 1 28 0 v40z" fill="${s.bulb}" stroke="#E2D6C5" stroke-width="1"/>
      <rect x="124" y="300" width="52" height="44" rx="5" fill="${s.part}"/>
      <rect x="104" y="340" width="92" height="160" rx="16" fill="${s.body}"/>
      ${label(s, 150, 358, 0.78)}`;
  } else if (s.type === 'tube') {
    g = `<rect x="118" y="450" width="64" height="50" rx="7" fill="${s.part}"/>
      <rect x="90" y="128" width="120" height="24" fill="${s.body}"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<line x1="${96 + i * 9.8}" x2="${96 + i * 9.8}" y1="131" y2="149" stroke="${s.ink}" stroke-width=".7" opacity=".35"/>`).join('')}
      <path d="M90 152 L210 152 L190 432 Q187 452 170 452 L130 452 Q113 452 110 432 Z" fill="${s.body}"/>
      ${label(s, 150, 196, 1.08)}`;
  } else if (s.type === 'lip') {
    g = `<rect x="132" y="464" width="36" height="36" rx="5" fill="${s.part}"/>
      <rect x="120" y="318" width="60" height="14" fill="${s.body}"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${126 + i * 9.6}" x2="${126 + i * 9.6}" y1="320" y2="330" stroke="${s.ink}" stroke-width=".6" opacity=".4"/>`).join('')}
      <path d="M120 332 L180 332 L173 452 Q171 466 160 466 L140 466 Q129 466 127 452 Z" fill="${s.body}"/>
      ${label(s, 150, 352, 0.52)}`;
  }
  return `<svg viewBox="${crop ? 40 : 0} ${vy} ${crop ? 220 : 300} ${vh}" width="${w}" height="${w * vh / (crop ? 220 : 300)}" class="pack">
    <defs><linearGradient id="sh-${s.id}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".06"/><stop offset=".3" stop-color="#fff" stop-opacity=".0"/><stop offset=".72" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient>
    <clipPath id="cp-${s.id}">${''}</clipPath></defs>
    <ellipse cx="150" cy="502" rx="${s.type === 'lip' ? 30 : s.type === 'dropper' ? 56 : 74}" ry="5" fill="#3A2F29" opacity=".10"/>
    ${g}</svg>`;
}

// page routing for headless screenshots: show only #N
function routePages() {
  const n = parseInt(location.hash.slice(1) || '0', 10);
  if (n) document.querySelectorAll('.page').forEach((p, i) => { p.style.display = i + 1 === n ? 'flex' : 'none'; });
}
