// Ilustrações da abertura de cada modelo (usadas quando a demo ainda não tem foto própria).
// As cores vêm das variáveis do tema, então cada ramo fica com a sua cara.
window.ARTES = {
  doceria:
    '<svg viewBox="0 0 400 440" role="img" aria-label="Ilustração de um bolo de andares">' +
    '<circle cx="200" cy="210" r="180" style="fill:var(--apoio)"/>' +
    '<rect x="70" y="368" width="260" height="12" rx="6" style="fill:var(--tinta)"/>' +
    '<rect x="190" y="340" width="20" height="30" style="fill:var(--tinta)"/>' +
    '<rect x="100" y="250" width="200" height="92" rx="14" style="fill:var(--superficie);stroke:var(--tinta);stroke-width:4"/>' +
    '<path d="M100 270 q12 26 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V262 a14 14 0 0 0 -14 -12 H114 a14 14 0 0 0 -14 12z" style="fill:var(--destaque);stroke:var(--tinta);stroke-width:4;stroke-linejoin:round"/>' +
    '<rect x="135" y="170" width="130" height="82" rx="12" style="fill:var(--superficie);stroke:var(--tinta);stroke-width:4"/>' +
    '<path d="M135 188 q11 22 22 0 t22 0 t22 0 t22 0 t21 0 t21 0 V182 a12 12 0 0 0 -12 -12 H147 a12 12 0 0 0 -12 12z" style="fill:var(--destaque-2);stroke:var(--tinta);stroke-width:4;stroke-linejoin:round"/>' +
    '<circle cx="200" cy="150" r="20" style="fill:var(--destaque);stroke:var(--tinta);stroke-width:4"/>' +
    '<path d="M200 130 q6 -18 20 -22" style="fill:none;stroke:var(--tinta);stroke-width:4;stroke-linecap:round"/>' +
    '<g style="fill:var(--tinta)"><rect x="130" y="300" width="14" height="5" rx="2.5" transform="rotate(-25 137 302)"/><rect x="180" y="318" width="14" height="5" rx="2.5" transform="rotate(30 187 320)"/><rect x="236" y="296" width="14" height="5" rx="2.5" transform="rotate(-10 243 298)"/><rect x="262" y="322" width="14" height="5" rx="2.5" transform="rotate(40 269 324)"/><rect x="170" y="215" width="12" height="5" rx="2.5" transform="rotate(20 176 217)"/><rect x="222" y="226" width="12" height="5" rx="2.5" transform="rotate(-30 228 228)"/></g>' +
    '</svg>',
  'pet-shop':
    '<svg viewBox="0 0 400 440" role="img" aria-label="Ilustração de uma pata, um osso e bolhas de banho">' +
    '<rect x="30" y="40" width="340" height="360" rx="170" style="fill:var(--apoio)"/>' +
    '<g style="fill:var(--tinta)"><ellipse cx="200" cy="262" rx="78" ry="66"/><ellipse cx="118" cy="178" rx="30" ry="40" transform="rotate(-18 118 178)"/><ellipse cx="172" cy="136" rx="30" ry="42" transform="rotate(-6 172 136)"/><ellipse cx="232" cy="136" rx="30" ry="42" transform="rotate(6 232 136)"/><ellipse cx="284" cy="178" rx="30" ry="40" transform="rotate(18 284 178)"/></g>' +
    '<g transform="rotate(-24 250 360)" style="fill:var(--destaque);stroke:var(--tinta);stroke-width:4"><rect x="190" y="346" width="120" height="26" rx="13"/><circle cx="190" cy="346" r="17"/><circle cx="190" cy="372" r="17"/><circle cx="310" cy="346" r="17"/><circle cx="310" cy="372" r="17"/></g>' +
    '<g style="fill:var(--superficie);stroke:var(--tinta);stroke-width:4"><circle cx="70" cy="96" r="22"/><circle cx="104" cy="58" r="13"/><circle cx="332" cy="84" r="18"/><circle cx="350" cy="300" r="12"/></g>' +
    '</svg>',
  oficina:
    '<svg viewBox="0 0 400 440" role="img" aria-label="Ilustração de uma engrenagem e uma chave inglesa">' +
    '<defs><pattern id="listras" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="28" style="fill:var(--destaque)"/><rect x="14" width="14" height="28" style="fill:var(--tinta)"/></pattern></defs>' +
    '<rect x="20" y="370" width="360" height="34" style="fill:url(#listras)"/>' +
    '<g transform="translate(180 190)"><g style="fill:var(--tinta)">' +
    '<circle r="104"/>' +
    '<rect x="-22" y="-140" width="44" height="52" rx="6"/><rect x="-22" y="88" width="44" height="52" rx="6"/><rect x="-140" y="-22" width="52" height="44" rx="6"/><rect x="88" y="-22" width="52" height="44" rx="6"/>' +
    '<g transform="rotate(45)"><rect x="-22" y="-140" width="44" height="52" rx="6"/><rect x="-22" y="88" width="44" height="52" rx="6"/><rect x="-140" y="-22" width="52" height="44" rx="6"/><rect x="88" y="-22" width="52" height="44" rx="6"/></g>' +
    '</g><circle r="44" style="fill:var(--fundo)"/></g>' +
    '<g transform="rotate(-38 260 250)"><rect x="236" y="150" width="40" height="220" rx="12" style="fill:var(--destaque);stroke:var(--tinta);stroke-width:5"/><path d="M216 112 a60 60 0 1 0 104 0 l-22 22 h-24 l-22 -22 z" transform="translate(0 -10)" style="fill:var(--destaque);stroke:var(--tinta);stroke-width:5;stroke-linejoin:round"/></g>' +
    '</svg>',
  salao:
    '<svg viewBox="0 0 400 480" role="img" aria-label="Ilustração de uma tesoura e um pente dentro de um arco">' +
    '<path d="M40 470 V200 a160 160 0 0 1 320 0 V470 z" style="fill:var(--apoio)"/>' +
    '<path d="M70 470 V206 a130 130 0 0 1 260 0 V470" style="fill:none;stroke:var(--destaque);stroke-width:2"/>' +
    '<g transform="rotate(-30 200 260)" style="fill:none;stroke:var(--tinta);stroke-width:6;stroke-linecap:round">' +
    '<path d="M200 260 L200 110"/><path d="M200 260 L168 112"/>' +
    '<circle cx="182" cy="320" r="32"/><circle cx="236" cy="306" r="32"/><path d="M200 260 L190 290"/><path d="M200 260 L222 282"/></g>' +
    '<g transform="rotate(18 270 330)"><rect x="210" y="300" width="130" height="22" rx="6" style="fill:var(--destaque)"/>' +
    '<g style="stroke:var(--destaque);stroke-width:5;stroke-linecap:round"><path d="M220 322v26"/><path d="M234 322v26"/><path d="M248 322v26"/><path d="M262 322v26"/><path d="M276 322v26"/><path d="M290 322v26"/><path d="M304 322v26"/><path d="M318 322v26"/><path d="M332 322v26"/></g></g>' +
    '<g style="fill:var(--destaque)"><path d="M110 150 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z"/><path d="M300 120 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z"/></g>' +
    '</svg>'
}
