/**
 * Hype Select v3 — Configuração Central
 *
 * Cole abaixo os valores do seu aplicativo Web do Firebase:
 * Firebase Console > Configurações do projeto > Seus aplicativos > App da Web (</>)
 *
 * Enquanto os valores abaixo estiverem com "COLE_AQUI...", os dois arquivos
 * (index.html e admin.html) rodam automaticamente em Modo Demonstração Local
 * usando localStorage do navegador.
 */
window.HS_FIREBASE_CONFIG = {
  apiKey: "AIzaSyDPxKIuis7dlKdj-W5687r4n7JWnsWYbfM",
  authDomain: "hype-select.firebaseapp.com",
  projectId: "hype-select",
  storageBucket: "hype-select.firebasestorage.app",
  messagingSenderId: "150111885865",
  appId: "1:150111885865:web:c6a53729422f6845cf5a38"
};

window.HS_FIREBASE_SDK_VERSION = "10.14.1";

window.HS_IS_FIREBASE_READY = function () {
  const c = window.HS_FIREBASE_CONFIG || {};
  const validProtocol = location.protocol === "https:" || location.protocol === "http:";
  return Boolean(
    validProtocol &&
    c.apiKey && !String(c.apiKey).startsWith("COLE_AQUI") &&
    c.projectId && !String(c.projectId).startsWith("COLE_AQUI") &&
    c.appId && !String(c.appId).startsWith("COLE_AQUI")
  );
};

window.HS_DEFAULT_PUBLIC = {
  nomeLoja: "Hype Select",
  arroba: "@hypeselect.br",
  whatsapp: "5591992707378",
  whatsappDisplay: "(91) 99270-7378",
  subtitulo: "Curadoria de peças originais e autorais, selecionadas sob medida.",
  avisoProcedencia: "Peças originais com procedência e nota fiscal.",
  prazoPadrao: "Pronta entrega local (Belém/Ananindeua) ou sob encomenda de 15 a 35 dias úteis após confirmação.",
  pagamentoResumo: "Pagamento integral na confirmação do pedido via Pix com desconto, espécie ou cartão em até 10x sem juros. Não trabalhamos com venda a prazo.",
  regrasTroca: "Em compras online, você conta com 7 dias após o recebimento para desistência (peça sem uso e com embalagem intacta). Defeitos de fabricação têm suporte integral.",
  descontoPixPct: 10,
  descontoEspeciePct: 10,
  parcelasMax: 10,
  instagramUrl: "https://instagram.com/hypeselect.br"
};

window.HS_DEFAULT_PRIVATE = {
  impostoPct: 6,
  taxaPixPct: 0,
  taxaEspeciePct: 0,
  taxaAntecipacaoPct: 0,
  taxasCartao: {
    "1": 3.19, "2": 5.39, "3": 6.12, "4": 6.85, "5": 7.57,
    "6": 8.28, "7": 8.99, "8": 9.69, "9": 10.38, "10": 14.99
  },
  metaMensal: 12000,
  hsReaisPorPonto: 10,
  hsMultEncomenda: 1.0,
  hsLimiarBlack: 150,
  hsLimiarPrive: 400,
  hsCarenciaDias: 7,
  hsValidadeMeses: 12,
  hsVoucherMinimo: 500,
  hsPtsIndicacao: 50,
  hsPtsStories: 15,
  comissaoAfiliadoPadrao: 6,
  recompensas: [
    { id: "r1", nome: "Frete expresso local (Belém/Ananindeua)", pontos: 60, detalhe: "Entrega rápida cortesia em pedido confirmado." },
    { id: "r2", nome: "Kit de cuidado e conservação", pontos: 120, detalhe: "Proteção e conservação para calçados ou bolsas." },
    { id: "r3", nome: "Acesso antecipado Drop Secret", pontos: 180, detalhe: "Prioridade de 24h em lote único selecionado." },
    { id: "r4", nome: "Voucher de R$ 100 na próxima peça", pontos: 250, detalhe: "Válido para pedidos a partir de R$ 500 (não cumulativo)." }
  ],
  templatesWhatsApp: {
    interesse: "Olá, {cliente}! Que bom falar com você. A peça {peca} fica {preco_pix} no Pix/espécie ou {parcelas}x de {valor_parcela} sem juros no cartão ({preco_cheio}). Para confirmar e reservar sua peça, trabalhamos com pagamento integral no ato. {link_pagamento}Assim que confirmar, já iniciamos seu pedido!",
    pagamento_confirmado: "Pagamento confirmado, {cliente}! Recebemos o valor integral de {valor_pago} ({forma_pagamento}) referente a {peca} (Pedido {pedido}). Agora já vamos seguir com a separação/encomenda e te mantemos atualizado por aqui.",
    encomendado: "Atualização do seu pedido {pedido}: sua peça {peca} já foi encomendada com sucesso! A previsão estimada de chegada é até {previsao}. Assim que tivermos o rastreio, envio aqui.",
    recebido: "Ótima notícia, {cliente}! Sua peça {peca} (Pedido {pedido}) chegou e passou pela nossa conferência de acabamento. Podemos combinar a entrega ou retirada?",
    entregue: "Seu pedido {pedido} ({peca}) foi entregue! Obrigado por escolher a Hype Select. Em 7 dias os pontos referentes à sua compra no HS Club ficam liberados automaticamente. Qualquer dúvida, conte comigo!",
    pos_venda: "Olá, {cliente}! Tudo certo com sua peça {peca}? Seu saldo atual no HS Club é de {pontos_saldo} pontos (nível {nivel}). Se publicar unboxing nos Stories marcando @hypeselect.br, me avise por aqui para liberarmos +{pts_stories} pontos bônus (1 vez por pedido).",
    lead_novo: "Olá, {cliente}! Obrigado pelo cadastro na vitrine da Hype Select. Vi que você se interessou por {interesse}. Como posso te ajudar hoje?",
    aviso_pontos: "Olá, {cliente}! Você tem {pontos_saldo} pontos disponíveis no HS Club (nível {nivel}). {status_nivel}"
  }
};
