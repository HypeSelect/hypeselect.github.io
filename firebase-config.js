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
  subtitulo: "Curadoria de importados premium, para quem valoriza presença e acabamento impecável.",
  avisoLocal: "Envio para todo o Brasil",
  avisoProcedencia: "Pronta entrega retirada agendada em Belém-PA ou sob encomenda, com prazo estimado de 30 a 45 dias úteis após a confirmação do pagamento.",
  prazoPadrao: "Enviamos para todo o Brasil. Na pronta entrega, também oferecemos entrega ou retirada agendada em Belém. Sob encomenda, o prazo estimado é de 30 a 45 dias úteis após a confirmação do pagamento.",
  pagamentoResumo: "Pedido confirmado mediante pagamento integral no ato: Pix com desconto, espécie ou cartão em até 10x sem juros. Não trabalhamos com sinal parcial, boleto parcelado ou pagamento na entrega.",
  regrasTroca: "Cada peça passa por conferência de acabamento antes da entrega. Antes de concluir seu pedido, confirme medidas, modelo e cor pelo nosso WhatsApp. Por se tratar de itens importados e de reposição restrita, não mantemos troca automática; casos pontuais são analisados individualmente pelo atendimento.",
  descontoPixPct: 10,
  descontoEspeciePct: 10,
  parcelasMax: 10,
  instagramUrl: "https://instagram.com/hypeselect.br"
};

window.HS_DEFAULT_PRIVATE = {
    impostoPct: 0,
  taxaPixPct: 0,
  taxaEspeciePct: 0,
  taxaAntecipacaoPct: 0,
  taxasCartao: {
    "1": 0, "2": 0, "3": 0, "4": 0, "5": 0,
    "6": 0, "7": 0, "8": 0, "9": 0, "10": 0
  },
  metaMensal: 0,
  hsReaisPorPonto: 10,
  hsMultEncomenda: 1.0,
  hsLimiarBlack: 150,
  hsLimiarPrive: 400,
  hsCarenciaDias: 7,
  hsValidadeMeses: 12,
  hsVoucherMinimo: 500,
  hsPtsIndicacao: 50,
  hsPtsStories: 15,
   comissaoAfiliadoPadrao: 0,
  // Novo HS Club (dez/2026). Valores em reais quando o nome termina em Reais/Valor.
  clube: {
    metaHype: 1300,          // R$ gastos em 12 meses para virar Hype
    metaIcon: 2600,          // R$ gastos em 12 meses para virar Icon
    multHype: 1.25,          // pontos por R$ 1 no Hype
    multIcon: 1.5,           // pontos por R$ 1 no Icon e no Círculo HS
    valorMilPontos: 25,      // 1.000 pontos valem R$ 25
    ptsBoasVindas: 100,
    ptsIndicacao: 1000,
    metaIndicacaoReais: 300, // cada indicação convertida soma isso na meta de classe
    limiteIndicacoesAno: 10,
    ptsStories: 150,
    ptsAvaliacao: 100,
    carenciaDias: 7,         // pontos liberados X dias após a entrega
    inatividadeMeses: 12,    // Select: pontos vencem após X meses sem compra ou resgate
    resgateMaxPct: 15,       // resgate limitado a X% do valor do pedido
    descontoIndicadoReais: 25, // desconto na primeira compra de quem usa código de cliente ou de parceiro
    fundadorVagas: 30,
    reservaPct: 4,           // provisão do programa (% de cada venda) que entra no custo da peça e no caixa comprometido
    tetoMesPct: 8,           // alerta se o custo do HS Club + parceiros no mês passar de X% do faturamento
    circuloVagas: 10,
    recompensas: [
      { id: "c1", pontos: 1000, valor: 25 },
      { id: "c2", pontos: 2000, valor: 55 },
      { id: "c3", pontos: 3000, valor: 85 }
    ]
  },
  // Parceiros HS (afiliados)
  parceiros: {
    pctParceiro: 6,
    pctDestaque: 8,
    pctEmbaixador: 10,
    vendasDestaque: 3,       // vendas em 90 dias para virar Destaque
    vendasEmbaixador: 8,     // vendas em 90 dias para virar Embaixador
    janelaDias: 90,
    linkDias: 30,            // quanto tempo a vitrine guarda o código do link
    pagamentoMinimo: 50
  },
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
    entregue: "Seu pedido {pedido} ({peca}) foi entregue! Obrigado por escolher a Hype Select. Em 7 dias os pontos da sua compra no HS Club ficam liberados para resgate (1.000 pontos = R$ 25). Qualquer dúvida, conte comigo!",
    pos_venda: "Olá, {cliente}! Tudo certo com sua peça {peca}? Seu saldo atual no HS Club é de {pontos_saldo} pontos (nível {nivel}). Se publicar unboxing nos Stories marcando @hypeselect.br, me avise por aqui para liberarmos +{pts_stories} pontos bônus (1 vez por pedido).",
    lead_novo: "Olá, {cliente}! Obrigado pelo cadastro na vitrine da Hype Select. Vi que você se interessou por {interesse}. Como posso te ajudar hoje?",
    aviso_pontos: "Olá, {cliente}! Você tem {pontos_saldo} pontos disponíveis no HS Club (nível {nivel}). {status_nivel}"
  }
};
