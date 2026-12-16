/* AZURE PALMS — Shared 3-Page Theme Persistence, Tide-Wash Transitions & Coastal Modules */
(function () {
  'use strict';

  var THEMES = ['lagoon', 'coral', 'midnight'];
  var NAMES = { lagoon: 'Lagoon', coral: 'Coral', midnight: 'Midnight' };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Cross-Page Theme Persistence */
  function setTheme(theme) {
    if (THEMES.indexOf(theme) === -1) theme = 'lagoon';
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('azure_theme', theme); } catch (e) {}
    document.querySelectorAll('[data-theme-set]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-theme-set') === theme ? 'true' : 'false');
    });
    var mobCycle = document.getElementById('mobThemeBtn');
    if (mobCycle) mobCycle.textContent = NAMES[theme] || 'Lagoon';
  }

  setTheme(document.documentElement.getAttribute('data-theme') || 'lagoon');

  document.querySelectorAll('[data-theme-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      setTheme(b.getAttribute('data-theme-set'));
    });
  });

  var mobThemeBtn = document.getElementById('mobThemeBtn');
  if (mobThemeBtn) {
    mobThemeBtn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'lagoon';
      setTheme(THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length]);
    });
  }

  /* 2. Page Arrival & Coastal Tide-Wash Cross-Page Transition */
  var veil = document.getElementById('tideVeil');
  requestAnimationFrame(function () {
    document.body.classList.add('is-arrived');
    if (veil) veil.classList.remove('is-active');
  });

  document.querySelectorAll('a[data-tide-link]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) === '#' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (reduced || !veil) return;
      e.preventDefault();
      var lbl = link.getAttribute('data-tide-label') || 'Azure Palms';
      var tEl = veil.querySelector('.tide-veil-title');
      if (tEl) tEl.textContent = lbl;
      veil.classList.add('is-active');
      setTimeout(function () {
        window.location.href = href;
      }, 240);
    });
  });

  /* 3. Mobile Bottom Sheet */
  var sheet = document.getElementById('bottomSheet');
  var back = document.getElementById('sheetBackdrop');
  var openBtn = document.getElementById('mobMenuBtn');

  function toggleSheet(open) {
    if (!sheet || !back) return;
    sheet.classList.toggle('is-open', open);
    back.classList.toggle('is-open', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (openBtn) openBtn.addEventListener('click', function () { toggleSheet(!sheet.classList.contains('is-open')); });
  if (back) back.addEventListener('click', function () { toggleSheet(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggleSheet(false); });

  /* 4. Scroll-Driven Tide-Drift Wave Typography (Index) & Panoramic Parallax (Suites) */
  var tideSec = document.getElementById('tideManifesto');
  var tideLines = Array.prototype.slice.call(document.querySelectorAll('.tide-line'));
  var tideMeter = document.getElementById('tideMeter');
  var panoImg = document.getElementById('diningPanoImg');

  var raf = false;
  function onFrame() {
    raf = false;
    var vh = window.innerHeight || 900;

    if (tideSec && tideLines.length && !reduced) {
      var r = tideSec.getBoundingClientRect();
      var prog = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.85)));
      if (tideMeter) {
        tideMeter.textContent = 'Tide Drift · ' + Math.round(prog * 100) + '%';
      }
      tideLines.forEach(function (line, i) {
        var wave = Math.sin((prog * Math.PI) - i * 0.55);
        var dy = (1 - Math.max(0, wave)) * 12;
        line.style.transform = 'translate3d(0, ' + dy.toFixed(1) + 'px, 0)';
        line.classList.toggle('is-crested', prog >= i * 0.22 + 0.12);
      });
    }

    if (panoImg && !reduced) {
      var pr = panoImg.parentElement.getBoundingClientRect();
      if (pr.bottom > 0 && pr.top < vh) {
        var p = (vh - pr.top) / (vh + pr.height);
        var shift = (p - 0.5) * 26;
        panoImg.style.transform = 'scale(1.06) translate3d(0, ' + shift.toFixed(1) + 'px, 0)';
      }
    }
  }

  function sched() {
    if (!raf) {
      raf = true;
      requestAnimationFrame(onFrame);
    }
  }

  window.addEventListener('scroll', sched, { passive: true });
  window.addEventListener('resize', sched, { passive: true });
  onFrame();

  /* 5. Suites Page: Sliding Pill Tab Filter */
  var tabStrip = document.getElementById('villaTabStrip');
  var tabInd = document.getElementById('villaTabInd');
  var sGrid = document.getElementById('sanctuaryGrid');

  if (tabStrip && sGrid) {
    var tabs = Array.prototype.slice.call(tabStrip.querySelectorAll('.villa-tab'));
    var cards = Array.prototype.slice.call(sGrid.querySelectorAll('.villa-card'));

    function moveInd(btn) {
      if (!tabInd || !btn) return;
      tabInd.style.width = btn.offsetWidth + 'px';
      tabInd.style.transform = 'translate3d(' + btn.offsetLeft + 'px, 0, 0)';
    }

    function activate(cat) {
      var active = tabs[0];
      tabs.forEach(function (t) {
        var match = t.getAttribute('data-cat') === cat;
        t.setAttribute('aria-selected', match ? 'true' : 'false');
        if (match) active = t;
      });
      moveInd(active);
      sGrid.classList.add('is-fading');
      setTimeout(function () {
        cards.forEach(function (c) {
          c.style.display = (cat === 'all' || c.getAttribute('data-cat') === cat) ? 'flex' : 'none';
        });
        sGrid.classList.remove('is-fading');
      }, reduced ? 0 : 140);
    }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () { activate(t.getAttribute('data-cat')); });
    });
    window.addEventListener('resize', function () {
      moveInd(tabStrip.querySelector('.villa-tab[aria-selected="true"]'));
    });
    setTimeout(function () { moveInd(tabs[0]); }, 60);
  }

  /* 6. Suites Page: Island Sun-Hour Rhythm Previewer */
  var SUN_DATA = {
    dawn: {
      time: '06:30 · Dawn Lagoon',
      title: 'Still water & warm espresso on the jetty',
      desc: 'Glassy low tide reveals coral gardens beneath your terrace. Paddleboards and fresh citrus are placed quietly at sunrise.',
      meta: 'Sea 28°C · Tide +0.4m · East Terrace',
      bg: 'linear-gradient(145deg, #2d7c86 0%, #7fb9b8 55%, #e6d5bc 100%)'
    },
    midday: {
      time: '11:30 · Coral Reef',
      title: 'Guided drift snorkel with our marine biologist',
      desc: 'Slip into the outer atoll shelf alongside hawksbill turtles, then return to shaded linen daybeds by the infinity pool.',
      meta: 'Sea 29°C · Visibility 24m · Outer Reef',
      bg: 'linear-gradient(145deg, #1b6578 0%, #3b9aa6 55%, #a8d8d6 100%)'
    },
    golden: {
      time: '17:30 · Golden Pavilion',
      title: 'Barefoot aperitivo over gentle lagoon ripples',
      desc: 'Woven rattan lanterns flicker to life as line-caught reef fish and chilled white burgundy are served above the shallows.',
      meta: 'Breeze 8 kt · Sunset 18:12 · Overwater Deck',
      bg: 'linear-gradient(145deg, #9a523c 0%, #d4895e 52%, #e8c391 100%)'
    },
    starlight: {
      time: '20:30 · Starlight Deck',
      title: 'Zero-light-pollution stargazing & herbal infusion',
      desc: 'With distant horizons dark and quiet, unwind in your private plunge pool beneath southern constellations.',
      meta: 'Clear Sky · Sea 27°C · Private Plunge Pool',
      bg: 'linear-gradient(145deg, #13222b 0%, #24404e 55%, #4a707a 100%)'
    }
  };

  var sunBtns = Array.prototype.slice.call(document.querySelectorAll('[data-sun]'));
  if (sunBtns.length) {
    sunBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var key = b.getAttribute('data-sun');
        var d = SUN_DATA[key];
        if (!d) return;
        sunBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var canvas = document.getElementById('sunCanvas');
        if (canvas) canvas.style.background = d.bg;
        var elT = document.getElementById('sunTime');
        var elH = document.getElementById('sunTitle');
        var elD = document.getElementById('sunDesc');
        var elM = document.getElementById('sunMeta');
        if (elT) elT.textContent = d.time;
        if (elH) elH.textContent = d.title;
        if (elD) elD.textContent = d.desc;
        if (elM) elM.textContent = d.meta;
      });
    });
  }

  /* 7. Reserve Page: Stay, Seaplane & Dining Estimator + Synced Concierge Form */
  var estBox = document.getElementById('stayEstimator');
  if (estBox) {
    var villaSel = document.getElementById('estVilla');
    var nightsRange = document.getElementById('estNights');
    var diningSel = document.getElementById('estDining');
    var cbPlane = document.getElementById('optSeaplane');
    var cbDhoni = document.getElementById('optDhoni');

    function usd(n) { return '$' + Math.round(n).toLocaleString('en-US'); }

    function calcStay() {
      var nightly = parseFloat(villaSel.value) || 1280;
      var villaName = villaSel.options[villaSel.selectedIndex].text.split(' — ')[0];
      var nights = parseInt(nightsRange.value, 10) || 4;
      var mealRate = parseFloat(diningSel.value) || 0;
      var extras = (cbPlane && cbPlane.checked ? 640 : 0) + (cbDhoni && cbDhoni.checked ? 380 : 0);

      var roomSub = nightly * nights;
      var diningSub = mealRate * nights;
      var tax = (roomSub + diningSub) * 0.12;
      var total = roomSub + diningSub + extras + tax;

      var nLbl = document.getElementById('estNightsVal');
      if (nLbl) nLbl.textContent = nights + ' Nights';
      var elR = document.getElementById('sumRoom');
      var elE = document.getElementById('sumExtras');
      var elT = document.getElementById('sumTax');
      var elTot = document.getElementById('sumTotal');
      if (elR) elR.textContent = usd(roomSub + diningSub);
      if (elE) elE.textContent = usd(extras);
      if (elT) elT.textContent = usd(tax);
      if (elTot) elTot.textContent = usd(total);

      var sync = document.getElementById('syncedStayInput');
      if (sync) sync.value = villaName + ' · ' + nights + ' Nights — Est. ' + usd(total);
    }

    [villaSel, nightsRange, diningSel, cbPlane, cbDhoni].forEach(function (el) {
      if (el) {
        el.addEventListener('input', calcStay);
        el.addEventListener('change', calcStay);
      }
    });
    calcStay();
  }

  var resForm = document.getElementById('reserveForm');
  if (resForm) {
    resForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('guestName') || {}).value || '';
      var email = (document.getElementById('guestEmail') || {}).value || '';
      var season = (document.getElementById('guestSeason') || {}).value || 'Dry Season (Nov–Apr)';
      var plan = (document.getElementById('syncedStayInput') || {}).value || 'Lagoon Overwater Villa';
      var st = document.getElementById('reserveStatus');
      if (!name.trim() || !email.trim()) {
        if (st) st.textContent = 'Please share your name and email so our island hosts can reply.';
        return;
      }
      if (st) {
        st.textContent = 'Island stay request held for ' + name.trim() + ' (' + season + ') — ' + plan + ' (demo confirmation).';
      }
    });
  }
})();
