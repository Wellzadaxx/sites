// Dados do site. Para uma empresa real, troque os textos, preços, contato e fotos abaixo.
window.SITE = {
  tema: 'oficina',
  nome: 'Oficina Modelo',
  cidade: 'Santo André',
  demonstracao: true,
  whatsapp: '11948208530',
  mensagemWhatsapp: 'Olá! Vi o modelo de site para oficina e quero um site assim.',
  instagram: '',
  abertura: {
    titulo: 'Seu carro revisado sem surpresa no orçamento',
    texto: 'Diagnóstico explicado antes de qualquer serviço. Mande o modelo do carro e o problema pelo WhatsApp.',
    botao: 'Pedir orçamento',
    botaoLista: 'Ver os serviços'
  },
  destaques: ['Orçamento antes do serviço', 'Peças com nota fiscal', 'Garantia de 90 dias'],
  lista: {
    titulo: 'Serviços',
    texto: 'Valores de mão de obra para carros de passeio. Peças orçadas à parte.',
    grupos: [
      { nome: 'Manutenção', itens: [
        { nome: 'Troca de óleo e filtro', descricao: 'Mão de obra', preco: 'a partir de R$ 40' },
        { nome: 'Revisão completa', descricao: 'Checklist de 30 itens', preco: 'a partir de R$ 180' },
        { nome: 'Alinhamento e balanceamento', preco: 'a partir de R$ 90' }
      ] },
      { nome: 'Reparos', itens: [
        { nome: 'Freios', descricao: 'Pastilhas, discos e fluido', preco: 'sob orçamento' },
        { nome: 'Suspensão', descricao: 'Amortecedores, buchas e pivôs', preco: 'sob orçamento' },
        { nome: 'Diagnóstico com scanner', preco: 'R$ 80' }
      ] }
    ],
    rodape: 'Os valores deste modelo são exemplos.'
  },
  passos: {
    titulo: 'Como funciona',
    itens: [
      ['Conte o problema', 'Mande modelo, ano e o que está acontecendo com o carro.'],
      ['Receba o orçamento', 'Depois do diagnóstico, você aprova peça por peça.'],
      ['Retire o carro', 'Avisamos pelo WhatsApp quando estiver pronto, com as peças trocadas.']
    ]
  },
  endereco: 'Avenida Exemplo, 789 – Jardim, Santo André/SP',
  observacao: 'Atendemos com hora marcada para revisões.',
  horarios: [['Segunda a sexta', '8h às 18h'], ['Sábado', '8h às 12h'], ['Domingo', 'Fechado']],
  fotos: { titulo: 'A oficina', galeria: [] },
  depoimentos: []
}
