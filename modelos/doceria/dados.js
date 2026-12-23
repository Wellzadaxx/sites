// Dados do site. Para uma empresa real, troque os textos, preços, contato e fotos abaixo.
window.SITE = {
  tema: 'doceria',
  nome: 'Doceria Modelo',
  cidade: 'Santo André',
  demonstracao: true,
  whatsapp: '11948208530',
  mensagemWhatsapp: 'Olá! Vi o modelo de site para doceria e quero um site assim.',
  instagram: '',
  abertura: {
    titulo: 'Bolos e doces feitos no dia, do jeito que você encomendar',
    texto: 'Escolha no cardápio, mande uma mensagem e retire na loja ou receba em casa.',
    botao: 'Encomendar pelo WhatsApp',
    botaoLista: 'Ver o cardápio'
  },
  destaques: ['Encomendas com 2 dias de antecedência', 'Entrega no bairro', 'Pix e cartão'],
  lista: {
    titulo: 'Cardápio',
    texto: 'Preços por unidade ou por quilo. Sabores e decoração combinados pelo WhatsApp.',
    grupos: [
      { nome: 'Bolos', itens: [
        { nome: 'Bolo de pote', descricao: 'Ninho com morango, prestígio ou brigadeiro', preco: 14 },
        { nome: 'Bolo vulcão', descricao: 'Cenoura ou chocolate com calda farta', preco: 45 },
        { nome: 'Bolo de aniversário', descricao: 'Massa, recheio e decoração à escolha', preco: 'R$ 95 o kg' }
      ] },
      { nome: 'Docinhos', itens: [
        { nome: 'Brigadeiro gourmet', descricao: 'Cento', preco: 160 },
        { nome: 'Beijinho', descricao: 'Cento', preco: 150 },
        { nome: 'Caixa presente', descricao: '12 docinhos sortidos', preco: 32 }
      ] }
    ],
    rodape: 'Os preços deste modelo são exemplos.'
  },
  passos: {
    titulo: 'Como encomendar',
    menu: 'Como encomendar',
    itens: [
      ['Escolha', 'Veja o cardápio e decida sabores e tamanho.'],
      ['Chame no WhatsApp', 'Diga a data, o horário e se é retirada ou entrega.'],
      ['Confirme', 'Pague o sinal por Pix e pronto: seu pedido está na agenda.']
    ]
  },
  endereco: 'Rua Exemplo, 123 – Centro, Santo André/SP',
  observacao: 'Retirada na loja ou entrega em até 5 km.',
  horarios: [['Terça a sexta', '10h às 19h'], ['Sábado', '9h às 17h'], ['Domingo e segunda', 'Fechado']],
  fotos: { titulo: 'Fotos', galeria: [] },
  depoimentos: []
}
