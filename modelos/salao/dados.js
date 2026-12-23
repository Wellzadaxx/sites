// Dados do site. Para uma empresa real, troque os textos, preços, contato e fotos abaixo.
window.SITE = {
  tema: 'salao',
  nome: 'Salão Modelo',
  cidade: 'Santo André',
  demonstracao: true,
  whatsapp: '11948208530',
  mensagemWhatsapp: 'Olá! Vi o modelo de site para salão e quero um site assim.',
  instagram: '',
  abertura: {
    titulo: 'Cabelo, unhas e sobrancelhas no horário que cabe na sua semana',
    texto: 'Veja os serviços, quanto tempo levam e marque pelo WhatsApp.',
    botao: 'Agendar horário',
    botaoLista: 'Ver os serviços'
  },
  destaques: ['Atendimento com hora marcada', 'Produtos profissionais', 'Pix e cartão'],
  lista: {
    titulo: 'Serviços',
    texto: 'Valores de referência. O preço final de química depende do comprimento do cabelo.',
    grupos: [
      { nome: 'Cabelo', itens: [
        { nome: 'Corte feminino', duracao: '50 min', preco: 70 },
        { nome: 'Escova', duracao: '40 min', preco: 45 },
        { nome: 'Coloração', duracao: '2 h', preco: 'a partir de R$ 150' },
        { nome: 'Hidratação', duracao: '45 min', preco: 60 }
      ] },
      { nome: 'Unhas e sobrancelhas', itens: [
        { nome: 'Manicure e pedicure', duracao: '1 h 20 min', preco: 55 },
        { nome: 'Esmaltação em gel', duracao: '1 h', preco: 80 },
        { nome: 'Design de sobrancelha', duracao: '30 min', preco: 35 }
      ] }
    ],
    rodape: 'Os preços deste modelo são exemplos.'
  },
  passos: {
    titulo: 'Como agendar',
    itens: [
      ['Escolha o serviço', 'Veja a lista e quanto tempo cada um leva.'],
      ['Chame no WhatsApp', 'Diga o dia que prefere e a gente confirma o horário.'],
      ['Receba o lembrete', 'Um dia antes, você recebe a confirmação.']
    ]
  },
  endereco: 'Rua Exemplo, 321 – Centro, Santo André/SP',
  observacao: '',
  horarios: [['Terça a sexta', '9h às 20h'], ['Sábado', '8h às 18h'], ['Domingo e segunda', 'Fechado']],
  fotos: { titulo: 'O salão', galeria: [] },
  depoimentos: []
}
