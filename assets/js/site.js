(function () {
  var base = document.body.getAttribute('data-base') || '';
  var active = document.body.getAttribute('data-page') || '';

  function sym(id, p) { return '<symbol id="i-' + id + '" viewBox="0 0 24 24">' + p + '</symbol>'; }
  function ic(n) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }

  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">' +
    sym('lock','<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>') +
    sym('shield','<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>') +
    sym('zap','<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>') +
    sym('headset','<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-7h3zM3 19a2 2 0 0 0 2 2h1v-7H3z"/>') +
    sym('cart','<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>') +
    sym('user','<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>') +
    sym('search','<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>') +
    sym('menu','<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>') +
    sym('close','<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>') +
    sym('card','<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>') +
    sym('wallet','<path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h16v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7"/><path d="M16 14h.01"/>') +
    sym('tag','<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><line x1="7" y1="7" x2="7.01" y2="7"/>') +
    sym('refresh','<polyline points="23 4 23 10 17 10"/><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/>') +
    sym('arrow','<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>') +
    sym('check','<polyline points="20 6 9 17 4 12"/>') +
    sym('mail','<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22 6 12 13 2 6"/>') +
    sym('star','<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>') +
    sym('info','<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>') +
    sym('alert','<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>') +
    sym('clock','<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>') +
    sym('grid','<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>') +
    '</svg>';

  var NAV = [
    ['catalogue', 'Catalogue', 'pages/catalogue.html'],
    ['solde', 'Solde', 'pages/solde.html'],
    ['verifier', 'Vérifier une carte cadeau', 'pages/verifier-carte.html'],
    ['revente', 'Marketplace', 'pages/marketplace.html'],
    ['rachat', 'Rachat', 'pages/rachat.html'],
    ['faq', 'FAQ', 'pages/faq.html']
  ];

  var header =
    '<div class="topbar"><div class="wrap topbar__in">' +
      '<span>' + ic('lock') + ' Paiement sécurisé 3-D Secure</span>' +
      '<span>' + ic('mail') + ' Livraison du code par e-mail</span>' +
      '<span>' + ic('headset') + ' Support client</span>' +
    '</div></div>' +
    '<header class="header"><div class="wrap header__in">' +
      '<a class="logo" href="' + base + 'index.html" aria-label="Cartivo, accueil"><span class="logo__mark">' + ic('card') + '</span>Cartivo</a>' +
      '<nav class="nav" id="nav" aria-label="Navigation principale">' +
        NAV.map(function (n) {
          return '<a href="' + base + n[2] + '"' + (n[0] === active ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
        }).join('') +
      '</nav>' +
      '<div class="actions">' +
        '<a class="icon-btn" href="' + base + 'pages/panier.html" aria-label="Panier">' + ic('cart') + '</a>' +
        '<a class="icon-btn" href="' + base + 'pages/compte.html" aria-label="Mon compte">' + ic('user') + '</a>' +
        '<a class="btn btn--primary" href="' + base + 'pages/compte.html">Connexion</a>' +
        '<button class="icon-btn burger" id="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="nav">' + ic('menu') + '</button>' +
      '</div>' +
    '</div></header>';

  function li(href, label) { return '<li><a href="' + base + href + '">' + label + '</a></li>'; }
  var footer =
    '<footer class="footer"><div class="wrap footer__grid">' +
      '<div class="footer__brand"><a class="logo" href="' + base + 'index.html"><span class="logo__mark">' + ic('card') + '</span>Cartivo</a>' +
        '<p>Achat, vérification, revente et rachat de cartes cadeaux et cartes prépayées, en toute sécurité.</p>' +
        '<div class="footer__pay"><span>VISA</span><span>MASTERCARD</span><span>CB</span><span>APPLE PAY</span></div></div>' +
      '<div><h3>Services</h3><ul>' + li('pages/catalogue.html','Catalogue') + li('pages/solde.html','Vérifier un solde') + li('pages/verifier-carte.html','Vérifier une carte') + li('pages/marketplace.html','Marketplace') + li('pages/rachat.html','Rachat') + '</ul></div>' +
      '<div><h3>Aide</h3><ul>' + li('pages/faq.html','FAQ') + li('pages/contact.html','Contact') + li('pages/compte.html','Mon compte') + '</ul></div>' +
      '<div><h3>Légal</h3><ul>' + li('pages/cgu.html','CGU') + li('pages/mentions-legales.html','Mentions légales') + '</ul></div>' +
    '</div><div class="wrap footer__bottom"><span>© ' + new Date().getFullYear() + ' Cartivo. Tous droits réservés.</span>' +
    '<span>Les marques citées appartiennent à leurs propriétaires respectifs.</span></div></footer>';

  document.body.insertAdjacentHTML('afterbegin', sprite);
  document.getElementById('site-header').innerHTML = header;
  document.getElementById('site-footer').innerHTML = footer;

  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.innerHTML = ic(open ? 'close' : 'menu');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) burger.click();
  });

  var hd = document.querySelector('.header');
  function onScroll() { hd.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Logos des marques déjà présentes dans le HTML */
  if (window.hydrateLogos) window.hydrateLogos();

  /* Apparition au scroll */
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { [].forEach.call(els, function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  [].forEach.call(els, function (e) { io.observe(e); });
})();
