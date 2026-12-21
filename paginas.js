/* Páginas institucionais: preenche nome da loja, WhatsApp e Instagram com o que está salvo no painel
   (config_publica/loja). Sem internet, ficam os valores padrão do firebase-config.js. */
(function () {
  var base = window.HS_DEFAULT_PUBLIC || {};

  function aplicar(cfg) {
    var nome = cfg.nomeLoja || 'Hype Select';
    var wa = String(cfg.whatsapp || '5591992707378').replace(/\D/g, '');
    var waTxt = cfg.whatsappDisplay || '(91) 99270-7378';
    var ig = cfg.instagramUrl || 'https://instagram.com/hypeselect.br';
    var arroba = cfg.arroba || '@hypeselect.br';
    document.querySelectorAll('[data-brand]').forEach(function (el) { el.textContent = nome; });
    document.querySelectorAll('[data-wa]').forEach(function (el) {
      var msg = el.getAttribute('data-wa') || 'Olá! Vim pelo site da Hype Select e gostaria de atendimento.';
      el.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(msg);
      el.target = '_blank';
      el.rel = 'noopener';
    });
    document.querySelectorAll('[data-wa-display]').forEach(function (el) { el.textContent = waTxt; });
    document.querySelectorAll('[data-ig]').forEach(function (el) { el.href = ig; el.target = '_blank'; el.rel = 'noopener'; });
    document.querySelectorAll('[data-ig-display]').forEach(function (el) { el.textContent = arroba; });
  }

  aplicar(base);

  // Link da conta na barra superior: "Olá, nome" para quem entrou, "Entrar" para quem não entrou.
  var nav = document.querySelector('.site-nav nav');
  if (nav && !nav.querySelector('[data-acc-link]')) {
    var a = document.createElement('a');
    a.href = 'minha-conta.html'; a.className = 'nav-acc'; a.setAttribute('data-acc-link', '');
    var on = false, nm = '';
    try { on = localStorage.getItem('hs_conta') === '1'; nm = localStorage.getItem('hs_conta_nome') || ''; } catch (_) {}
    a.textContent = on ? (nm ? 'Olá, ' + nm : 'Minha conta') : 'Entrar';
    if (/minha-conta\.html$/.test(location.pathname)) a.setAttribute('aria-current', 'page');
    nav.insertBefore(a, nav.querySelector('.btn'));
  }

  var c = window.HS_FIREBASE_CONFIG || {};
  if (!window.fetch || !c.apiKey || !c.projectId || !/^https?:$/.test(location.protocol)) return;
  fetch('https://firestore.googleapis.com/v1/projects/' + c.projectId + '/databases/(default)/documents/config_publica/loja?key=' + c.apiKey, { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.fields) return;
      var cfg = {};
      Object.keys(base).forEach(function (k) { cfg[k] = base[k]; });
      Object.keys(d.fields).forEach(function (k) {
        var v = d.fields[k];
        if (v && 'stringValue' in v && v.stringValue) cfg[k] = v.stringValue;
      });
      aplicar(cfg);
    })
    .catch(function () {});
})();
