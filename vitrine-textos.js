/* Textos editáveis da vitrine. Cada item: [chave, grupo, rótulo, texto padrão, "area" opcional].
   O painel (Configurações > Textos da vitrine) monta o formulário a partir desta lista.
   Na vitrine, cada elemento com data-txt="chave" troca o texto pelo valor salvo. */
window.HS_TEXTOS = [
  ['barraTopo', 'Topo e menu', 'Faixa fina no topo', 'Envio para todo o Brasil · Curadoria exclusiva de peças selecionadas'],
  ['navCatalogo', 'Topo e menu', 'Menu: catálogo', 'Catálogo'],
  ['navPadrao', 'Topo e menu', 'Menu: nosso padrão', 'Nosso padrão'],
  ['navComo', 'Topo e menu', 'Menu: como funciona', 'Como funciona'],
  ['navClub', 'Topo e menu', 'Menu: clube', 'HS Club'],
  ['navContato', 'Topo e menu', 'Menu: botão de contato', 'Falar no WhatsApp'],

  ['heroSelo', 'Início da página', 'Frase pequena acima do nome', 'Curadoria de luxo importado'],
  ['btnCatalogo', 'Início da página', 'Botão principal', 'Ver catálogo'],
  ['btnNovidades', 'Início da página', 'Botão: novidades', 'Receber novidades'],
  ['btnComo', 'Início da página', 'Botão: como funciona', 'Como funciona'],

  ['pagPixDesc', 'Formas de pagamento (faixa)', 'Pix: descrição', 'Confirmação imediata com desconto no ato.'],
  ['pagEspDesc', 'Formas de pagamento (faixa)', 'Espécie: descrição', 'Pagamento integral no ato, para pedidos em Belém-PA.'],
  ['pagCartDesc', 'Formas de pagamento (faixa)', 'Cartão: descrição', 'Link de pagamento seguro, em até 10x sem juros no ato.'],

  ['catTitulo', 'Catálogo', 'Título', 'A curadoria'],
  ['catSub', 'Catálogo', 'Frase abaixo do título', 'Peças selecionadas uma a uma. Toque em uma peça para ver fotos, detalhes e cores.'],
  ['catBusca', 'Catálogo', 'Texto da busca', 'Buscar peça, marca ou modelo...', 'ph'],

  ['padTitulo', 'Nosso padrão', 'Título da seção', 'O padrão Hype Select'],
  ['padSub', 'Nosso padrão', 'Frase abaixo do título', 'Do olhar na seleção ao cuidado na entrega, cada detalhe é conferido por nós.'],
  ['pad1t', 'Nosso padrão', 'Destaque 1: título', 'Curadoria selecionada'],
  ['pad1d', 'Nosso padrão', 'Destaque 1: texto', 'Peças importadas escolhidas a dedo junto a parceiros selecionados, com conferência detalhada de qualidade e acabamento.', 'area'],
  ['pad2t', 'Nosso padrão', 'Destaque 2: título', 'Atendimento sob medida'],
  ['pad2d', 'Nosso padrão', 'Destaque 2: texto', 'Você fala direto com a curadoria: tamanho, cor e prazo confirmados antes do pagamento.', 'area'],
  ['pad3t', 'Nosso padrão', 'Destaque 3: título', 'Compra clara e segura'],
  ['pad3d', 'Nosso padrão', 'Destaque 3: texto', 'Toda peça passa por revisão de acabamento antes do despacho. Acompanhe o prazo até a entrega.', 'area'],

  ['besTitulo', 'Pedido sob medida', 'Título', 'Não achou o que procura?'],
  ['besTexto', 'Pedido sob medida', 'Texto', 'Envie o nome ou foto da peça desejada. Fazemos a curadoria junto a fornecedores parceiros e retornamos com disponibilidade, prazo e valor total — sem compromisso.', 'area'],
  ['besBtn', 'Pedido sob medida', 'Botão', 'Solicitar curadoria no WhatsApp'],

  ['comoTitulo', 'Como funciona', 'Título', 'Como funciona'],
  ['comoSub', 'Como funciona', 'Frase abaixo do título (política de pagamento)', 'Pedido confirmado mediante pagamento integral no ato: Pix com desconto, espécie ou cartão em até 10x sem juros. Não trabalhamos com sinal parcial, boleto parcelado ou pagamento na entrega.', 'area'],
  ['como1t', 'Como funciona', 'Passo 1: título', 'Escolha sua peça'],
  ['como1d', 'Como funciona', 'Passo 1: texto', 'Adicione as peças ao carrinho com o número escolhido e envie o pedido pronto pelo WhatsApp.', 'area'],
  ['como2t', 'Como funciona', 'Passo 2: título', 'Pagamento integral no ato'],
  ['como2d', 'Como funciona', 'Passo 2: texto', 'Reserva e compra imediata via Pix com desconto, espécie ou cartão em até 10x sem juros.', 'area'],
  ['como3t', 'Como funciona', 'Passo 3: título', 'Conferência e entrega'],
  ['como3d', 'Como funciona', 'Passo 3: texto', 'Acompanhe o prazo e rastreio até a data de entrega aproximada.', 'area'],

  ['clubTitulo', 'HS Club', 'Título', 'HS Club'],
  ['clubeSub', 'HS Club', 'Frase abaixo do título', 'Cada R$ 1 vira 1 ponto e 1.000 pontos valem R$ 25 na sua próxima peça. Quanto mais você volta, mais rápido acumula.', 'area'],
  ['clube1n', 'HS Club', 'Classe 1: nome', 'Select'],
  ['clube1p', 'HS Club', 'Classe 1: como entra', 'Cadastro grátis'],
  ['clube1d', 'HS Club', 'Classe 1: texto', 'Comece com 100 pontos na primeira compra. Pontos em toda compra e crédito no mês do seu aniversário.', 'area'],
  ['clube2n', 'HS Club', 'Classe 2: nome', 'Hype'],
  ['clube2p', 'HS Club', 'Classe 2: como entra', 'A partir de R$ 1.300 em 12 meses'],
  ['clube2d', 'HS Club', 'Classe 2: texto', 'Novidades 24h antes de todo mundo, prioridade nas encomendas, 25% a mais de pontos e pontos que não vencem.', 'area'],
  ['clube3n', 'HS Club', 'Classe 3: nome', 'Icon'],
  ['clube3p', 'HS Club', 'Classe 3: como entra', 'A partir de R$ 2.600 em 12 meses'],
  ['clube3d', 'HS Club', 'Classe 3: texto', 'Veja e reserve 48h antes, peça o modelo que procura, ganhe 50% a mais de pontos e entrega grátis em Belém.', 'area'],
  ['clube4t', 'HS Club', 'Linha do Círculo e da indicação', 'Círculo HS: por convite, para poucos clientes por ano. Indique amigos: eles ganham R$ 25 na primeira compra e você ganha 1.000 pontos.', 'area'],

  ['leadTitulo', 'Lista de novidades', 'Título', 'Receba novos lotes antes do Instagram'],
  ['leadSub', 'Lista de novidades', 'Frase abaixo do título', 'Deixe seu contato para acesso antecipado às peças selecionadas. Sem spam e você pode sair quando quiser.', 'area'],
  ['leadBtn', 'Lista de novidades', 'Botão', 'Entrar na lista antecipada'],
  ['leadLgpd', 'Lista de novidades', 'Texto da autorização (LGPD)', 'Autorizo a Hype Select a entrar em contato e enviar novidades pelo WhatsApp conforme a LGPD. Posso solicitar a saída a qualquer momento.', 'area'],

  ['faqTitulo', 'Perguntas frequentes', 'Título', 'Perguntas frequentes'],
  ['faqQ1', 'Perguntas frequentes', 'Pergunta 1', 'Vocês fazem venda a prazo ou por sinal?'],
  ['faqA1', 'Perguntas frequentes', 'Resposta 1', 'Não. Trabalhamos exclusivamente com pagamento integral na confirmação do pedido para garantir reserva imediata junto ao fornecedor, agilidade no processo e transparência total. Você pode pagar via Pix com desconto, espécie ou cartão em até 10x sem juros.', 'area'],
  ['faqQ2', 'Perguntas frequentes', 'Pergunta 2', 'Qual o prazo de entrega?'],
  ['faqA2', 'Perguntas frequentes', 'Resposta 2 (prazo de entrega)', 'Enviamos para todo o Brasil. Na pronta entrega, também oferecemos entrega ou retirada agendada em Belém. Sob encomenda, o prazo estimado é de 30 a 45 dias úteis após a confirmação do pagamento.', 'area'],
  ['faqQ3', 'Perguntas frequentes', 'Pergunta 3', 'Como funcionam trocas e arrependimento?'],
  ['faqA3', 'Perguntas frequentes', 'Resposta 3 (trocas e arrependimento)', 'Cada peça passa por conferência de acabamento antes da entrega. Antes de concluir seu pedido, confirme medidas, modelo e cor pelo nosso WhatsApp. Por se tratar de itens importados e de reposição restrita, não mantemos troca automática; casos pontuais são analisados individualmente pelo atendimento.', 'area'],
  ['faqQ4', 'Perguntas frequentes', 'Pergunta 4', 'As peças passam por conferência antes do envio?'],
  ['faqA4', 'Perguntas frequentes', 'Resposta 4 (conferência das peças)', 'Todas as peças são selecionadas junto a fornecedores parceiros e passam por conferência detalhada de qualidade e acabamento antes do envio ou entrega. Você recebe o comprovante completo do pedido e acompanha cada etapa pelo nosso WhatsApp.', 'area'],

  ['socIg', 'Contatos do início', 'Botão Instagram (início da página)', 'Instagram'],
  ['socWa', 'Contatos do início', 'Botão WhatsApp (início da página)', 'WhatsApp'],

  ['provTitulo', 'Depoimentos', 'Título da seção', 'O que dizem nossos clientes'],
  ['provSub', 'Depoimentos', 'Frase abaixo do título', 'Relatos reais de quem já comprou com a gente.']
];

