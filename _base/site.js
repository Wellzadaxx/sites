// Monta o site a partir de window.SITE (o arquivo dados.js de cada demo).
// Para criar uma demo nova, só o dados.js muda: este arquivo é o mesmo para todas.
(function () {
  var S = window.SITE
  if (!S) return
  var app = document.getElementById('app')
  var raiz = document.documentElement
  raiz.dataset.tema = S.tema
  // o tema (cores, letras, detalhes do ramo) vem de um CSS próprio; a página aparece quando ele chega
  var base = document.currentScript.src.replace(/site\.js.*$/, '')
  var css = document.createElement('link')
  css.rel = 'stylesheet'
  css.href = base + 'temas/' + S.tema + '.css'
  var mostrar = function () { raiz.classList.remove('carregando') }
  css.onload = mostrar
  css.onerror = mostrar
  setTimeout(mostrar, 2000)
  document.head.appendChild(css)
  document.title = S.nome + (S.cidade ? ' em ' + S.cidade : '')

  function el(tag, attrs, filhos) {
    var e = document.createElement(tag)
    for (var k in attrs || {}) {
      if (attrs[k] == null || attrs[k] === false) continue
      if (k === 'texto') e.textContent = attrs[k]
      else if (k === 'classe') e.className = attrs[k]
      else e.setAttribute(k, attrs[k])
    }
    ;(filhos || []).forEach(function (f) {
      if (f) e.appendChild(typeof f === 'string' ? document.createTextNode(f) : f)
    })
    return e
  }
  // SVG fixo dos arquivos de arte (conteúdo nosso, não vem de dados do cliente)
  function svg(codigo) {
    var d = document.createElement('div')
    d.innerHTML = codigo
    return d.firstElementChild
  }

  var digitos = String(S.whatsapp || '').replace(/\D/g, '')
  if (digitos.length >= 10 && digitos.length <= 11) digitos = '55' + digitos
  function linkWhats(msg) {
    return 'https://wa.me/' + digitos + '?text=' + encodeURIComponent(msg || S.mensagemWhatsapp || 'Olá! Vi o site e gostaria de mais informações.')
  }
  var iconeWhats = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1 2.7 11.5 11.5 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.2-.2-.2-.5-.4Z"/></svg>'
  function botaoWhats(texto, classe, msg) {
    var a = el('a', { classe: classe, href: linkWhats(msg), target: '_blank', rel: 'noopener' })
    a.appendChild(svg(iconeWhats))
    a.appendChild(el('span', { texto: texto }))
    return a
  }

  function preco(v) {
    if (v == null || v === '') return ''
    if (typeof v === 'string') return v
    return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  // ---------- Faixa de demonstração (some quando o site é do cliente) ----------
  if (S.demonstracao) {
    var faixa = el('p', { classe: 'faixa-demo' }, [
      'Demonstração criada por ',
      el('a', { href: 'https://wellzadaxx.github.io/PORTIFOLIO/', target: '_blank', rel: 'noopener', texto: 'Wellington.dev' }),
      ' para mostrar como o site pode ficar.'
    ])
    app.appendChild(faixa)
  }

  // ---------- Topo ----------
  var nav = el('nav', { classe: 'topo-nav', 'aria-label': 'Seções' }, [
    el('a', { href: '#lista', texto: S.lista.menu || S.lista.titulo }),
    el('a', { href: '#como', texto: S.passos.menu || 'Como funciona' }),
    el('a', { href: '#onde', texto: 'Onde estamos' })
  ])
  app.appendChild(
    el('header', { classe: 'topo' }, [
      el('div', { classe: 'largura topo-linha' }, [el('a', { classe: 'marca', href: '#inicio', texto: S.nome }), nav, botaoWhats('WhatsApp', 'botao botao-topo')])
    ])
  )

  var main = el('main', { id: 'conteudo' })
  app.appendChild(main)

  // ---------- Abertura ----------
  var arteDoTema = window.ARTES && window.ARTES[S.tema]
  var arte = S.fotos && S.fotos.abertura ? el('img', { src: S.fotos.abertura, alt: S.fotos.aberturaAlt || '', classe: 'abertura-foto' }) : arteDoTema ? svg(arteDoTema) : null
  main.appendChild(
    el('section', { classe: 'abertura', id: 'inicio' }, [
      el('div', { classe: 'largura abertura-grade' }, [
        el('div', { classe: 'abertura-texto' }, [
          el('h1', { texto: S.abertura.titulo }),
          el('p', { classe: 'abertura-sub', texto: S.abertura.texto }),
          el('div', { classe: 'acoes' }, [botaoWhats(S.abertura.botao, 'botao botao-principal'), el('a', { classe: 'botao botao-secundario', href: '#lista', texto: S.abertura.botaoLista || 'Ver ' + S.lista.titulo.toLowerCase() })]),
          S.destaques && S.destaques.length ? el('ul', { classe: 'destaques' }, S.destaques.map(function (d) { return el('li', { texto: d }) })) : null
        ]),
        arte ? el('div', { classe: 'abertura-arte', 'aria-hidden': S.fotos && S.fotos.abertura ? null : 'true' }, [arte]) : null
      ])
    ])
  )

  // ---------- Lista (cardápio, serviços, tabela de preços) ----------
  var listaSec = el('section', { classe: 'secao lista', id: 'lista', 'aria-labelledby': 'lista-titulo' })
  var listaWrap = el('div', { classe: 'largura' }, [el('h2', { id: 'lista-titulo', texto: S.lista.titulo }), S.lista.texto ? el('p', { classe: 'secao-intro', texto: S.lista.texto }) : null])
  S.lista.grupos.forEach(function (g) {
    var bloco = el('div', { classe: 'grupo' }, [el('h3', { texto: g.nome }), g.nota ? el('p', { classe: 'grupo-nota', texto: g.nota }) : null])
    if (g.colunas) {
      // tabela: um preço por coluna (ex.: porte do pet)
      var cab = el('tr', {}, [el('th', { scope: 'col', texto: g.rotulo || 'Serviço' })].concat(g.colunas.map(function (c) { return el('th', { scope: 'col', texto: c }) })))
      var corpo = el('tbody', {}, g.itens.map(function (it) {
        return el('tr', {}, [el('th', { scope: 'row' }, [el('span', { classe: 'item-nome', texto: it.nome }), it.descricao ? el('span', { classe: 'item-desc', texto: it.descricao }) : null])].concat(
          g.colunas.map(function (c) { return el('td', { 'data-coluna': c, texto: preco(it.precos && it.precos[c]) || '–' }) })
        ))
      }))
      bloco.appendChild(el('div', { classe: 'tabela-rolagem' }, [el('table', { classe: 'tabela' }, [el('thead', {}, [cab]), corpo])]))
    } else {
      bloco.appendChild(
        el('ul', { classe: 'itens' }, g.itens.map(function (it) {
          return el('li', { classe: 'item' }, [
            el('span', { classe: 'item-linha' }, [el('span', { classe: 'item-nome', texto: it.nome }), el('span', { classe: 'item-guia', 'aria-hidden': 'true' }), el('span', { classe: 'item-preco', texto: preco(it.preco) })]),
            it.descricao || it.duracao ? el('span', { classe: 'item-desc', texto: [it.descricao, it.duracao].filter(Boolean).join('. ') }) : null
          ])
        }))
      )
    }
    listaWrap.appendChild(bloco)
  })
  if (S.lista.rodape) listaWrap.appendChild(el('p', { classe: 'lista-rodape', texto: S.lista.rodape }))
  listaSec.appendChild(listaWrap)
  main.appendChild(listaSec)

  // ---------- Como funciona (é uma sequência de verdade: numerada) ----------
  main.appendChild(
    el('section', { classe: 'secao passos', id: 'como', 'aria-labelledby': 'como-titulo' }, [
      el('div', { classe: 'largura' }, [
        el('h2', { id: 'como-titulo', texto: S.passos.titulo }),
        el('ol', { classe: 'passos-lista' }, S.passos.itens.map(function (p) { return el('li', {}, [el('strong', { texto: p[0] }), el('span', { texto: p[1] })]) }))
      ])
    ])
  )

  // ---------- Fotos (só aparece quando a demo tem fotos) ----------
  if (S.fotos && S.fotos.galeria && S.fotos.galeria.length) {
    main.appendChild(
      el('section', { classe: 'secao galeria', 'aria-labelledby': 'galeria-titulo' }, [
        el('div', { classe: 'largura' }, [
          el('h2', { id: 'galeria-titulo', texto: S.fotos.titulo || 'Fotos' }),
          el('ul', { classe: 'galeria-grade' }, S.fotos.galeria.map(function (f) { return el('li', {}, [el('img', { src: f.src, alt: f.alt || '', loading: 'lazy' })]) }))
        ])
      ])
    )
  }

  // ---------- Depoimentos (só os reais, enviados pelo cliente) ----------
  if (S.depoimentos && S.depoimentos.length) {
    main.appendChild(
      el('section', { classe: 'secao depoimentos', 'aria-labelledby': 'dep-titulo' }, [
        el('div', { classe: 'largura' }, [
          el('h2', { id: 'dep-titulo', texto: 'Quem já é cliente' }),
          el('div', { classe: 'depoimentos-grade' }, S.depoimentos.map(function (d) { return el('blockquote', {}, [el('p', { texto: d.texto }), el('cite', { texto: d.autor })]) }))
        ])
      ])
    )
  }

  // ---------- Onde estamos ----------
  var mapa = S.endereco ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(S.nome + ' ' + S.endereco) : null
  var insta = S.instagram ? 'https://instagram.com/' + String(S.instagram).replace(/^@/, '') : null
  main.appendChild(
    el('section', { classe: 'secao onde', id: 'onde', 'aria-labelledby': 'onde-titulo' }, [
      el('div', { classe: 'largura onde-grade' }, [
        el('div', {}, [
          el('h2', { id: 'onde-titulo', texto: 'Onde estamos' }),
          S.endereco ? el('p', { classe: 'onde-endereco', texto: S.endereco }) : null,
          S.observacao ? el('p', { classe: 'onde-obs', texto: S.observacao }) : null,
          el('div', { classe: 'acoes' }, [
            botaoWhats('Chamar no WhatsApp', 'botao botao-principal'),
            mapa ? el('a', { classe: 'botao botao-secundario', href: mapa, target: '_blank', rel: 'noopener', texto: 'Abrir no mapa' }) : null,
            insta ? el('a', { classe: 'botao botao-secundario', href: insta, target: '_blank', rel: 'noopener', texto: 'Instagram' }) : null
          ])
        ]),
        S.horarios && S.horarios.length
          ? el('div', { classe: 'horarios' }, [
              el('h3', { texto: 'Horário' }),
              el('dl', {}, S.horarios.reduce(function (acc, h) { acc.push(el('dt', { texto: h[0] }), el('dd', { texto: h[1] })); return acc }, []))
            ])
          : null
      ])
    ])
  )

  app.appendChild(
    el('footer', { classe: 'rodape' }, [
      el('div', { classe: 'largura rodape-linha' }, [
        el('span', { texto: '© ' + new Date().getFullYear() + ' ' + S.nome }),
        el('span', {}, ['Site feito por ', el('a', { href: 'https://wellzadaxx.github.io/PORTIFOLIO/', target: '_blank', rel: 'noopener', texto: 'Wellington.dev' })])
      ])
    ])
  )
  app.appendChild(botaoWhats('Falar no WhatsApp', 'whats-flutuante'))
})()
