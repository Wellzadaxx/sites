// Tudo o que muda de uma clínica para outra fica aqui.
export const clinica = {
  nome: 'Meia-Volta',
  sobrenome: 'Fisioterapia',
  demonstracao: true,
  whatsapp: '5511948208530',
  endereco: 'Rua Exemplo, 180, Vila Assunção',
  cidade: 'Santo André, SP',
  referencia: 'Entrada térrea, sem degraus, com vaga em frente.',
  // 0 = domingo. Hora de abrir e de fechar.
  horarios: { 1: [7, 20], 2: [7, 20], 3: [7, 20], 4: [7, 20], 5: [7, 20], 6: [8, 12] },
  textoHorarios: [['Segunda a sexta', '7h às 20h'], ['Sábado', '8h às 12h'], ['Domingo', 'Fechado']]
}

export const paginas = [
  {
    arquivo: 'coluna.html', nome: 'Coluna', desenho: 'coluna', cor: 'pessego',
    chamada: 'Dor nas costas, no pescoço ou que desce para a perna.',
    titulo: 'Fisioterapia para dor na coluna',
    descricao: 'Tratamento para dor lombar, cervical e ciática com avaliação individual, exercícios e orientação para o dia a dia.',
    abertura: 'Dor nas costas costuma melhorar com movimento bem escolhido. A avaliação mostra quais movimentos ajudam no seu caso e por onde começar.',
    mensagem: 'Quero marcar uma avaliação de coluna.',
    sinais: ['Dor ao ficar muito tempo na mesma posição', 'Pescoço travado ou dor que sobe para a cabeça', 'Dor ou formigamento que desce pela perna ou pelo braço', 'Medo de abaixar ou de carregar peso'],
    etapas: [['Aliviar', 'Posições de descanso, movimentos leves e terapia manual quando fizer sentido.'], ['Fortalecer', 'Exercícios para tronco e quadril, com carga que aumenta aos poucos.'], ['Voltar à rotina', 'Treino do que você precisa fazer: sentar, abaixar, carregar, correr.']],
    alerta: 'Perda de força na perna, dormência entre as pernas, dificuldade para urinar, febre ou dor depois de uma queda forte.'
  },
  {
    arquivo: 'joelho.html', nome: 'Joelho', desenho: 'joelho', cor: 'ceu',
    chamada: 'Dor na escada, no agachamento, na corrida ou depois de cirurgia.',
    titulo: 'Fisioterapia para dor no joelho',
    descricao: 'Tratamento para dor no joelho, lesões de menisco e ligamento e recuperação depois de cirurgia, com metas claras.',
    abertura: 'O joelho sente o que acontece no quadril, no tornozelo e no treino. Por isso avaliamos a perna inteira antes de escolher os exercícios.',
    mensagem: 'Quero marcar uma avaliação de joelho.',
    sinais: ['Dor para subir ou descer escada', 'Joelho que incha depois do esforço', 'Sensação de falseio ao mudar de direção', 'Recuperação de cirurgia de ligamento ou menisco'],
    etapas: [['Recuperar o movimento', 'Esticar e dobrar o joelho com conforto e controlar o inchaço.'], ['Ganhar força', 'Coxa, quadril e panturrilha, comparando um lado com o outro.'], ['Testar', 'Agachar, saltar e correr de novo, conforme o seu objetivo.']],
    alerta: 'Joelho muito inchado logo depois de uma torção, impossibilidade de apoiar o pé, febre ou panturrilha quente e dolorida.'
  },
  {
    arquivo: 'ombro.html', nome: 'Ombro', desenho: 'ombro', cor: 'azul',
    chamada: 'Dor para levantar o braço, vestir a camisa ou dormir de lado.',
    titulo: 'Fisioterapia para dor no ombro',
    descricao: 'Tratamento para dor no ombro, tendinite, ombro rígido e recuperação de cirurgia, com ganho gradual de movimento e força.',
    abertura: 'O ombro é a articulação que mais se move no corpo. O tratamento devolve primeiro o movimento sem dor e depois a força para usá-lo.',
    mensagem: 'Quero marcar uma avaliação de ombro.',
    sinais: ['Dor ao levantar o braço ou alcançar as costas', 'Dificuldade para dormir sobre o lado dolorido', 'Ombro que foi ficando rígido', 'Dor no arremesso, na natação ou na musculação'],
    etapas: [['Mover sem medo', 'Exercícios assistidos e ajustes na rotina e no sono.'], ['Fortalecer', 'Faixa elástica e pesos para o ombro e a escápula.'], ['Usar de novo', 'Movimentos acima da cabeça, no trabalho ou no esporte.']],
    alerta: 'Dor no ombro junto com aperto no peito ou falta de ar, deformidade depois de uma queda ou perda súbita de força no braço.'
  }
]

