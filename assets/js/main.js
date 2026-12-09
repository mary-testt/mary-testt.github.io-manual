/* =========================================================
   Manual de Marca · Alimentos Mary · Edición digital 2026
   Vanilla JS — sin dependencias.
   ========================================================= */
(() => {
'use strict';
const NS = 'http://www.w3.org/2000/svg';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------
   1. VECTORES DE LA MARCA (fuente única)
   --------------------------------------------------------- */
// Isotipo: 6 módulos en orden horario desde arriba.
const ISO = [
  'M89.8217 0H89.2092C87.1609 0 86.2708 2.04748 85.4285 3.85601C84.5862 2.04748 83.6865 0 81.6478 0H81.0353L84.7442 6.32048H86.1128L89.8217 0Z',
  'M95.9952 8.45697L95.6889 7.9369C94.6648 6.20334 92.4108 6.4704 90.3912 6.6625C91.5733 5.04139 92.9324 3.25628 91.913 1.53209L91.6068 1.01202L87.874 7.31376C88.1037 7.70264 88.3286 8.08683 88.5583 8.47571L96 8.46166L95.9952 8.45697Z',
  'M91.602 17.9213L91.9083 17.4012C92.9324 15.6677 91.5685 13.8872 90.3865 12.2708C92.4108 12.4629 94.6696 12.7206 95.6842 10.9964L95.9905 10.4763L88.5488 10.4623C88.3191 10.8512 88.0942 11.2354 87.8644 11.6242L91.5972 17.926L91.602 17.9213Z',
  'M81.0353 18.9286H81.6478C83.6961 18.9286 84.5862 16.8812 85.4285 15.0726C86.2708 16.8812 87.1705 18.9286 89.2092 18.9286H89.8217L86.1128 12.6082H84.7442L81.0353 18.9286Z',
  'M74.8618 10.4716L75.1681 10.9917C76.1923 12.7253 78.4463 12.4582 80.4658 12.2661C79.2838 13.8872 77.9247 15.6723 78.944 17.3965L79.2503 17.9166L82.9831 11.6148C82.7534 11.226 82.5284 10.8418 82.2987 10.4529L74.8571 10.4669L74.8618 10.4716Z',
  'M79.255 1.00736L78.9487 1.52743C77.9246 3.26099 79.2885 5.0414 80.4706 6.65783C78.4462 6.46574 76.1874 6.20804 75.1729 7.93224L74.8666 8.45231L82.3083 8.46636C82.538 8.07748 82.7629 7.69329 82.9926 7.30441L79.2598 0.997986L79.255 1.00736Z'
];
const ALIM = 'M4.32622 12.2427L3.62273 10.4857H1.35912L0.665204 12.2427H0L2.2349 6.69064H2.78524L5.00578 12.2427H4.32622ZM3.42173 9.90476L2.76132 8.18994C2.67517 7.97441 2.58903 7.70735 2.49811 7.39344C2.44068 7.63707 2.35932 7.89945 2.25404 8.18994L1.58883 9.90476H3.41695H3.42173ZM5.47956 12.2427V6.71407H6.13519V11.6617H8.62373V12.2427H5.47477H5.47956ZM9.27936 12.2427V6.71407H9.93499V12.2427H9.27936ZM13.6774 12.2427L11.7583 7.3419H11.7296C11.7631 7.73078 11.7823 8.19462 11.7823 8.72875V12.2474H11.1745V6.71875H12.1651L13.9549 11.2822H13.9836L15.7878 6.71875H16.7689V12.2474H16.1133V8.68658C16.1133 8.27896 16.1324 7.83386 16.1659 7.35595H16.1372L14.2038 12.2521H13.6726L13.6774 12.2427ZM21.1621 12.2427H18.0132V6.71407H21.1621V7.28567H18.6736V9.06609H21.0138V9.63301H18.6736V11.6711H21.1621V12.2427ZM26.522 12.2427H25.7755L22.6887 7.60427H22.6552C22.6983 8.14777 22.7174 8.6491 22.7174 9.10357V12.2474H22.1097V6.71875H22.8514L25.9334 11.3431H25.9621C25.9573 11.2729 25.9478 11.0573 25.9286 10.6872C25.9095 10.3171 25.9047 10.0547 25.9095 9.89539V6.72344H26.522V12.2521V12.2427ZM29.5035 12.2427H28.8479V7.28567H27.058V6.71407H31.2885V7.28567H29.5035V12.2427ZM36.5815 9.46903C36.5815 10.3545 36.3517 11.0527 35.8971 11.5587C35.4377 12.0647 34.806 12.3177 33.9876 12.3177C33.1693 12.3177 32.5137 12.0694 32.0638 11.568C31.6092 11.0714 31.3842 10.3686 31.3842 9.45966C31.3842 8.55071 31.6092 7.86197 32.0638 7.36532C32.5184 6.86868 33.1597 6.62036 33.9972 6.62036C34.8347 6.62036 35.4425 6.87337 35.8971 7.3747C36.3517 7.88071 36.5815 8.57413 36.5815 9.45966V9.46903ZM32.0829 9.46903C32.0829 10.2187 32.2457 10.7856 32.5711 11.1745C32.8965 11.5634 33.3703 11.7555 33.9924 11.7555C34.6146 11.7555 35.0931 11.5634 35.409 11.1792C35.7296 10.795 35.8875 10.2234 35.8875 9.47371C35.8875 8.72406 35.7296 8.16651 35.409 7.78232C35.0931 7.39812 34.6193 7.20602 33.9972 7.20602C33.3751 7.20602 32.8965 7.39812 32.5711 7.787C32.2457 8.17588 32.0829 8.73812 32.0829 9.47371V9.46903ZM40.7258 10.7715C40.7258 11.2588 40.544 11.6383 40.185 11.9101C39.8213 12.1818 39.3332 12.3177 38.7159 12.3177C38.0459 12.3177 37.529 12.2334 37.1701 12.0647V11.4462C37.4046 11.5399 37.6534 11.6196 37.9262 11.6711C38.199 11.7273 38.467 11.7555 38.7398 11.7555C39.1753 11.7555 39.5055 11.6758 39.7304 11.5118C39.9505 11.3525 40.0606 11.1229 40.0606 10.8325C40.0606 10.6404 40.0223 10.4857 39.9458 10.3639C39.8644 10.2421 39.7352 10.1297 39.5533 10.0266C39.3667 9.9235 39.0891 9.80637 38.7111 9.67518C38.1846 9.49245 37.8114 9.27224 37.5864 9.01924C37.3615 8.76623 37.2467 8.43826 37.2467 8.03064C37.2467 7.62302 37.4094 7.26693 37.7348 7.01393C38.065 6.76092 38.4957 6.63442 39.0317 6.63442C39.5677 6.63442 40.1085 6.73749 40.5823 6.93428L40.3765 7.49183C39.9075 7.29973 39.4576 7.20602 39.0173 7.20602C38.6728 7.20602 38.4 7.28099 38.2038 7.42623C38.0076 7.57148 37.9119 7.77763 37.9119 8.03532C37.9119 8.22742 37.9501 8.38204 38.0219 8.50854C38.0937 8.63036 38.2181 8.7428 38.3856 8.84588C38.5579 8.94896 38.8211 9.06141 39.1705 9.18322C39.7639 9.38938 40.1707 9.60959 40.3908 9.84854C40.6157 10.0828 40.7258 10.392 40.7258 10.7715Z';
const MARY = [
  'M65.8265 6.85925H63.3427L66.1758 12.0927C65.9987 12.5847 65.458 12.6456 65.0368 12.6456C64.8837 12.6456 64.721 12.6269 64.5535 12.6034L64.4195 13.667C64.7784 13.756 65.1469 13.7794 65.5154 13.7794C67.0037 13.7794 67.9082 13.1985 68.3581 12.1021L70.4829 6.85925H68.1619L67.2191 9.60484L65.8265 6.85925Z',
  'M62.1558 8.40541C62.4143 8.40541 62.6918 8.46632 62.955 8.52722V6.89205C62.4238 6.77023 61.9309 6.76086 61.3758 6.76086C59.7965 6.76086 58.5762 7.82443 58.5762 9.18317V12.2755H60.8733V9.6517C60.8733 9.00981 61.1413 8.40541 62.1558 8.40541Z',
  'M54.9056 6.77959C54.0729 6.77959 53.2642 6.8405 52.4841 7.07008V8.31637C53.1302 8.15707 53.9007 8.06336 54.5371 8.06336C54.9391 8.06336 55.8723 8.16175 55.8628 8.74742V9.00979C53.9198 8.72867 51.9385 9.11287 51.9385 10.5372C51.9385 11.7975 53.0536 12.2801 54.8674 12.2801H56.4945C57.2506 12.2801 58.0115 11.6289 58.0115 10.7855V9.60014C58.0115 7.7307 56.8725 6.7749 54.9056 6.7749V6.77959ZM55.8197 9.96091V10.6075C55.8197 11.0338 55.3268 11.1978 54.9487 11.1978C54.4175 11.1978 54.1974 10.9355 54.1974 10.5747C54.1974 10.1436 54.4558 9.87657 55.0301 9.87657C55.2358 9.87657 55.4416 9.89532 55.8197 9.96559V9.96091Z',
  'M51.3978 12.2802V5.69263H50.7565C48.6221 5.69263 47.6937 7.82444 46.8179 9.71262C45.9373 7.82444 45.0041 5.69263 42.8793 5.69263H42.238V12.2802H44.3485V8.72402L46.1048 12.2802H47.531C48.1148 11.0948 48.7034 9.9094 49.2873 8.72402V12.2802H51.3978Z'
];
const R_PATH = MARY[1], M_PATH = MARY[3];
const CX = 85.43, CY = 9.46;             // centro del isotipo
const X = 6.32;                          // módulo X (⅓ de la altura)
const ANG = [-90, -30, 30, 90, 150, 210]; // dirección de cada módulo
const V_ISO = 'translate(17.95 0) scale(1.636) translate(-74.857 0)'; // isotipo en versión vertical
const V_WORD = 'translate(0 31.87)';                                  // logotipo en versión vertical
const VB = { h: [0, 0, 96, 18.93], v: [0, 0, 70.49, 45.65], i: [74.857, 0, 21.143, 18.93] };

const p = (d, extra = '') => `<path d="${d}" ${extra}/>`;
const isoPaths = ISO.map(d => p(d)).join('');
const wordPaths = p(ALIM) + MARY.map(d => p(d)).join('');
function innerFor(type) {
  if (type === 'h') return wordPaths + isoPaths;
  if (type === 'v') return `<g transform="${V_ISO}">${isoPaths}</g><g transform="${V_WORD}">${wordPaths}</g>`;
  return isoPaths;
}
function standaloneSVG(type, color, width = 960) {
  const vb = VB[type];
  const h = Math.round(width * vb[3] / vb[2]);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${width}" height="${h}"><title>Alimentos Mary</title><g fill="${color}" fill-rule="evenodd">${innerFor(type)}</g></svg>`;
}

// Sprite para <use href="#...">
document.body.insertAdjacentHTML('afterbegin', `
<svg xmlns="${NS}" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">
  <defs>
    <g id="g-iso" fill-rule="evenodd">${isoPaths}</g>
    <g id="g-alim" fill-rule="evenodd">${p(ALIM)}</g>
    <g id="g-mary" fill-rule="evenodd">${MARY.map(d => p(d)).join('')}</g>
    <g id="g-word"><use href="#g-alim"/><use href="#g-mary"/></g>
  </defs>
  <symbol id="iso" viewBox="${VB.i.join(' ')}"><use href="#g-iso"/></symbol>
  <symbol id="mary" viewBox="42.2 5.6 28.4 8.3"><use href="#g-mary"/></symbol>
  <symbol id="alim" viewBox="0 6.55 40.8 5.85" preserveAspectRatio="xMinYMid meet"><use href="#g-alim"/></symbol>
  <symbol id="logo-h" viewBox="${VB.h.join(' ')}"><use href="#g-word"/><use href="#g-iso"/></symbol>
  <symbol id="logo-v" viewBox="${VB.v.join(' ')}"><g transform="${V_ISO}"><use href="#g-iso"/></g><g transform="${V_WORD}"><use href="#g-word"/></g></symbol>
</svg>`);

// Favicon
(() => {
  const s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#C70017"/><g transform="translate(5 5.6) scale(1.04) translate(-74.857 0)" fill="#fff" fill-rule="evenodd">${isoPaths}</g></svg>`;
  $('#favicon').href = 'data:image/svg+xml,' + encodeURIComponent(s);
})();

/* ---------------------------------------------------------
   2. COLOR — utilidades
   --------------------------------------------------------- */
const hexToRgb = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
const rgbToHex = rgb => '#' + rgb.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const lum = hex => { const [r, g, b] = hexToRgb(hex).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const mix = (a, b, t) => { const A = hexToRgb(a), B = hexToRgb(b); return rgbToHex(A.map((v, i) => v + (B[i] - v) * t)); };
const toHsl = hex => {
  let [r, g, b] = hexToRgb(hex).map(v => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b); let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) { const d = max - min; s = l > .5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l];
};
const ROJO = '#C70017', CARBON = '#231F20';

/* ---------------------------------------------------------
   3. TEXTURA — patrón construido con el isotipo
   --------------------------------------------------------- */
const TW = 36, TH = 30.4; // celda en unidades del isotipo (alto isotipo = 18.93)
function tileSVG(fg, op) {
  const pos = [[TW / 2, TH / 4], [0, TH * 3 / 4]];
  let uses = '';
  for (const [x, y] of pos) for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1])
    uses += `<use href="#t" transform="translate(${(x + dx * TW - CX).toFixed(2)} ${(y + dy * TH - CY).toFixed(2)})"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${TW} ${TH}" width="${TW * 4}" height="${TH * 4}"><defs><g id="t" fill-rule="evenodd">${isoPaths}</g></defs><g fill="${fg}" fill-opacity="${op}">${uses}</g></svg>`;
}
function applyTexture(el, { fg = '#5C000B', op = .3, size = 48 } = {}) {
  if (!el) return;
  const k = size / 18.93;
  el.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(tileSVG(fg, op))}")`;
  el.style.backgroundSize = `${(TW * k).toFixed(1)}px ${(TH * k).toFixed(1)}px`;
  el.style.setProperty('--tw', `${(TW * k).toFixed(1)}px`);
  el.style.setProperty('--th', `${(TH * k).toFixed(1)}px`);
}
applyTexture($('.site-hero-tex'), { op: .3, size: 26 });
// Frente de la tarjeta (según el arte del equipo de diseño): la trama sangra por arriba, abajo e izquierda,
// pero termina con isotipos completos y deja un isotipo de margen antes del logo vertical.
(() => {
  const el = $('.card-tex'); if (!el) return;
  const H = 1000, W = H * 623 / 392;          // misma proporción que .card-flip
  const s = 119, k = s / 18.93;               // isotipo de la trama ≈ 12 % del alto de la tarjeta
  const dx = TW * k, dy = TH / 2 * k, half = 21.143 * k / 2;
  // borde izquierdo del logo (ver svg.card-front-logo en el CSS) menos un isotipo de margen
  const limit = W * .917 - H * .067 - H * .1341 / 2 - s;
  let uses = '';
  for (let r = 0, y = 25; y - s / 2 < H; r++, y += dy)
    for (let x = r % 2 ? dx / 2 : 0; x + half <= limit; x += dx)
      uses += `<use href="#g-iso" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(4)}) translate(${-CX} ${-CY})"/>`;
  el.innerHTML = `<svg viewBox="0 0 ${W.toFixed(1)} ${H}" width="100%" height="100%" aria-hidden="true"><g fill="#5C000B" fill-opacity=".22">${uses}</g></svg>`;
})();
applyTexture($('.band-tex'), { op: .35, size: 11 });
applyTexture($('.slide-tex'), { op: .3, size: 16 });
applyTexture($('.dl-page-tex'), { op: .3, size: 44 });

