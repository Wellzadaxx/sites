# Meia-Volta Fisioterapia

Site institucional de demonstração para uma clínica de fisioterapia. A clínica, o endereço e as pessoas são fictícios.

O objetivo do site é um só: fazer o visitante marcar uma avaliação pelo WhatsApp. Cada tratamento abre a conversa com a mensagem certa já escrita.

## O que tem aqui

- 7 páginas em HTML, CSS e JavaScript puros, sem dependências.
- Título e descrição próprios em cada página.
- Aviso de aberto ou fechado, calculado no horário de São Paulo.
- Formulário que monta a mensagem do WhatsApp. Nada é guardado no site.
- Ilustrações em SVG feitas por código, com um controle que move o braço da figura.
- Funciona pelo teclado, respeita a preferência por menos movimento e tem link para pular o menu.

## Como alterar

1. Troque textos, telefone, horários e tratamentos em `src/dados.mjs`.
2. Nesta pasta, rode `node gerar.mjs`. Ele reescreve as páginas `.html`, o `estilo.css` e o `site.js` daqui, então não edite esses arquivos direto.
3. Para ver no computador: `python3 -m http.server`.

Cores e letras ficam em `src/estilo.css`, e os desenhos em `src/desenhos.mjs`.

## Antes de usar com uma clínica real

- Coloque `demonstracao: false` em `src/dados.mjs`. Isso tira a faixa do topo e libera o site para o Google.
- Troque os nomes e desenhos da equipe por pessoas e fotos reais, com autorização.
- Peça a um fisioterapeuta da clínica para revisar os textos sobre saúde.
- Confira as regras de publicidade do COFFITO e do CREFITO da região, inclusive o que é obrigatório mostrar.

## Letras

Familjen Grotesk e Figtree, ambas sob a licença SIL Open Font License.
