// Gera as páginas desta pasta a partir de src/. Rode daqui: node gerar.mjs
import { writeFileSync, mkdirSync, copyFileSync, existsSync, readFileSync } from 'node:fs'
import { clinica as c, paginas, outros, equipe, duvidas, fotos, objetivos, caminho, ambientes } from './src/dados.mjs'
import * as d from './src/desenhos.mjs'

const saida = process.argv[2] || '.'
mkdirSync(saida, { recursive: true })
const aviso = c.demonstracao ? 'Olá! Vi o site de demonstração da clínica. ' : 'Olá! Vi o site da clínica. '
const zap = m => `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(aviso + m)}`
const botao = (texto, msg, classe = '') => `<a class="botao ${classe}" href="${zap(msg)}" target="_blank" rel="noopener">${balao}${texto}</a>`
const balao = '<svg class="balao" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>'
const AGENDAR = 'Quero marcar uma avaliação.'
const menu = [['tratamentos.html', 'Tratamentos'], ['equipe.html', 'Equipe e espaço'], ['contato.html', 'Contato']]
const marca = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 27a15 15 0 0 1 30 0" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><circle cx="20" cy="27" r="5" fill="#ff6a3d"/></svg>`

function pagina(arquivo, titulo, descricao, corpo) {
  const ativo = paginas.some(p => p.arquivo === arquivo) ? 'tratamentos.html' : arquivo
  writeFileSync(`${saida}/${arquivo}`, `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>${titulo}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${descricao}">
${c.demonstracao ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${descricao}">
<meta property="og:locale" content="pt_BR">
<meta name="theme-color" content="#a8452a">
<link rel="icon" href="icone.svg" type="image/svg+xml">
<link rel="preload" href="fontes/familjen.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<a class="pular" href="#conteudo">Ir para o conteúdo</a>
${c.demonstracao ? '<p class="demo">Site de demonstração. A clínica e a equipe são fictícias, e as fotos são ilustrativas.</p>' : ''}
<header class="topo faixa">
  <a class="marca" href="index.html">${marca}<span>${c.nome} <small>${c.sobrenome}</small></span></a>
  <nav aria-label="Principal">${menu.map(([h, t]) => `<a href="${h}"${h === ativo ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  ${botao('Agendar', AGENDAR, 'escuro')}
</header>
<main id="conteudo">${corpo}</main>
<footer class="rodape faixa">
  <div><a class="marca" href="index.html">${marca}<span>${c.nome} <small>${c.sobrenome}</small></span></a>
  <p>${c.endereco}<br>${c.cidade}</p></div>
  <div><h2>Tratamentos</h2>${paginas.map(p => `<a href="${p.arquivo}">${p.nome}</a>`).join('')}<a href="tratamentos.html">Ver todos</a></div>
  <div><h2>Horários</h2>${c.textoHorarios.map(([a, b]) => `<p>${a}: <span>${b}</span></p>`).join('')}</div>
  <p class="credito">Projeto de demonstração criado por <a href="https://wellzadaxx.github.io/PORTIFOLIO/">Wellington Cavalcante</a>.</p>
</footer>
${arquivo === 'contato.html' ? '' : botao('Agendar', AGENDAR, 'flutua')}
<script src="site.js" defer></script>
</body>
</html>
`)
}

const chamadaFinal = (titulo, texto, msg) => `<section class="final faixa">${foto('final', fotos.final, d.cenas[4])}<div><h2>${titulo}</h2><p>${texto}</p>${botao('Agendar pelo WhatsApp', msg)}</div></section>`
// Lê largura e altura do WebP para a página não pular enquanto a foto carrega
const medida = f => { const b = readFileSync(f), t = b.toString('latin1', 12, 16); return t === 'VP8X' ? [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1] : [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383] }
const foto = (nome, alt, reserva, cedo) => {
  const f = `fotos/${nome}.webp`
  if (!existsSync(f)) return `<div class="foto desenhada">${reserva}</div>`
  const [w, h] = medida(f)
  return `<img class="foto" src="${f}" alt="${alt}" width="${w}" height="${h}" ${cedo ? 'fetchpriority="high"' : 'loading="lazy"'}>`
}
const onda = cor => `<svg class="onda" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90V38C240 96 520 92 780 48S1270-14 1440 26V90Z" fill="${cor}"/></svg>`
const carrossel = `<div class="carrossel" data-carrossel><div class="setas" hidden><button type="button" aria-label="Ambiente anterior">←</button><button type="button" aria-label="Próximo ambiente">→</button></div><ul tabindex="0" aria-label="Ambientes da clínica">${ambientes.map(([f, n, t], i) => `<li>${foto(f, n, i ? d.cenas[[0, 3, 2, 4][i]] : d.sala())}<h3>${n}</h3><p>${t}</p></li>`).join('')}</ul></div>`
const cartoes = `<div class="cartoes">${paginas.map(p => `<a class="cartao ${p.cor}" href="${p.arquivo}"><div class="desenho">${d[p.desenho]({ cor: p.cor === 'azul' ? '#fff' : '#14205c', textos: false })}</div><h3>${p.nome}</h3><p>${p.chamada}</p></a>`).join('')}</div>`

pagina('index.html', 'Meia-Volta Fisioterapia em Santo André', 'Clínica de fisioterapia em Santo André. Avaliação individual e tratamento para coluna, joelho e ombro. Agende pelo WhatsApp.', `
<section class="abertura faixa">
  <div class="texto">
    <h1>Volte a fazer o movimento que a dor tirou de você</h1>
    <p>Fisioterapia individual em Santo André, com tempo para escutar, explicar e caminhar ao seu lado.</p>
    <p class="acoes">${botao('Agendar avaliação', AGENDAR)}<a class="ligacao" href="#primeira">Como é a primeira visita</a></p>
    <p class="estado" data-estado></p>
  </div>
  ${foto('abertura', fotos.abertura, d.cenas[3], true)}
  ${onda('#fff')}
</section>
<section class="faixa objetivos"><h2>O que você quer voltar a fazer?</h2><p class="intro">O tratamento começa por essa resposta. O exercício vem depois.</p>
<div class="metas">${objetivos.map(([f, n, t, h, l], i) => `<a class="meta" href="${h}">${foto(f, fotos[f], d.cenas[[4, 0, 4, 3][i]])}<span class="legenda"><strong>${n}</strong><span>${t}</span><b>${l}</b></span></a>`).join('')}</div></section>
<section class="faixa carta">${foto('carta', fotos.carta, d.cenas[2])}
<div><h2>Por que Meia-Volta?</h2>
<p>Dar meia-volta é virar o corpo para olhar quem chamou. Parece pouco, até o dia em que você não consegue.</p>
<p>Quase ninguém chega aqui pedindo mais graus de rotação. As pessoas querem amarrar o tênis, dirigir sem dor, voltar para o time de domingo. É dessas coisas que a gente cuida.</p>
<p class="assina">Helena, Caio e Marta<span>Fisioterapeutas da Meia-Volta</span></p><p><a class="ligacao" href="equipe.html">Conhecer a equipe</a></p></div></section>
<section class="caminho" id="primeira">${onda('#ffe3d6')}<div class="faixa"><h2>Da primeira mensagem ao seu plano</h2><p class="intro">A primeira visita dura cerca de 1 hora, só com você.</p>
<div class="trilha"><svg class="larga" viewBox="0 0 1200 560" preserveAspectRatio="none" aria-hidden="true"><path d="M120 150C240 60 250 330 360 290S480 60 600 130S730 360 840 290S970 50 1080 130"/></svg><svg class="estreita" viewBox="0 0 300 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M75 90C75 220 225 180 225 300S75 380 75 500S225 580 225 700S75 780 75 910"/></svg>
<ol>${caminho.map(([n, t, m], i) => `<li>${d.cenas[i]}<div><h3><i>${i + 1}</i>${n}</h3><p>${t}</p>${m ? `<b>${m}</b>` : ''}</div></li>`).join('')}</ol></div>
<p class="levar"><strong>Leve com você:</strong> roupa confortável, exames recentes e a lista dos remédios que toma.</p></div></section>
<section class="faixa"><h2>Onde dói?</h2><p class="intro">Escolha a região para ver como é o tratamento.</p>${cartoes}
<p class="mais"><a class="ligacao" href="tratamentos.html">Ver todos os tratamentos</a></p></section>
<section class="medida faixa"><div class="texto"><h2>Você acompanha cada grau de volta</h2><p>Medimos o seu movimento na avaliação e repetimos a medida nas revisões. Assim você vê o que mudou, sem depender de impressão.</p>
<div class="controle" hidden><label for="graus">Arraste para levantar o braço <output id="leitura" for="graus">120°</output></label><input id="graus" type="range" min="20" max="168" value="120"></div></div>
<div class="figura">${d.ombro({ id: 'figura' })}</div></section>
<section class="faixa lugar"><h2>Entre, a casa é sua</h2><p class="intro">Entrada térrea, sem degraus, e uma pessoa por vez com cada fisioterapeuta.</p>${carrossel}</section>
<section class="faixa duvidas"><h2>Dúvidas comuns</h2><div>${duvidas.map(([p, r]) => `<details><summary>${p}</summary><p>${r}</p></details>`).join('')}</div></section>
${chamadaFinal('Vamos dar o primeiro passo?', 'Conte em uma frase o que está sentindo. A equipe responde com os horários livres.', AGENDAR)}`)

pagina('tratamentos.html', 'Tratamentos de fisioterapia | Meia-Volta', 'Fisioterapia para coluna, joelho, ombro, pós-operatório, esporte, equilíbrio e pilates clínico em Santo André.', `
<section class="faixa simples"><h1>Tratamentos</h1><p class="intro">Todos começam pela mesma avaliação individual. Se você não souber qual escolher, marque a avaliação e a equipe orienta.</p>${cartoes}</section>
<section class="faixa claro"><h2>Também cuidamos de</h2><ul class="lista">${outros.map(([n, t, m]) => `<li><h3>${n}</h3><p>${t}</p><a class="ligacao" href="${zap(m)}" target="_blank" rel="noopener" aria-label="Perguntar no WhatsApp sobre ${n.toLowerCase()}">Perguntar no WhatsApp</a></li>`).join('')}</ul></section>
${chamadaFinal('Não sabe por onde começar?', 'Descreva o que sente e em que momento do dia aparece. A equipe indica o próximo passo.', 'Não sei qual tratamento escolher. Podem me orientar?')}`)

for (const p of paginas) pagina(p.arquivo, `${p.titulo} | Meia-Volta, Santo André`, p.descricao, `
<section class="tratamento faixa ${p.cor}"><div class="texto"><p class="volta"><a href="tratamentos.html">Tratamentos</a></p><h1>${p.titulo}</h1><p>${p.abertura}</p>${botao(`Agendar avaliação de ${p.nome.toLowerCase()}`, p.mensagem)}</div><div class="figura">${d[p.desenho](p.cor === 'azul' ? {} : { cor: '#14205c' })}</div></section>
<section class="faixa duas"><div><h2>Quando procurar</h2><ul class="sinais">${p.sinais.map(s => `<li>${s}</li>`).join('')}</ul></div>${foto(p.desenho, fotos[p.desenho], d.cenas[3])}
<aside class="alerta"><h2>Procure um médico antes</h2><p>${p.alerta}</p><p>Em emergência, ligue 192 (SAMU).</p></aside></section>
<section class="faixa claro"><h2>Como o tratamento avança</h2><ol class="subida">${p.etapas.map(([n, t]) => `<li><h3>${n}</h3><p>${t}</p></li>`).join('')}</ol><p class="nota">O ritmo muda de pessoa para pessoa. Revemos o plano com você em datas combinadas.</p></section>
<section class="faixa outras"><h2>Outras regiões</h2><p>${paginas.filter(o => o !== p).map(o => `<a class="ligacao" href="${o.arquivo}">${o.nome}</a>`).join('')}</p></section>
${chamadaFinal(`Marque sua avaliação de ${p.nome.toLowerCase()}`, 'A mensagem já vai escrita. É só enviar e escolher o horário.', p.mensagem)}`)

const retrato = (cor, i) => `<svg viewBox="0 0 300 260" aria-hidden="true"><rect width="300" height="260" fill="${['#ffe3d6', '#dce5ff', '#ffe3d6'][i]}"/><path d="M40 260C44 190 90 168 150 168S256 190 260 260Z" fill="${cor}"/><path d="M128 140h44v36a22 22 0 0 1-44 0Z" fill="${['#74402b', '#c98a68', '#5a3222'][i]}"/><ellipse cx="150" cy="104" rx="44" ry="50" fill="${['#8a4b32', '#e0a583', '#6d3d29'][i]}"/>${[
  '<path d="M104 118C92 40 134 34 160 44C200 44 206 84 197 120C190 92 176 78 150 76C126 80 112 92 104 118Z" fill="#1b1330"/><circle cx="150" cy="38" r="24" fill="#1b1330"/>',
  '<path d="M106 100C98 50 130 42 158 46C190 46 202 70 194 100C188 82 176 74 150 74S112 82 106 100Z" fill="#5b2f17"/><path d="M110 120C114 164 186 164 190 120C184 138 172 142 150 142S116 138 110 120Z" fill="#5b2f17"/>',
  '<path d="M150 40C96 40 92 90 96 160C108 168 114 150 110 112C122 82 178 82 190 112C186 150 192 168 204 160C208 90 204 40 150 40Z" fill="#b9b4c6"/>'][i]}<path d="M126 108q8-8 16 0M158 108q8-8 16 0M134 126q16 ${i === 1 ? 9 : 16} 32 0" fill="none" stroke="${i === 1 ? '#5b2f17' : '#fff'}" stroke-width="4.5" stroke-linecap="round"/></svg>`
pagina('equipe.html', 'Equipe e espaço | Meia-Volta Fisioterapia', 'Conheça os fisioterapeutas e a sala de atendimento da Meia-Volta, em Santo André.', `
<section class="faixa simples"><h1>Quem cuida de você</h1><p class="intro">O mesmo fisioterapeuta acompanha você da avaliação até a alta.</p>
<ul class="equipe">${equipe.map(([n, a, t, cor, fora], i) => `<li>${retrato(cor, i)}<h2>${n}</h2><p><strong>${a}</strong></p><p>${t}</p><p class="fora">${fora}</p></li>`).join('')}</ul></section>
<section class="espaco"><div class="faixa"><h2>Uma sala ampla, uma pessoa por vez com cada fisioterapeuta</h2>${carrossel}</div>
<ul class="faixa itens"><li><strong>Acesso fácil</strong> Entrada térrea, sem degraus, e banheiro adaptado.</li><li><strong>Área de exercício</strong> Espaldar, faixas, pesos e colchonetes.</li><li><strong>Sala reservada</strong> Para conversar e ser examinado com privacidade.</li></ul></section>
${chamadaFinal('Venha conhecer', 'Marque uma avaliação ou pergunte o que quiser antes.', AGENDAR)}`)

pagina('contato.html', 'Contato e horários | Meia-Volta Fisioterapia', 'Endereço, horários e agendamento da Meia-Volta Fisioterapia em Santo André. Fale pelo WhatsApp.', `
<section class="faixa contato"><div><h1>Fale com a clínica</h1><p class="estado" data-estado></p>
<h2>Onde fica</h2><p>${c.endereco}<br>${c.cidade}<br>${c.referencia}</p><p><a class="ligacao" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent('Vila Assunção, Santo André, SP')}" target="_blank" rel="noopener">Abrir o bairro no Google Maps</a></p>
<h2>Horários</h2><dl>${c.textoHorarios.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
<form id="pedido" novalidate data-zap="${c.whatsapp}" data-aviso="${aviso}"><h2>Peça um horário</h2><p>Preencha e a mensagem abre pronta no WhatsApp. Nada fica guardado neste site.</p>
<label for="nome">Seu nome</label><input id="nome" name="nome" autocomplete="name" required aria-describedby="erro-nome"><p class="erro" id="erro-nome" hidden>Escreva seu nome para a equipe saber com quem fala.</p>
<label for="regiao">O que você quer tratar</label><select id="regiao" name="regiao">${[...paginas.map(p => p.nome), ...outros.map(o => o[0]), 'Ainda não sei'].map(o => `<option>${o}</option>`).join('')}</select>
<fieldset><legend>Melhor período</legend>${['Manhã', 'Tarde', 'Noite'].map((p, i) => `<label for="p${i}"><input type="radio" id="p${i}" name="periodo" value="${p}"${i ? '' : ' checked'}>${p}</label>`).join('')}</fieldset>
<button class="botao" type="submit">Abrir no WhatsApp</button><p class="pronto" role="status" hidden>Mensagem pronta. <a href="${zap(AGENDAR)}" target="_blank" rel="noopener">Abrir o WhatsApp</a> se ele não abriu sozinho.</p>
<noscript><p>Para agendar, <a href="${zap(AGENDAR)}">fale direto pelo WhatsApp</a>.</p></noscript></form></section>`)

writeFileSync(`${saida}/icone.svg`, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="9" fill="#2b50e0"/><path d="M9 26a11 11 0 0 1 22 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="26" r="4" fill="#ff6a3d"/></svg>')
copyFileSync('src/estilo.css', `${saida}/estilo.css`)
writeFileSync(`${saida}/site.js`, readFileSync('src/site.js', 'utf8').replace('/*HORARIOS*/{}', JSON.stringify(c.horarios)))
console.log('Páginas geradas em', saida)