/* ---------------------------------------------------------
   4. MÓDULOS ANIMABLES DEL ISOTIPO
   --------------------------------------------------------- */
function buildMods(svg) {
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', 'rot');
  g.setAttribute('fill-rule', 'evenodd');
  ISO.forEach((d, i) => {
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', d); path.setAttribute('class', 'mod'); path.dataset.i = i;
    g.appendChild(path);
  });
  svg.appendChild(g);
  return [...g.children];
}
function modTransform(i, s, rot) {
  const a = ANG[i] * Math.PI / 180;
  return `translate(${(Math.cos(a) * s).toFixed(3)}px, ${(Math.sin(a) * s).toFixed(3)}px) rotate(${(i % 2 ? rot : -rot).toFixed(2)}deg)`;
}
function spread(mods, s, rot = 0, op = 1) {
  mods.forEach((m, i) => { m.style.transform = modTransform(i, s, rot); m.style.opacity = op; });
}

/* El mismo script sirve al manual (index.html) y a la página de descargas (descargas.html):
   cada bloque solo se ejecuta si sus elementos existen en la página actual. */

/* ---------- Hero ---------- */
const heroSvg = $('#heroIso');
if (heroSvg) {
const heroMods = buildMods(heroSvg);
const heroRot = heroSvg.querySelector('.rot');
spread(heroMods, 12, 90, 0);
heroMods.forEach((m, i) => (m.style.transitionDelay = `${300 + i * 90}ms`));
requestAnimationFrame(() => requestAnimationFrame(() => {
  spread(heroMods, 0, 0, 1);
  setTimeout(() => heroMods.forEach(m => (m.style.transitionDelay = '0ms')), 2000);
}));
let heroDeg = 0;
const heroBtn = $('#heroIsoBtn');
heroBtn.addEventListener('click', () => { heroDeg += 60; heroRot.style.transform = `rotate(${heroDeg}deg)`; });
heroBtn.addEventListener('pointerenter', () => spread(heroMods, 1.1, 0, 1));
heroBtn.addEventListener('pointerleave', () => spread(heroMods, 0, 0, 1));
if (!reduceMotion) {
  $('.hero').addEventListener('pointermove', e => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    heroSvg.style.transform = `translate(${x * -18}px, ${y * -18}px)`;
  });
}
}