/* Categorias padrão (editáveis no painel). Formato: [{nome, subs:[...]}] */
window.HS_CATEGORIAS_PADRAO = [
  { nome: 'Calçados', subs: ['Tênis Casual', 'Tênis de Corrida', 'Sandálias', 'Sapatos'] },
  { nome: 'Bolsas', subs: [] },
  { nome: 'Roupas', subs: [] },
  { nome: 'Acessórios', subs: ['Cintos', 'Carteiras'] },
  { nome: 'Relógios', subs: ['Relógios Masculinos'] }
];
window.hsCatsParse = function (txt) {
  return String(txt || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
    var i = l.indexOf(':'); var nome = (i < 0 ? l : l.slice(0, i)).trim();
    var subs = i < 0 ? [] : l.slice(i + 1).split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    return { nome: nome, subs: subs };
  }).filter(function (c) { return c.nome; });
};
window.hsCatsFormat = function (arr) {
  return (arr || []).map(function (c) { return c.nome + (c.subs && c.subs.length ? ': ' + c.subs.join(', ') : ''); }).join('\n');
};
/* Famílias de cor detectadas no texto de cores do produto (para o filtro da vitrine) */
window.hsCoresDe = function (txt) {
  var s = String(txt || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  var map = [['Preto', /preto|black|grafite/], ['Branco', /branco|off.?white|marfim|creme/], ['Cinza', /cinza|prata|chumbo/], ['Bege', /bege|areia|nude|camelo/],
    ['Marrom', /marrom|caramelo|chocolate|terracota|tabaco|cafe/], ['Azul', /azul|marinho|royal|navy/], ['Verde', /verde|oliva|militar|limao/],
    ['Vermelho', /vermelho|vinho|bordo|red/], ['Rosa', /rosa|pink|magenta/], ['Laranja', /laranja/], ['Amarelo', /amarelo/], ['Lilás', /lilas|roxo|violeta/], ['Dourado', /dourado|ouro/]];
  return map.filter(function (m) { return m[1].test(s); }).map(function (m) { return m[0]; });
};

/* Popups de exemplo (editáveis no painel). {nome} {nivel} {pontos} {credito} {codigo} {beneficio} funcionam para cliente com link pessoal */
window.HS_POPUPS_PADRAO = [
  { id: 'boasvindas', nome: 'Boas-vindas (quem ainda não entrou na lista)', ativo: true, publico: 'sem_lista', selo: 'Acesso antecipado', titulo: 'Novos lotes antes de todo mundo',
    texto: 'Entre na lista e receba as peças selecionadas em primeira mão, direto no WhatsApp.', botao: 'Quero receber', acao: 'lista', url: '', gatilho: 'tempo', segundos: 14, freq: 7, prioridade: 3 },
  { id: 'retorno', nome: 'Bem-vindo de volta (já visitou antes)', ativo: false, publico: 'retorno', selo: 'Novidades', titulo: 'Que bom ter você de volta',
    texto: 'Chegaram peças novas desde a sua última visita. Dê uma olhada no catálogo.', botao: 'Ver catálogo', acao: 'catalogo', url: '', gatilho: 'tempo', segundos: 8, freq: 3, prioridade: 4 },
  { id: 'clube', nome: 'Cliente HS Club (link pessoal)', ativo: true, publico: 'cliente', selo: 'HS Club · {nivel}', titulo: 'Olá, {nome}!',
    texto: 'Você tem {pontos} pontos no HS Club ({credito} em crédito). {beneficio}', botao: 'Ver novidades', acao: 'catalogo', url: '', gatilho: 'tempo', segundos: 4, freq: 3, prioridade: 8 },
  { id: 'icon', nome: 'Classe Icon (link pessoal)', ativo: false, publico: 'icon', selo: 'HS Club · Icon', titulo: '{nome}, você vê antes',
    texto: 'Os lotes novos aparecem para você 48h antes. Reserve seu tamanho direto no WhatsApp.', botao: 'Falar com a loja', acao: 'whatsapp', url: '', gatilho: 'tempo', segundos: 4, freq: 2, prioridade: 10 }
];

/* Lista de tamanhos/números a partir do texto do produto.
   Aceita "39, 40, 41", "35 ao 42", "35 a 42", "35-42", "P, M, G" e "37/38" (fica como um número só). */
window.hsTamanhosLista = function (txt) {
  var out = [];
  String(txt || '').split(/[,;\n]+/).forEach(function (parte) {
    var s = parte.trim().replace(/\.$/, '');
    if (!s) return;
    var m = s.match(/^(\d{1,3})\s*(?:ao|a|até|ate|-|–|—)\s*(\d{1,3})$/i);
    if (m) {
      var a = Number(m[1]), b = Number(m[2]);
      if (b > a && b - a <= 25) { for (var n = a; n <= b; n++) out.push(String(n)); return; }
    }
    if (/^\d{2}(\s+\d{2})+$/.test(s)) { s.split(/\s+/).forEach(function (x) { out.push(x); }); return; }
    out.push(s);
  });
  var visto = {};
  return out.filter(function (x) { var k = x.toLowerCase(); if (visto[k]) return false; visto[k] = 1; return true; });
};
/* Números em pronta entrega de um produto (campo tamProntos). */
window.hsTamProntos = function (p) {
  return (Array.isArray(p && p.tamProntos) ? p.tamProntos : []).map(function (x) { return String(x).trim(); }).filter(Boolean);
};
