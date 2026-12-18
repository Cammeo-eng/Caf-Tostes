/* ==========================================================
   TOSTES café — Configurações gerais
   ========================================================== */

// Número do WhatsApp que recebe os pedidos: 55 + DDD + número, só dígitos.
const WHATSAPP = "5541988883470";

const CONFIG = {
  nome: "TOSTES café",
  cidade: "Fazenda Rio Grande, PR",
  endereco: "Rua Jequitibá, 105 — Eucaliptos, Fazenda Rio Grande, PR",
  mapa: "https://www.google.com/maps/search/?api=1&query=Rua+Jequitib%C3%A1+105+Eucaliptos+Fazenda+Rio+Grande+PR",

  // Tamanho recomendado em todo o site quando o item tem mais de um tamanho
  tamanhoRecomendado: "M",

  // Convite para marcar a cafeteria nas fotos
  instagramConvite: {
    titulo: "Ficou bonito na foto?",
    texto: "Marca a gente no @tostes_co. A gente adora ver por onde nossos cafés andam.",
    botao: "Abrir Instagram",
    aposPedido: "Se tirar uma foto, marca @tostes_co ✦"
  },
  instagram: { usuario: "@tostes_co", url: "https://www.instagram.com/tostes_co" },
  avaliacaoGoogle: "https://g.page/r/CXD8XVyDVQdyEBM/review",

  // Cardápio dos cafés gelados (site separado): destaque marrom antes do cardápio e link no menu.
  // fotos: copos recortados (fundo transparente) mostrados no destaque, do meio para os lados.
  gelados: "https://cammeo-eng.github.io/tostesgelados-/",
  geladosFotos: ["assets/fotos/gelados/caramel-latte.webp", "assets/fotos/gelados/lady-latte.webp", "assets/fotos/gelados/matcha-latte.webp"],

  // Horário de funcionamento (fuso America/Sao_Paulo). null = fechado.
  horarios: {
    seg: ["09:00", "19:30"], ter: ["09:00", "19:30"], qua: ["09:00", "19:30"],
    qui: ["09:00", "19:30"], sex: ["09:00", "19:30"], sab: ["09:00", "15:00"],
    dom: null
  },

  // Mesas atendidas pelo QR code (?mesa=1 até ?mesa=6)
  mesas: 6,

  marquee: "café no milímetro ✦ grãos 84+ ✦ feito na hora ✦ Fazenda Rio Grande ✦",

  // Natal: ativo=true liga o destaque do Combo de Natal (antes dos combos do dia), a aba "Combo de Natal"
  // (primeira das bebidas), a faixa de luzinhas no topo, o raminho nos divisores e a faixa que corre de Natal.
  // ativo=false: tudo isso some e o item "natal-combo" sai do cardápio (nada é apagado).
  natal: {
    ativo: true,
    item: "natal-combo",
    foto: "assets/fotos/natal-combo.jpg",
    mascote: "assets/fotos/seu-lukinha-natal.webp",
    marquee: "Feliz Natal ✦ Combo de Natal só em dezembro ✦ café no milímetro ✦ grãos 84+ ✦ feito na hora ✦"
  },

  fidelidade: {
    gancho: "Você sabia?",
    titulo: "Seu próximo café pode ser por nossa conta.",
    texto: "A cada 10 pedidos, você escolhe um café quente ou uma fatia da torta do dia. É só informar seu telefone no balcão.",
    rodape: "Os carimbos são marcados pelo barista no balcão."
  },

  // Promoção do dia: 2 combos (1 bebida + 1 comida), sorteados com a data como semente
  promocao: { ativa: true, desconto: 0.10, combos: 2 },

  // Categorias fora do cardápio por enquanto. Para voltar, tire o id da lista.
  categoriasPausadas: ["waffle-americano", "gelados"],   // waffle-mineiro voltou em 18/12

  // Itens indisponíveis por enquanto (ids). Nada é apagado; para voltar, tire o id da lista.
  itensPausados: [
    // pausados por pedido (16/12): todas as opções com morango. Para voltar, tire os ids da lista e suba o ?v=
    "matcha-com-leite-de-morango", "cha-de-morangos", "croissants-creme-de-avela-e-morangos", "toast-morango-avela", "smoothie-morango-baunilha", "waffle-mineiro-morangos-e-avela",
    // frango pausado em 18/12
    "croissants-frango-com-requeijao-e-queijo", "gratinados-frango-cremoso", "toast-frango-cremoso", "brunches-omelete-de-frango-cremoso", "waffle-mineiro-frango",
    // chás Leão com morango (pausados junto com as opções de morango)
    "cha-leao-xo-tpm",
    "cha-leao-morango-hortela"
  ],

  // Sticker usado no lugar da foto quando o item ainda não tem foto
  stickerCategoria: {
    "natal": "presente", "espressos": "tamper", "espressos-com-leite": "xicara-latte", "coados": "filtro-papel",
    "docinhos": "xicaras", "autorais": "leiteira", "chocolate-quente": "xicaras",
    "gelados": "copo-latte", "matcha": "copo-latte", "chai": "xicara-latte", "drinks": "copo-viagem-2",
    "croissants-salgados": "croissant", "croissants-doces": "croissant-2",
    "sanduiches": "pao", "gratinados": "pao", "toasts": "pao", "brunches": "xicaras",
    "waffle-mineiro": "rolinho-canela", "waffle-americano": "rolinho-canela", "tortas": "rocambole"
  },

  // Temporada: quando ativa=false, a categoria sazonal some do site inteiro
  temporada: { ativa: false, id: "primavera-verao", categoria: "smoothies" },

  // O pedido favorito (destaque no topo)
  favorito: {
    titulo: "O pedido favorito",
    nome: "Cappuccino com chocolate meio amargo + Sanduíche gratinado de frango",
    // Itens que entram no carrinho ao tocar em "Adicionar ao pedido"
    itens: [
      { id: "cappuccino", tamanho: "M" },
      { id: "gratinados-frango-cremoso" }
    ],
    // Preço do favorito. null = soma dos itens acima (hoje R$ 26,00). CONFIRMAR.
    preco: null,
    foto: "assets/fotos/favorito.jpg"
  }
};
