// Collectible prize characters: 40 original cute chibi boys, drawn as SVG from a seed.
// Rarity by index: 0-19 common, 20-30 rare, 31-36 epic, 37-39 legendary.
const GEN_COUNT = 40;
const RARITY = [["Common","#9ca3af"],["Rare","#60a5fa"],["Epic","#c084fc"],["Legendary","#facc15"]];
const prizeRarity = i => i < 20 ? 0 : i < 31 ? 1 : i < 37 ? 2 : 3;
function prizeRng(i) { let a = i * 9973 + 7; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function prizeName(i) {
  const R = prizeRng(i + 500), p = a => a[R() * a.length | 0];
  return p(["Sleepy","Sunny","Shy","Sparkly","Fluffy","Cozy","Bubbly","Dreamy","Sweet","Starry","Peachy","Velvet","Mellow","Bashful","Cuddly"]) + " " +
    p(["Milo","Theo","Kai","Noah","Remy","Felix","Ezra","Jules","Luca","Nico","Rio","Sasha","Ash","Eli","Rin","Yuki","Sora","Toby","Leo","Ollie"]);
}
function prizeSVG(i) {
  const R = prizeRng(i), p = a => a[R() * a.length | 0], rar = prizeRarity(i);
  const skin = p(["#ffe3d1","#f9d3b8","#efc09c","#d39b74","#a8714d"]);
  const hair = rar >= 2 ? p(["#f9a8d4","#c4b5fd","#93c5fd","#fde68a","#f8fafc","#86efac"])
                        : p(["#2b1d14","#5b3a24","#9a5a32","#e5c07b","#1f1f2e","#f4a6c0","#9aa7ff","#d4d4dc"]);
  const eye = p(["#5b8cff","#2fae7f","#a66cff","#ff6f9f","#8a5a2b","#2bb5c9","#e08a00"]);
  const top = p(["#f9a8d4","#a5b4fc","#fde68a","#bbf7d0","#ffffff","#334155","#fca5a5","#c4b5fd"]);
  const bg = p(["#fde2f3","#e0e7ff","#dcfce7","#fef9c3","#ffe4e6","#e0f2fe","#f3e8ff"]);
  const style = R() * 3 | 0, outfit = R() * 3 | 0, bangs = R() * 2 | 0;
  const acc = rar === 0 ? p(["none","bow","clip","none","cat"]) : p(["cat","bow","headphones","flower","glasses","cat","bunny"]);
  const mouth = p(["M55 80 Q57.5 83 60 80 Q62.5 83 65 80", "M56 79.5 Q60 84 64 79.5", "M57 80 Q60 82.5 63 80"]);
  const ink = "#2a1a2e", dk = "rgba(0,0,0,.18)", delay = (i % 7) * .6;
  let s = `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="140" fill="${bg}"/>`;
  if (rar >= 1) for (let k = 0; k < 2 + rar * 2; k++) {   // twinkling sparkles
    const x = 8 + R() * 104, y = 8 + R() * 70, r = 2 + R() * 2.5;
    s += `<path class="tw" style="animation-delay:${(R() * 1.6).toFixed(2)}s" d="M${x} ${y - r * 2}L${x + r * .5} ${y - r * .5}L${x + r * 2} ${y}L${x + r * .5} ${y + r * .5}L${x} ${y + r * 2}L${x - r * .5} ${y + r * .5}L${x - r * 2} ${y}L${x - r * .5} ${y - r * .5}Z" fill="${rar === 3 ? "#facc15" : "#fff"}"/>`;
  }
  s += `<g class="bob" style="animation-delay:${delay}s">`;
  if (acc === "cat") s += `<path d="M32 42 L29 14 L52 30Z" fill="${hair}"/><path d="M35 37 L33 21 L47 31Z" fill="#ffb3c7"/><path d="M88 42 L91 14 L68 30Z" fill="${hair}"/><path d="M85 37 L87 21 L73 31Z" fill="#ffb3c7"/>`;
  if (acc === "bunny") s += `<ellipse cx="46" cy="14" rx="7" ry="19" fill="#fff" transform="rotate(-14 46 14)"/><ellipse cx="46" cy="15" rx="3.5" ry="13" fill="#ffc2d4" transform="rotate(-14 46 15)"/><ellipse cx="74" cy="14" rx="7" ry="19" fill="#fff" transform="rotate(14 74 14)"/><ellipse cx="74" cy="15" rx="3.5" ry="13" fill="#ffc2d4" transform="rotate(14 74 15)"/>`;
  s += `<path d="M28 62 Q26 25 60 23 Q94 25 92 62 Q92 78 86 82 L34 82 Q28 78 28 62Z" fill="${hair}"/>`;               // back hair
  if (style === 1) s += `<path d="M28 60 L25 94 Q33 99 40 92 L40 66Z M92 60 L95 94 Q87 99 80 92 L80 66Z" fill="${hair}"/>`;
  s += `<path d="M14 140 Q16 104 60 100 Q104 104 106 140Z" fill="${top}"/>`;                                          // shoulders
  if (style === 2) s += `<path d="M29 60 L21 124 Q31 129 42 120 L41 68Z M91 60 L99 124 Q89 129 78 120 L79 68Z" fill="${hair}"/>`;
  if (outfit === 0) s += `<path d="M36 104 Q60 124 84 104" stroke="${dk}" stroke-width="5" fill="none"/><path d="M53 112 L52 128 M67 112 L68 128" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
  if (outfit === 1) s += `<path d="M40 102 L60 124 L80 102 L94 110 L60 136 L26 110Z" fill="#fff"/><path d="M60 124 L50 120 L50 130Z M60 124 L70 120 L70 130Z" fill="#f43f5e"/><circle cx="60" cy="125" r="2.5" fill="#be123c"/>`;
  s += `<rect x="52" y="84" width="16" height="20" rx="6" fill="${skin}"/>`;
  if (outfit === 2) s += `<rect x="48" y="94" width="24" height="12" rx="5" fill="${top}"/><rect x="48" y="94" width="24" height="12" rx="5" fill="${dk}"/>`;
  s += `<ellipse cx="60" cy="62" rx="29" ry="30" fill="${skin}"/>`;
  s += `<g class="eye" style="animation-delay:${delay}s"><ellipse cx="48" cy="67" rx="6" ry="8" fill="${ink}"/><ellipse cx="48" cy="68.5" rx="4.6" ry="6" fill="${eye}"/><circle cx="46" cy="64.5" r="2.3" fill="#fff"/><circle cx="50" cy="71" r="1" fill="#fff"/></g>`;
  s += `<g class="eye" style="animation-delay:${delay}s"><ellipse cx="72" cy="67" rx="6" ry="8" fill="${ink}"/><ellipse cx="72" cy="68.5" rx="4.6" ry="6" fill="${eye}"/><circle cx="70" cy="64.5" r="2.3" fill="#fff"/><circle cx="74" cy="71" r="1" fill="#fff"/></g>`;
  s += `<path d="M41 60 Q48 56 55 60 M65 60 Q72 56 79 60" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  s += `<ellipse cx="40" cy="77" rx="5" ry="2.6" fill="#ff8fb1" opacity=".55"/><ellipse cx="80" cy="77" rx="5" ry="2.6" fill="#ff8fb1" opacity=".55"/>`;
  s += `<path d="${mouth}" stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  s += bangs === 0
    ? `<path d="M30 62 Q28 29 60 27 Q92 29 90 62 Q86 48 78 46 L74 56 Q68 44 60 44 L56 54 Q50 44 42 48 Q36 52 30 62Z" fill="${hair}"/>`
    : `<path d="M30 62 Q28 27 62 27 Q92 29 90 60 Q80 40 52 47 Q40 51 30 62Z" fill="${hair}"/>`;
  s += `<path d="M44 34 Q52 30 58 32" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  if (acc === "bow") s += `<g transform="translate(83 33) rotate(15)"><path d="M0 0 L-11 -7 L-11 7Z M0 0 L11 -7 L11 7Z" fill="#ff6fa5"/><circle r="3" fill="#ff3d87"/></g>`;
  if (acc === "clip") s += `<path d="M34 46 l3 -3 l3 3 l-3 3Z M39 44 l3 -3 l3 3 l-3 3Z" fill="#facc15"/>`;
  if (acc === "flower") s += `<g transform="translate(84 38)">${[0,72,144,216,288].map(a => `<circle r="4" cx="0" cy="-5" fill="#fff" transform="rotate(${a})"/>`).join("")}<circle r="3" fill="#facc15"/></g>`;
  if (acc === "headphones") s += `<path d="M27 62 Q27 17 60 17 Q93 17 93 62" stroke="#f472b6" stroke-width="5" fill="none"/><rect x="21" y="54" width="11" height="19" rx="5" fill="#f472b6"/><rect x="88" y="54" width="11" height="19" rx="5" fill="#f472b6"/>`;
  if (acc === "glasses") s += `<circle cx="48" cy="67" r="9.5" stroke="#3b2f3f" stroke-width="1.7" fill="none"/><circle cx="72" cy="67" r="9.5" stroke="#3b2f3f" stroke-width="1.7" fill="none"/><path d="M57.5 66 Q60 64 62.5 66" stroke="#3b2f3f" stroke-width="1.7" fill="none"/>`;
  if (rar === 3) s += `<ellipse class="halo" cx="60" cy="13" rx="20" ry="5" fill="none" stroke="#facc15" stroke-width="3"/>`;
  return s + `</g></svg>`;
}
