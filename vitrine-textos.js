/* Textos editáveis da vitrine. Cada item: [chave, grupo, rótulo, texto padrão, "area" opcional].
   O painel (Configurações > Textos da vitrine) monta o formulário a partir desta lista.
   Na vitrine, cada elemento com data-txt="chave" troca o texto pelo valor salvo. */
window.HS_TEXTOS = [
  ['barraTopo', 'Topo e menu', 'Faixa fina no topo', 'Curadoria exclusiva de peças selecionadas'],
  ['navCatalogo', 'Topo e menu', 'Menu: catálogo', 'Catálogo'],
  ['navPadrao', 'Topo e menu', 'Menu: nosso padrão', 'Nosso padrão'],
  ['navComo', 'Topo e menu', 'Menu: como funciona', 'Como funciona'],
  ['navClub', 'Topo e menu', 'Menu: clube', 'HS Club'],
  ['navContato', 'Topo e menu', 'Menu: botão de contato', 'Falar no WhatsApp'],

  ['heroSelo', 'Início da página', 'Frase pequena acima do nome', 'Curadoria de luxo importado'],
  ['btnCatalogo', 'Início da página', 'Botão principal', 'Ver catálogo'],
  ['btnNovidades', 'Início da página', 'Botão: novidades', 'Receber novidades'],
  ['btnComo', 'Início da página', 'Botão: como funciona', 'Como funciona'],

  ['pagPixDesc', 'Formas de pagamento (faixa)', 'Pix: descrição', 'Confirmação imediata na hora do pedido.'],
  ['pagEspDesc', 'Formas de pagamento (faixa)', 'Espécie: descrição', 'Pagamento integral na confirmação local.'],
  ['pagCartDesc', 'Formas de pagamento (faixa)', 'Cartão: descrição', 'Link de pagamento seguro, valor total no ato.'],

  ['catTitulo', 'Catálogo', 'Título', 'A curadoria'],
  ['catSub', 'Catálogo', 'Frase abaixo do título', 'Peças selecionadas uma a uma. Toque em uma peça para ver fotos, detalhes e cores.'],
  ['catBusca', 'Catálogo', 'Texto da busca', 'Buscar peça ou material...', 'ph'],

  ['padTitulo', 'Nosso padrão', 'Título da seção', 'O padrão Hype Select'],
  ['padSub', 'Nosso padrão', 'Frase abaixo do título', 'Do olhar na seleção ao cuidado na entrega, cada detalhe é conferido por nós.'],
  ['pad1t', 'Nosso padrão', 'Destaque 1: título', 'Curadoria de originais'],
  ['pad1d', 'Nosso padrão', 'Destaque 1: texto', 'Peças originais e autorais, com procedência e nota fiscal.', 'area'],
  ['pad2t', 'Nosso padrão', 'Destaque 2: título', 'Atendimento sob medida'],
  ['pad2d', 'Nosso padrão', 'Destaque 2: texto', 'Você fala direto com a curadoria: tamanho, cor e prazo confirmados antes do pagamento.', 'area'],
  ['pad3t', 'Nosso padrão', 'Destaque 3: título', 'Compra clara e segura'],
  ['pad3d', 'Nosso padrão', 'Destaque 3: texto', 'Pix com desconto, espécie ou cartão em até 10x sem juros. Preço e prazo claros desde o início.', 'area'],

  ['besTitulo', 'Pedido sob medida', 'Título', 'Não achou o que procura?'],
  ['besTexto', 'Pedido sob medida', 'Texto', 'Envie o nome ou foto da peça desejada. Fazemos a curadoria junto a fornecedores verificados e retornamos com disponibilidade, prazo e valor total — sem compromisso.', 'area'],
  ['besBtn', 'Pedido sob medida', 'Botão', 'Solicitar curadoria no WhatsApp'],

  ['comoTitulo', 'Como funciona', 'Título', 'Como funciona'],
  ['comoSub', 'Como funciona', 'Frase abaixo do título (política de pagamento)', 'Pagamento integral na confirmação do pedido via Pix com desconto, espécie ou cartão em até 10x sem juros. Não trabalhamos com venda a prazo.', 'area'],
  ['como1t', 'Como funciona', 'Passo 1: título', 'Escolha sua peça'],
  ['como1d', 'Como funciona', 'Passo 1: texto', 'Toque em "Pedir" para abrir o WhatsApp com tamanho e forma de pagamento já selecionados.', 'area'],
  ['como2t', 'Como funciona', 'Passo 2: título', 'Pagamento integral no ato'],
  ['como2d', 'Como funciona', 'Passo 2: texto', 'Reserva e compra imediata via Pix com desconto, espécie ou cartão em até 10x sem juros.', 'area'],
  ['como3t', 'Como funciona', 'Passo 3: título', 'Conferência e entrega'],
  ['como3d', 'Como funciona', 'Passo 3: texto', 'Acompanhe o prazo e rastreio até a entrega. Em compras online, você conta com 7 dias de arrependimento.', 'area'],

  ['clubTitulo', 'HS Club', 'Título', 'HS Club'],
  ['clubSub', 'HS Club', 'Frase abaixo do título', 'Nosso programa de relacionamento para clientes recorrentes: 1 ponto a cada R$ 10 pagos em pedidos entregues.', 'area'],
  ['tier1n', 'HS Club', 'Nível 1: nome', 'Select'],
  ['tier1p', 'HS Club', 'Nível 1: pontos', '0 a 149 pontos'],
  ['tier1d', 'HS Club', 'Nível 1: texto', 'Acesso ao catálogo oficial, atendimento direto e acúmulo de pontos a cada pedido confirmado.', 'area'],
  ['tier2n', 'HS Club', 'Nível 2: nome', 'Black'],
  ['tier2p', 'HS Club', 'Nível 2: pontos', '150 a 399 pontos (12 meses)'],
  ['tier2d', 'HS Club', 'Nível 2: texto', 'Acesso antecipado de 24h aos novos lotes e prioridade na fila de encomendas sob medida.', 'area'],
  ['tier3n', 'HS Club', 'Nível 3: nome', 'Privé'],
  ['tier3p', 'HS Club', 'Nível 3: pontos', '400+ pontos (12 meses)'],
  ['tier3d', 'HS Club', 'Nível 3: texto', 'Atendimento concierge dedicado, embalagem especial e frete expresso local cortesia 1x por semestre.', 'area'],

  ['leadTitulo', 'Lista de novidades', 'Título', 'Receba novos lotes antes do Instagram'],
  ['leadSub', 'Lista de novidades', 'Frase abaixo do título', 'Deixe seu contato para acesso antecipado às peças selecionadas. Sem spam e você pode sair quando quiser.', 'area'],
  ['leadBtn', 'Lista de novidades', 'Botão', 'Entrar na lista antecipada'],
  ['leadLgpd', 'Lista de novidades', 'Texto da autorização (LGPD)', 'Autorizo a Hype Select a entrar em contato e enviar novidades pelo WhatsApp conforme a LGPD. Posso solicitar a saída a qualquer momento.', 'area'],

  ['faqTitulo', 'Perguntas frequentes', 'Título', 'Perguntas frequentes'],
  ['faqQ1', 'Perguntas frequentes', 'Pergunta 1', 'Vocês fazem venda a prazo ou por sinal?'],
  ['faqA1', 'Perguntas frequentes', 'Resposta 1', 'Não. Trabalhamos exclusivamente com pagamento integral na confirmação do pedido para garantir reserva imediata junto ao fornecedor, agilidade no processo e transparência total. Você pode pagar via Pix com desconto, espécie ou cartão em até 10x sem juros.', 'area'],
  ['faqQ2', 'Perguntas frequentes', 'Pergunta 2', 'Qual o prazo de entrega?'],
  ['faqA2', 'Perguntas frequentes', 'Resposta 2 (prazo de entrega)', 'Pronta entrega local (Belém/Ananindeua) ou sob encomenda de 15 a 35 dias úteis após confirmação.', 'area'],
  ['faqQ3', 'Perguntas frequentes', 'Pergunta 3', 'Como funcionam trocas e arrependimento?'],
  ['faqA3', 'Perguntas frequentes', 'Resposta 3 (trocas e arrependimento)', 'Em compras online, você conta com 7 dias após o recebimento para desistência (peça sem uso e com embalagem intacta). Defeitos de fabricação têm suporte integral.', 'area'],
  ['faqQ4', 'Perguntas frequentes', 'Pergunta 4', 'As peças têm procedência e nota fiscal?'],
  ['faqA4', 'Perguntas frequentes', 'Resposta 4 (procedência e nota fiscal)', 'Sim. Nossa curadoria trabalha exclusivamente com peças originais e marcas autorais, com procedência verificada e nota fiscal.', 'area'],

  ['socIg', 'Popup e contatos', 'Botão Instagram (início da página)', 'Instagram'],
  ['socWa', 'Popup e contatos', 'Botão WhatsApp (início da página)', 'WhatsApp'],
  ['popSelo', 'Popup e contatos', 'Popup: frase pequena', 'Acesso antecipado'],
  ['popTitulo', 'Popup e contatos', 'Popup: título', 'Novos lotes antes de todo mundo'],
  ['popTexto', 'Popup e contatos', 'Popup: texto', 'Entre na lista e receba as peças selecionadas em primeira mão, direto no WhatsApp.', 'area'],
  ['popBtn', 'Popup e contatos', 'Popup: botão principal', 'Quero receber'],
  ['popNao', 'Popup e contatos', 'Popup: botão de fechar', 'Agora não']
];
