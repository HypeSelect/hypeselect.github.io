/* Conta do cliente (cadastro, HS Club, carrinho salvo e funil).
   Usa um app Firebase com nome próprio ("cliente"), para o login do cliente nunca
   trocar a sessão do painel admin no mesmo navegador. Sem rastreadores externos:
   os eventos do funil ficam só no Firestore da loja e só para quem tem cadastro. */
(function () {
  var FLAG = 'hs_conta', NOME = 'hs_conta_nome';
  var ETAPAS = ['visita', 'viu_produto', 'carrinho', 'checkout'];
  var ctx = null, loading = null, conta = null, user = null, ready = false, waiters = [];

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (_) { return null; } }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (_) { return null; } }
  var ok = function () { return window.HS_IS_FIREBASE_READY && window.HS_IS_FIREBASE_READY(); };

  // No site oficial o login passa pelo próprio domínio (arquivos em /__/auth/), então a tela do
  // Google mostra hypeselect.com.br e o Safari não bloqueia. Fora dele, usa o domínio do Firebase.
  function cfgCliente() {
    var c = Object.assign({}, window.HS_FIREBASE_CONFIG);
    if (location.hostname === 'hypeselect.com.br') c.authDomain = 'hypeselect.com.br';
    return c;
  }

  function load() {
    if (loading) return loading;
    loading = (async function () {
      if (!ok()) throw new Error('offline');
      var ver = window.HS_FIREBASE_SDK_VERSION || '10.14.1';
      var base = 'https://www.gstatic.com/firebasejs/' + ver + '/';
      var appMod = await import(base + 'firebase-app.js');
      var a = await import(base + 'firebase-auth.js');
      var f = await import(base + 'firebase-firestore.js');
      var app = appMod.getApps().find(function (x) { return x.name === 'cliente'; }) || appMod.initializeApp(cfgCliente(), 'cliente');
      ctx = { app: app, auth: a.getAuth(app), db: f.getFirestore(app), a: a, f: f };
      ctx.auth.languageCode = 'pt';
      a.onAuthStateChanged(ctx.auth, async function (u) {
        user = u || null; conta = null;
        if (user) {
          ls(FLAG, '1');
          try { var s = await f.getDoc(f.doc(ctx.db, 'contas', user.uid)); conta = s.exists() ? s.data() : null; } catch (e) { console.debug('conta:', e && e.message); }
          if (conta && conta.nome) ls(NOME, primeiroNome(conta.nome));
        } else { ls(FLAG, null); ls(NOME, null); }
        ready = true;
        pintar();
        var w = waiters; waiters = []; w.forEach(function (fn) { try { fn(user, conta); } catch (_) {} });
        document.dispatchEvent(new CustomEvent('hs-conta', { detail: { user: user, conta: conta } }));
      });
      return ctx;
    })();
    return loading;
  }

  function primeiroNome(n) { return String(n || '').trim().split(/\s+/)[0].slice(0, 20); }

  // Barra superior: "Olá, nome" para quem entrou neste aparelho, "Entrar" para quem não entrou.
  // Usa só o que ficou salvo no aparelho, sem carregar o Firebase, para não atrasar a página.
  function pintar() {
    var on = ls(FLAG) === '1', nome = ls(NOME);
    document.querySelectorAll('[data-acc-link]').forEach(function (a) {
      a.textContent = on ? (nome ? 'Olá, ' + nome : 'Minha conta') : 'Entrar';
      a.title = on ? 'Minha conta' : 'Entrar ou criar conta';
    });
    document.querySelectorAll('[data-acc-hero]').forEach(function (a) { a.textContent = on ? 'Minha conta' : 'Entrar / Cadastrar'; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pintar); else pintar();

  function quando() {
    return new Promise(function (res) { if (ready) res(user); else waiters.push(function (u) { res(u); }); });
  }

  async function salvar(dados) {
    if (!ctx || !user) throw new Error('sem login');
    var f = ctx.f;
    var d = Object.assign({}, dados, { atualizadoEm: f.serverTimestamp() });
    if (!conta) d.criadoEm = f.serverTimestamp();
    await f.setDoc(f.doc(ctx.db, 'contas', user.uid), d, { merge: true });
    var s = await f.getDoc(f.doc(ctx.db, 'contas', user.uid));
    conta = s.exists() ? s.data() : conta;
    return conta;
  }

  // Marca uma etapa do funil (no máximo uma vez por sessão para cada etapa/peça).
  async function evento(tipo, peca) {
    if (!user || !conta || ETAPAS.indexOf(tipo) < 0) return;
    var key = 'hs_ev_' + tipo + (peca && peca.id ? '_' + peca.id : '');
    if (tipo === 'visita') key += '_' + new Date().toISOString().slice(0, 10);
    if (ss(key)) return; ss(key, '1');
    var f = ctx.f, upd = {};
    upd['funil.' + tipo] = f.serverTimestamp();
    upd.atualizadoEm = f.serverTimestamp();
    if (tipo === 'viu_produto' && peca) {
      var v = (Array.isArray(conta.vistos) ? conta.vistos : []).filter(function (x) { return x && x.id !== peca.id; });
      v.unshift({ id: String(peca.id).slice(0, 60), nome: String(peca.nome || '').slice(0, 100), em: Date.now() });
      upd.vistos = v.slice(0, 12); conta.vistos = upd.vistos;
    }
    try { await f.updateDoc(f.doc(ctx.db, 'contas', user.uid), upd); } catch (e) { console.debug('funil:', e && e.message); }
  }

  async function salvarCarrinho(c) {
    if (!user || !conta) return;
    var f = ctx.f;
    try {
      await f.updateDoc(f.doc(ctx.db, 'contas', user.uid), { carrinho: Object.assign({}, c, { atualizadoEm: Date.now() }), atualizadoEm: f.serverTimestamp() });
      conta.carrinho = c;
    } catch (e) { console.debug('carrinho:', e && e.message); }
  }

  window.HSConta = {
    temSessao: function () { return ls(FLAG) === '1'; },
    pintar: pintar,
    // Leva ao login e, depois de entrar, volta para onde a pessoa estava (ex.: o carrinho).
    entrar: function (volta) { ss('hs_volta', volta || location.pathname + location.hash); location.href = 'minha-conta.html'; },
    load: load, quando: quando, salvar: salvar, evento: evento, salvarCarrinho: salvarCarrinho,
    get ctx() { return ctx; }, get user() { return user; }, get conta() { return conta; }
  };
})();
