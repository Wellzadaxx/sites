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

// Cenas do caminho até a primeira consulta. Cada figura cabe em 300 x 300.
const TONS = { helena: ['#8a4b32', '#74402b', '#1b1330'], caio: ['#e0a583', '#c98a68', '#5b2f17'], marta: ['#6d3d29', '#5a3222', '#b9b4c6'] }
const rosto = (x, y, quem, vira = 1) => {
  const [pele, sombra, cabelo] = TONS[quem]
  const penteado = {
    helena: `<circle cx="-15" cy="-12" r="9" fill="${cabelo}"/><path d="M-18-2C-21-17-8-24 4-22C14-21 18-13 17-7C8-7-2-10-4-10C-5-2-9 3-13 3Z" fill="${cabelo}"/>`,
    caio: `<path d="M-18 0C-22-20-6-25 5-22C15-20 18-12 16-7C6-6-2-9-7-9C-8-3-11 1-14 2Z" fill="${cabelo}"/><path d="M-8 10C-4 21 12 21 16 8C10 11 0 11-8 10Z" fill="${cabelo}"/>`,
    marta: `<path d="M-14 24C-24 8-22-23 3-23C15-22 18-13 16-8C6-7-1-9-6-9C-5 4-4 16-3 24Z" fill="${cabelo}"/>`
  }[quem]
  return `<g transform="translate(${x} ${y}) scale(${vira} 1)"><ellipse rx="17" ry="20" fill="${pele}"/>${penteado}<circle cx="-7" cy="3" r="3.4" fill="${sombra}"/></g>`
}
const corpo = (ombro, quadril, cor) => linha([ombro, quadril], cor, 42)
const sapato = (x, y, vira = 1) => `<path transform="translate(${x} ${y}) scale(${vira} 1)" d="M-10 6V-5C-9-9-2-9 1-7L17 0C22 2 22 6 20 6Z" fill="#fff"/>`
const piso = '<ellipse cx="150" cy="284" rx="130" ry="9" fill="#14205c" opacity=".13"/>'
const cena = (alt, dentro) => `<svg viewBox="0 0 300 300" role="img" aria-label="${alt}">${piso}${dentro}</svg>`
const pele = q => TONS[q][0]

