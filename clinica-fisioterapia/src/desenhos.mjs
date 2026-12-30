// Ilustrações em SVG. Cada pessoa é feita de linhas grossas: tronco, braços e pernas.
const PELE = '#8a4b32', PELE_ESCURA = '#74402b', ROUPA = '#ffffff', CALCA = '#14205c', FAIXA = '#ff6a3d', TENIS = '#ffd9c9'
const linha = (pontos, cor, largura, extra = '') =>
  `<path d="M${pontos.map(p => p.join(' ')).join('L')}" fill="none" stroke="${cor}" stroke-width="${largura}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
const cabeca = (x, y, giro = 0) => `<g transform="translate(${x} ${y}) rotate(${giro})">
  <circle cx="-34" cy="-24" r="19" fill="#1b1330"/>
  <ellipse rx="37" ry="42" fill="${PELE}"/>
  <path d="M-38 6C-46-34-20-50 6-47C28-45 38-30 37-16C20-14 4-20-6-24C-8-8-16 2-24 4C-26 12-30 16-34 16Z" fill="#1b1330"/>
  <circle cx="-13" cy="6" r="7" fill="${PELE_ESCURA}"/></g>`
const tenis = (x, y, giro = 0) => `<g transform="translate(${x} ${y}) rotate(${giro})"><path d="M-24 14V-8C-24-18-8-20 2-14L34-2C46 2 48 14 46 14Z" fill="${TENIS}"/><rect x="-26" y="11" width="74" height="9" rx="4.5" fill="${FAIXA}"/></g>`

// Régua de graus: 0 é o membro apontando para baixo, 180 é para cima.
const ponto = (cx, cy, r, g) => [cx + r * Math.sin(g * Math.PI / 180), cy + r * Math.cos(g * Math.PI / 180)].map(n => +n.toFixed(1))
function regua(cx, cy, r, de, ate, cor, textos = true) {
  const [x1, y1] = ponto(cx, cy, r, de), [x2, y2] = ponto(cx, cy, r, ate)
  let s = `<path d="M${x1} ${y1}A${r} ${r} 0 0 0 ${x2} ${y2}" fill="none" stroke="${cor}" stroke-width="2"/>`
  for (let g = de; g <= ate; g += 10) {
    const grande = g % 30 === 0, a = ponto(cx, cy, r, g), b = ponto(cx, cy, r + (grande ? 18 : 9), g)
    s += `<path d="M${a.join(' ')}L${b.join(' ')}" stroke="${cor}" stroke-width="${grande ? 3 : 2}"/>`
    if (grande && textos) { const t = ponto(cx, cy, r + 42, g); s += `<text x="${t[0]}" y="${t[1] + 6}" text-anchor="middle" fill="${cor}" font-size="18">${g}°</text>` }
  }
  return s
}

export const OMBRO = { x: 238, y: 232, r: 184, pe: [292, 634] }
export function ombro({ id = '', graus = 120, cor = '#fff', chao = '#14205c', textos = true } = {}) {
  const { x, y, r, pe } = OMBRO, mao = ponto(x, y, r, graus), manga = ponto(x, y, 62, graus)
  const meio = [(mao[0] + pe[0]) / 2 + 26, (mao[1] + pe[1]) / 2]
  return `<svg ${id && `id="${id}"`} viewBox="0 -44 560 714" role="img" aria-label="Pessoa em pé levantando o braço contra uma faixa elástica, com uma régua de graus em volta do ombro">
  <ellipse cx="250" cy="650" rx="210" ry="14" fill="${chao}" opacity=".35"/>
  ${regua(x, y, 222, 0, 180, cor, textos)}
  ${linha([[222, 400], [206, 515], [190, 620]], '#0d1642', 54)}${tenis(188, 634)}
  ${linha([[246, 400], [266, 512], [270, 620]], CALCA, 56)}${tenis(268, 634)}
  ${linha([[228, 236], [206, 322], [226, 398]], PELE_ESCURA, 30)}
  ${linha([[236, 200], [238, 166]], PELE_ESCURA, 34)}
  ${linha([[236, 246], [234, 384]], ROUPA, 96)}
  <path d="M187 370H281L276 424C262 440 206 440 194 424Z" fill="${CALCA}"/>
  ${cabeca(246, 122)}
  <path class="faixa" d="M${mao.join(' ')}Q${meio.join(' ')} ${pe.join(' ')}" fill="none" stroke="${FAIXA}" stroke-width="13" stroke-linecap="round"/>
  <path class="braco" d="M${x} ${y}L${mao.join(' ')}" stroke="${PELE}" stroke-width="33" stroke-linecap="round"/>
  <path class="manga" d="M${x} ${y}L${manga.join(' ')}" stroke="#dfe6ff" stroke-width="50" stroke-linecap="round"/>
  <circle class="mao" cx="${mao[0]}" cy="${mao[1]}" r="21" fill="${PELE}"/></svg>`
}

export function joelho({ cor = '#14205c', textos = true } = {}) {
  const jx = 330, jy = 372, pe = ponto(jx, jy, 170, 68)
  return `<svg viewBox="0 0 560 600" role="img" aria-label="Pessoa sentada em um banco esticando o joelho">
  <ellipse cx="270" cy="572" rx="220" ry="13" fill="${cor}" opacity=".25"/>
  <rect x="110" y="404" width="236" height="28" rx="14" fill="${cor}"/><path d="M150 430V566M306 430V566" stroke="${cor}" stroke-width="16" stroke-linecap="round"/>
  ${regua(jx, jy, 206, 0, 90, cor, textos)}
  ${linha([[196, 372], [312, 376], [318, 540]], '#0d1642', 52)}${tenis(318, 552)}
  ${linha([[196, 372], [jx, jy], pe], CALCA, 56)}${tenis(pe[0] + 8, pe[1] + 6, -66)}
  ${linha([[182, 196], [184, 160]], PELE_ESCURA, 34)}
  ${linha([[182, 236], [190, 350]], ROUPA, 94)}
  ${cabeca(192, 116)}
  ${linha([[180, 236], [164, 316], [222, 366]], PELE, 32)}
  ${linha([[180, 236], [172, 286]], '#dfe6ff', 48)}</svg>`
}

export function coluna({ cor = '#14205c' } = {}) {
  return `<svg viewBox="0 0 640 500" role="img" aria-label="Pessoa apoiada em um joelho e uma mão, com braço e perna opostos esticados e a coluna alinhada">
  <rect x="90" y="446" width="450" height="20" rx="10" fill="${FAIXA}"/>
  <path d="M20 214H620" stroke="${cor}" stroke-width="3" stroke-dasharray="2 13" stroke-linecap="round"/>
  ${linha([[400, 262], [404, 350], [400, 428]], PELE_ESCURA, 32)}
  ${linha([[232, 262], [140, 246], [52, 232]], '#0d1642', 50)}${tenis(44, 238, 98)}
  ${linha([[240, 268], [246, 418], [150, 424]], CALCA, 54)}${tenis(140, 418, 172)}
  ${linha([[256, 258], [386, 258]], ROUPA, 92)}
  <path d="M212 214H262V300H232Z" fill="${CALCA}"/>
  ${linha([[424, 246], [452, 236]], PELE_ESCURA, 32)}
  ${cabeca(486, 226, 62)}
  ${linha([[400, 252], [500, 296], [592, 262]], PELE, 32)}
  ${linha([[400, 252], [446, 272]], '#dfe6ff', 46)}</svg>`
}

export function sala() {
  const barras = Array.from({ length: 9 }, (_, i) => `<path d="M92 ${96 + i * 38}H236" stroke="#d98a5f" stroke-width="13" stroke-linecap="round"/>`).join('')
  return `<svg viewBox="0 0 1240 520" role="img" aria-label="Sala de atendimento com espaldar, janela, maca, bola e colchonete" preserveAspectRatio="xMidYMax slice">
  <rect width="1240" height="520" fill="#ffe3d6"/><rect y="440" width="1240" height="80" fill="#f5b99d"/>
  <rect x="470" y="60" width="330" height="230" rx="12" fill="#fff"/><path d="M482 72H629V278H482ZM641 72H788V278H641Z" fill="#bcd0ff"/>
  <path d="M482 278V226C530 196 570 214 629 230V278ZM641 278V232C690 214 730 190 788 216V278Z" fill="#7f9cf5"/>
  <path d="M560 440L700 440L880 290H740Z" fill="#fff" opacity=".28"/>
  <path d="M84 60V444M244 60V444" stroke="#b9683f" stroke-width="20" stroke-linecap="round"/>${barras}
  <rect x="860" y="312" width="320" height="40" rx="18" fill="#2b50e0"/><rect x="866" y="292" width="76" height="28" rx="14" fill="#fff"/><path d="M892 352V440M1148 352V440M892 408H1148" stroke="#14205c" stroke-width="12" stroke-linecap="round"/>
  <circle cx="386" cy="372" r="82" fill="#ff6a3d"/><path d="M386 290a82 82 0 0 1 0 164a120 120 0 0 0 0-164Z" fill="#e2501f"/><path d="M336 330c10-14 24-22 38-24" stroke="#ffd9c9" stroke-width="9" stroke-linecap="round" fill="none"/>
  <rect x="540" y="452" width="270" height="20" rx="10" fill="#2b50e0"/><circle cx="540" cy="444" r="24" fill="#1b3ab0"/><circle cx="540" cy="444" r="11" fill="#7f9cf5"/>
  <path d="M1010 60V120" stroke="#14205c" stroke-width="5"/><path d="M960 168a50 50 0 0 1 100 0Z" fill="#14205c"/></svg>`
}
