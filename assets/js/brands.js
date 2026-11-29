/* SOURCE UNIQUE DU CATALOGUE. Pour ajouter une marque : copier une ligne.
   logo = URL ou chemin de l'image | pf = plateformes | badge = 'popular' | 'new' | '' */
(function () {
  window.CATS = { prepaid: 'Prépayées', gaming: 'Jeux vidéo', streaming: 'Streaming & musique', shopping: 'Shopping', apps: 'Apps & boutiques' };

  window.BRANDS = [
    { slug:'paysafecard', name:'Paysafecard', mono:'Ps', cat:'prepaid',   pf:['web'], amounts:[10,20,50,100,150,200,250,500], color:'#0A3A8C', logo:'https://i.imgur.com/bHNWCR9.png', badge:'popular', desc:'Carte prépayée pour payer en ligne sans carte bancaire.' },
    { slug:'transcash',   name:'Transcash',   mono:'Tc', cat:'prepaid',   pf:['web'], amounts:[20,50,100,150,200,250,500], color:'#E4572E', logo:'https://i.imgur.com/bZv69Jx.jpeg', badge:'', desc:'Carte prépayée rechargeable pour vos achats et transferts.' },
    { slug:'pcs',         name:'PCS',         mono:'PC', cat:'prepaid',   pf:['web'], amounts:[10,20,50,100,150,200,250,500], color:'#1F6FB2', logo:'https://i.imgur.com/hyJ9nSZ.jpeg', badge:'', desc:'Mastercard prépayée pour payer en ligne et en magasin.' },
    { slug:'vanilla',     name:'Vanilla',     mono:'Va', cat:'prepaid',   pf:['web'], amounts:[25,50,100,150,200,250,500], color:'#7A3E9D', logo:'https://i.imgur.com/P0M60i8.png', badge:'', desc:'Carte prépayée utilisable partout où les cartes sont acceptées.' },
    { slug:'toneo',       name:'Toneo',       mono:'To', cat:'prepaid',   pf:['web'], amounts:[20,50,100,150,200,250,500], color:'#00A3A1', logo:'https://i.imgur.com/Kq7NBOs.png', badge:'new', desc:'Carte prépayée Mastercard rechargeable, sans compte bancaire.' },
    { slug:'apple',       name:'Apple',       mono:'Ap', cat:'apps',      pf:['ios'], amounts:[15,25,50,100,150,200,250,500], color:'#1D1D1F', logo:'https://i.imgur.com/GLVr2aP.jpeg', badge:'popular', desc:'Pour l’App Store, Apple Music, iCloud+ et plus encore.' },
    { slug:'steam',       name:'Steam',       mono:'St', cat:'gaming',    pf:['pc'], amounts:[20,50,100,150,200,250,500], color:'#1B2838', logo:'https://i.imgur.com/Bihv4QV.jpeg', badge:'popular', desc:'Rechargez votre portefeuille Steam : jeux, DLC et objets.' },
    { slug:'xbox',        name:'Xbox',        mono:'Xb', cat:'gaming',    pf:['console','pc'], amounts:[15,25,50,100,150,200,250,500], color:'#107C10', logo:'https://i.imgur.com/auyR3Tc.png', badge:'', desc:'Jeux, extensions et abonnements Xbox Game Pass.' },
    { slug:'google-play', name:'Google Play', mono:'Gp', cat:'apps',      pf:['android'], amounts:[10,25,50,100,150,200,250,500], color:'#2B7DE9', logo:'https://i.imgur.com/7FNtujH.jpeg', badge:'popular', desc:'Applications, jeux, films et livres sur Google Play.' },
    { slug:'netflix',     name:'Netflix',     mono:'Nf', cat:'streaming', pf:['web','ios','android'], amounts:[15,25,50,100,150,200,250,500], color:'#B20710', logo:'https://i.imgur.com/N37lZvf.png', badge:'popular', desc:'Films, séries et documentaires en illimité.' },
    { slug:'amazon',      name:'Amazon',      mono:'Am', cat:'shopping',  pf:['web'], amounts:[10,25,50,100,150,200,250,500], color:'#E47911', logo:'https://i.imgur.com/bmxTQ50.jpeg', badge:'popular', desc:'Utilisable sur des millions d’articles Amazon.' },
    { slug:'spotify',     name:'Spotify',     mono:'Sp', cat:'streaming', pf:['web','ios','android'], amounts:[10,30,60,100,150,200,250,500], color:'#1A9E4B', logo:'https://i.imgur.com/gxcZitv.png', badge:'', desc:'Musique et podcasts sans publicité avec Premium.' },
    { slug:'playstation', name:'PlayStation', mono:'PS', cat:'gaming',    pf:['console'], amounts:[10,25,50,75,100,150,200,250,500], color:'#003791', logo:'https://i.imgur.com/CGclDsc.png', badge:'popular', desc:'Jeux, extensions et PlayStation Plus sur le PS Store.' },
    { slug:'nintendo',    name:'Nintendo eShop', mono:'Ni', cat:'gaming', pf:['console'], amounts:[15,25,50,100,150,200,250,500], color:'#D6192B', logo:'https://i.imgur.com/Uq5W1nl.png', badge:'', desc:'Jeux et contenus pour Nintendo Switch.' },
    { slug:'roblox',      name:'Roblox',      mono:'Rb', cat:'gaming',    pf:['pc','console','ios','android'], amounts:[10,25,50,100,150,200,250,500], color:'#3A3A3C', logo:'https://i.imgur.com/WNBvQYy.png', badge:'new', desc:'Robux et avantages Premium pour Roblox.' },
    { slug:'itunes',      name:'iTunes',      mono:'iT', cat:'apps',      pf:['ios'], amounts:[15,25,50,100,150,200,250,500], color:'#C2185B', logo:'https://i.imgur.com/HETnAVQ.jpeg', badge:'', desc:'Musique, films et séries sur iTunes.' }
  ];

  /* Montants min/max par marque (€). SOURCE UNIQUE.
     ✅ transcash : confirmé. Les autres : indicatifs, à valider avec le fournisseur. */
  window.RANGES = {
    'paysafecard': [10, 500], 'transcash': [20, 500], 'pcs': [10, 500], 'vanilla': [25, 500],
    'toneo': [20, 500], 'apple': [15, 500], 'steam': [20, 500], 'xbox': [15, 500],
    'google-play': [10, 500], 'netflix': [15, 500], 'amazon': [10, 500], 'spotify': [10, 500],
    'playstation': [10, 500], 'nintendo': [15, 500], 'roblox': [10, 500], 'itunes': [15, 500]
  };
  window.BRANDS.forEach(function (b) {
    var r = window.RANGES[b.slug] || [Math.min.apply(null, b.amounts), Math.max.apply(null, b.amounts)];
    b.min = r[0]; b.max = r[1];
  });

  window.logoUrl = function (b) { return b.logo || ''; };

  /* Pose le logo sur une tuile blanche ; si l'image ne charge pas, le monogramme coloré reste. */
  window.attachLogo = function (tile, b) {
    if (!tile || !b || tile.getAttribute('data-done')) return;
    tile.setAttribute('data-done', '1');
    tile.style.setProperty('--c', b.color);
    tile.innerHTML = '<span class="mono">' + b.mono + '</span>';
    var url = window.logoUrl(b);
    if (!url) return;
    var img = new Image();
    img.alt = ''; img.decoding = 'async'; img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.onload = function () { tile.classList.add('has-logo'); };
    img.onerror = function () { img.remove(); };
    tile.appendChild(img);
    img.src = url;
  };

  /* Hydrate toutes les tuiles d'une zone (cartes .brand par nom, ou tuiles [data-slug]) */
  window.hydrateLogos = function (root) {
    root = root || document;
    [].forEach.call(root.querySelectorAll('.brand'), function (card) {
      var n = card.querySelector('.brand__name'), t = card.querySelector('.brand__tile');
      if (!n || !t) return;
      var name = n.textContent.trim();
      var b = window.BRANDS.filter(function (x) { return x.name === name; })[0];
      if (b) window.attachLogo(t, b);
    });
    [].forEach.call(root.querySelectorAll('.brand__tile[data-slug]'), function (t) {
      var b = window.BRANDS.filter(function (x) { return x.slug === t.getAttribute('data-slug'); })[0];
      if (b) window.attachLogo(t, b);
    });
  };
})();
