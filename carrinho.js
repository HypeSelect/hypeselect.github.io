/* Carrinho da vitrine. Guarda os itens no aparelho e fecha o pedido pelo WhatsApp.
   Cliente com cadastro: o carrinho fica salvo na conta (e entra no funil do painel).
   Visitante: só vai para a loja se ele informar nome e WhatsApp e autorizar o contato. */
(function () {
  var KEY = 'hs_cart_v1', GKEY = 'hs_cart_guest';
  var V = function () { return window.__hsVit; };
  var C = function () { return window.HSConta; };
  var itens = [], pay = 'Pix', timer = null;

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (_) { return null; } }
  try { var raw = JSON.parse(ls(KEY) || 'null'); if (raw && Array.isArray(raw.itens)) { itens = raw.itens.slice(0, 30); pay = raw.pay || 'Pix'; } } catch (_) {}
  var esc = function (s) { return V() ? V().esc(s) : String(s || ''); };
  var brl = function (v) { return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); };
  var rid = function () { var b = new Uint8Array(15); crypto.getRandomValues(b); return Array.from(b, function (x) { return 'abcdefghijkmnpqrstuvwxyz23456789'[x % 32]; }).join(''); };

  function totais() {
    var pix = 0, cheio = 0, parc = 99;
    itens.forEach(function (i) { pix += i.pix * i.qtd; cheio += i.cheio * i.qtd; parc = Math.min(parc, i.parcelas || 10); });
    return { pix: pix, cheio: cheio, parcelas: parc === 99 ? 10 : parc, qtd: itens.reduce(function (s, i) { return s + i.qtd; }, 0) };
  }
  function resumo() {
    var t = totais();
    return { itens: itens.map(function (i) { return { id: i.id, nome: i.nome, sku: i.sku || '', cor: i.cor || '', tam: i.tam || '', pronta: !!i.pronta, prazo: i.prazo || 0, pix: i.pix, cheio: i.cheio, qtd: i.qtd }; }),
      valorPix: Math.round(t.pix * 100) / 100, valorCheio: Math.round(t.cheio * 100) / 100, pagamento: pay };
  }

  function persist(remoto) {
    ls(KEY, JSON.stringify({ itens: itens, pay: pay, t: Date.now() }));
    render();
    if (remoto === false) return;
    clearTimeout(timer);
    timer = setTimeout(sync, 1500);
  }
  async function sync() {
    var c = C();
    if (c && c.user && c.conta) { await c.salvarCarrinho(resumo()); return; }
    var g = guest();
    if (g && g.id) await salvarGuest(g.status || 'aberto', g);
  }
  function guest() { try { return JSON.parse(ls(GKEY) || 'null'); } catch (_) { return null; } }

  async function salvarGuest(status, g) {
    var v = V(); if (!v || !v.fb) return;
    var f = v.fb.mod, r = resumo();
    var d = Object.assign({ nome: g.nome, whatsapp: g.whatsapp, contatoOk: true, status: status, origem: 'site', ref: v.refCode() || '', atualizadoEm: f.serverTimestamp() }, r);
    if (!g.id) { g.id = rid(); d.criadoEm = f.serverTimestamp(); }
    try {
      if (!itens.length) { await f.deleteDoc(f.doc(v.fb.db, 'carrinhos', g.id)); ls(GKEY, null); return; }
      await f.setDoc(f.doc(v.fb.db, 'carrinhos', g.id), d, { merge: true });
      g.status = status; ls(GKEY, JSON.stringify(g));
    } catch (e) {
      console.debug('carrinho visitante:', e && e.message);
      if (!d.criadoEm) { g.id = ''; ls(GKEY, JSON.stringify(g)); }
    }
  }

  function add(p, tam) {
    var v = V(); if (!v) return;
    var pr = v.prices(p);
    var pronta = tam ? v.tamPronto(p, tam) : (v.temPronta(p) && !v.prontosDe(p).length);
    var ex = itens.find(function (i) { return i.id === p.id && i.tam === (tam || ''); });
    if (ex) ex.qtd = Math.min(5, ex.qtd + 1);
    else itens.push({ id: p.id, nome: p.nome, sku: p.sku || '', cor: p.cores || '', tam: tam || '', pronta: pronta, prazo: v.prazoDe(p),
      pix: pr.pix, cheio: pr.cheio, parcelas: pr.parcelas, calcado: v.ehCalcado(p), qtd: 1 });
    if (itens.length > 30) itens = itens.slice(-30);
    v.track('AddToCart', { content_name: p.nome, content_ids: [p.id], value: pr.pix, currency: 'BRL' });
    if (C() && C().user) C().evento('carrinho');
    persist();
    confirmar(p, tam, pronta, pr);
  }

  // Confirmação ao adicionar (como nas grandes lojas): continuar comprando ou ir ao carrinho.
  var ok = document.createElement('div');
  ok.className = 'cart-ok'; ok.setAttribute('role', 'status'); ok.setAttribute('aria-live', 'polite');
  document.body.appendChild(ok);
  var okTimer = null;
  function confirmar(p, tam, pronta, pr) {
    var t = totais(), v = V(), src = v && v.fotosDe(p)[0];
    ok.innerHTML = '<div class="cart-ok-head"><b>✓ Adicionado ao carrinho</b><button type="button" class="cart-x" data-ok-x aria-label="Fechar">×</button></div>' +
      '<div class="cart-ok-item">' + (src ? '<img src="' + esc(src) + '" alt="" />' : '<span></span>') + '<div><strong>' + esc(p.nome) + '</strong><small>' +
      esc([p.cores, tam ? (v.ehCalcado(p) ? 'nº ' : 'tam. ') + tam : ''].filter(Boolean).join(' · ')) + '</small><small class="' + (pronta ? 'ok' : '') + '">' +
      (pronta ? 'Pronta entrega' : 'Encomenda · ' + v.prazoFmt(v.prazoDe(p))) + '</small><b>' + brl(pr.pix) + ' no Pix</b></div></div>' +
      '<p class="cart-ok-sum">Carrinho: ' + t.qtd + ' ' + (t.qtd === 1 ? 'peça' : 'peças') + ' · ' + brl(t.pix) + ' no Pix ou ' + t.parcelas + 'x de ' + brl(t.cheio / t.parcelas) + '</p>' +
      '<div class="cart-ok-btns"><button type="button" class="btn btn-sm" data-ok-x>Continuar comprando</button><button type="button" class="btn btn-primary btn-sm" data-ok-ver>Ver carrinho</button></div>' +
      (C() && C().temSessao() ? '' : '<p class="cart-ok-login">Para salvar o carrinho e somar pontos no HS Club, <button type="button" data-entrar>entre ou crie sua conta</button>.</p>');
    ok.querySelectorAll('[data-ok-x]').forEach(function (b) { b.onclick = fecharOk; });
    ok.querySelector('[data-ok-ver]').onclick = function () { fecharOk(); abrir(); };
    ok.querySelectorAll('[data-entrar]').forEach(function (b) { b.onclick = entrar; });
    ok.classList.add('show');
    clearTimeout(okTimer); okTimer = setTimeout(fecharOk, 7000);
  }
  function fecharOk() { ok.classList.remove('show'); clearTimeout(okTimer); }
  ok.addEventListener('mouseenter', function () { clearTimeout(okTimer); });

  function msgWhatsApp(nome) {
    var t = totais();
    var linhas = itens.map(function (i, n) {
      return (n + 1) + '. *' + i.nome + '*' + (i.sku ? ' (' + i.sku + ')' : '') + (i.cor ? ' · ' + i.cor : '') +
        (i.tam ? ' · ' + (i.calcado ? 'nº ' : 'tam. ') + i.tam : '') + (i.qtd > 1 ? ' · ' + i.qtd + ' un.' : '') +
        ' · ' + (i.pronta ? 'pronta entrega' : 'encomenda (' + V().prazoFmt(i.prazo) + ')') + ' · ' + (pay === 'Cartão' ? brl(i.cheio * i.qtd) + ' no cartão' : brl(i.pix * i.qtd) + (pay === 'Pix' ? ' no Pix' : ' em espécie'));
    });
    var forma = pay === 'Cartão' ? brl(t.cheio) + ' em até ' + t.parcelas + 'x de ' + brl(t.cheio / t.parcelas) + ' sem juros no cartão'
      : pay === 'Espécie' ? brl(t.pix) + ' em espécie' : brl(t.pix) + ' no Pix';
    var fim = ['', 'Total: ' + forma];
    if (nome) fim.push('Nome: ' + nome);
    fim.push('Podemos confirmar a disponibilidade?');
    return ['Olá! Quero finalizar meu carrinho:', ''].concat(linhas, fim).join('\n');
  }

  // ---------- Interface ----------
  var el = document.createElement('div');
  el.innerHTML =
    '<button type="button" class="cart-float" id="cartFloat" aria-label="Abrir carrinho">Carrinho <b id="cartCount">0</b></button>' +
    '<div class="cart-bg" id="cartBg" aria-hidden="true"><aside class="cart" role="dialog" aria-modal="true" aria-labelledby="cartTitle">' +
    '<div class="cart-head"><h3 id="cartTitle">Seu carrinho</h3><button type="button" class="cart-x" id="cartX" aria-label="Fechar">×</button></div>' +
    '<div class="cart-body" id="cartBody"></div></aside></div>';
  document.body.appendChild(el);
  var bg = document.getElementById('cartBg'), body = document.getElementById('cartBody');

  function abrir() { bg.classList.add('open'); render(); bg.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function fechar() { bg.classList.remove('open'); bg.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  document.getElementById('cartX').onclick = fechar;
  document.getElementById('cartFloat').onclick = abrir;
  bg.addEventListener('click', function (e) { if (e.target === bg) fechar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bg.classList.contains('open')) fechar(); });
  document.querySelectorAll('[data-cart-open]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); abrir(); }); });

  function foto(id) {
    var v = V(), p = v && v.products.find(function (x) { return x.id === id; });
    var src = p && v.fotosDe(p)[0];
    return src ? '<img src="' + esc(src) + '" alt="" loading="lazy" />' : '<span></span>';
  }

  function render(etapa) {
    var t = totais();
    document.getElementById('cartCount').textContent = t.qtd;
    document.getElementById('cartFloat').classList.toggle('show', t.qtd > 0);
    document.querySelectorAll('[data-cart-count]').forEach(function (b) { b.textContent = t.qtd ? '(' + t.qtd + ')' : ''; });
    if (!bg.classList.contains('open') && !etapa) return;
    if (!itens.length) {
      body.innerHTML = '<p class="cart-empty">Seu carrinho está vazio. Escolha uma peça no catálogo e toque em "Adicionar ao carrinho".</p>';
      return;
    }
    var c = C(), logado = c && c.user && c.conta, g = guest() || {};
    var misto = itens.some(function (i) { return i.pronta; }) && itens.some(function (i) { return !i.pronta; });
    var lista = itens.map(function (i, n) {
      return '<div class="cart-item">' + foto(i.id) + '<div><strong>' + esc(i.nome) + '</strong><small>' +
        esc([i.cor, i.tam ? (i.calcado ? 'nº ' : 'tam. ') + i.tam : ''].filter(Boolean).join(' · ')) + '</small>' +
        '<small class="' + (i.pronta ? 'ok' : '') + '">' + (i.pronta ? 'Pronta entrega' : 'Encomenda · ' + V().prazoFmt(i.prazo)) + '</small>' +
        '<div class="cart-qty"><button type="button" data-q="' + n + '" data-d="-1" aria-label="Menos">−</button><span>' + i.qtd + '</span><button type="button" data-q="' + n + '" data-d="1" aria-label="Mais">+</button>' +
        '<button type="button" class="cart-rm" data-rm="' + n + '">Remover</button></div></div><b>' + brl(i.pix * i.qtd) + '</b></div>';
    }).join('');
    var forma = ['Pix', 'Espécie', 'Cartão'].map(function (f) {
      return '<button type="button" class="opt-pill ' + (pay === f ? 'active' : '') + '" data-pay-c="' + f + '">' + (f === 'Cartão' ? 'Cartão até ' + t.parcelas + 'x' : f) + '</button>';
    }).join('');
    var desc = t.cheio - t.pix;
    var resumoTot = '<div class="cart-sums"><div><span>Subtotal (' + t.qtd + ' ' + (t.qtd === 1 ? 'peça' : 'peças') + ')</span><span>' + brl(t.cheio) + '</span></div>' +
      (pay !== 'Cartão' && desc > 0.009 ? '<div class="ok"><span>Desconto ' + (pay === 'Pix' ? 'no Pix' : 'em espécie') + '</span><span>−' + brl(desc) + '</span></div>' : '') +
      '<div><span>Frete</span><span>combinado no WhatsApp</span></div></div>';
    var temEnc = itens.some(function (i) { return !i.pronta; });
    var cond = '<ul class="cart-cond"><li>Pix com desconto ou cartão em até ' + t.parcelas + 'x sem juros, pagamento integral no ato.</li>' +
      (temEnc ? '<li>Encomenda: prazo estimado de 30 a 45 dias úteis após o pagamento.</li>' : '') +
      (itens.some(function (i) { return i.pronta; }) ? '<li>Pronta entrega: envio após a confirmação do pagamento.</li>' : '') +
      '<li>Envio para todo o Brasil.</li></ul>';
    var total = pay === 'Cartão' ? brl(t.cheio) + '<small>em até ' + t.parcelas + 'x de ' + brl(t.cheio / t.parcelas) + ' sem juros</small>'
      : brl(t.pix) + '<small>' + (pay === 'Pix' ? 'no Pix' : 'em espécie') + ' · ' + brl(t.cheio) + ' no cartão</small>';
    var form = logado
      ? '<p class="cart-note">Pedido em nome de <b>' + esc(c.conta.nome) + '</b> · ' + esc(c.conta.whatsapp) + '. Seu carrinho fica salvo na sua conta.</p>'
      : '<div class="cart-form" id="cartForm"' + (etapa === 'dados' ? '' : ' hidden') + '>' +
        '<label>Seu nome<input id="cgNome" maxlength="100" autocomplete="name" value="' + esc(g.nome || '') + '" /></label>' +
        '<label>WhatsApp com DDD<input id="cgWa" maxlength="25" inputmode="tel" autocomplete="tel" value="' + esc(g.whatsapp || '') + '" /></label>' +
        '<label class="cart-chk"><input type="checkbox" id="cgOk"' + (g.id ? ' checked' : '') + ' /> <span>Guardar meu carrinho e autorizar a Hype Select a me chamar no WhatsApp para ajudar a concluir a compra. Posso pedir a exclusão a qualquer momento (<a href="privacidade.html" target="_blank">privacidade</a>).</span></label>' +
        '</div>';
    var login = logado ? '' : '<div class="cart-login"><b>Entre ou crie sua conta</b><span>Seu carrinho fica salvo, você acompanha seus pedidos e soma pontos no HS Club.</span>' +
      '<button type="button" class="btn btn-primary btn-block" data-entrar>Entrar ou criar conta</button></div>';
    body.innerHTML = '<div class="cart-list">' + lista + '</div>' +
      (misto ? '<p class="cart-note">Seu carrinho tem itens de pronta entrega e de encomenda. Combinamos o envio pelo WhatsApp.</p>' : '') +
      '<div class="cart-pay"><span>Forma de pagamento (integral no ato)</span><div class="opt-pills">' + forma + '</div></div>' +
      resumoTot + '<div class="cart-total"><span>Total</span><b>' + total + '</b></div>' + cond + login + form +
      '<button type="button" class="btn ' + (logado || etapa === 'dados' ? 'btn-primary ' : '') + 'btn-block" id="cartGo">' + (logado || etapa === 'dados' ? 'Enviar pedido pelo WhatsApp' : 'Continuar sem cadastro') + '</button>' +
      '<p class="cart-msg" id="cartMsg"></p>' +
      '<button type="button" class="btn btn-block" id="cartMore">Continuar comprando</button>' +
      '<button type="button" class="cart-clear" id="cartClear">Esvaziar carrinho</button>';

    body.querySelectorAll('[data-q]').forEach(function (b) { b.onclick = function () { var i = itens[+b.dataset.q]; i.qtd = Math.max(1, Math.min(5, i.qtd + Number(b.dataset.d))); persist(); }; });
    body.querySelectorAll('[data-rm]').forEach(function (b) { b.onclick = function () { itens.splice(+b.dataset.rm, 1); persist(); }; });
    body.querySelectorAll('[data-pay-c]').forEach(function (b) { b.onclick = function () { pay = b.dataset.payC; persist(); }; });
    document.getElementById('cartClear').onclick = function () { if (confirm('Tirar todas as peças do carrinho?')) { itens = []; persist(); } };
    document.getElementById('cartMore').onclick = function () { fechar(); var c = document.getElementById('catalogo'); if (c) c.scrollIntoView({ behavior: 'smooth' }); };
    document.getElementById('cartGo').onclick = finalizar;
    body.querySelectorAll('[data-entrar]').forEach(function (b) { b.onclick = entrar; });
  }

  function entrar() {
    var c = C();
    if (c && c.entrar) c.entrar(location.pathname + '#carrinho'); else location.href = 'minha-conta.html';
  }

  async function finalizar() {
    var c = C(), v = V(), msg = document.getElementById('cartMsg');
    if (c && c.user && c.conta) {
      c.evento('checkout');
      await c.salvarCarrinho(Object.assign(resumo(), { enviadoEm: Date.now() }));
      v.track('InitiateCheckout', { value: totais().pix, currency: 'BRL', num_items: totais().qtd });
      v.openWhatsApp(msgWhatsApp(c.conta.nome));
      return;
    }
    var form = document.getElementById('cartForm');
    if (form.hidden) { render('dados'); document.getElementById('cgNome').focus(); return; }
    var nome = document.getElementById('cgNome').value.trim(), wa = document.getElementById('cgWa').value.trim(), okc = document.getElementById('cgOk').checked;
    if (nome.length < 2) { msg.textContent = 'Informe seu nome.'; return; }
    if (wa.replace(/\D/g, '').length < 10) { msg.textContent = 'Informe seu WhatsApp com DDD.'; return; }
    var g = guest() || {};
    g.nome = nome.slice(0, 100); g.whatsapp = wa.slice(0, 25);
    if (okc) await salvarGuest('whatsapp', g);
    else { if (g.id) { try { await v.fb.mod.deleteDoc(v.fb.mod.doc(v.fb.db, 'carrinhos', g.id)); } catch (_) {} } ls(GKEY, JSON.stringify({ nome: g.nome, whatsapp: g.whatsapp })); }
    v.track('InitiateCheckout', { value: totais().pix, currency: 'BRL', num_items: totais().qtd });
    v.openWhatsApp(msgWhatsApp(nome));
  }

  // Cliente com cadastro: junta o carrinho do aparelho com o salvo na conta.
  document.addEventListener('hs-conta', function (e) {
    var ct = e.detail && e.detail.conta;
    if (ct && ct.carrinho && Array.isArray(ct.carrinho.itens) && ct.carrinho.itens.length) {
      var local = {}; itens.forEach(function (i) { local[i.id + '|' + i.tam] = 1; });
      ct.carrinho.itens.forEach(function (i) { if (!local[i.id + '|' + (i.tam || '')] && itens.length < 30) itens.push(Object.assign({ parcelas: 10, calcado: /^\d{2}$/.test(i.tam || '') }, i)); });
      persist(false);
      if (itens.length !== ct.carrinho.itens.length) sync();
    } else if (ct && itens.length) sync();
    render();
  });

  window.HSCarrinho = { add: add, abrir: abrir, get qtd() { return totais().qtd; } };
  render();
  if (location.hash === '#carrinho') setTimeout(abrir, 300);
})();
