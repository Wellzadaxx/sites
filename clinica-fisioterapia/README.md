# Meia-Volta Fisioterapia

Site institucional de demonstração para uma clínica de fisioterapia. A clínica, o endereço e as pessoas são fictícios.

O objetivo do site é um só: fazer o visitante marcar uma avaliação pelo WhatsApp. Cada tratamento abre a conversa com a mensagem certa já escrita.

No ar em https://wellzadaxx.github.io/sites/clinica-fisioterapia/

## O que tem aqui

- 7 páginas em HTML, CSS e JavaScript puros, sem dependências.
- Título e descrição próprios em cada página.
- Aviso de aberto ou fechado, calculado no horário de São Paulo.
- Formulário que monta a mensagem do WhatsApp. Nada é guardado no site.
- Caminho ilustrado da primeira visita, cartões por objetivo e carrossel do espaço.
- Ilustrações em SVG feitas por código, com um controle que move o braço da figura.
- Funciona pelo teclado, respeita a preferência por menos movimento e tem link para pular o menu.

## Como alterar

1. Troque textos, telefone, horários e tratamentos em `src/dados.mjs`.
2. Nesta pasta, rode `node gerar.mjs`. Ele reescreve as páginas `.html`, o `estilo.css` e o `site.js` daqui, então não edite esses arquivos direto.
3. Para ver no computador: `python3 -m http.server`.

Cores e letras ficam em `src/estilo.css`, e os desenhos em `src/desenhos.mjs`.

## Antes de usar com uma clínica real

- Coloque `demonstracao: false` em `src/dados.mjs`. Isso tira a faixa do topo e libera o site para o Google.
- Troque a equipe e todas as fotos por pessoas e ambientes reais da clínica, com autorização por escrito.
- Peça a um fisioterapeuta da clínica para revisar os textos sobre saúde.
- Confira as regras de publicidade do COFFITO e do CREFITO da região, inclusive o que é obrigatório mostrar.

## Fotos

Fotos gratuitas do Unsplash, liberadas para uso comercial pela [licença do site](https://unsplash.com/license) e recortadas para esta página. São ilustrativas: as pessoas não são da clínica nem a recomendam. Em `fotos/`, para trocar uma foto, use o mesmo nome de arquivo. Sem o arquivo, a página mostra um desenho.

- `abertura` e `final`: Age Cymru
- `carta` e `ombro`: Sincerely Media
- `colo`: Isaac Quesada
- `dormir`: Vitaly Gariev
- `correr`: Emma Simpson
- `trabalhar`: Dane Wetton
- `coluna`: Annie Spratt
- `joelho`: yury kirillov
- `sala`: Ahmet Kurt
- `equipamentos`: Caroline Badran
- `maca`: Nightingale Home nurse
- `turma`: eran design

## Letras

Familjen Grotesk e Figtree, ambas sob a licença SIL Open Font License.
