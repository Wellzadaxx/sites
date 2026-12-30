{
  // Aberto ou fechado agora, sempre no horário de São Paulo
  const horarios = {"1":[7,20],"2":[7,20],"3":[7,20],"4":[7,20],"5":[7,20],"6":[8,12]}
  const partes = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(p => [p.type, p.value]))
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(partes.weekday), hora = Number(partes.hour)
  const nomes = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
  let texto = ''
  const hoje = horarios[dia]
  if (hoje && hora >= hoje[0] && hora < hoje[1]) texto = `Aberto agora, até as ${hoje[1]}h`
  else for (let i = hoje && hora < hoje[0] ? 0 : 1; i <= 7 && !texto; i++) {
    const d = (dia + i) % 7
    if (horarios[d]) texto = `Fechado agora. Abre ${i === 0 ? 'hoje' : i === 1 ? 'amanhã' : nomes[d]} às ${horarios[d][0]}h`
  }
  document.querySelectorAll('[data-estado]').forEach(e => { e.textContent = texto; e.classList.toggle('aberto', texto.startsWith('Aberto')) })

  // Figura da abertura: o controle levanta o braço e a faixa acompanha
  const figura = document.getElementById('figura'), graus = document.getElementById('graus')
  if (figura && graus) {
    const x = 238, y = 232, pe = [292, 634], leitura = document.getElementById('leitura')
    const ponto = (r, g) => [x + r * Math.sin(g * Math.PI / 180), y + r * Math.cos(g * Math.PI / 180)]
    const parte = c => figura.querySelector('.' + c)
    const mover = () => {
      const g = Number(graus.value), m = ponto(184, g), s = ponto(62, g)
      parte('braco').setAttribute('d', `M${x} ${y}L${m[0]} ${m[1]}`)
      parte('manga').setAttribute('d', `M${x} ${y}L${s[0]} ${s[1]}`)
      parte('faixa').setAttribute('d', `M${m[0]} ${m[1]}Q${(m[0] + pe[0]) / 2 + 26} ${(m[1] + pe[1]) / 2} ${pe[0]} ${pe[1]}`)
      parte('mao').setAttribute('cx', m[0]); parte('mao').setAttribute('cy', m[1])
      leitura.textContent = `${g}°`
      graus.setAttribute('aria-valuetext', `${g} graus`)
    }
    graus.closest('.controle').hidden = false
    graus.addEventListener('input', mover)
    mover()
  }

  // Carrossel: rola com o dedo, com as setas do teclado ou com os botões
  document.querySelectorAll('[data-carrossel]').forEach(c => {
    const lista = c.querySelector('ul'), [antes, depois] = c.querySelectorAll('button')
    const andar = s => lista.scrollBy({ left: s * (lista.firstElementChild.offsetWidth + 20), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    const ver = () => { antes.disabled = lista.scrollLeft < 8; depois.disabled = lista.scrollLeft + lista.clientWidth > lista.scrollWidth - 8 }
    c.querySelector('.setas').hidden = false
    antes.onclick = () => andar(-1); depois.onclick = () => andar(1)
    lista.addEventListener('scroll', ver, { passive: true }); addEventListener('resize', ver); ver()
  })

  // O botão flutuante some quando já existe outro botão de agendar na tela
  const flutua = document.querySelector('.flutua')
  if (flutua) {
    const vistos = new Set(), olho = new IntersectionObserver(l => { l.forEach(e => vistos[e.isIntersecting ? 'add' : 'delete'](e.target)); flutua.classList.toggle('fora', vistos.size > 0) })
    document.querySelectorAll('main .botao, .rodape').forEach(b => olho.observe(b))
  }

  // Formulário: monta a mensagem e abre o WhatsApp
  const f = document.getElementById('pedido')
  if (f) {
    const nome = f.elements.nome, erro = document.getElementById('erro-nome')
    const validar = () => {
      const vazio = !nome.value.trim()
      erro.hidden = !vazio
      nome.setAttribute('aria-invalid', String(vazio))
      return !vazio
    }
    nome.addEventListener('input', () => { if (!erro.hidden) validar() })
    f.addEventListener('submit', ev => {
      ev.preventDefault()
      if (!validar()) return nome.focus()
      const regiao = f.elements.regiao.value
      const assunto = regiao === 'Ainda não sei' ? 'Ainda não sei qual tratamento preciso' : `Quero tratar: ${regiao}`
      const msg = `${f.dataset.aviso}Meu nome é ${nome.value.trim()}. ${assunto}. Melhor período: ${f.elements.periodo.value.toLowerCase()}.`
      const aviso = f.querySelector('.pronto'), a = aviso.querySelector('a')
      a.href = `https://wa.me/${f.dataset.zap}?text=${encodeURIComponent(msg)}`
      aviso.hidden = false
      a.click()
    })
  }
}