export const cenas = [
  cena('Mulher sentada escrevendo uma mensagem no celular', `
    <path d="M58 216H150V196Q150 184 138 184H70Q58 184 58 196Z" fill="#2b50e0"/><path d="M66 130Q66 112 84 112H92V216H66Z" fill="#1b3ab0"/><path d="M72 216V280M140 216V280" stroke="#14205c" stroke-width="9" stroke-linecap="round"/>
    ${linha([[112, 186], [172, 188], [172, 266]], '#14205c', 24)}${sapato(172, 276)}
    ${corpo([112, 116], [112, 176], '#fff')}${rosto(120, 68, 'marta')}
    ${linha([[114, 118], [134, 156], [168, 136]], pele('marta'), 14)}<rect x="164" y="112" width="16" height="30" rx="4" fill="#14205c" transform="rotate(14 172 127)"/>
    <path d="M190 34H268Q280 34 280 46V82Q280 94 268 94H214L196 110V94H190Q178 94 178 82V46Q178 34 190 34Z" fill="#fff"/><path d="M194 56H262M194 73H240" stroke="#ff6a3d" stroke-width="7" stroke-linecap="round"/>`),
  cena('Homem marcando um dia em um calendário grande', `
    <rect x="118" y="44" width="160" height="150" rx="14" fill="#fff"/><path d="M118 82V58Q118 44 132 44H264Q278 44 278 58V82Z" fill="#ff6a3d"/><path d="M150 34V56M246 34V56" stroke="#14205c" stroke-width="8" stroke-linecap="round"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${134 + (i % 4) * 34}" y="${96 + (i >> 2) * 31}" width="25" height="22" rx="6" fill="${i === 5 ? '#2b50e0' : '#ffe3d6'}"/>`).join('')}
    <path d="M174 138l5 5 9-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    ${linha([[74, 196], [66, 266]], '#0d1642', 24)}${linha([[86, 196], [96, 266]], '#14205c', 24)}${sapato(66, 276)}${sapato(97, 276)}
    ${corpo([80, 124], [80, 190], '#7f9cf5')}${rosto(86, 76, 'caio')}${linha([[84, 126], [124, 150], [158, 140]], pele('caio'), 14)}`),
  cena('Fisioterapeuta e paciente sentadas conversando frente a frente', `
    <rect x="30" y="198" width="76" height="16" rx="8" fill="#14205c"/><path d="M42 212V280M94 212V280" stroke="#14205c" stroke-width="8" stroke-linecap="round"/>
    <rect x="194" y="198" width="76" height="16" rx="8" fill="#14205c"/><path d="M206 212V280M258 212V280" stroke="#14205c" stroke-width="8" stroke-linecap="round"/>
    ${linha([[70, 188], [122, 190], [122, 266]], '#2b50e0', 24)}${sapato(122, 276)}${corpo([68, 120], [70, 180], '#fff')}${rosto(76, 72, 'marta')}${linha([[70, 122], [84, 164], [118, 174]], pele('marta'), 14)}
    ${linha([[230, 188], [180, 190], [180, 266]], '#14205c', 24)}${sapato(180, 276, -1)}${corpo([232, 120], [230, 180], '#ff6a3d')}${rosto(224, 72, 'helena', -1)}${linha([[230, 122], [206, 152], [176, 128]], pele('helena'), 14)}
    <path d="M122 40H166Q176 40 176 50V68Q176 78 166 78H140L126 90V78H122Q112 78 112 68V50Q112 40 122 40Z" fill="#fff"/><path d="M127 59h.1M144 59h.1M161 59h.1" stroke="#ff6a3d" stroke-width="9" stroke-linecap="round"/>`),
  cena('Fisioterapeuta apoiando o braço levantado de uma paciente', `
    ${regua(112, 126, 104, 30, 150, '#14205c', false)}
    ${linha([[104, 196], [94, 266]], '#0d1642', 24)}${linha([[116, 196], [122, 266]], '#2b50e0', 24)}${sapato(94, 276)}${sapato(122, 276)}${corpo([110, 124], [110, 190], '#fff')}${rosto(116, 74, 'marta')}
    ${linha([[232, 198], [240, 266]], '#0d1642', 24)}${linha([[222, 198], [214, 266]], '#14205c', 24)}${sapato(240, 276, -1)}${sapato(214, 276, -1)}${corpo([230, 118], [228, 190], '#ff6a3d')}${rosto(222, 68, 'helena', -1)}
    ${linha([[112, 126], [186, 96]], pele('marta'), 15)}${linha([[228, 120], [204, 146], [168, 112]], pele('helena'), 14)}`),
  cena('Paciente saindo a passos largos com o plano na mão, acenando', `
    ${linha([[146, 194], [112, 226], [84, 264]], '#0d1642', 25)}${linha([[156, 194], [186, 228], [194, 266]], '#2b50e0', 25)}${sapato(84, 274)}${sapato(196, 276)}
    ${linha([[148, 122], [116, 152], [96, 134]], '#5a3222', 14)}<rect x="66" y="102" width="38" height="48" rx="5" fill="#fff" transform="rotate(-10 85 126)"/><path d="M75 118l20-3M77 129l20-3M79 140l12-2" stroke="#ff6a3d" stroke-width="4" stroke-linecap="round"/>
    ${corpo([152, 122], [150, 188], '#ff6a3d')}${rosto(160, 72, 'marta')}${linha([[156, 122], [196, 108], [214, 62]], pele('marta'), 14)}<circle cx="216" cy="56" r="10" fill="${pele('marta')}"/>
    <path d="M236 40q8 10 4 24M250 30q13 18 6 42" fill="none" stroke="#ff6a3d" stroke-width="5" stroke-linecap="round"/>`)
]