/* ---------- Esencia (scroll) ---------- */
const esencia = $('#esencia');
const esMods = esencia ? buildMods($('#assembleIso')) : [];
const steps = esencia ? $$('.step', esencia) : [];
const meter = $('#esenciaMeter');
// Tres líneas grises a 0°, 60° y 120° que cruzan el centro del isotipo y pasan entre sus módulos
// (brandbook, págs. 2 y 3: cada línea mide ≈ 12,4 % de la altura del isotipo y ocupa el hueco entre módulos).
const esLines = $('#esenciaLines'), esSvg = $('#assembleIso'), symLines = $('#simboloLines');
function esenciaLines() {
  if (!esLines) return;
  const host = esLines.getBoundingClientRect(), m = esSvg.getScreenCTM();
  if (!m || !host.width) return;
  const cx = m.a * CX + m.c * CY + m.e - host.left, cy = m.b * CX + m.d * CY + m.f - host.top;
  const L = Math.hypot(host.width, host.height) * 1.5, sw = Math.max(6, Math.hypot(m.a, m.b) * 18.93 * .1236);
  const lines = (ox, oy) => [0, 60, 120].map(a => {
    const r = a * Math.PI / 180, dx = Math.cos(r) * L, dy = Math.sin(r) * L;
    return `<line x1="${(ox - dx).toFixed(1)}" y1="${(oy - dy).toFixed(1)}" x2="${(ox + dx).toFixed(1)}" y2="${(oy + dy).toFixed(1)}" stroke-width="${sw.toFixed(1)}"/>`;
  }).join('');
  esLines.setAttribute('viewBox', `0 0 ${host.width.toFixed(1)} ${host.height.toFixed(1)}`);
  esLines.innerHTML = lines(cx, cy);
  // Símbolo empieza justo donde termina el bloque fijo de Esencia: mismas líneas, desplazadas hacia arriba.
  const symH = symLines.clientHeight;
  symLines.setAttribute('viewBox', `0 0 ${host.width.toFixed(1)} ${symH}`);
  symLines.innerHTML = lines(cx, cy - host.height);
}
esenciaLines();
addEventListener('resize', esenciaLines);
document.fonts?.ready.then(esenciaLines);
function esenciaFrame() {
  if (!esencia) return;
  const r = esencia.getBoundingClientRect();
  const total = r.height - innerHeight;
  const prog = Math.min(1, Math.max(0, -r.top / total));
  const t = Math.min(1, prog / .78);
  const e = 1 - Math.pow(1 - t, 3);
  spread(esMods, (1 - e) * 15, (1 - e) * 140, .2 + .8 * e);
  // Los pétalos viajan en gris y solo toman el Rojo Mary cuando ya casi se unen en el centro
  esSvg.style.fill = mix('#A8A8A8', ROJO, Math.min(1, Math.max(0, (e - .93) / .06)));
  esLines.style.setProperty('--es-line', mix('#EBEBEB', '#DBDBDB', e)); // pág. 2 → pág. 3 del brandbook
  meter.style.transform = `scaleX(${prog})`;
  const idx = prog < .34 ? 0 : prog < .68 ? 1 : 2;
  steps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
}

/* ---------------------------------------------------------
   5. SÍMBOLO — construcción interactiva
   --------------------------------------------------------- */
(() => {
  const svg = $('#constructSvg');
  if (!svg) return;
  const ax = [90, 30, 150].map(a => {
    const r = a * Math.PI / 180, L = 13.5;
    return `<line x1="${CX - Math.cos(r) * L}" y1="${CY - Math.sin(r) * L}" x2="${CX + Math.cos(r) * L}" y2="${CY + Math.sin(r) * L}"/>`;
  }).join('');
  const labels = [-60, 0, 60, 120, 180, 240].map(a => {
    const r = a * Math.PI / 180, R = 12.2;
    return `<text x="${(CX + Math.cos(r) * R).toFixed(2)}" y="${(CY + Math.sin(r) * R + .45).toFixed(2)}" text-anchor="middle">60°</text>`;
  }).join('');
  const rows = [0, X, 2 * X, 3 * X - .03].map(y => `<line x1="71.5" y1="${y}" x2="99.2" y2="${y}"/>`).join('');
  const xs = [X / 2, X * 1.5, X * 2.5].map(y => `<text x="99.6" y="${y + .5}">X</text>`).join('');
  svg.innerHTML = `
    <g class="layer" data-l="angles" stroke="#1B1416" stroke-width=".07" stroke-dasharray=".35 .3" fill="#1B1416" font-family="Roboto Condensed" font-weight="300" font-size="1.15">
      ${ax}<g stroke="none">${labels}</g></g>
    <g class="layer off" data-l="grid" stroke="#1B1416" stroke-width=".07" stroke-dasharray=".35 .3" fill="#1B1416" font-family="Roboto Condensed" font-weight="300" font-size="1.5">
      ${rows}<g stroke="none">${xs}</g></g>
    <g id="cIso" fill="${ROJO}" fill-rule="evenodd" stroke="${ROJO}" stroke-width="0">${ISO.map((d, i) => `<path d="${d}" class="c-mod" data-i="${i}" style="transition:fill .4s, stroke-width .4s, fill-opacity .4s"/>`).join('')}</g>
    <g class="layer off" data-l="origin"><path d="${M_PATH}" fill="#1B1416" fill-opacity=".92" transform="translate(${CX} ${X}) scale(.96) translate(-46.82 -12.28)"/></g>`;
  const notes = {
    angles: 'Los seis ejes parten del centro del símbolo, separados 60°. Cada módulo se apoya sobre uno de ellos.',
    grid: 'La altura total del símbolo equivale a tres módulos (3X). X es también la unidad del área de protección.',
    origin: 'El vértice central de la «M» de Mary da forma a cada módulo: la marca contiene su propio origen.',
    outline: 'En contorno se aprecia la apertura entre módulos: el espacio en blanco también es parte del símbolo.'
  };
  const state = { angles: true, grid: false, origin: false, outline: false };
  const paint = () => {
    $$('.layer', svg).forEach(l => l.classList.toggle('off', !state[l.dataset.l]));
    $$('.c-mod', svg).forEach((m, i) => {
      m.style.fillOpacity = state.outline ? 0 : 1;
      m.style.strokeWidth = state.outline ? '.09' : '0';
      m.style.fill = (state.grid && i === 0) || (state.origin && i === 0) ? '#1B1416' : ROJO;
      if (state.origin && i === 0) m.style.fillOpacity = .12;
    });
  };
  $$('[data-layer]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.layer; state[k] = !state[k];
    b.classList.toggle('is-on', state[k]); b.setAttribute('aria-pressed', state[k]);
    if (state[k]) $('#constructNote').textContent = notes[k];
    paint();
  }));
  paint();
})();

/* ---------------------------------------------------------
   6. LOGOTIPO — guías
   --------------------------------------------------------- */
(() => {
  const svg = $('#wordmarkSvg');
  if (!svg) return;
  const top = 6.69, base = 12.27;
  svg.innerHTML = `
    <g class="guide">
      <rect x="-.4" y="${top}" width="41.5" height="${base - top}" fill="${ROJO}" fill-opacity=".07"/>
      <rect x="51.7" y="${top}" width="19.2" height="${base - top}" fill="${ROJO}" fill-opacity=".07"/>
    </g>
    <g fill="${ROJO}" fill-rule="evenodd">${wordPaths}</g>
    <g class="guide" stroke="#1B1416" stroke-width=".05" stroke-dasharray=".3 .25">
      <line x1="-1.6" y1="${top}" x2="72" y2="${top}"/><line x1="-1.6" y1="${base}" x2="72" y2="${base}"/>
    </g>
    <g class="guide" fill="#1B1416" font-family="Roboto Condensed" font-weight="700" font-size=".95" letter-spacing=".12">
      <text x="0" y="4.4">ALIMENTOS · ALTAS</text>
      <text x="51.7" y="4.4">ALTURA «ARY»</text>
      <text x="0" y="15.6" fill="${ROJO}">ALTURA DE ALTAS = ALTURA DE «ARY»</text>
    </g>`;
  $('#wordGuides').addEventListener('change', e => svg.classList.toggle('guides-off', !e.target.checked));
})();

/* ---------------------------------------------------------
   7. VERSIONES
   --------------------------------------------------------- */
(() => {
  const svg = $('#versionSvg'), stage = $('#versionStage'), desc = $('#versionDesc');
  if (!svg) return;
  const tpl = {
    h: {
      vb: '-1 -4 98 27',
      body: `<rect class="guide gap-hl" x="70.48" y="-1.2" width="4.38" height="21.3"/>
        <use href="#g-word"/><use href="#g-iso"/>
        <path class="guide ghost" d="${R_PATH}" transform="translate(11.9 0)"/>
        <text class="guide measure" x="72.67" y="22.2" text-anchor="middle">SEPARACIÓN = «r»</text>`,
      d: '<b>Horizontal.</b> Versión principal para formatos apaisados: web, papelería y firmas. La separación entre logotipo y símbolo equivale al ancho de la «r» de Mary.'
    },
    v: {
      vb: '-2 -3 74.5 51',
      body: `<rect class="guide gap-hl" x="-1" y="30.97" width="72.5" height="6.59"/>
        <g transform="${V_ISO}"><use href="#g-iso"/></g><g transform="${V_WORD}"><use href="#g-word"/></g>
        <path class="guide ghost" d="${M_PATH}" transform="translate(-11.575 25.28)"/>
        <text class="guide measure" x="0" y="34.8">SEPARACIÓN = ALTURA «M»</text>`,
      d: '<b>Vertical.</b> Para formatos cuadrados o verticales: empaques, redes y señalética. La separación entre símbolo y logotipo equivale a la altura de la «M» de Mary.'
    },
    i: {
      vb: '72.4 -2.4 26 23.7',
      body: '<use href="#g-iso"/>',
      d: '<b>Isotipo.</b> Firma reducida para entornos donde la marca ya está presente: favicon, avatar de redes, ícono de app y texturas. No sustituye a la marca completa en piezas institucionales.'
    }
  };
  let cur = 'h';
  const render = (v, animate) => {
    const go = () => {
      svg.setAttribute('viewBox', tpl[v].vb);
      svg.innerHTML = tpl[v].body;
      desc.innerHTML = tpl[v].d;
      svg.classList.toggle('guides-off', !$('#versionGuides').checked);
      svg.animate?.([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: animate ? 500 : 0, easing: 'cubic-bezier(.2,.8,.2,1)' });
    };
    go();
  };
  $$('[data-version]').forEach(b => b.addEventListener('click', () => {
    cur = b.dataset.version;
    $$('[data-version]').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
    render(cur, true);
  }));
  $$('.bg-switch .dot-btn').forEach(b => b.addEventListener('click', () => {
    stage.dataset.bg = b.dataset.bg;
    $$('.bg-switch .dot-btn').forEach(x => x.classList.toggle('is-on', x === b));
  }));
  $('#versionGuides').addEventListener('change', e => svg.classList.toggle('guides-off', !e.target.checked));
  render(cur, false);
})();