export const outros = [
  ['Depois de cirurgia', 'Reabilitação combinada com a orientação do seu cirurgião.', 'Quero saber sobre fisioterapia depois de cirurgia.'],
  ['Lesão no esporte', 'Entorse, estiramento e volta gradual ao treino.', 'Quero marcar uma avaliação de lesão no esporte.'],
  ['Equilíbrio e quedas', 'Força e segurança para caminhar, para pessoas idosas.', 'Quero saber sobre fisioterapia para equilíbrio.'],
  ['Pilates clínico', 'Turmas de até 3 pessoas, com avaliação antes de começar.', 'Quero saber sobre as turmas de pilates.'],
  ['Atendimento em casa', 'Para quem não consegue se deslocar até a clínica.', 'Quero saber sobre o atendimento em casa.']
]

export const equipe = [
  ['Helena', 'Coluna e dor persistente', 'Atende de segunda a quinta. Gosta de explicar o porquê de cada exercício.', '#ff6a3d', 'Fora daqui, cuida de uma horta que já tomou a varanda.'],
  ['Caio', 'Joelho, quadril e esporte', 'Atende de terça a sábado. Cuida da volta à corrida e ao futebol.', '#2b50e0', 'Fora daqui, joga de goleiro e já precisou de fisioterapia.'],
  ['Marta', 'Ombro e pós-operatório', 'Atende de segunda a sexta. Conversa com o seu cirurgião quando é preciso.', '#14205c', 'Fora daqui, dança forró toda sexta.']
]

export const duvidas = [
  ['Preciso de pedido médico?', 'Para a avaliação, não. Se você usa convênio ou quer pedir reembolso, confirme com o plano o que ele exige.'],
  ['Quanto tempo dura cada sessão?', 'A avaliação dura cerca de 1 hora e as sessões, 50 minutos. O atendimento é individual.'],
  ['Quantas sessões vou precisar?', 'Depende do caso. Você sai da avaliação com uma estimativa e a data em que vamos rever o plano.'],
  ['Atende convênio?', 'O atendimento é particular, com recibo para você pedir reembolso ao seu plano.']
]

// Fotos de banco de imagens. O arquivo fica em fotos/. Sem o arquivo, a página usa um desenho no lugar.
export const fotos = {
  abertura: 'Senhora sorrindo de mãos dadas com a profissional que a ajuda a se levantar',
  carta: 'Fisioterapeuta orientando uma paciente em um exercício com pesos',
  final: 'Duas senhoras sorrindo, de mãos dadas',
  colo: 'Avô carregando a neta no colo',
  dormir: 'Mulher dormindo tranquila em uma cama clara',
  correr: 'Mulher de tênis em um caminho de terra ao amanhecer',
  trabalhar: 'Mulher alongando o corpo com os braços estendidos',
  coluna: 'Mãos de um profissional orientando o quadril durante um exercício no colchonete',
  joelho: 'Fisioterapeuta examinando o joelho de um paciente deitado',
  ombro: 'Fisioterapeuta apoiando o ombro de uma paciente'
}

export const objetivos = [
  ['colo', 'Pegar no colo', 'O neto, a sacola, o cachorro. Sem pensar duas vezes antes de abaixar.', 'coluna.html', 'Cuidar da coluna'],
  ['dormir', 'Dormir a noite inteira', 'Virar para qualquer lado sem acordar com o ombro reclamando.', 'ombro.html', 'Cuidar do ombro'],
  ['correr', 'Correr de novo', 'Do primeiro trote no quarteirão até a prova que ficou para depois.', 'joelho.html', 'Cuidar do joelho'],
  ['trabalhar', 'Mexer o corpo sem medo', 'Alongar, dançar, subir a escada de casa. No seu tempo e com força.', 'tratamentos.html', 'Ver os tratamentos']
]

export const caminho = [
  ['Mande uma mensagem', 'Conte o que está sentindo, do seu jeito. Não precisa saber o nome do problema.', ''],
  ['Escolha o horário', 'Você recebe as opções livres e marca a que cabe na sua semana.', ''],
  ['A gente escuta', 'Quando começou, o que piora e do que você sente falta.', '20 min'],
  ['Testamos juntos', 'Medimos movimento e força dos dois lados e explicamos cada número.', '25 min'],
  ['Você sai com um plano', 'Primeiros exercícios, a meta combinada e a data da revisão.', '15 min']
]

export const ambientes = [
  ['sala', 'Sala de movimento', 'Onde acontece a maior parte das sessões.'],
  ['equipamentos', 'Parede de equipamentos', 'Tudo à mão, para mudar o exercício na hora.'],
  ['maca', 'Sala reservada', 'Para conversar e ser examinado com privacidade.'],
  ['turma', 'Espaço das turmas', 'Pilates para até 3 pessoas por horário.']
]
