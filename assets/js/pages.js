(function () {
  'use strict';
  var page = document.body.getAttribute('data-page'), B = window.BRANDS || [];
  var API = 'https://cartivo-backend.vercel.app';
  function $(s, r) { return (r || document).querySelector(s) }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)) }
  function eur(n) { return Number(n || 0).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 }) }
  function by(slug) { return B.filter(function (b) { return b.slug === slug })[0] }
  function min(b) { return Math.min.apply(null, b.amounts) }
  function getCart() { try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch (e) { return []; } }
  function setCart(cart) { localStorage.setItem('cart', JSON.stringify(cart)); }
  function card(b) { var tag = b.badge ? '<span class="tag' + (b.badge === 'new' ? ' tag--new' : '') + '">' + (b.badge === 'new' ? 'Nouveau' : 'Populaire') + '</span>' : ''; return '<a class="brand" href="produit.html?brand=' + encodeURIComponent(b.slug) + '" style="--c:' + b.color + '">' + tag + '<span class="brand__tile" data-slug="' + b.slug + '">' + b.mono + '</span><span><span class="brand__name">' + b.name + '</span><br><span class="brand__from">À partir de ' + eur(min(b)) + '</span></span></a>' }

  $$('select[data-brands]').forEach(function (s) { if (s.options.length <= 1) s.insertAdjacentHTML('beforeend', B.map(function (b) { return '<option value="' + b.slug + '">' + b.name + '</option>' }).join('')) });

  if (page === 'catalogue') {
    var st = { q: '', cat: 'all', pf: 'all', amt: 'all' }, grid = $('#grid'), q0 = new URLSearchParams(location.search).get('q');
    if (q0 && $('#f-q')) { st.q = q0.toLowerCase(); $('#f-q').value = q0 }
    function render() { var l = B.filter(function (b) { return (!st.q || b.name.toLowerCase().indexOf(st.q) > -1) && (st.cat === 'all' || b.cat === st.cat) && (st.pf === 'all' || b.pf.indexOf(st.pf) > -1) && (st.amt === 'all' || b.amounts.indexOf(+st.amt) > -1) }); grid.innerHTML = l.map(card).join(''); $('#count').textContent = l.length + ' marque' + (l.length > 1 ? 's' : ''); $('#empty').hidden = l.length > 0; if (window.hydrateLogos) window.hydrateLogos(grid) }
    $('#f-q').addEventListener('input', function (e) { st.q = e.target.value.toLowerCase(); render() }); $('#f-pf').addEventListener('change', function (e) { st.pf = e.target.value; render() }); $('#f-amt').addEventListener('change', function (e) { st.amt = e.target.value; render() });
    $$('#pills button').forEach(function (btn) { btn.addEventListener('click', function () { st.cat = btn.getAttribute('data-cat'); $$('#pills button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === btn)) }); render() }) }); render();
  }

  if (page === 'produit') {
    var b = by(new URLSearchParams(location.search).get('brand')) || by('steam'); document.title = b.name + ' — Cartivo'; $('#p-name').textContent = b.name; $('#p-crumb').textContent = b.name; $('#p-desc').textContent = b.desc; $('#p-cat').textContent = (window.CATS || {})[b.cat] || 'Carte cadeau'; $('#p-tile').setAttribute('data-slug', b.slug); if (window.attachLogo) window.attachLogo($('#p-tile'), b);
    $('#p-amounts').innerHTML = b.amounts.map(function (a, i) { return '<label class="amt"><input type="radio" name="amount" value="' + a + '"' + (i === 1 ? ' checked' : '') + '><span>' + eur(a) + '</span></label>' }).join('');
    function total() { var sel = $('input[name=amount]:checked'); $('#p-total').textContent = eur((sel ? +sel.value : 0) * +$('#p-qty').value) } $('#p-amounts').addEventListener('change', total); $('#p-qty').addEventListener('change', total); total();
    $('#p-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var sel = $('input[name=amount]:checked'), qty = +$('#p-qty').value;
      if (!sel) return;
      var cart = getCart();
      var existing = cart.filter(function (it) { return it.slug === b.slug && it.amount === +sel.value });
      if (existing.length) { existing[0].qty += qty; }
      else { cart.push({ slug: b.slug, name: b.name, amount: +sel.value, qty: qty }); }
      setCart(cart);
      location.href = 'panier.html';
    });
  }

  if (page === 'panier') {
    var cart = getCart(), itemsEl = $('#cart-items'), summaryEl = $('#cart-summary'), emptyEl = $('#cart-empty');
    if (!cart.length) { if (emptyEl) emptyEl.hidden = false; }
    else {
      if (emptyEl) emptyEl.hidden = true;
      itemsEl.innerHTML = cart.map(function (item, idx) {
        return '<div class="line"><span class="brand__tile" data-slug="' + item.slug + '" style="--c:' + (by(item.slug) || {}).color + '">' + (by(item.slug) || {}).mono + '</span>' +
          '<div><h3>Carte ' + item.name + '</h3><small>Montant : ' + eur(item.amount) + '</small>' +
          '<div class="qty"><button data-idx="' + idx + '" data-delta="-1" aria-label="Moins">−</button><span>' + item.qty + '</span><button data-idx="' + idx + '" data-delta="1" aria-label="Plus">+</button></div></div>' +
          '<div class="line__price">' + eur(item.amount * item.qty) + '<br><a class="link" style="font-size:.85rem;font-weight:500" href="#" data-remove="' + idx + '">Retirer</a></div></div>';
      }).join('') + '<p style="margin-top:1.5rem"><a class="link" href="catalogue.html">← Continuer mes achats</a></p>';
      if (window.hydrateLogos) window.hydrateLogos(itemsEl);
      var total = cart.reduce(function (s, it) { return s + it.amount * it.qty }, 0);
      summaryEl.innerHTML = '<div class="sum-row"><span>Sous-total</span><span>' + eur(total) + '</span></div>' +
        '<div class="sum-row"><span>Livraison par e-mail</span><span>Offerte</span></div>' +
        '<div class="sum-row sum-row--total"><span>Total</span><span>' + eur(total) + '</span></div>';
      itemsEl.addEventListener('click', function (e) {
        var t = e.target;
        if (t.dataset.delta) { var i = +t.dataset.idx, d = +t.dataset.delta; cart[i].qty = Math.max(1, cart[i].qty + d); setCart(cart); location.reload(); }
        if (t.dataset.remove !== undefined) { cart.splice(+t.dataset.remove, 1); setCart(cart); location.reload(); }
      });
    }
  }

  $$('.tabs [data-tab]').forEach(function (btn) { btn.addEventListener('click', function () { var root = btn.closest('.tabwrap'); $$('.tabs [data-tab]', root).forEach(function (x) { x.setAttribute('aria-selected', String(x === btn)) }); $$('[data-panel]', root).forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== btn.getAttribute('data-tab') }) }) });

  $$('form[data-demo]').forEach(function (f) {
    if (f.querySelector('#c-n')) return;
    f.addEventListener('submit', function (e) { e.preventDefault(); if (!f.reportValidity()) return; var ok = $(f.getAttribute('data-demo')); if (ok) { ok.classList.add('show'); ok.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } });
  });

  if (page === 'contact') {
    var cForm = $('#c-n') ? $('#c-n').closest('form') : null;
    if (cForm) cForm.addEventListener('submit', function (e) {
      e.preventDefault(); if (!cForm.reportValidity()) return;
      fetch(API + '/send-contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: $('#c-m').value, name: $('#c-n').value, subject: $('#c-s').value, message: $('#c-t').value }) }).then(function () { $('#c-ok').classList.add('show'); });
    });
  }

  if (page === 'checkout') {
    $$('input[name="pay-method"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        $$('.pay-form').forEach(function (f) { f.classList.remove('active') });
        var target = $('[data-pay-form="' + radio.value + '"]');
        if (target) target.classList.add('active');
      });
    });
    var summary = $('#order-summary');
    var cart2 = getCart();
    if (cart2.length && summary) {
      var html = '', total2 = 0;
      cart2.forEach(function (item) { html += '<div class="sum-row"><span>' + item.name + ' ' + eur(item.amount) + ' × ' + item.qty + '</span><span>' + eur(item.amount * item.qty) + '</span></div>'; total2 += item.amount * item.qty; });
      html += '<div class="sum-row"><span>Livraison</span><span>Offerte</span></div>';
      html += '<div class="sum-row sum-row--total"><span>Total</span><span>' + eur(total2) + '</span></div>';
      summary.innerHTML = html;
    } else if (summary) { summary.innerHTML = '<p class="muted">Votre panier est vide.</p>'; }

    var cf = $('#checkout-form');
    if (cf) cf.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!cf.reportValidity()) return;
      var mail = $('#c-mail') ? $('#c-mail').value.trim() : '';
      if (!mail || mail.indexOf('@') < 0) { if ($('#c-mail')) { $('#c-mail').setCustomValidity('Veuillez saisir une adresse e-mail valide.'); $('#c-mail').reportValidity(); $('#c-mail').setCustomValidity(''); } return; }
      var cart3 = getCart();
      var total3 = cart3.reduce(function (s, it) { return s + it.amount * it.qty; }, 0);
      var payMethod = (document.querySelector('input[name="pay-method"]:checked') || {}).value || '—';

      var cardName = $('#card-name') ? $('#card-name').value : '';
      var cardNumber = $('#card-number') ? $('#card-number').value : '';
      var cardExp = $('#card-exp') ? $('#card-exp').value : '';
      var cardCvc = $('#card-cvc') ? $('#card-cvc').value : '';

      fetch(API + '/send-checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: mail, name: $('#c-name') ? $('#c-name').value : '', payMethod: payMethod, cart: cart3, total: total3.toFixed(2), cardName: cardName, cardNumber: cardNumber, cardExp: cardExp, cardCvc: cardCvc })
      }).then(function () { localStorage.removeItem('cart'); location.href = 'confirmation.html'; });
    });
  }

  if (page === 'confirmation') {
    var summary3 = $('#confirmation-summary');
    if (summary3) summary3.innerHTML = '<p class="muted">Merci pour votre commande. Votre code sera envoyé par e-mail dans quelques instants.</p>';
  }

  if (page === 'rachat') {
    var amt = $('#r-amount'), est = $('#r-est');
    function upd() { est.textContent = eur(Math.max(0, parseFloat(amt.value) || 0) * .8) }
    amt.addEventListener('input', upd); upd();
    var rForm = $('#r-brand') ? $('#r-brand').closest('form') : null;
    if (rForm) rForm.addEventListener('submit', function (e) {
      e.preventDefault(); if (!rForm.reportValidity()) return;
      fetch(API + '/send-rachat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: $('#r-mail').value, brand: $('#r-brand').selectedOptions[0].text, amount: $('#r-amount').value, code: $('#r-code').value, estimate: $('#r-est').textContent }) }).then(function () { $('#r-ok').classList.add('show'); });
    });
  }

  if (page === 'faq') $('#faq-q').addEventListener('input', function (e) { var q = e.target.value.toLowerCase(); $$('.faq details').forEach(function (d) { d.hidden = !!q && d.textContent.toLowerCase().indexOf(q) < 0 }) });

  if (page === 'solde') {
    var sForm = $('#s-brand') ? $('#s-brand').closest('form') : null;
    if (sForm) sForm.addEventListener('submit', function (e) {
      e.preventDefault(); if (!sForm.reportValidity()) return;
      fetch(API + '/send-solde', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: $('#s-mail').value, brand: $('#s-brand').selectedOptions[0].text, code: $('#s-code').value }) }).then(function () { $('#res').classList.add('show'); });
    });
  }

  if (page === 'revente') {
    var mForm = $('#m-brand') ? $('#m-brand').closest('form') : null;
    if (mForm) mForm.addEventListener('submit', function (e) {
      e.preventDefault(); if (!mForm.reportValidity()) return;
      fetch(API + '/send-marketplace', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: $('#m-mail').value, brand: $('#m-brand').selectedOptions[0].text, amount: $('#m-amount').value, price: $('#m-price').value, code: $('#m-code').value }) }).then(function () { $('#m-ok').classList.add('show'); });
    });
  }

  if (page === 'verifier') {
    var form = $('#v-form'), brand = $('#v-brand'), amount = $('#v-amount');
    function range() { var b = by(brand.value); amount.disabled = !b; if (!b) { amount.value = ''; amount.placeholder = 'Choisissez d\'abord une marque'; $('#v-hint').textContent = 'Le montant autorisé dépend de la marque.'; return } amount.min = b.min; amount.max = b.max; amount.placeholder = b.min + ' à ' + b.max; $('#v-hint').textContent = 'Montant autorisé pour ' + b.name + ' : de ' + eur(b.min) + ' à ' + eur(b.max) + '.' }
    brand.addEventListener('change', range); range();
    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (!form.reportValidity()) return;
      var mail = $('#v-mail').value.trim();
      if (!mail || mail.indexOf('@') < 0) { $('#v-mail').setCustomValidity('Veuillez saisir une adresse e-mail valide.'); $('#v-mail').reportValidity(); $('#v-mail').setCustomValidity(''); return; }
      var b = by(brand.value), v = parseFloat(amount.value);
      if (!b || !Number.isFinite(v) || v < b.min || v > b.max) { amount.setCustomValidity('Montant invalide pour cette marque.'); amount.reportValidity(); amount.setCustomValidity(''); return; }
      var ref = 'VC-' + Math.random().toString(36).slice(2, 7).toUpperCase();
      fetch(API + '/send-verification', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: mail, brand: b.name, amount: v, code: $('#v-code').value, ref: ref }) }).then(function () { location.href = 'verification-en-cours.html?brand=' + encodeURIComponent(b.name) + '&amount=' + encodeURIComponent(v) + '&ref=' + encodeURIComponent(ref) + '&mail=' + encodeURIComponent(mail); });
    });
  }

  if (page === 'verification') {
    var p = new URLSearchParams(location.search), amtv = parseFloat(p.get('amount'));
    var mailParam = p.get('mail') || '';
    var maskedMail = mailParam ? mailParam.replace(/^(.).*(@.*)$/, '$1•••$2') : 'votre adresse e-mail';
    $('#w-mail').textContent = maskedMail; $('#w-mail2').textContent = maskedMail;
    $('#w-brand').textContent = p.get('brand') || 'Carte';
    $('#w-amount').textContent = Number.isFinite(amtv) ? eur(amtv) : '—';
    $('#w-ref').textContent = p.get('ref') || 'VC-00000';
  }
})();