/* ---------------------------------------------------------
   8. COLOR — paleta
   --------------------------------------------------------- */
// Paleta digital extendida (definida por el equipo de diseño)
const RAMP = [
  { k: 'blanco', n: 'Blanco', hex: '#FFFFFF' },
  { k: 'gris', n: 'Gris', hex: '#CECCCC' },
  { k: 'rojo-oscuro', n: 'Rojo oscuro', hex: '#9F0012' }
];
(() => {
  if (!$('#ramp')) return;
  const c = contrast(ROJO, '#FFFFFF');
  $('#mainContrast').innerHTML = `${c.toFixed(1)}:1 <small>AA</small>`;
  $('#ramp').innerHTML = RAMP.map(({ n, hex }) => {
    const txt = contrast(hex, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#1B1416';
    const cr = contrast(hex, txt);
    return `<button style="background:${hex};color:${txt}" data-copy="${hex}" class="${hex === ROJO ? 'is-base' : ''}" aria-label="${n} ${hex}, copiar">
      <b>${n}</b><span>${hex}</span><span class="tag">${cr >= 7 ? 'AAA' : cr >= 4.5 ? 'AA' : 'AA grande'}</span></button>`;
  }).join('');
})();

/* ---------------------------------------------------------
   9. MARCA SOBRE COLOR
   --------------------------------------------------------- */
(() => {
  if (!$('#rainbow')) return;
  const SW = [ROJO,'#EA5B25', '#F08A24', '#F7A823', '#FFD200', '#FFF200', '#C4D82E', '#8DC63F', '#3AAA35',
              '#009B77', '#00A19A', '#00A0C6', '#0083C9', '#2B5BA8', '#3F3F8F', '#6A3D8F', '#161213', '#FFFFFF'];
  const stage = $('#oncolorStage'), logo = $('#oncolorLogo'), status = $('#oncolorStatus');
  const picker = $('#oncolorPicker'), hexLbl = $('#oncolorHex');
  $('#rainbow').innerHTML = SW.map(c => `<button style="--c:${c}${c === '#FFFFFF' ? ';box-shadow:inset 0 0 0 1px #ddd' : ''}" data-c="${c}" aria-label="Fondo ${c}"></button>`).join('');
  const set = (bg) => {
    bg = bg.toUpperCase();
    stage.style.background = bg; hexLbl.textContent = bg; picker.value = bg.toLowerCase();
    $$('#rainbow button').forEach(b => b.classList.toggle('is-on', b.dataset.c === bg));
    const [h, s, l] = toHsl(bg);
    const cw = contrast(bg, '#FFFFFF');
    // Amarillos, naranjas y verdes saturados también llevan la marca en blanco (criterio del equipo de diseño).
    const warm = h >= 30 && h <= 130 && s > .45 && l > .3 && l < .8;
    // Amarillos limón (como #FFF200): la marca va en Rojo Mary y requiere aprobación de Mercadeo.
    // Los amarillos dorados (como #FFD200, tono < 52°) siguen con la marca en blanco.
    const yellow = h >= 52 && h <= 64 && s > .6 && l > .4;
    let color, dot, msg;
    if (yellow) {
      color = ROJO; dot = '#F2A900';
      msg = `<b>Marca en Rojo Mary</b> Fondo amarillo: requiere aprobación de Mercadeo. Contraste ${contrast(bg, ROJO).toFixed(1)}:1`;
    } else if (cw < 1.6 && !warm) {
      color = contrast(bg, ROJO) >= 3 ? ROJO : CARBON;
      dot = '#2E7D32'; msg = `<b>Positivo</b> Fondo claro: la marca va en Rojo Mary. Contraste ${contrast(bg, color).toFixed(1)}:1`;
    } else if (cw < 2.4) {
      color = '#FFFFFF';
      dot = '#F2A900'; msg = `<b>Marca en blanco</b> Contraste bajo (${cw.toFixed(1)}:1): requiere aprobación de Mercadeo.`;
    } else {
      color = '#FFFFFF'; dot = '#2E7D32';
      msg = `<b>Correcto</b> Marca en blanco · contraste ${cw.toFixed(1)}:1`;
    }
    logo.style.color = color;
    status.innerHTML = `<span class="status-dot" style="background:${dot}"></span>${msg}`;
  };
  $('#rainbow').addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(b.dataset.c); });
  picker.addEventListener('input', e => set(e.target.value));
  set('#0083C9');
})();

/* ---------------------------------------------------------
   10. ÁREA DE PROTECCIÓN + REDUCCIÓN
   --------------------------------------------------------- */
(() => {
  const svg = $('#protectSvg');
  if (!svg) return;
  const V = ISO[0], mc = [CX, X / 2]; // módulo superior y su centro
  const mod = (tx, ty, rot, sc = 1) => `<path d="${V}" transform="translate(${tx} ${ty}) rotate(${rot}) scale(${sc}) translate(${-mc[0]} ${-mc[1]})"/>`;
  const label = (x, y) => `<text x="${x}" y="${y}" text-anchor="middle">X</text>`;
  const T = {
    h: () => {
      const w = 96, h = 18.93, x = X;
      return { vb: `${-x - 2} ${-x - 2} ${w + 2 * x + 4} ${h + 2 * x + 4}`, body: `
        <rect x="${-x}" y="${-x}" width="${w + 2 * x}" height="${h + 2 * x}" fill="none" stroke="#1B1416" stroke-width=".08" stroke-dasharray=".4 .3"/>
        <rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="#1B1416" stroke-width=".08" stroke-dasharray=".4 .3"/>
        <g fill="${ROJO}"><use href="#g-word"/><use href="#g-iso"/></g>
        <g fill="#231F20" class="pmods">${mod(CX, -x / 2, 0)}${mod(CX, h + x / 2, 180)}${mod(-x / 2, h / 2, -90)}${mod(w + x / 2, h / 2, 90)}</g>
        <g fill="#1B1416" font-family="Roboto Condensed" font-weight="700" font-size="1.6">${label(CX + 6.8, -x / 2 + .6)}${label(-x / 2, h / 2 - 5)}</g>` };
    },
    v: () => {
      const w = 70.49, h = 45.65, sc = 1.636, x = X * sc;
      return { vb: `${-x - 2} ${-x - 2} ${w + 2 * x + 4} ${h + 2 * x + 4}`, body: `
        <rect x="${-x}" y="${-x}" width="${w + 2 * x}" height="${h + 2 * x}" fill="none" stroke="#1B1416" stroke-width=".12" stroke-dasharray=".6 .45"/>
        <rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="#1B1416" stroke-width=".12" stroke-dasharray=".6 .45"/>
        <g fill="${ROJO}"><g transform="${V_ISO}"><use href="#g-iso"/></g><g transform="${V_WORD}"><use href="#g-word"/></g></g>
        <g fill="#231F20" class="pmods">${mod(w / 2, -x / 2, 0, sc)}${mod(w / 2, h + x / 2, 180, sc)}${mod(-x / 2, h / 2, -90, sc)}${mod(w + x / 2, h / 2, 90, sc)}</g>
        <g fill="#1B1416" font-family="Roboto Condensed" font-weight="700" font-size="2.6">${label(w / 2 + 10.5, -x / 2 + 1)}${label(-x / 2, h / 2 - 8)}</g>` };
    }
  };
  const render = v => {
    const t = T[v]();
    svg.setAttribute('viewBox', t.vb); svg.innerHTML = t.body;
    $$('.pmods path', svg).forEach((m, i) => m.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 150 + i * 90, fill: 'both' }));
  };
  $$('[data-protect]').forEach(b => b.addEventListener('click', () => {
    $$('[data-protect]').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
    render(b.dataset.protect);
    svg.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
  }));
  render('h');

  /* Tamaño real en pantalla. El navegador asume 96 ppp (1 cm = 37,8 px CSS), que casi nunca coincide con el
     monitor real. Con una tarjeta ISO (8,56 × 5,40 cm) la persona calibra su pantalla; se guardan los píxeles
     FÍSICOS por cm (px CSS × devicePixelRatio), así la calibración sigue valiendo aunque cambie el zoom. */
  const KEY = 'mary-px-fisicos-por-cm', DEFAULT_CM = 96 / 2.54;
  const reduce = $('.reduce'), range = $('#calibRange');
  const calibOn = !!$('#calib'); // el panel está desactivado (comentado) en index.html: se usan medidas estándar
  const stored = () => { if (!calibOn) return null; const v = parseFloat(localStorage.getItem(KEY)); return v > 0 ? v : null; };
  const cssPerCm = () => { const s = stored(); return s ? s / devicePixelRatio : DEFAULT_CM; };
  let preview = null; // valor provisional mientras se ajusta el control
  const cards = $$('.reduce-card').map(card => {
    const input = $('input', card), logo = $('.logo', card), val = $('.reduce-val', card), flag = $('.reduce-flag', card);
    const min = +card.dataset.min, ratio = { h: 18.93 / 96, v: 45.65 / 70.49, i: 18.93 / 21.143 }[card.dataset.kind];
    const upd = () => {
      const v = +input.value, k = preview ?? cssPerCm();
      logo.style.width = `${(v * k).toFixed(2)}px`; logo.style.height = `${(v * ratio * k).toFixed(2)}px`;
      val.textContent = `${v.toFixed(1)} cm`;
      const low = v < min - 1e-9;
      card.classList.toggle('is-low', low);
      flag.textContent = low ? 'Bajo el mínimo' : v < min + .05 ? 'Mínimo' : 'Legible';
    };
    input.addEventListener('input', upd);
    return upd;
  });
  const paintScale = () => {
    const k = preview ?? cssPerCm();
    reduce.style.setProperty('--cm', `${k.toFixed(3)}px`);
    cards.forEach(fn => fn());
    if (!calibOn) return;
    const ok = !!stored();
    $('#calibDot').style.background = ok ? '#2E7D32' : '#F2A900';
    $('#calibMsg').innerHTML = ok
      ? '<b>Pantalla calibrada.</b> Los ejemplos se muestran a tamaño real.'
      : '<b>Sin calibrar.</b> Los tamaños son aproximados. Calibra tu pantalla para verlos a tamaño real.';
  };
  if (!calibOn) { paintScale(); return; }
  const panel = $('#calibPanel'), btn = $('#calibBtn');
  const openPanel = open => {
    panel.hidden = !open; btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Cerrar' : (stored() ? 'Volver a calibrar' : 'Calibrar pantalla');
    preview = open ? cssPerCm() : null;
    if (open) range.value = preview.toFixed(1);
    paintScale();
  };
  btn.addEventListener('click', () => openPanel(panel.hidden));
  range.addEventListener('input', () => { preview = +range.value; paintScale(); });
  $('#calibSave').addEventListener('click', () => {
    localStorage.setItem(KEY, String(+range.value * devicePixelRatio));
    openPanel(false); toast('Calibración guardada: los ejemplos están a tamaño real');
  });
  $('#calibReset').addEventListener('click', () => {
    localStorage.removeItem(KEY); preview = DEFAULT_CM; range.value = DEFAULT_CM.toFixed(1); paintScale();
    btn.textContent = 'Cerrar'; toast('Calibración restablecida');
  });
  addEventListener('resize', () => { if (preview === null) paintScale(); }); // el zoom cambia devicePixelRatio
  btn.textContent = stored() ? 'Volver a calibrar' : 'Calibrar pantalla';
  paintScale();
})();

