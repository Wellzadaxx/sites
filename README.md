# Sites de exemplo

Modelos de site por ramo e as demonstrações feitas para cada empresa abordada. Tudo é HTML, CSS e JavaScript puros, publicado pelo GitHub Pages.

- Página inicial: `https://wellzadaxx.github.io/sites/`
- Modelos: `https://wellzadaxx.github.io/sites/modelos/<ramo>/`
- Demos: `https://wellzadaxx.github.io/sites/demos/<empresa>/`

As páginas pedem para não aparecer no Google (`noindex` e `robots.txt`), porque as demos usam a marca de empresas que ainda não são clientes.

## Projetos do portfólio

Sites e sistemas completos, cada um em sua pasta e com README próprio. Não usam a pasta `_base` nem entram no `catalogo.json`.

| Pasta | Projeto |
| --- | --- |
| `clinica-fisioterapia` | Site institucional de uma clínica fictícia |

## Modelos

| Pasta | Ramo | A cara do modelo |
| --- | --- | --- |
| `doceria` | Doceria | Framboesa e pistache, cardápio com pontilhado de vitrine |
| `pet-shop` | Pet shop | Teal e amarelo, tabela de banho e tosa por porte |
| `oficina` | Oficina mecânica | Concreto e amarelo de sinalização, serviços como ordem de serviço |
| `salao` | Salão de beleza | Vinho e rosé, lista de serviços com duração, arcos |

Os modelos usam o seu WhatsApp: quem clicar num modelo publicado no portfólio fala com você.

## Como criar a demo de uma empresa

1. Rode, na pasta do repositório:

   ```
   node criar-demo.mjs doceria doce-sabor "Doce Sabor" 11999998888
   ```

   (modelo, pasta do link, nome da empresa e WhatsApp dela)

2. Abra `demos/doce-sabor/dados.js` e troque:
   - `abertura`: título, texto e botão;
   - `destaques`: três vantagens curtas;
   - `lista`: grupos e itens com preço (número vira R$; texto, como "a partir de R$ 40", aparece como está);
   - `endereco`, `observacao`, `horarios`, `instagram`;
   - `fotos`: coloque as imagens em `demos/doce-sabor/fotos/` e preencha `abertura` e `galeria` (ex.: `{ src: 'fotos/vitrine.jpg', alt: 'Vitrine de doces' }`).
3. Veja no computador: `python3 -m http.server` na pasta e abra `http://localhost:8000/demos/doce-sabor/`.
4. Envie para o GitHub (commit e push). Em um ou dois minutos o link funciona.
5. No Diário de Missões, cole o link no campo **Link da demo** do projeto.

## Cuidados

- **Depoimentos** só com frases reais, enviadas pelo cliente. Os modelos vêm sem nenhum.
- **Fotos** da própria empresa (com permissão), suas ou de bancos gratuitos (Unsplash, Pexels).
- **Faixa de demonstração:** `demonstracao: true` mostra no topo que é uma demonstração. Quando a empresa fechar e o site for dela, troque para `false`.
- **Portfólio:** para mostrar uma demo de quem não é cliente, use o modelo (nome fictício), não a demo com a marca real.

## Estrutura

```
_base/site.js       monta a página a partir do dados.js (igual para todos)
_base/base.css      estrutura, responsivo e acessibilidade
_base/temas/*.css   cores, letras e o detalhe de cada ramo
_base/artes.js      ilustrações da abertura (quando não há foto)
modelos/<ramo>/     index.html + dados.js de cada modelo
demos/<empresa>/    cópias dos modelos com os dados de cada empresa
criar-demo.mjs      cria uma demo nova e adiciona na página inicial
```
