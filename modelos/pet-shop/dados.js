// Dados do site. Para uma empresa real, troque os textos, preços, contato e fotos abaixo.
window.SITE = {
  tema: 'pet-shop',
  nome: 'Pet Shop Modelo',
  cidade: 'Santo André',
  demonstracao: true,
  whatsapp: '11948208530',
  mensagemWhatsapp: 'Olá! Vi o modelo de site para pet shop e quero um site assim.',
  instagram: '',
  abertura: {
    titulo: 'Banho e tosa com hora marcada, sem fila',
    texto: 'Veja o preço pelo porte do seu pet e agende pelo WhatsApp. Buscamos e levamos no bairro.',
    botao: 'Agendar pelo WhatsApp',
    botaoLista: 'Ver os preços'
  },
  destaques: ['Leva e traz no bairro', 'Produtos hipoalergênicos', 'Fotos do pet no WhatsApp'],
  lista: {
    titulo: 'Banho e tosa',
    menu: 'Preços',
    texto: 'Preço por porte. Pelagem muito embaraçada pode ter acréscimo, sempre combinado antes.',
    grupos: [
      { nome: 'Cães', rotulo: 'Serviço', colunas: ['Pequeno', 'Médio', 'Grande'], itens: [
        { nome: 'Banho', descricao: 'Com secagem, corte de unhas e limpeza de ouvidos', precos: { Pequeno: 45, Médio: 60, Grande: 85 } },
        { nome: 'Banho e tosa higiênica', precos: { Pequeno: 55, Médio: 70, Grande: 95 } },
        { nome: 'Banho e tosa completa', descricao: 'Na máquina ou na tesoura', precos: { Pequeno: 75, Médio: 95, Grande: 130 } }
      ] },
      { nome: 'Gatos', rotulo: 'Serviço', colunas: ['Pelo curto', 'Pelo longo'], itens: [
        { nome: 'Banho', precos: { 'Pelo curto': 70, 'Pelo longo': 90 } },
        { nome: 'Tosa', precos: { 'Pelo curto': 80, 'Pelo longo': 110 } }
      ] },
      { nome: 'Extras', itens: [
        { nome: 'Hidratação', preco: 20 },
        { nome: 'Leva e traz', descricao: 'Até 3 km', preco: 15 }
      ] }
    ],
    rodape: 'Os preços deste modelo são exemplos.'
  },
  passos: {
    titulo: 'Como agendar',
    menu: 'Como agendar',
    itens: [
      ['Mande uma mensagem', 'Diga o nome, o porte e o serviço que o pet precisa.'],
      ['Escolha o horário', 'A gente responde com os horários livres da semana.'],
      ['Receba as fotos', 'Durante o banho você recebe fotos e o aviso para buscar.']
    ]
  },
  endereco: 'Rua Exemplo, 456 – Vila Assunção, Santo André/SP',
  observacao: 'Estacionamento em frente.',
  horarios: [['Segunda a sexta', '8h às 18h'], ['Sábado', '8h às 14h'], ['Domingo', 'Fechado']],
  fotos: { titulo: 'Fotos', galeria: [] },
  depoimentos: []
}