/* ---------------------------------------------------------
   11. TEXTURA — laboratorio
   --------------------------------------------------------- */
const tex = { bg: 'red', scale: 48, op: 18 };
const ROJO_OSCURO = '#9F0012';
/* Colores de la trama según fondo e intensidad.
   Fondo rojo hasta 20 %: trama oscura sobre Rojo Mary.
   Sobre 20 % se invierte: la trama pasa a Rojo Mary y el fondo se oscurece de forma pareja hasta #9F0012 (en 40 %).
   El fondo invertido arranca ya un 40 % oscurecido para que la trama se vea desde el primer paso
   (si arrancara en Rojo Mary, entre 21 y 25 % la trama desaparecería). */
function texColors(bg, opPct) {
  if (bg === 'white') return { bg: '#FFFFFF', fg: ROJO, op: Math.min(1, opPct / 100) };
  if (opPct <= 20) return { bg: ROJO, fg: '#5C000B', op: Math.min(1, opPct / 50) };
  const t = .4 + .6 * Math.min(1, (opPct - 20) / 20);
  return { bg: mix(ROJO, ROJO_OSCURO, t), fg: ROJO, op: 1 };
}
(() => {
  const prev = $('#texturePreview');
  if (!prev) return;
  const field = $('#textureField'), tLogo = $('.texture-logo', prev);
  // Composición del arte final: la trama solo usa isotipos completos, deja margen en los bordes
  // y se detiene antes de la franja del logo. El isotipo de la trama mide lo mismo que el del logo.
  const paint = () => {
    const tc = texColors(tex.bg, tex.op), op = tc.op;
    prev.style.backgroundColor = tc.bg;
    prev.dataset.bg = tex.bg;
    const W = prev.clientWidth, H = prev.clientHeight, s = tex.scale, k = s / 18.93;
    const isoW = 21.143 * k, dx = TW * k, dy = TH / 2 * k;
    const side = s, top = 1.25 * s, logoBottom = 1.25 * s, fieldBottom = H - (logoBottom + s + 1.25 * s);
    const rows = Math.max(0, Math.floor((fieldBottom - top - s) / dy) + 1);
    const cols = Math.max(0, Math.floor((W - 2 * side - isoW - dx / 2) / dx) + 1);
    const x0 = (W - ((cols - 1) * dx + dx / 2 + isoW)) / 2 + isoW / 2;
    const y0 = top + (fieldBottom - top - ((rows - 1) * dy + s)) / 2 + s / 2;
    // Animado: la trama se desliza en diagonal, pero solo se ve dentro de su área (con bordes suaves),
    // así nunca invade el margen ni la franja del logo. Un ciclo = un periodo del patrón → bucle continuo.
    const moving = field.classList.contains('moving');
    const [r0, r1, c0, c1] = moving ? [-3, rows + 1, -2, cols + 1] : [0, rows, 0, cols];
    let uses = '';
    for (let r = r0; r < r1; r++) for (let c = c0; c < c1; c++) {
      const x = x0 + (((r % 2) + 2) % 2 ? 0 : dx / 2) + c * dx, y = y0 + r * dy;
      uses += `<use href="#g-iso" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(4)}) translate(${-CX} ${-CY})"/>`;
    }
    const L = x0 - isoW / 2, R = x0 + (cols - 1) * dx + dx / 2 + isoW / 2, T = y0 - s / 2, B = y0 + (rows - 1) * dy + s / 2, f = s * .7;
    const mask = `linear-gradient(to right, transparent ${L}px, #000 ${L + f}px, #000 ${R - f}px, transparent ${R}px), linear-gradient(to bottom, transparent ${T}px, #000 ${T + f}px, #000 ${B - f}px, transparent ${B}px)`;
    field.style.setProperty('--tf-mask', mask);
    field.setAttribute('viewBox', `0 0 ${W} ${H}`);
    field.innerHTML = `<g fill="${tc.fg}" fill-opacity="${op.toFixed(3)}"><g class="tf-move" style="--mx:${dx.toFixed(2)}px;--my:${(2 * dy).toFixed(2)}px">${uses}</g></g>`;
    tLogo.style.height = `${s}px`; tLogo.style.width = `${(s * 96 / 18.93).toFixed(1)}px`; tLogo.style.bottom = `${logoBottom}px`;
    $('#texScaleV').textContent = `${tex.scale} px`;
    $('#texOpV').textContent = `${tex.op}%`;
  };
  new ResizeObserver(paint).observe(prev);
  $$('#texBg button').forEach(b => b.addEventListener('click', () => {
    tex.bg = b.dataset.v; $$('#texBg button').forEach(x => x.classList.toggle('is-on', x === b)); paint();
  }));
  $('#texScale').addEventListener('input', e => { tex.scale = +e.target.value; paint(); });
  $('#texOp').addEventListener('input', e => { tex.op = +e.target.value; paint(); });
  $('#texMove').addEventListener('change', e => { field.classList.toggle('moving', e.target.checked); paint(); });
  $('#texDownload').addEventListener('click', () => {
    download(`textura-alimentos-mary-${tex.bg}.svg`, textureFileSVG(tex.bg, tex.scale, tex.op), 'image/svg+xml');
  });
  paint();
})();
function textureFileSVG(bg = 'red', scale = 48, opPct = 18, W = 1920, H = 1080) {
  const k = scale / 18.93, { bg: bgc, fg, op } = texColors(bg, opPct);
  const pos = [[TW / 2, TH / 4], [0, TH * 3 / 4], [TW, TH * 3 / 4]];
  const uses = pos.map(([x, y]) => `<use href="#t" transform="translate(${(x - CX).toFixed(2)} ${(y - CY).toFixed(2)})"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><g id="t" fill-rule="evenodd">${isoPaths}</g>
<pattern id="p" patternUnits="userSpaceOnUse" width="${(TW * k).toFixed(3)}" height="${(TH * k).toFixed(3)}"><g transform="scale(${k.toFixed(4)})" fill="${fg}" fill-opacity="${op}">${uses}<use href="#t" transform="translate(${(TW / 2 - CX).toFixed(2)} ${(TH * 5 / 4 - CY).toFixed(2)})"/><use href="#t" transform="translate(${(-CX).toFixed(2)} ${(-TH / 4 - CY).toFixed(2)})"/><use href="#t" transform="translate(${(TW - CX).toFixed(2)} ${(-TH / 4 - CY).toFixed(2)})"/></g></pattern></defs>
<rect width="100%" height="100%" fill="${bgc}"/><rect width="100%" height="100%" fill="url(#p)"/></svg>`;
}

/* ---------------------------------------------------------
   12. TIPOGRAFÍA — probador
   --------------------------------------------------------- */
(() => {
  const t = $('#tText');
  if (!t) return;
  const st = { w: 700, size: 72, up: true };
  const paint = () => {
    t.style.fontWeight = st.w;
    t.style.fontSize = `min(${st.size}px, 13vw)`; // en celular no corta palabras a la mitad
    t.style.textTransform = st.up ? 'uppercase' : 'none';
    $('#tSizeV').textContent = st.size;
  };
  $$('#tFont button').forEach(b => b.addEventListener('click', () => {
    st.w = +b.dataset.v; $$('#tFont button').forEach(x => x.classList.toggle('is-on', x === b)); paint();
  }));
  $('#tSize').addEventListener('input', e => { st.size = +e.target.value; paint(); });
  $('#tUpper').addEventListener('change', e => { st.up = e.target.checked; paint(); });
  paint();
})();

/* ---------------------------------------------------------
   13. MAPA DE APLICACIONES + USOS INCORRECTOS
   --------------------------------------------------------- */
(() => {
  if (!$('#appmap')) return;
  const tiles = [
    { n: 'Fondo blanco', v: 'Positivo', bg: '#FFFFFF', c: ROJO },
    { n: 'Fondo corporativo', v: 'Negativo', bg: ROJO, c: '#FFFFFF' },
    { n: 'Fondo negro', v: 'Negativo', bg: '#161213', c: '#FFFFFF' },
    { n: 'Fondo metálico', v: 'Negativo', bg: '#B9B9BB', tex: 'assets/img/fondo-metalico.webp', c: '#FFFFFF' },
    { n: 'Escala de grises', v: 'Una tinta', bg: '#D9D6D5', c: '#231F20' },
    { n: 'Fondo fotográfico', v: 'Negativo', img: 'assets/img/foto-familia.webp', c: '#FFFFFF' },
    { n: 'Fotográfico B/N', v: 'Negativo', img: 'assets/img/foto-familia.webp', bw: true, c: '#FFFFFF' },
    { n: 'Fondo cartón crudo', v: 'Una tinta', bg: '#C2995F', tex: 'assets/img/fondo-carton.webp', c: '#231F20' }
  ];
  // Metal y cartón: fotos de textura (WebP 640 px, 13 KB y 39 KB); el color de fondo se ve mientras cargan.
  $('#appmap').innerHTML = tiles.map(t => `
    <figure class="app-tile">
      <div class="app-bg" style="background:${t.bg || '#333'}${t.tex ? ` url('${t.tex}') center/cover no-repeat` : ''}">
        ${t.img ? `<img src="${t.img}" alt="" loading="lazy" style="${t.bw ? 'filter:grayscale(1) contrast(1.05);' : ''}"><span style="position:absolute;inset:0;background:linear-gradient(0deg, rgba(0,0,0,.55), rgba(0,0,0,.25))"></span>` : ''}
        <svg class="logo" style="color:${t.c}"><use href="#logo-v"/></svg>
      </div>
      <figcaption>${t.n}<span>${t.v}</span></figcaption>
    </figure>`).join('');

  const vb = VB.v.join(' ');
  const V = (inner, style = '', extra = '') => `<svg viewBox="${vb}" style="${style}" ${extra}>${inner}</svg>`;
  const vIso = `<g transform="${V_ISO}"><use href="#g-iso"/></g>`;
  const vWord = `<g transform="${V_WORD}"><use href="#g-word"/></g>`;
  const donts = [
    { t: 'Deformar', d: 'No estirar ni comprimir sus proporciones.', svg: V(vIso + vWord, 'transform:scale(1.3,.72)', `fill="${ROJO}"`) },
    { t: 'Rotar o inclinar', d: 'Siempre en posición horizontal.', svg: V(vIso + vWord, 'transform:rotate(-14deg)', `fill="${ROJO}"`) },
    { t: 'Cambiar colores', d: 'Solo Rojo Mary, blanco o una tinta aprobada.', svg: V(`<g fill="#0083C9">${vIso}</g><g fill="#F7A823">${vWord}</g>`) },
    { t: 'Reorganizar', d: 'No cambiar la posición ni el tamaño relativo de los elementos.', svg: `<svg viewBox="-1 -2 98 23" fill="${ROJO}"><g transform="translate(-74.857 0)"><use href="#g-iso"/></g><g transform="translate(25 2) scale(.75)"><use href="#g-word"/></g></svg>` },
    { t: 'Efectos no aprobados', d: 'Sin sombras, biseles, brillos ni degradados.', svg: V(vIso + vWord, 'filter:drop-shadow(2px 3px 0 #F7A823) drop-shadow(0 0 6px rgba(0,0,0,.5))', `fill="${ROJO}"`) },
    { t: 'Solo contorno', d: 'La marca siempre se reproduce en sólido.', svg: V(vIso + vWord, '', `fill="none" stroke="${ROJO}" stroke-width=".25"`) },
    { t: 'Fondo sin contraste', d: 'Evita fondos que compitan con la marca.', bg: '#8F0010', svg: V(vIso + vWord, '', `fill="${ROJO}"`) },
    { t: 'Recomponer el texto', d: 'Nunca escribir la marca con otra fuente.', svg: `<svg viewBox="0 0 120 40"><g transform="translate(46 0) scale(1.2) translate(-74.857 0)" fill="${ROJO}"><use href="#g-iso"/></g><text x="60" y="36" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="11" fill="${ROJO}">Alimentos Mary</text></svg>` }
  ];
  $('#donts').innerHTML = donts.map(d => `
    <figure class="dont"><div class="dont-bg" style="${d.bg ? `background:${d.bg}` : ''}">${d.svg}</div>
    <figcaption><b>${d.t}</b>${d.d}</figcaption></figure>`).join('');
})();

/* ---------------------------------------------------------
   14. MOVIMIENTO
   --------------------------------------------------------- */
const EASE = 'cubic-bezier(.2,.8,.2,1)';
const motion = {};
$$('.mo-iso').forEach(svg => { motion[svg.dataset.anim] = { svg, mods: buildMods(svg), g: svg.querySelector('.rot') }; });
let rotTimer = null;
const anims = {
  assemble() {
    const { mods } = motion.assemble;
    mods.forEach((m, i) => m.animate?.([
      { transform: modTransform(i, 11, 120), opacity: 0 },
      { transform: modTransform(i, 0, 0), opacity: 1 }
    ], { duration: 900, delay: i * 80, easing: EASE, fill: 'both' }));
  },
  rotate() {
    const { g } = motion.rotate;
    g.style.transformOrigin = `${CX}px ${CY}px`;
    clearInterval(rotTimer);
    let deg = 0; g.style.transition = 'none'; g.style.transform = 'rotate(0deg)';
    requestAnimationFrame(() => {
      g.style.transition = `transform .7s ${EASE}`;
      const step = () => { deg += 60; g.style.transform = `rotate(${deg}deg)`; };
      step(); rotTimer = setInterval(step, 1400);
    });
  },
  loader() {
    const { mods } = motion.loader;
    mods.forEach((m, i) => { m.getAnimations?.().forEach(a => a.cancel());
      m.animate?.([{ opacity: .22 }, { opacity: 1, offset: .25 }, { opacity: .22, offset: .7 }, { opacity: .22 }],
        { duration: 1200, delay: i * 200, iterations: Infinity, easing: 'ease-in-out' }); });
  }
};
$$('[data-replay]').forEach(b => b.addEventListener('click', () => anims[b.dataset.replay]()));

/* ---------- Transición manual ↔ descargas con el cargador de «12 Movimiento» ---------- */
(() => {
  const pl = $('.page-loader'); if (!pl) return;
  const root = document.documentElement;
  const mods = buildMods($('.pl-iso', pl));
  const spin = () => mods.forEach((m, i) => { m.getAnimations?.().forEach(a => a.cancel());
    m.animate?.([{ opacity: .22 }, { opacity: 1, offset: .25 }, { opacity: .22, offset: .7 }, { opacity: .22 }],
      { duration: 1200, delay: i * 200, iterations: Infinity, easing: 'ease-in-out' }); });
  const stop = () => mods.forEach(m => m.getAnimations?.().forEach(a => a.cancel()));
  // Llegada: el cargador ya está visible (lo activa el script del <head>); se desvanece al terminar de cargar
  if (root.classList.contains('pl-in')) {
    try { sessionStorage.removeItem('mary-pl'); } catch {}
    spin();
    const t0 = performance.now();
    const hide = () => setTimeout(() => {
      root.classList.remove('pl-in');
      setTimeout(stop, 600);
    }, Math.max(0, 650 - (performance.now() - t0)));
    document.readyState === 'complete' ? hide() : addEventListener('load', hide, { once: true });
  }
  // Salida: al ir a la otra página, el cargador cubre la pantalla suavemente y luego se navega
  const here = location.pathname.split('/').pop() || 'index.html';
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || reduceMotion || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    const page = url.pathname.split('/').pop() || 'index.html';
    if (url.origin !== location.origin || page === here || !/^(index|descargas)\.html$/.test(page)) return;
    e.preventDefault();
    try { sessionStorage.setItem('mary-pl', '1'); } catch {}
    spin();
    root.classList.add('pl-out');
    setTimeout(() => { location.href = url.href; }, 700);
  });
  // Al volver con el botón «atrás», el navegador puede restaurar la página con el cargador puesto
  addEventListener('pageshow', e => { if (e.persisted) { root.classList.remove('pl-out', 'pl-in'); stop(); } });
})();
if (!reduceMotion && $('.motion')) {
  const mo = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { Object.values(anims).forEach(fn => fn()); mo.disconnect(); }
  }), { threshold: .4 });
  mo.observe($('.motion'));
}

