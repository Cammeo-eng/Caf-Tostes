# Decisões — cardápio digital TOSTES&CO

Formato: data · assunto · decisão · quem decidiu.

- 2026-09-30 · Início do projeto · Briefing (PROMPT.md) e dados (cardapio-dados.md) lidos; perguntas iniciais (seção 13) pendentes; nenhuma tela será desenhada antes das referências serem analisadas e aprovadas · Claude
- 2026-09-30 · Materiais encontrados · 3 imagens .jfif de referência na pasta do projeto; logos e foto do cardápio físico em `../reference-assets/`; versão anterior do site em `../tostes-co/` (não será reaproveitada sem o dono confirmar) · Claude
- 2026-09-30 · Logo · Chapéu no selo circular (`reference-assets/logo-badge-circular.jpg`); nome TOSTES&CO · dono
- 2026-09-30 · Fotos dos itens · Ainda não existem; itens começam com ilustração em traço fino e as fotos entram depois pelo admin (padrão `slug-do-item.jpg`) · dono
- 2026-09-30 · Preços "(sugerido)" · Todos confirmados; valem como definitivos · dono
- 2026-09-30 · Contas Supabase/Vercel · Dono respondeu apenas "github" (a esclarecer se já tem conta no GitHub para entrar nos dois) · dono
- 2026-09-30 · Link de avaliação Google · https://g.page/r/CXD8XVyDVQdyEBM/review · dono
- 2026-09-30 · Endereço · R. Jequitibá - Eucaliptos, Fazenda Rio Grande - PR, 83823-004 · dono
- 2026-09-30 · WhatsApp dos pedidos · (41) 9 8888-3470 (wa.me/5541988883470; ficará nas configurações do admin) · dono
- 2026-09-30 · Instagram · @tostes_co · dono
- 2026-09-30 · Grão · Não citar um grão fixo. Texto: toda semana a casa serve um grão diferente de algum lugar do Brasil, então sempre há uma surpresa · dono
- 2026-09-30 · Referências · 3 imagens .jfif copiadas para `referencias/`; análise enviada ao dono, aguardando aprovação antes de qualquer tela · Claude
- 2026-09-30 · Referências · Análise das 3 imagens aprovada (lista com foto à esquerda + "+", pílulas de categoria, sacola fixa no rodapé; sem degradês, sem verde dominante, sem notas). Onde não há foto, ilustração em traço fino no mesmo quadro · dono
- 2026-09-30 · Projeto novo · Next.js + TypeScript + Tailwind na pasta `web/` (o `../tostes-co/` antigo não foi reaproveitado) · Claude
- 2026-09-30 · Textura e listras · Textura de papel e listras vinho/creme feitas com SVG (sem degradês) · Claude
- 2026-09-30 · Tela de amostra · Espresso Bar em 390 px pronta em http://localhost:3100/cardapio/espresso-bar; aguardando aprovação do dono antes de seguir · Claude
- 2026-09-30 · Amostra Espresso Bar · Dono achou "extremamente simples" e mandou 2 novas referências de página inicial completa (salvas em `referencias/home-verde-folhas-e-graos.jpg` e `referencias/home-brewhaus.jpg`); análise enviada, aguardando aprovação antes de refazer · Claude
- 2026-09-30 · Escopo da amostra · Dono aprovou a análise das refs 1 e 2 e pediu a PÁGINA INICIAL COMPLETA como amostra, com desenhos simples marcando onde cada foto vai entrar · dono
- 2026-09-30 · Cores · Paleta do briefing (verde-musgo, creme, marrom-café, vinho) + tons claros que combinem, autorizados pelo dono (sálvia #C5CDB2, café-claro #B8926F, vinho-claro #EBD5D0, creme-claro #FBF7EF) · dono
- 2026-09-30 · Combos da amostra · Os 2 combos da home são fixos e só ilustrativos (itens reais do cardapio-dados.md, desconto 10% sem arredondar); o sorteio real é a Fase 3 · Claude
- 2026-09-30 · Textos da home · "Por que a Tostes", história do chapéu e chamadas de "Enquanto você espera" são rascunho a revisar pelo dono; sem números inventados · Claude
- 2026-09-30 · Amostra da home · Página inicial completa montada em http://localhost:3100/ (hero, combos, categorias, favoritos da casa, grão da semana, por que a Tostes, história, fidelidade, enquanto você espera, avaliação Google, rodapé). Quadros tracejados com rótulo "Foto: …" marcam onde cada foto entra. Aguardando aprovação do dono · Claude
- 2026-09-30 · Nova rodada de alterações (7 blocos: destaque inicial, nível premium, navegação de app, microinterações, página do item premium, novas seções do Início, acabamento) · Dono pediu: plano por tela antes de mexer; aplicar primeiro só no Início e esperar aprovação · dono
- 2026-09-30 · Regras visuais novas (valem para todas as telas, aplicadas por etapa) · Espaçamento em múltiplos de 8 (4/8/16/24/32/48/64/96), margem lateral 20–24 px no celular, ≥64 px entre seções · Escala de texto 40/28/20/16/14/12 · Raio 8 px nos cartões, pílula em botões e selos · Fotos: 1:1 nas listas, 4:5 na página do item e nos combos · Lighthouse >90 no celular · dono
- 2026-09-30 · Título do Início · "Bem-vindo à sua (futura) cafeteria favorita." com "(futura)" menor/vinho; subtítulo "Seu refúgio de café em Fazenda Rio Grande"; substitui o título anterior do hero · dono
- 2026-09-30 · Hero do Início · Foto fixa em tela cheia da latte art (sem vídeo por ora, por causa do Lighthouse); quadro marcado até a foto chegar · dono
- 2026-09-30 · Favoritos da casa · Carrossel com 6 itens escolhidos pelo dono. Provisório até ele confirmar: Croissant frango c/ requeijão e queijo, Croissant 2 queijos gratinado, Croissant creme de avelã, Gratinado frango cremoso, Croque monsieur, Bauru gratinado · Claude (aguarda dono)
- 2026-09-30 · Combos · Cada combo é um cartão com bebida e comida lado a lado (4:5 cada), cartões empilhados no celular · dono
- 2026-09-30 · Logo para ícones · Dono não tem versão em alta resolução; usar a atual (ícones menos nítidos) · dono
- 2026-09-30 · Detalhes técnicos · Escala 40/28/20/16/14/12 + 56 px só no título do hero em desktop; "(futura)" em vinho-claro (vinho puro não tem contraste sobre a foto escura); traço de todos os ícones padronizado em 1,5 px; Darumadrop só em títulos grandes (h1, h2), marca e nomes na lista do cardápio (até a tela de categoria ser refeita) · Claude
- 2026-09-30 · Navegação · Barra inferior (Início · Cardápio · Pedido · Aprenda) global no celular; sacola do cabeçalho só aparece em desktop; /pedido e /aprenda ganham páginas provisórias (Fases 4 e 6) · Claude
- 2026-09-30 · Início v2 aplicado (só o Início; categoria/item/admin aguardam aprovação): hero em tela cheia, combos com 2 fotos 4:5 por combo, espaçamento 8 px, escala de texto, cartões 8 px, barra inferior com indicador animado, faixa da sacola, carrossel de Favoritos (6 itens provisórios), Nossa casa, Visite a gente (mapa embed + Como chegar + Avalie no Google), 404 ilustrada, manifest/PWA, favicon, ícones e imagem de compartilhamento geradas da logo de 150 px (baixa resolução) · Claude
- 2026-09-30 · Pendências de resposta do dono · (1) confirmar os 6 favoritos; (2) enviar foto do hero, do espaço e da equipe; (3) logo em alta resolução melhora ícone de app e imagem de compartilhamento; (4) confirmar endereço com número/pino do mapa, pois o endereço não traz número · Claude
- 2026-10-01 · Croissants (Salgados) · Entra "Croissant na chapa com manteiga" (R$ 12,00, 1º da lista de salgados) e "Croissant de ovos, bacon, queijo e requeijão" (R$ 17,00, selo NOVO). Este substitui "Bacon, ovos e queijo" (R$ 16,00), removido. Os dois podem entrar no sorteio dos combos · dono
- 2026-10-01 · Onde foi aplicado · `cardapio-dados.md` da raiz (fonte de verdade). Ainda não existe banco de dados nem página de Croissants no código (Fase 2), então o script de importação já nasce com os dois itens. A cópia antiga em `tostes-cardapio-digital/cardapio-dados.md` NÃO foi atualizada e está desatualizada · Claude
- 2026-10-01 · Escalas e notas de sabor dos 2 itens novos · Proposta enviada, aguardando confirmação do dono (ver mensagem) · Claude
- 2026-10-01 · Foto do espaço (1 de "as imagens do espaço") · Salva em `referencias/espaco-1.webp` (918x1194, vertical ≈ 3:4). NÃO publicada no site ainda: copo na mesa e bandeira na rua mostram a marca "Café no Ponto", e há decoração sazonal (folhas de outono) e cartazes em inglês. Aguardando o dono dizer se é o espaço atual da TOSTES&CO ou outra foto · Claude
- 2026-10-01 · Fotos do espaço 2 e 3 · Salvas em `referencias/espaco-2-balcao.webp` (balcão) e `referencias/espaco-3-salao.webp` (salão com mesas e banquetas). NÃO publicadas: o balcão mostra cardápio "DAILY GRIND", quadro "Espresso Bar & Signature Lattes", letreiro em inglês e quadro de croissant/bolo com preços; o salão tem folhas de outono e cartazes em inglês. Nenhuma foto mostra a marca TOSTES&CO. Aguardando o dono confirmar se é o espaço atual · Claude
- 2026-10-01 · Fotos do espaço · Dono confirmou que as 3 fotos são do espaço da TOSTES&CO e liberou o uso, como estão. Salão (4:5) e balcão (4:5) entraram em "Nossa casa" no Início (`web/public/fotos/`); a foto 1 (copo "Café no Ponto") ficou reservada em `referencias/espaco-1.webp`, sem uso por ora; "a equipe" segue como quadro marcado · dono
- 2026-10-01 · Foto de capa · Foto real da latte art (sem edição de IA, 952x1269) substitui o quadro do hero; guardada em `referencias/capa-latte-art.webp` e `web/public/fotos/capa.webp` · dono
- 2026-10-01 · Hero v3 · Celular: foto em 65% da altura da tela (recorte centrado na xícara) + bloco creme com título, subtítulo e botão; "(futura)" em vinho (agora sobre creme). Desktop: texto à esquerda em creme, foto na metade direita. Sem filtro nem alteração de cor; Next serve AVIF/WebP em tamanhos responsivos com carregamento prioritário · dono
- 2026-10-01 · Cabeçalho no celular · Sobre a foto, o "Aberto agora" ganhou uma pílula creme para ter contraste (texto creme sobre os copos claros não se lia) · Claude
- 2026-10-01 · Imagem de compartilhamento (Open Graph) · Recorte 1200x630 da mesma foto, centrado na xícara, com o selo da logo no canto inferior esquerdo (`web/src/app/opengraph-image.jpg`) · dono (base) / Claude (selo)
- 2026-10-03 · Git · Projeto versionado e enviado a https://github.com/Cammeo-eng/Caf-Tostes (branch main). Ficaram fora do git: referencias/ e os .jfif (imagens de terceiros), e a cópia antiga dos dados em tostes-cardapio-digital/ · dono pediu / Claude
- 2026-10-03 · MUDANÇA DE ARQUITETURA · Sem painel admin, sem Supabase, sem Vercel. Site 100% estático (Next.js `output: 'export'`) hospedado no GitHub Pages; conteúdo em arquivos do repositório; o dono pede as alterações ao Claude, que edita e publica. Nada de admin/Supabase/Vercel havia sido construído (só planejado), então não houve código a remover · dono
- 2026-10-03 · Endereço do site · https://cammeo-eng.github.io/Caf-Tostes/ (basePath `/Caf-Tostes`); repositório precisa continuar público para o Pages grátis · dono
- 2026-10-03 · Item indisponível ("disponivel: false") · Aparece esmaecido com "Esgotado hoje" e não pode ser adicionado · dono
- 2026-10-03 · Página `/combos-de-hoje` · Página aberta, só leitura, para o barista conferir os 2 combos e os preços (Loyverse); fora dos menus do site · dono
- 2026-10-03 · Ordem de trabalho · Primeiro a migração de arquitetura e a publicação do Início; depois categoria e página do item · dono
- 2026-10-03 · Imagem de compartilhamento por item · Foto recortada com o selo do chapéu, sem texto (evita baixar fonte no build) · Claude
- 2026-10-03 · Mudanças do admin que viram arquivo · "Esgotado hoje" = `disponivel` em cardapio.ts; feriados = exceções em config.ts; combo fixo = combos-fixos.ts; foto = pasta fotos-originais + script · Claude
- 2026-10-03 · Migração feita · Cardápio completo (86 itens, 12 categorias) em `web/src/data/cardapio.ts`, gerado de `cardapio-dados.md`; configurações em `config.ts`; `combos-fixos.ts` opcional; sorteio dos combos em `web/src/lib/combos.ts` com 12 testes passando (mesma data = mesmo resultado, sem repetir dos 3 dias anteriores, 10% exato, combo fixo, item esgotado fora) · Claude
- 2026-10-03 · Imagens · Originais em `fotos-originais/` (+ `foco.json` com o ponto de foco); `web/scripts/gerar-imagens.mjs` gera AVIF/WebP em 1:1, 4:5 e livre, mais a imagem de compartilhamento (1200x630 com selo), a cada dev/build; saída em `web/public/img` e `web/public/og` (fora do git) · Claude
- 2026-10-03 · Publicação · `next.config.ts` com `output: 'export'`, `basePath /Caf-Tostes`, `trailingSlash`, imagens `unoptimized`; `.nojekyll`; `404.html` gerado pelo Next; workflow `.github/workflows/pages.yml` (npm ci, npm test, npm run build, deploy no Pages) · Claude
- 2026-10-03 · Documentação · PROMPT.md atualizado (sem admin/Supabase/Vercel), COMO-USAR.md reescrito com exemplos de pedidos · Claude
- 2026-10-03 · Pendente · Ativar o GitHub Pages com fonte "GitHub Actions" (passo do dono); páginas de item (`/item/[slug]`) e imagem de compartilhamento por item aguardam a aprovação do Início; combos usam nome completo do item (grupo + nome) para waffles · Claude
- 2026-10-12 · MUDANÇA DE RUMO · Dono enviou novo PROMPT.md ("TOSTES to go", HTML/CSS/JS puros, DM Sans, menu.js/config.js) e pediu para recriar o site do zero; `data/menu.js` (99 itens, 17 categorias) e `data/config.js` passam a ser a fonte de verdade de itens e preços, no lugar de `cardapio-dados.md`. A versão Next.js em `web/` foi mantida sem alterações, só como histórico · dono
- 2026-10-12 · WhatsApp e endereço · Preenchidos em `data/config.js` com os dados confirmados em 30/09: 5541988883470 e R. Jequitibá - Eucaliptos, Fazenda Rio Grande - PR, 83823-004 · dono
- 2026-10-12 · Site novo · Criados `index.html`, `css/`, `js/`, `data/aulas.js`, `data/quiz.js` e ilustrações/logo provisórios em SVG (`assets/`). Textos das aulas e da página do chapéu são provisórios; texto do pedido favorito segue "TEXTO PROVISÓRIO" como veio no config.js · Claude
- 2026-10-13 · Publicação · Dono pediu para colocar o site novo no ar; `pages.yml` agora copia `index.html`, `css`, `js`, `data` e `assets` para `_site/` e publica no GitHub Pages (sem build), via pull request para a main · dono / Claude
- 2026-10-13 · Rodada 2 (ALTERACOES.md) · Marca passa a ser TOSTES café ("to go" removido do site; entradas antigas deste registro e o PROMPT.md histórico mantêm o texto original). Novos `menu.js` (98 itens: sem Rabanadas, Croissants Salgados/Doces, Cafés com Sabor, Cappuccino Italiano, Monte seu Cappuccino, leites sem custo, adicionais só Chantilly/Marshmallows/Chocolate) e `aulas.js` (12 aulas em 4 trilhas) substituem os anteriores · dono
- 2026-10-13 · Endereço e mapa · Rua Jequitibá, 105 — Eucaliptos, Fazenda Rio Grande, PR, com botão "Como chegar" (`CONFIG.mapa`); WhatsApp mantido · dono
- 2026-10-13 · Tamanho M recomendado · Padrão em detalhe, lista ("M · R$ 12,00"), combos, favorito e quiz; favorito (cappuccino M + gratinado de frango) passa a R$ 26,00 · dono
- 2026-10-13 · Opções no pedido · Passam a listar todas as opções escolhidas (inclusive o leite integral), na ordem em que a pessoa tocou, como no exemplo do Monte seu Cappuccino; combos não repetem as opções padrão · Claude
- 2026-10-13 · Menu: causa dos itens que não respondiam · Cardápio, Aulas, Fidelidade e Horários fechavam o painel mas a rolagem era desfeita: o navegador restaura a rolagem antiga logo depois do "voltar" do histórico. Correção: `history.scrollRestoration = "manual"`, rolagem executada 60 ms depois de fechar, e fechamento forçado se o popstate não chegar · Claude
- 2026-10-13 · Pendente · `data/quiz.js` novo (12 perguntas) não veio nos anexos; o quiz e `testeQuiz()` aguardam esse arquivo. Até lá segue o quiz de 4 perguntas, já usando o tamanho M · Claude (aguarda dono)
- 2026-10-13 · Rodada 3 (ALTERACOES-3.md) · Novo `aulas.js` (19 aulas em 5 trilhas, com `leitura` e `destaque`) substitui o anterior; textos usados sem alteração. Story passa a ser tela cheia em creme com textura de papel; toque no terço esquerdo volta e no resto avança; texto rola dentro do slide; na última aula da trilha aparece "Você terminou a trilha" com "Próxima trilha" · dono
- 2026-10-13 · Fidelidade · `CONFIG.fidelidade` vira objeto (gancho, título, texto, rodapé) e o primeiro carimbo aparece marcado como exemplo · dono
- 2026-10-13 · Card do quiz · Fundo verde musgo, título "Não sabe o que pedir?", botão "Descobrir meu café". O texto curto do card ("Responda às perguntas e a gente sugere a bebida certa para você.") é provisório, pois o prompt só pediu um "texto curto" · Claude
- 2026-10-13 · Bug de CSS achado nos testes · Uma regra apagada pela metade quebrava o `scroll-margin-top`, e o título de Aulas ficava sob o topo fixo ao navegar pelo menu. Corrigido e testado nos 4 destinos de rolagem · Claude
- 2026-10-13 · Pendente · `data/quiz.js` (12 perguntas, `QUIZ_TEXTOS`) continua sem chegar nos anexos; o quiz novo e `testeQuiz()` aguardam o arquivo · Claude (aguarda dono)
- 2026-10-13 · Rodada 5 (ALTERACOES-5.md) · Quiz refeito do zero com o novo `data/quiz.js` (12 perguntas, filtros, pesos, harmonização). `testeQuiz()` no console · dono
- 2026-10-13 · Pedido · "Retirar no balcão" vira "Levar pra viagem"; nome obrigatório (botão fica desabilitado até preencher; tocar nele leva ao campo); mensagem do WhatsApp com `*Para viagem*`/`*Mesa N*` e `Nome:` sempre presente · dono
- 2026-10-13 · Mensagem do WhatsApp · Seguindo o exemplo do prompt, as linhas Subtotal e Desconto só aparecem quando há combo com desconto; sem desconto, só o Total · Claude
- 2026-10-13 · Quiz: "Adicionar os dois" · Quando a bebida exige escolha (Monte seu Cappuccino, Soda Italiana), o acompanhamento é adicionado e o detalhe da bebida abre com tamanho e leite já escolhidos · Claude
- 2026-10-13 · Fotos de teste · 15 fotos 720×720 (14 itens do Espresso Bar e Cafés com Sabor + `favorito.jpg`, 23 a 103 KB) adicionadas em `assets/fotos/` com o id do item; itens sem foto seguem com o desenho provisório · dono
- 2026-10-13 · Fotos finais · `fotos-final.zip` traz 24 fotos de itens (720×720) em `assets/fotos/`; 7 são novas (Chai Latte, Honey Chai, Vanilla Chai Latte, Honey Matcha, Vanilla Matcha, Matcha Latte Tradicional, Vietnamita Matcha) e 4 trocaram de imagem (Café Latte, Cappuccino, Flat White, Monte seu Cappuccino). Também entraram Americano, Coado do Dia e Ristretto (fotos-teste-2) · dono
- 2026-10-13 · Imagem da aula · Novo campo `imagem` em `data/aulas.js` (foto 4:5 em `assets/aulas/`): aparece recortada em círculo na bolinha e no topo do primeiro slide do story; 3 aulas já têm foto (Plantio e colheita, A torra, Como provar um café). Se a foto falhar, volta o ícone · dono
- 2026-10-13 · Imagem de slide · Slides aceitam `imagem` (foto 4:5) no topo; tem prioridade sobre a capa da aula no primeiro slide; imagens do story têm no máximo 45% da altura da tela (`object-fit: cover`). `fotos-aulas.zip` trouxe 22 imagens em `assets/aulas/`: 17 capas (bolinha e 1º slide) e 5 de slides (Da flor à cereja, Três jeitos de colher, Quem está por trás, Prensa francesa, Descanso); `aulas.js` atualizado, textos intactos · dono
- 2026-10-13 · Correção das aulas (CORRECAO-AULAS.md) · `aulas.js` novo com o campo `foco` (object-position) em cada imagem. Bolinha refeita com classes próprias (`aula-bolinha__anel`, `__miolo`, `__img`, `__icone`): anel 76 px vinho (não vista) ou bege #DCDDC8 (vista), espaço creme de 2 px, foto redonda com `clip-path` além de `overflow: hidden`. Imagem do slide em bloco 4:5, máx. 45% da tela, `border-radius: 16px`, foto 100%×100% com `object-position` do `foco`. Não consegui reproduzir a foto quadrada no Chromium (os cantos das 17 bolinhas já saíam redondos); a causa provável é o Safari não recortar cantos arredondados de imagem dentro de lista com rolagem lateral, e o `clip-path` resolve isso · Claude
- 2026-10-13 · Rodada 3 de cardápio (ALTERACOES-3.md + rodada-3.zip) · `menu.js` novo: `espresso-bar` vira `espressos` (4) e `espressos-com-leite` (7); Pingado com escolha obrigatória Simples/Cremoso e fora da promoção; campo `servidoEm` (só Flat White e Marroquino no copo); Cappuccino Avelã P 16 · M 17 · G 18 com aviso "Contém amendoim." em etiqueta; receitas dos Caramel/Avelã/Doce de leite. 8 fotos novas (Método V60, Prensa Francesa, Pingado, Cortado, 3 Chocolates Quentes, Latte Doce de Leite). O aviso de amendoim veio dentro de `descricaoCurta` (a `descricao` é vazia), então o detalhe separa a frase "Contém …" do texto · dono / Claude
- 2026-10-13 · Versão dos arquivos · Links de CSS, JS e dados no `index.html` ganham `?v=20261013a` para evitar cache antigo no celular · dono
- 2026-10-13 · Rodada 3, versão 2 (ALTERACOES-3-1.md + rodada-3.zip) · Cappuccino Avelã: o amendoim vira opcional (grupo `amendoim`, caixa "Com amendoim moído por cima", sem custo, desmarcada; aparece no carrinho e no WhatsApp quando marcada) e a etiqueta "Contém amendoim." deixa de existir nos dados. Aulas de Matcha (novo slide "A colheita", leitura 3 min) e Chai ganharam imagens nos slides (9 fotos novas ou trocadas em `assets/aulas/`); `menu.js` e `aulas.js` substituídos. Versão dos arquivos `?v=20261013b` · dono
- 2026-10-13 · Aulas completo (`aulas-completo.zip`) · `aulas.js` e `assets/aulas/` atualizados: 10 imagens novas (Como o café chegou aqui: Iêmen, colheita antiga, trabalho e ferrovia; A florada; Natural; Lavado; Café verde; Regiões do Brasil capa) e a capa de "Como o café chegou aqui" trocada; novo slide "Quem fez essa história" (leitura 3 min). Agora 18 das 19 aulas têm capa; só "O que significa 84+" segue com ícone. Versão dos arquivos `?v=20261013c` · dono
- 2026-10-15 · Site em 3 idiomas, fase 1 (IDIOMAS.md + idiomas.zip) · `data/i18n/{pt,en,es}.js` carregados antes dos scripts; `js/i18n.js` com `T.t()` (cai no português), tradução de itens, categorias, opções, tamanhos, config e quiz. Seletor PT · ES · EN no topo (ao lado do indicador de aberto/fechado) e no menu; idioma inicial por `?lang=`, `localStorage` (`tostes-idioma`) e idioma do celular (es → espanhol, pt → português, outro → inglês); troca sem recarregar, mantendo categoria, carrinho e mesa. WhatsApp sempre em português, com "Idioma do cliente: Español/English". `i18nFaltando()` volta vazio para en e es (aulas ficam para a fase 2: títulos e textos em português; só a interface das aulas é traduzida) · dono
- 2026-10-15 · Chaves novas em `ui` (32, nos três arquivos, texto meu no mesmo tom) · comboDia, promoDescricao, quizCardTexto, quizSemResultado, cafesBebidas, comidas, categoriasAria, verDetalhes, adicionarNome, adicionadoNome, comboAdicionado, adicionadosDois, acompAdicionado, abrirMenu, fecharMenu, serveCurto, faltaEscolher, escolhaComplemento, fichaDose, fichaExtracao, fichaTemperatura, quantidade, diminuir, aumentar, comoReceber, escolhaNumeroMesa, confirmaLimpar, pedidoAberto, slideAnterior, proximoSlide, fecharAula, pedidoVazioPendencia · Claude
- 2026-10-15 · Escolhas técnicas dos idiomas · Horário do indicador: 9h (pt), 9 am (en), 9:00 (es). Os horários do rodapé vêm das frases `ui.horarioSemana/Sabado/Domingo` (antes eram geradas de `CONFIG.horarios`: se o horário mudar, atualizar essas três frases nos três idiomas). "Combo do dia" na linha do carrinho tem tradução própria (`comboDia`); a foto da página do chapéu usa `legendaChapeu` como texto alternativo. O nome e o texto do pedido favorito e a página do chapéu seguem em português, como pedido · Claude
- 2026-10-15 · Pendente · As traduções em inglês trazem "To go" (opção "Levar pra viagem") e "To go with it" (quiz, "Para acompanhar"). São frases comuns, não o nome da marca, mas a regra do projeto é que "to go" não apareça no site (será o nome de outra unidade). Mantidas como vieram; aguarda o dono decidir se troca (ex.: "Takeaway") · Claude (aguarda dono)


## Rodada "feedback dos clientes" (2026-10-16)
- Nova ordem: combos do dia e cardápio vêm primeiro; favorito, quiz e aulas depois. Combos em carrossel de cupons (~62% da largura) para o cardápio aparecer na primeira tela (390 px: cardápio a ~220 px do topo da tela de combos).
- Selo da promoção mostra só o desconto vindo de `CONFIG.promocao.desconto` (−10%) e a palavra "hoje" (`ui.hoje`); nenhum texto novo. O subtítulo longo (`promoDescricao`) fica como `aria-label` do selo.
- "Promoção do dia" ficou um pouco menor (`clamp(30px, 8vw, 38px)`), como pedido.
- Aviso de preparo: chaves `avisoPreparoTitulo` e `avisoPreparoTexto` em pt, en e es.
- Gravuras com `vector-effect: non-scaling-stroke` para o traço não afinar nos tamanhos pequenos. Chave de agrupamento: grãos (bebidas) e folha (comidas) nos títulos; prensa francesa fica disponível, ainda sem uso.
- Vapor do topo só anima com a loja aberta; com `prefers-reduced-motion` fica parado.
- Textura de papel: o grão antigo do `#app` foi trocado pelo `body::before` fixo (evita grão duplo).


## Rodada Smoothies de Primavera/Verão e Toasts (2026-10-17)
- Dados copiados do SMOOTHIES-E-TOASTS.md sem alteração (preços, nomes, textos e traduções). Smoothies: 7 itens de 500 ml; Toasts: 8 prontos + Monte seu Toast.
- Temporada: `CONFIG.temporada.ativa=false` remove a categoria sazonal e os itens dela dos dados no carregamento (`js/core.js`). Testado: abas, destaque, `previaCombos(7)`, `testeQuiz()` e `i18nFaltando()` sem smoothies.
- Selo da temporada com o texto quebrado na barra ("Primavera/" e "Verão") para caber num círculo de 60 px.
- Fotos dos 16 itens ainda não existem: placeholder do site. As fotos do destaque só aparecem quando o arquivo existe; sem nenhuma, fica `frutas.svg`.
- "a partir de R$ 10,00" usa a chave `aPartirDe`, que já existia nos 3 idiomas.
- Gravuras por categoria no "O que é?": espressos (grãos), coados (prensa), smoothies (frutas), matcha e chai (folha), autorais (moedor). As demais ficam sem gravura.

## Ícone de Primavera/Verão (2026-10-17)
- O selo redondo com texto foi trocado pelo ícone `primavera-verao-selo.svg`; `primavera-verao.svg` e `.png` ficaram na pasta como reserva (não são carregados pela página).
- O destaque virou grade de 3 colunas com o botão embaixo do texto. Sem fotos dos smoothies, a coluna das fotos não existe (a gravura `frutas.svg` deixou de ser usada no destaque).
- Em espanhol a 360 px o destaque tem ~130 px (o texto quebra em mais linhas); nas outras combinações fica entre 109 e 125 px.

## Stickers e chapéu novo (2026-10-18)
- Chapéu trocado em: favicon (`chapeu-icone`), tela de abertura, carrinho vazio, página "Por trás do chapéu", link do rodapé (`chapeu`), carimbo preenchido da fidelidade (`chapeu-icone`) e ícone das aulas "chapéu" (`aulas.js`, mesmo arquivo `chapeu.svg`). O logo ficou como estava. Não havia chapéu em SVG escrito à mão no código.
- Apagados: `graos.svg`, `moedor.svg`, `xicara-vapor.svg` (trocados pelos stickers) e `frutas.svg` (sem uso). `folha.svg` e `prensa.svg` ficam como o prompt pediu, mas hoje nenhuma tela os usa.
- Textura nos blocos escuros usa máscara creme (`.tex`); na fidelidade (verde claro) e no rodapé ficou mais leve (4,5%) para não atrapalhar a leitura. O favorito (fundo creme) não recebeu textura.
- Carimbo preenchido da fidelidade agora tem fundo vinho para o chapéu creme aparecer.
- A colher do 1º cupom fica no canto superior direito, atrás do botão "+", para nunca ficar atrás de texto ou preço.

## Moka Pistache (2026-10-18)
- Item `moka-pistache` em Cafés com Sabor, logo depois do Café Moka, com os dados do prompt e as traduções EN e ES. Sem foto: sticker da categoria (`xicaras`) até entrar `assets/fotos/moka-pistache.jpg`.

## Ajustes (2026-10-18)
- EN: "To go" virou "Takeaway" (`levarViagem`). "To go with it" (acompanhamento do quiz) fica, porque significa "combina com".
- Moka Pistache: M passou a R$ 16,00 (pedido do Fabrício); P R$ 15,00 e G R$ 17,00, mantendo a diferença de R$ 1,00.

## Fotos r5 e receita do Marroquino (2026-10-18)
- Fotos novas: `macchiato.jpg`, `marroquino.jpg`; `flat-white.jpg` substituída. Versão dos links subiu para limpar o cache.
- Marroquino sem chocolate: cacau 50%, açúcar e canela (descrição, ingredientes, etiquetas e traduções EN e ES). Nenhuma aula nem "O que é?" citava chocolate no Marroquino.

## Doçura dos smoothies (2026-10-19)
- Grupo `docura-smoothie` com os dados do prompt; "+" do card adiciona direto com "Levemente adoçado". A doçura aparece sempre no carrinho e no WhatsApp dos itens avulsos. Nos combos do dia a linha do WhatsApp só leva os nomes (como sempre), então a doçura padrão fica subentendida.

## Fotos r6 e Chocolate Quente (2026-10-19)
- 16 fotos provisórias (7 smoothies, 3 chocolates quentes, 6 cafés). Fotos antigas do Tradicional e do Meio Amargo apagadas.
- Chocolate Quente: Tradicional e Meio Amargo viraram a escolha `tipo-chocolate` dentro de Clássico, Com Marshmallow e Com Chantilly. Nenhuma referência aos ids antigos existia em quiz, combos, favorito ou aulas.
- Escolha de 2 botões reaproveita o estilo dos 3 botões da doçura dos smoothies.

## Fotos dos croissants (2026-10-19)
- 10 fotos novas dos croissants (6 salgados, 4 doces). `croissants-2-queijos-gratinado` e `croissants-ovos-com-queijo` continuam sem foto (sticker da categoria).

## Últimas 2 fotos dos croissants (2026-10-19)
- `croissants-2-queijos-gratinado` e `croissants-ovos-com-queijo` ganharam foto (recortadas em quadrado 720×720). Agora todos os croissants têm foto.

## Fotos dos sanduíches (2026-10-19)
- 5 fotos: pão na chapa com requeijão, queijo quente, misto quente, queijo e bacon e bauru (recortadas em quadrado 720×720). A foto de queijo e tomate ficou de reserva: não existe esse item no cardápio.

## Fotos dos gratinados (2026-10-19)
- 4 fotos nos gratinados: frango cremoso, bauru, croque monsieur e ovos e queijo (quadrado 720×720). Associei pelo que aparece em cada foto, porque a ordem da lista não batia com as imagens. A foto do sanduíche de ovos e queijo sem gratinar ficou de reserva: não há item para ela.

## Fotos dos waffles (2026-10-19)
- 4 fotos nos waffles americanos (chantilly e caramelo, doce de leite e banana, avelã e morangos, waffle brunch), recortadas em quadrado 720×720. Os waffles mineiros seguem sem foto.

## Contraste, logo e foto da torta (2026-10-21)
- Foto da Torta do dia (`tortas-torta-do-dia.jpg`).
- Novo token `--papel-escuro` (#EADFCB) para os cards. O chapéu do logo agora é o novo e o logo virou HTML (chapéu + texto), não mais `logo.svg`.
- Pontinho "Aberto agora" substitui a xícara com vapor do topo, como o prompt pediu.
- Fidelidade passou a vinho (carimbo preenchido em verde-musgo com chapéu creme) e o favorito ganhou faixa verde clara; o divisor ondulado antes do favorito saiu (cores diferentes se separam sozinhas).
- Tirei a textura de stickers do bloco das aulas, porque ali há texto de leitura; o rodapé marrom e os blocos vinho continuam com ela a 6%.
- Rodapé repete endereço, horários (3 frases juntas) e Instagram em creme, além da faixa de horários verde clara.

## Limon Cappuccino removido e waffles pausados (2026-10-31)
- `limon-cappuccino` apagado (item, traduções EN/ES e foto): o limão talha o leite. Limon Gelado fica.
- Waffles pausados por `CONFIG.categoriasPausadas`; nada foi apagado. Reserva do quiz por regra em `HARMONIZACAO`. Textos novos em EN/ES que eu traduzi (o prompt só deu o PT): "Melted, grilled cheese balances the herbal notes of matcha." / "El queso gratinado equilibra lo herbal del matcha." e o aviso "Waffles are off the menu for now." / "Los waffles están fuera del menú por ahora."
- O aviso do carrinho diz "Waffles…" mesmo que depois outra categoria seja pausada; se isso acontecer, trocar o texto.

## Pedido favorito (2026-10-31)
- Texto provisório removido; foto virou composição cappuccino + sanduíche com corte diagonal (CSS). Ambas as fotos já existiam. `CONFIG.favorito.foto` (favorito.jpg) ficou no config, mas não é mais usada.
- O recurso "Mais pedido" não existia no projeto (nada foi removido).

## Croissant na chapa: Julia e R$ 10 (2026-10-31)
- Preço do `croissants-na-chapa-com-manteiga` passou de R$ 12 para R$ 10. Campo novo `recomendadoPor` (assinatura em Parisienne). Frases: PT "Recomendação da nossa cliente", ES "Recomendación de nuestra clienta", EN "Recommended by our guest".

## Croissant de creme de avelã e morangos indisponível (2026-11-03)
- `croissants-creme-de-avela-e-morangos` em `CONFIG.itensPausados` (nada apagado). Como ele era a reserva do quiz para a regra "refrescante" (com os waffles pausados) e o doce da regra "herbal", o quiz usa a sugestão padrão (`croissants-creme-de-avela`) quando não há opção disponível. Texto novo: aviso do carrinho `itemPausadoAviso` (PT/EN/ES; EN e ES traduzidos por mim).

## Ponte para o cardápio dos gelados (2026-11-06)
- Os cafés gelados ficam num site separado (`CONFIG.gelados`: https://cammeo-eng.github.io/tostesgelados-/). O menu de três tracinhos tem o link "Cafés gelados" logo abaixo de "Cardápio". O floco é uma gravura nova (`assets/ilustracoes/floco.svg`, traço de 1,4 px) usada como máscara.
- A primeira versão (pílula "Gelados" ao lado do título Bebidas) passava despercebida e foi trocada pelo destaque `#gelados`: card marrom terra entre a temporada (musgo) e o cardápio (creme), com neve creme caindo, selo "Novo cardápio", título, texto, botão creme/vinho "Ver os gelados" e três copos recortados flutuando (`CONFIG.geladosFotos`, em `assets/fotos/gelados/`, webp com fundo transparente). O card inteiro é o link. Neve com posições fixas; tudo parado com `prefers-reduced-motion`.
- Textos novos (`geladosSelo`, `geladosTitulo`, `geladosTexto`, `geladosBotao`, `geladosAria`, `menuGelados`) em PT, EN e ES; EN e ES traduzidos por mim (em espanhol "Bebidas heladas", porque "helados" sozinho é sorvete). O site dos gelados é só em português.
- O site dos gelados ganhou um botão de volta para este cardápio.

## Waffle Mineiro volta; croissant avelã/morangos e smoothies pausados (2026-11-12)
- `categoriasPausadas: ["waffle-americano"]`; `temporada.ativa: false`; `itensPausados` já tinha o croissant (feito em 3/11). Reserva herbal/doce = `croissants-creme-de-avela`. Aviso do carrinho agora cobre também itens de temporada. EN/ES do aviso: "This item is off the menu for now." / "Este artículo está fuera del menú por ahora." (traduzidos por mim).
- O croissant também é reserva da regra refrescante (para o waffle mineiro, hoje disponível): se o mineiro for pausado de novo, cai na sugestão padrão.

## Croissant de creme de avelã e morangos volta (2026-11-12)
- `itensPausados: []`: o item voltou para Croissants Doces (pedido do Fabrício). O mecanismo de itens pausados continua pronto.

## Pedido nunca salvo (2026-11-16)
- Carrinho só em memória; sem `sessionStorage`. Depois de abrir o WhatsApp o carrinho esvazia (e as observações), com o aviso "Pedido aberto no WhatsApp" na tela. Se o WhatsApp não abrir de verdade, o cliente precisa montar o pedido de novo (aceito para evitar reenvio por engano). O nome digitado fica só até recarregar.

## Gelados de Café fora do cardápio (2026-11-16)
- Categoria `gelados` em `categoriasPausadas` (nada apagado; para voltar, tirar o id). Os gelados agora ficam no cardápio dedicado (destaque e link já existentes). O Limon Gelado (categoria Autorais) continua aqui. Sem gelados nos combos, na promoção e no quiz (testeQuiz sem resultado: 0).

## Nossa história: foto dos avós (2026-11-16)
- Foto dos avós na página "Por trás do chapéu" e texto novo escrito por mim a partir do que o Fabrício pediu (inspirado nos avós e nos trabalhadores; chapéu = de onde vem tudo). Textos em EN/ES também escritos por mim. O texto antigo (que citava o fundador) saiu. A foto virou retrato 4:5; o quadro usa padding-bottom por causa de um problema de altura de grid na tela.

## 20/11 — Sacola única entre o cardápio principal e o dos gelados
- Pedido do Fabrício: quem pede um Bauru no cardápio normal e um Latte gelado no dos gelados deve ter os dois na mesma sacola e enviar um só pedido.
- Solução sem banco: passagem temporária via `sessionStorage` (`tostes.sacola`) só na troca de cardápio; lida e apagada na chegada; ignorada em recarga/abertura nova; validade de 30 min; apagada ao enviar. Mantém a regra de que o pedido nunca fica salvo para reenviar por engano.
- Linhas do outro cardápio aparecem com +/− e Remover, somam no total e vão na mesma mensagem do WhatsApp (mesmo número).
- Observação: o cardápio dos gelados ainda usa o nome `TOSTES&CO` na mensagem (`nomeLoja`); não mexi, aguardando confirmação.

## 21/11 — Opções com frango pausadas
- Pedido do Fabrício: pausar todas as opções com frango. Entraram em `CONFIG.itensPausados`: croissants-frango-com-requeijao-e-queijo, gratinados-frango-cremoso, toast-frango-cremoso, brunches-omelete-de-frango-cremoso, waffle-mineiro-frango. Nada foi apagado.
- O favorito (Cappuccino meio amargo + Gratinado de frango) fica oculto enquanto o gratinado estiver pausado; quiz usa a sugestão padrão na regra "amargo". Para escolher outro favorito, é só trocar `CONFIG.favorito`.

## 23/11 — Opções com frango reativadas
- A pedido do Fabrício, `itensPausados` voltou a ficar vazio. Os 5 itens com frango e a faixa "O pedido favorito" voltaram; o quiz volta a usar o gratinado de frango na regra "amargo".

## 25/11 — Opções com frango ou tomate pausadas
- Pedido: "pause temporariamente opções com frango e tomate". Interpretei como itens com frango OU tomate (10 itens, ver `CONFIG.itensPausados`). Nada foi apagado.
- Favorito some enquanto o gratinado de frango estiver pausado; quiz cai na sugestão padrão onde o salgado da regra está pausado.

## 26/11 — Opções com frango e tomate reativadas
- A pedido do Fabrício, `itensPausados` voltou a ficar vazio: os 10 itens e a faixa "O pedido favorito" voltaram.

## 01/12 — Croissant de creme de avelã e morangos pausado
- A pedido do Fabrício, `croissants-creme-de-avela-e-morangos` entrou em `CONFIG.itensPausados`. Nada foi apagado; para voltar, esvaziar a lista e subir o `?v=`. Outros itens com morango (toast, waffle mineiro, matcha, chá, smoothie) seguem como estavam.

## 09/12 — Croissant de creme de avelã e morangos reativado
- A pedido do Fabrício, `itensPausados` voltou a ficar vazio. Os demais itens com morango nunca saíram.

## 09/12 — Combo de Natal e clima de Natal no cardápio
- Pedido: colocar o Combo de Natal no cardápio com ênfase e deixar o site com referências de Natal.
- `CONFIG.natal` (`ativo`, `item`, `foto`, `mascote`, `marquee`) liga tudo de uma vez. Com `ativo: false`, a categoria `natal` (marcada com `natal: true` em `CATEGORIAS`) e o item `natal-combo` saem do cardápio como uma categoria pausada; o destaque, as luzinhas, o raminho e a faixa de Natal somem. Nada é apagado.
- Item `natal-combo` (dados do Fabrício): Cappuccino de Biscoito de Gengibre (canela, gengibre, pimenta-da-jamaica, noz-moscada, cravo-da-índia, cardamomo + baunilha) + Bauru no pão francês (pão francês, queijo, requeijão, presunto, tempero verde, tomate em rodelas fininhas). M R$ 26,00 e G R$ 28,00 (o tamanho é o do cappuccino). `ml: null` porque o volume não foi informado. Fora da Promoção do dia (`promocaoElegivel: false`) e do quiz (campo novo `quizElegivel: false`). `selo: "natal"` vira a etiqueta "Só em dezembro".
- Ênfase: a categoria `natal` é a primeira de `CATEGORIAS`, então a aba "✦ Combo de Natal" abre por padrão nas bebidas enquanto o Natal estiver ativo. Destaque `#natal` (card verde-musgo com luzinhas, neve, foto do combo, Seu Lukinha de gorro e a fala dele) entra entre a faixa que corre e os combos do dia: exceção combinada à ordem da página, só durante o Natal. Musgo entre dois vinhos mantém a regra de vizinhos com fundos diferentes.
- Referências de Natal (só cores da paleta): faixa que corre com "Feliz Natal ✦ Combo de Natal só em dezembro" (`natal.marquee`, traduzida), fileira de luzinhas pendurada sob o topo (`body.natal #topo::after`, exceção ao "topo liso" durante o Natal), raminho de azevinho no lugar da estrelinha dos divisores.
- Fotos: `assets/fotos/natal-combo.jpg` (cappuccino + bauru, fotos enviadas pelo Fabrício) e `assets/fotos/seu-lukinha-natal.webp` (mascote de gorro). O mascote é ilustração em bitmap, por isso fica em `fotos/` e não conta no limite das gravuras SVG.
- Textos novos nos três idiomas: `ui.natalSelo`, `natalTitulo`, `natalTexto`, `natalBotao`, `natalFala`, `natalAria`, `natalMascoteAlt`, `natalTag`, `config.natal.marquee`, `categorias.natal`, `itens.natal-combo`.
- Para desligar em janeiro: `CONFIG.natal.ativo = false` e subir o `?v=`.

## 09/12 — Mais enfeites de Natal (pedido do Fabrício)
- Pedido: folhinhas verdes caindo delicadas, luzinhas, festão, presentinhos e cores mais natalinas (vermelho e verde).
- **Exceção de temporada à paleta**, só com `CONFIG.natal.ativo`: `--natal-vermelho #A4202A`, `--natal-verde #24573A` (e tons), dourado `#E9B949` só nas luzinhas. Texto creme sobre esse verde e esse vermelho passa AA. Ao desligar o Natal, tudo volta à paleta normal.
- Festão (`assets/ilustracoes/natal-festao.svg`, 3 KB) pendurado sob o topo, com lacinhos vermelhos e luzinhas que piscam (`#natal-festao`, criado em `T.v.natalDeco`; posições calculadas pela largura do topo).
- Folhinhas de azevinho (`natal-folha.svg`) e bagas vermelhas caindo devagar (`#natal-cai`, 10 peças, posições fixas, opacidade .65, `pointer-events: none`). Some com `prefers-reduced-motion`, assim como o piscar das luzes. Exceção combinada à regra de "nada sobre texto": as peças são pequenas, passam rápido e não bloqueiam toque.
- Presentinhos (`natal-presentes.svg`) no balão do Seu Lukinha; sticker `stickers/presente.svg` para a categoria `natal`.
- Card do Combo de Natal em verde natalino, selo e etiqueta em vermelho, faixa que corre vermelha, aba "Combo de Natal" vermelha com ✦ dourado, azevinho dos divisores em verde e vermelho natalinos.

## 11/12 — Opções com frango pausadas de novo
- A pedido do Fabrício, os 5 itens com frango voltaram a `CONFIG.itensPausados`. Favorito some; quiz usa a sugestão padrão na regra "amargo". Para voltar: esvaziar a lista e subir o `?v=`.

## 12/12 — Opções com frango reativadas
- A pedido do Fabrício, `itensPausados` voltou a ficar vazio: os 5 itens com frango e o favorito voltaram.

## 14/12 — Waffle Mineiro pausado
- A pedido do Fabrício, a categoria `waffle-mineiro` entrou em `CONFIG.categoriasPausadas` (todos os waffles mineiros). Nada foi apagado. O quiz usa as `reserva` da HARMONIZACAO (croissants) onde o acompanhamento era waffle. Para voltar: tirar o id da lista e subir o `?v=`.

## 16/12 — Opções com morango pausadas
- A pedido do Fabrício, os itens com morango entraram em `CONFIG.itensPausados` (5 itens; os waffles com morango já estavam fora com as categorias pausadas). Nada foi apagado. No quiz, a regra "refrescante" cai na sugestão padrão (waffle e reserva com morango estão fora). Para voltar: esvaziar a lista e subir o `?v=`.

## 18/12 — Frango pausado e Waffle Mineiro de volta
- A pedido do Fabrício: os 5 itens com frango entraram em `CONFIG.itensPausados` e a categoria `waffle-mineiro` saiu de `categoriasPausadas`. O waffle mineiro de frango fica fora pelo item.
- A pausa dos itens com morango (16/12) continua valendo: como a categoria voltou, `waffle-mineiro-morangos-e-avela` entrou em `itensPausados` para não reaparecer. Para voltar com ele, tirar o id da lista.

## 18/12 — Chás Leão (quente e gelado)
- 5 itens novos em `drinks`, cada um com dois tamanhos: **Quente** (200 ml) e **Gelado** (500 ml): Xô TPM, Amora/Mirtilo/Baunilha, Hibisco/Rosa Silvestre/Amora, Maçã com Canela, Morango e Hortelã. Ingredientes copiados das caixas enviadas. As fotos das caixas não foram usadas como foto do item (aparece o sticker até haver foto em `assets/fotos/<id>.jpg`).
- **Preços não informados:** usei os dos chás atuais (Quente R$ 8,00, Gelado R$ 12,00) com `precoAConfirmar: true` (anotação interna). Fabrício precisa confirmar.
- Xô TPM e Morango e Hortelã têm morango: entram já pausados em `itensPausados` (pausa de morango de 16/12). Para ativar, tirar os ids da lista e subir o `?v=`.
- Fora do sorteio da Promoção do dia e do quiz (`promocaoElegivel/quizElegivel: false`) até confirmar preços.
- EN/ES: nomes, descrições e o rótulo "Quente" (Hot/Caliente) são traduções minhas; revisar.

- **Atualização (18/12):** Xô TPM e Morango e Hortelã liberados (tirados de `itensPausados`), a pedido do Fabrício.

## 18/12 — Itens com morango voltam
- Saíram de `itensPausados`: matcha com leite de morango, chá de morangos, croissant de creme de avelã e morangos, toast morango e avelã, waffle mineiro de morangos e avelã. O smoothie morango e baunilha segue oculto porque os Smoothies estão fora (`temporada.ativa: false`). Os chás Leão com morango já tinham sido liberados.

## 19/12 — Frango volta, Waffle Mineiro pausado
- `itensPausados: []`: os 5 itens com frango e o favorito (Gratinado de frango) voltaram.
- `waffle-mineiro` entrou em `categoriasPausadas` (junto com waffle-americano e gelados). Para voltar, tirar o id e subir o `?v=`.

## 21/12 — Croissant de creme de avelã e morangos pausado
- `croissants-creme-de-avela-e-morangos` em `itensPausados`. Para voltar, tirar o id e subir o `?v=`. No quiz, a reserva da regra "refrescante" não cobre esse item; vale a sugestão padrão se necessário.

## 21/12 — Frango pausado até depois da meia-noite
- Os 5 itens com frango voltam a `itensPausados` (o favorito some junto). Reativar em 22/12 após 00:00 (tirar os 5 ids e subir o `?v=`); agendado.

## 22/12 — Frango volta
- Os 5 itens com frango saíram de `itensPausados` (reativação agendada em 21/12); o favorito voltou. Segue pausado só o croissant de creme de avelã e morangos.

## 22/12 — Croissant de creme de avelã e morangos volta
- `itensPausados` ficou vazio. Seguem fora só as categorias pausadas (Waffle Mineiro, Waffle Americano, Gelados) e os Smoothies (temporada).

## 23/12 — Caixa (PDV) em `caixa/`
- O caixa da cafeteria (app para o tablet do balcão) mora em `caixa/` e é publicado junto com o site (`pages.yml` copia a pasta). Endereço: `/Caf-Tostes/caixa/`. Tem `noindex` e não tem link no cardápio.
- Lê `../data/config.js` e `../data/menu.js`, os mesmos arquivos do cardápio: preço, item novo, pausa, Natal e combos do dia mudam no caixa sozinhos. Os combos usam o mesmo sorteio de `js/promo.js` (conferido com `previaCombos`).
- Os gelados vêm de uma cópia de `bebidas.js` do repo `tostesgelados-` em `caixa/data/gelados.js`; se o cardápio dos gelados mudar, copiar o arquivo de novo.
- Miniaturas em `caixa/img/` (lista em `caixa/data/fotos.js`); item sem miniatura usa a foto de `assets/fotos/` e, sem foto, um desenho.
- Instalável (manifest + service worker, funciona sem internet). Pedidos, comandas e backup ficam no `localStorage` do tablet (chaves `tostes-pdv-*`), separados do carrinho do cardápio. Ao mudar arquivos do caixa, subir o `?v=` em `caixa/index.html` e a versão em `caixa/sw.js`.

## 23/12 — App Android do caixa (`app-android/`)
- O Fabrício quer o caixa como app de verdade no tablet, sem depender do Chrome. `app-android/` é um app Android (Java, WebView) que leva a pasta `caixa/` e `data/{menu,config}.js` dentro do APK (funciona sem internet). Com internet, o app busca o cardápio e os gelados no site e guarda a cópia.
- O APK sai pelo workflow `apk.yml` e fica em Releases (`caixa-app/caixa-tostes.apk`). A chave que assina o app fica só nos segredos do GitHub (`CAIXA_KEYSTORE_B64`, `CAIXA_KEY_PASS`), nunca no repositório.
- O app não usa service worker (o `sw.js` responde 404 dentro do app); fontes, cópia para o WhatsApp e backup em arquivo são feitos pelo próprio app.