/* ---------------------------------------------------------
   15. TOKENS
   --------------------------------------------------------- */
const tokensCSS = `/* Alimentos Mary · Tokens de diseño (v.2026) */
:root {
  /* Color institucional — PANTONE 3517 C */
  --mary-rojo: ${ROJO};

  /* Paleta digital extendida */
${RAMP.map(c => `  --mary-${c.k}: ${c.hex};`).join('\n')}

  /* Tipografía web: Roboto Condensed Light · Bold · Black */
  --mary-font: 'Roboto Condensed', 'Arial Narrow', Arial, sans-serif;
  --mary-light: 300;   /* párrafos y textos de lectura */
  --mary-bold: 700;    /* subtítulos, botones, etiquetas */
  --mary-black: 900;   /* titulares y display */
  --mary-text-display: 4.5rem;
  --mary-text-h1: 3rem;
  --mary-text-h2: 2rem;
  --mary-text-h3: 1.375rem;
  --mary-text-body: 1.125rem;
  --mary-text-label: .8125rem;
  --mary-text-small: .875rem;

  /* Forma */
  --mary-radius-sm: 10px;
  --mary-radius-lg: 18px;

  /* Movimiento */
  --mary-ease: cubic-bezier(.2, .8, .2, 1);
  --mary-duration: 600ms;
  --mary-rotate-step: 60deg;
}`;
if ($('#tokensCode')) {
  $('#tokensCode').textContent = tokensCSS;
  $('#copyTokens').addEventListener('click', () => copyText(tokensCSS, 'Tokens CSS copiados'));
}

/* ---------------------------------------------------------
   16. FIRMA DE CORREO + TARJETA
   --------------------------------------------------------- */
async function svgToCanvas(svgStr, w, h, bgDraw) {
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
  await img.decode();
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  if (bgDraw) bgDraw(ctx, w, h);
  return { c, ctx, img };
}
async function sigLogoCanvas() {
  const W = 480, H = 384;
  const { c, ctx, img } = await svgToCanvas(standaloneSVG('v', '#FFFFFF', 300), W, H, (ctx) => {
    const g = ctx.createRadialGradient(W * .72, H * .15, 10, W * .5, H * .5, W * .8);
    g.addColorStop(0, '#E8364B'); g.addColorStop(.45, ROJO); g.addColorStop(1, '#8F0010');
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, 0, W, H, 28); ctx.fill();
  });
  const lw = W * .62, lh = lw * 45.65 / 70.49;
  ctx.drawImage(img, (W - lw) / 2, (H - lh) / 2, lw, lh);
  return c;
}
let sigLogoURL = '';
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
function sigHTML(d) {
  const F = "font-family:'Roboto Condensed','Arial Narrow',Arial,sans-serif;";
  return `<table cellpadding="0" cellspacing="0" border="0" style="${F}color:#231F20;border-collapse:collapse">
<tr>
<td style="padding:0 16px 0 0;vertical-align:top"><img src="${sigLogoURL}" width="120" height="96" alt="Alimentos Mary" style="display:block;border:0;border-radius:7px"></td>
<td style="vertical-align:top;min-width:300px">
<div style="${F}font-size:20px;font-weight:700;line-height:1.1;color:#231F20">${esc(d.name)}</div>
<div style="${F}font-size:12px;font-weight:300;line-height:1.5;color:#231F20;margin-bottom:10px">${esc(d.role)}</div>
<table cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;border-bottom:1.5px solid #231F20">
<tr><td style="${F}font-size:10px;font-weight:300;line-height:1.4;color:#6F6A6B;padding:0 12px 6px 0;vertical-align:top">${esc(d.addr)}</td>
<td style="${F}font-size:10px;font-weight:300;line-height:1.4;color:#231F20;padding:0 0 6px;text-align:right;white-space:nowrap;vertical-align:top">${esc(d.phone)}${d.ext ? ' · Ext ' + esc(d.ext) : ''}<br><a href="mailto:${esc(d.mail)}" style="color:#231F20;text-decoration:none">${esc(d.mail)}</a></td></tr>
</table>
<div style="${F}font-size:11px;font-weight:700;text-align:right;padding-top:5px"><a href="https://www.alimentosmary.com" style="color:#C70017;text-decoration:none">www.alimentosmary.com</a></div>
</td></tr></table>`;
}
// Muestra ilustrativa y fija (sin formulario): el manual no genera firmas personalizadas.
(async () => {
  if (!$('#sigOut') || $('#firma')?.hidden) return; // sección oculta: no se genera nada
  try { sigLogoURL = (await sigLogoCanvas()).toDataURL('image/png'); } catch (e) { sigLogoURL = ''; }
  $('#sigOut').innerHTML = sigHTML({
    name: 'Nombre Apellido', role: 'Cargo que desempeña', phone: '+58 000 000 00 00', ext: '000',
    mail: 'nombre@alimentosmary.com', addr: 'Av. Orinoco con calle Mucuchíes, Centro Empresarial Premium, Las Mercedes, Caracas'
  });
})();
$('#foldGuides')?.addEventListener('change', e => $('#letter').classList.toggle('show-folds', e.target.checked));
(() => {
  const card = $('#cardFlip');
  if (!card) return;
  const flip = () => { card.classList.toggle('is-flipped'); card.setAttribute('aria-pressed', card.classList.contains('is-flipped')); };
  card.addEventListener('click', flip);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
})();

/* ---------------------------------------------------------
   17. DESCARGAS
   --------------------------------------------------------- */
function download(name, data, type) {
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  toast(`Descargando ${name}`);
}
async function svgToPngBlob(type, color, width = 2400, bg = null) {
  const vb = VB[type], h = Math.round(width * vb[3] / vb[2]);
  const pad = bg ? Math.round(width * .12) : 0;
  const { c, ctx, img } = await svgToCanvas(standaloneSVG(type, color, width), width + pad * 2, h + pad * 2, bg ? (ctx, W, H) => { ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); } : null);
  ctx.drawImage(img, pad, pad, width, h);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
/* Adobe Swatch Exchange (.ase), formato binario big-endian:
   'ASEF' · versión 1.0 · nº de bloques · bloques [tipo u16][largo u32][contenido].
   Grupo: 0xC001 (nombre) … 0xC002. Muestra: 0x0001 = nombre UTF-16 con nulo final,
   modelo ('RGB ' o 'CMYK'), valores float32 entre 0 y 1, tipo (0 global, 1 directa/spot, 2 normal). */
function aseFile(group, swatches) {
  const bytes = [];
  const u16 = v => bytes.push((v >> 8) & 255, v & 255);
  const u32 = v => { u16((v >>> 16) & 65535); u16(v & 65535); };
  const f32 = v => { const b = new DataView(new ArrayBuffer(4)); b.setFloat32(0, v); for (let i = 0; i < 4; i++) bytes.push(b.getUint8(i)); };
  const nameLen = s => 2 + (s.length + 1) * 2;
  const name = s => { u16(s.length + 1); for (const ch of s) u16(ch.charCodeAt(0)); u16(0); };
  [...'ASEF'].forEach(ch => bytes.push(ch.charCodeAt(0)));
  u16(1); u16(0); u32(swatches.length + 2);
  u16(0xC001); u32(nameLen(group)); name(group);
  for (const s of swatches) {
    u16(0x0001); u32(nameLen(s.name) + 4 + s.v.length * 4 + 2);
    name(s.name); [...s.model].forEach(ch => bytes.push(ch.charCodeAt(0))); s.v.forEach(f32); u16(s.type);
  }
  u16(0xC002); u32(0);
  return new Blob([new Uint8Array(bytes)], { type: 'application/octet-stream' });
}
(() => {
  const wrap = $('#downloads');
  if (!wrap) return;
  const items = [
    { t: 'Marca horizontal', type: 'h', prev: '#fff', c: ROJO },
    { t: 'Marca vertical', type: 'v', prev: '#fff', c: ROJO },
    { t: 'Isotipo', type: 'i', prev: '#fff', c: ROJO }
  ];
  const variants = [['Rojo', ROJO], ['Blanco', '#FFFFFF'], ['Carbón', CARBON]];
  const sym = { h: 'logo-h', v: 'logo-v', i: 'iso' };
  // Cada tarjeta tiene un solo botón "Descargar" que despliega la lista de formatos (ocupa menos espacio)
  const opt = (attrs, col, label, ext) =>
    `<li><button ${attrs}><i class="dlm-dot" style="background:${col}"></i><span>${label}</span><small>${ext}</small></button></li>`;
  const menuBox = groups => `
      <details class="dlm">
        <summary>Descargar <span class="dlm-caret" aria-hidden="true"></span></summary>
        <div class="dlm-pop">${groups.map(([h, li]) => `<p>${h}</p><ul>${li}</ul>`).join('')}</div>
      </details>`;
  let html = items.map(it => `
    <article class="dl">
      <div class="dl-prev" style="background:${it.prev}"><svg style="fill:${it.c}"><use href="#${sym[it.type]}"/></svg></div>
      <h3>${it.t}</h3>${menuBox([
        ['Vector · SVG', variants.map(([n, col]) => opt(`data-dl="${it.type}" data-col="${col}" data-n="${n}" data-f="svg"`, col, n, '.svg')).join('')],
        ['Imagen · PNG 2400 px', variants.slice(0, 2).map(([n, col]) => opt(`data-dl="${it.type}" data-col="${col}" data-n="${n}" data-f="png"`, col, n, '.png')).join('')]
      ])}
    </article>`).join('');
  html += `
    <article class="dl">
      <div class="dl-prev" id="dlTex"></div>
      <h3>Textura de marca</h3>${menuBox([
        ['Vector · SVG', opt('data-tex="red"', ROJO, 'Fondo rojo', '.svg') + opt('data-tex="white"', '#FFFFFF', 'Fondo blanco', '.svg')]
      ])}
    </article>`;
  wrap.innerHTML = html;
  // Solo una lista abierta a la vez; se cierra al hacer clic fuera, al elegir un formato o con Escape
  const dlms = $$('.dlm', wrap);
  dlms.forEach(d => d.addEventListener('toggle', () => { if (d.open) dlms.forEach(o => o !== d && (o.open = false)); }));
  document.addEventListener('click', e => { if (!e.target.closest('.dlm')) dlms.forEach(d => (d.open = false)); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const d = dlms.find(x => x.open); if (d) { d.open = false; d.querySelector('summary').focus(); }
  });

  // Colores oficiales: códigos para copiar + paleta .ASE (Adobe Swatch Exchange)
  const box = $('#dlColors');
  if (box) {
    const OFFICIAL = [
      { n: 'Blanco', hex: '#FFFFFF', rgb: [255, 255, 255], cmyk: [0, 0, 0, 0], use: 'Fondo principal y marca en negativo' },
      { n: 'Rojo Mary', hex: ROJO, rgb: [199, 0, 23], cmyk: [13, 100, 91, 6], pantone: 'PANTONE 3517 C', use: 'Color institucional', base: true },
      { n: 'Rojo oscuro', hex: '#9F0012', rgb: [159, 0, 18], use: 'Paleta digital (pantallas)' }
    ];
    const row = (k, shown, copy) => `<li><span>${k}</span>${copy ? `<button data-copy="${copy}">${shown}</button>` : `<em>No aplica</em>`}</li>`;
    box.innerHTML = `
      <div class="dlc-head">
        <div><h2 class="h-md">Colores oficiales</h2><p>Haz clic en cualquier código para copiarlo, o descarga la paleta para tus programas de diseño.</p></div>
        <div class="dl-actions"><button data-ase>Descargar paleta .ASE</button></div>
      </div>
      <div class="dlc-grid">${OFFICIAL.map(c => `
        <article class="dlc">
          <div class="dlc-sw${c.base ? ' is-base' : ''}" style="background:${c.hex}"></div>
          <h3>${c.n}</h3><p class="dlc-use">${c.use}</p>
          <ul class="dlc-codes">
            ${row('HEX', c.hex, c.hex)}
            ${row('RGB', c.rgb.join(' · '), `rgb(${c.rgb.join(', ')})`)}
            ${row('CMYK', c.cmyk && c.cmyk.join(' · '), c.cmyk && `C${c.cmyk[0]} M${c.cmyk[1]} Y${c.cmyk[2]} K${c.cmyk[3]}`)}
            ${row('Pantone', c.pantone && c.pantone.replace('PANTONE ', ''), c.pantone)}
          </ul>
        </article>`).join('')}
      </div>
      <p class="note light">El archivo .ASE se abre en Illustrator, Photoshop e InDesign (panel Muestras → Abrir biblioteca de muestras). Incluye el Rojo Mary como tinta directa PANTONE 3517 C, en CMYK y en RGB.</p>`;
    box.addEventListener('click', e => {
      if (!e.target.closest('[data-ase]')) return;
      const S = [];
      OFFICIAL.forEach(c => {
        if (c.pantone) S.push({ name: `Rojo Mary · ${c.pantone}`, model: 'CMYK', v: c.cmyk.map(x => x / 100), type: 1 });
        if (c.cmyk && c.pantone) S.push({ name: `${c.n} · CMYK`, model: 'CMYK', v: c.cmyk.map(x => x / 100), type: 2 });
        S.push({ name: `${c.n} · RGB ${c.hex}`, model: 'RGB ', v: c.rgb.map(x => x / 255), type: 2 });
      });
      download('alimentos-mary-colores.ase', aseFile('Alimentos Mary', S), 'application/octet-stream');
    });
  }
  applyTexture($('#dlTex'), { op: .35, size: 22 }); $('#dlTex').style.backgroundColor = ROJO;
  wrap.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    b.closest('.dlm')?.removeAttribute('open');
    const names = { h: 'horizontal', v: 'vertical', i: 'isotipo' };
    if (b.dataset.dl) {
      const type = b.dataset.dl, col = b.dataset.col, n = b.dataset.n.toLowerCase().replace('ó', 'o');
      const base = `alimentos-mary-${names[type]}-${n}`;
      if (b.dataset.f === 'svg') download(`${base}.svg`, standaloneSVG(type, col), 'image/svg+xml');
      else download(`${base}.png`, await svgToPngBlob(type, col, 2400));
    } else if (b.dataset.tex) {
      download(`textura-alimentos-mary-${b.dataset.tex}.svg`, textureFileSVG(b.dataset.tex, 48, 18), 'image/svg+xml');
    }
  });
})();

/* ---------------------------------------------------------
   18. COPIAR + TOAST
   --------------------------------------------------------- */
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
}
async function copyText(txt, msg) {
  try { await navigator.clipboard.writeText(txt); }
  catch { const ta = Object.assign(document.createElement('textarea'), { value: txt }); document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
  toast(msg || `Copiado: ${txt}`);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-copy]'); if (b) copyText(b.dataset.copy); });

/* ---------------------------------------------------------
   19. NAVEGACIÓN, PROGRESO Y REVELADO
   --------------------------------------------------------- */
const nav = $('#nav'), bar = $('#progressBar'), chapterLbl = $('#navChapter');
const sections = $$('main > section[data-title]:not([hidden])'); // las secciones ocultas no aparecen en el índice
const menu = $('#menu'), menuBtn = $('#menuBtn');
// Índice compartido por las dos páginas. En el manual se arma con sus secciones visibles;
// en descargas.html se usa esta lista (mantenerla igual a las secciones visibles de index.html).
const TOC = [['inicio', 'Inicio'], ['esencia', 'Esencia'], ['simbolo', 'Símbolo'], ['logotipo', 'Logotipo'], ['versiones', 'Versiones'],
  ['color', 'Color'], ['sobre-color', 'Marca sobre color'], ['proteccion', 'Espacio y tamaño'], ['textura', 'Textura'], ['tipografia', 'Tipografía'],
  ['aplicaciones', 'Mapa de aplicaciones'], ['usos-incorrectos', 'Usos incorrectos'], ['movimiento', 'Movimiento'], ['papeleria', 'Papelería']];
const isManual = !!$('#inicio');
const tocItems = isManual ? sections.map(s => [s.id, s.dataset.title]) : TOC;
$('#menuList').innerHTML = tocItems.map(([id, title], i) =>
  `<li><a href="${isManual ? '' : 'index.html'}#${id}" data-id="${id}"><span>${String(i).padStart(2, '0')}</span>${title}</a></li>`).join('') +
  `<li><a href="descargas.html" data-id="descargas"><span>${String(tocItems.length).padStart(2, '0')}</span>Descargas</a></li>`;
const setMenu = open => {
  menuBtn.setAttribute('aria-expanded', open);
  nav.classList.toggle('menu-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); }
  else { menu.classList.remove('is-open'); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 700); }
};
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
// El índice está oculto (display:none), así que el navegador no descarga su fondo hasta el primer clic
// y se alcanzaba a ver cargando. Se descarga y decodifica por adelantado, cuando la página ya cargó.
const warmMenuBg = () => {
  const img = new Image();
  img.src = 'assets/img/fondo-indice.webp';
  img.decode?.().catch(() => {});
  menu._bg = img; // mantener la referencia para que siga en la memoria del navegador
};
document.readyState === 'complete' ? warmMenuBg() : addEventListener('load', warmMenuBg, { once: true });
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

let ticking = false;
function onScroll() {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  // En el manual la barra se vuelve sólida al salir del hero; en descargas, apenas se hace scroll
  nav.classList.toggle('is-solid', y > (isManual ? innerHeight * .85 : 24));
  let cur = sections[0];
  for (const s of sections) if (s.getBoundingClientRect().top <= innerHeight * .4) cur = s;
  if (chapterLbl.textContent !== cur.dataset.title) chapterLbl.textContent = cur.dataset.title;
  $$('#menuList a').forEach(a => a.classList.toggle('is-current', a.dataset.id === cur.id));
  esenciaFrame();
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach(el => io.observe(el));
})();
