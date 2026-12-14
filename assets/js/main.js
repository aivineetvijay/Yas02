/* Yas Clinic homepage — interactions
 * 1. Menu toggle
 * 2. "How can we care for you?" explorer
 * 3. Interactive vertical-line pattern (brand line)
 * Scroll animations are pure CSS (animation-timeline), see styles.css.
 */
(function () {
  'use strict';

  /* ---------- 1. Menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('site-menu');
  var menuLabel = document.querySelector('.menu-label');
  function setMenu(open) {
    if (!menu || !menuBtn) return;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (menuLabel) menuLabel.textContent = open ? 'CLOSE' : 'MENU';
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  }
  if (menu) {
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu && !menu.hidden) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- 2. Care explorer ---------- */
  var CARE = [
  {
    "title": "Medical Specialties",
    "tag": "35+ SPECIALTIES",
    "desc": "Cardiology, neurology, endocrinology and more, under one roof.",
    "img": "assets/img/doctors.jpg",
    "pos": "center"
  },
  {
    "title": "Surgical Specialties",
    "tag": "SURGERY",
    "desc": "Advanced surgery with integrated perioperative care.",
    "img": "assets/img/surgeons.jpg",
    "pos": "center"
  },
  {
    "title": "Pediatric Care",
    "tag": "CHILDREN & FAMILIES",
    "desc": "Compassionate care for every stage of childhood, including PICU.",
    "img": "assets/img/family.jpg",
    "pos": "center 30%"
  },
  {
    "title": "Specialized Clinics",
    "tag": "FOCUSED PROGRAMMES",
    "desc": "Diabetes, weight management, allergy, pain and more.",
    "img": "assets/img/nursing.jpg",
    "pos": "center"
  },
  {
    "title": "Clinical Technologies",
    "tag": "ASSESSMENT",
    "desc": "VO2 Max, CPET, DNA nutrigenomics and early cancer detection.",
    "img": "assets/img/hero-dna.jpg",
    "pos": "center"
  },
  {
    "title": "Diagnostics & Urgent Care",
    "tag": "OPEN 24/7",
    "desc": "In‑house laboratory, advanced imaging and urgent care, day and night.",
    "img": "assets/img/lab.jpg",
    "pos": "center"
  }
];
  var rows = Array.prototype.slice.call(document.querySelectorAll('.care-row'));
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.care-img'));
  var tagEl = document.querySelector('[data-care-tag]');
  var titleEl = document.querySelector('[data-care-title]');
  var descEl = document.querySelector('[data-care-desc]');
  var countEl = document.querySelector('[data-care-count]');
  var current = 0;
  function pickCare(i) {
    if (i === current || !CARE[i]) return;
    current = i;
    rows.forEach(function (r, k) { r.classList.toggle('is-active', k === i); });
    imgs.forEach(function (im, k) { im.classList.toggle('is-active', k === i); });
    if (tagEl) tagEl.textContent = CARE[i].tag;
    if (titleEl) titleEl.textContent = CARE[i].title;
    if (descEl) descEl.textContent = CARE[i].desc;
    if (countEl) countEl.textContent = '0' + (i + 1) + ' / 06';
  }
  rows.forEach(function (r) {
    var i = parseInt(r.getAttribute('data-care'), 10);
    r.addEventListener('mouseenter', function () { pickCare(i); });
    r.addEventListener('focus', function () { pickCare(i); });
  });

  /* ---------- 2b. Key milestones: cards slide sideways as the page scrolls ---------- */
  var msSec = document.querySelector('.ms-section');
  if (msSec) {
    var msPin = msSec.querySelector('.ms-pin');
    var msView = msSec.querySelector('.ms-viewport');
    var msTrack = msSec.querySelector('.ms-track');
    var msFill = msSec.querySelector('.ms-progress-fill');
    var msReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var msDist = 0, msTicking = false;
    var msSetP = function (p) { if (msFill) msFill.style.setProperty('--p', p.toFixed(4)); };
    var msLayout = function () {
      msSec.classList.remove('is-pinned');
      msSec.style.height = '';
      msTrack.style.transform = '';
      var vw = msView.clientWidth, vh = window.innerHeight;
      var dist = msTrack.scrollWidth - vw;
      // pin only on screens wide and tall enough to show a full card
      if (msReduce || window.innerWidth < 900 || vh < 760 || dist <= 0) { msDist = 0; msOnScroll(); return; }
      msSec.classList.add('is-pinned');
      // only keep the pin if the heading and the tallest card fit on screen
      var need = msSec.querySelector('.ms-top').offsetHeight + msView.offsetHeight + 28 + 100 + 24;
      if (need > vh) { msSec.classList.remove('is-pinned'); msDist = 0; msOnScroll(); return; }
      msDist = dist;
      msSec.style.height = (msPin.offsetHeight + dist) + 'px';
      msOnScroll();
    };
    var msUpdate = function () {
      msTicking = false;
      if (!msDist) {
        var max = msView.scrollWidth - msView.clientWidth;
        msSetP(max > 0 ? msView.scrollLeft / max : 0);
        return;
      }
      var top = msSec.getBoundingClientRect().top;
      var p = Math.min(1, Math.max(0, -top / msDist));
      msTrack.style.transform = 'translate3d(' + (-p * msDist).toFixed(1) + 'px,0,0)';
      msSetP(p);
    };
    var msOnScroll = function () { if (!msTicking) { msTicking = true; requestAnimationFrame(msUpdate); } };
    window.addEventListener('scroll', msOnScroll, { passive: true });
    msView.addEventListener('scroll', msOnScroll, { passive: true });
    window.addEventListener('resize', msLayout);
    window.addEventListener('load', msLayout);
    msLayout();
  }

  /* ---------- 3. Line pattern ---------- */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TONES = {
    light: { base: 'rgba(255,255,255,0.35)', warm: '#65b2e8', hot: '#ffffff' },
    dark:  { base: '#99afc9', warm: '#4197cb', hot: '#005487' },
    photo: { base: 'rgba(65,151,203,0.85)', warm: '#005487', hot: '#003a70' }
  };

  function LinePattern(el) {
    this.el = el;
    this.n = Math.max(4, parseInt(el.getAttribute('data-count'), 10) || 28);
    this.effect = el.getAttribute('data-effect') || 'magnet';
    this.tone = TONES[el.getAttribute('data-tone')] || TONES.dark;
    var fade = el.getAttribute('data-fade') || 'left';
    var mask = fade === 'none' ? 'none' : (fade === 'right' ? 'linear-gradient(90deg,#000,transparent)' : 'linear-gradient(270deg,#000,transparent)');
    el.style.webkitMaskImage = mask; el.style.maskImage = mask;
    this.wave = 0; this.mx = 0.5; this.act = false; this.raf = 0;
    this.fills = []; this.waves = [];
    var frag = document.createDocumentFragment();
    for (var i = 0; i < this.n; i++) {
      var bar = document.createElement('span'); bar.className = 'lp-bar lp-idle';
      bar.style.animationDelay = (i * 90) + 'ms';
      var w = document.createElement('span'); w.className = 'lp-wave';
      var f = document.createElement('span'); f.className = 'lp-fill';
      w.appendChild(f); bar.appendChild(w); frag.appendChild(bar);
      this.fills.push(f); this.waves.push(w);
    }
    el.appendChild(frag);
    this.paint();
    var self = this;
    el.addEventListener('mousemove', function (e) {
      var x = self.pos(e);
      cancelAnimationFrame(self.raf);
      self.raf = requestAnimationFrame(function () { self.mx = x; self.act = true; self.paint(); });
    });
    el.addEventListener('mouseenter', function (e) {
      self.mx = self.pos(e); self.act = true;
      if (self.effect === 'wave') self.ripple(self.mx);
      self.paint();
    });
    el.addEventListener('mouseleave', function () { cancelAnimationFrame(self.raf); self.act = false; self.paint(); });
    el.addEventListener('click', function (e) { self.ripple(self.pos(e)); });
  }
  LinePattern.prototype.pos = function (e) {
    var r = this.el.getBoundingClientRect();
    return r.width ? Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) : 0.5;
  };
  LinePattern.prototype.ripple = function (x) {
    if (reduce) return;
    this.wave++;
    var cls = this.wave % 2 ? 'lp-wave-a' : 'lp-wave-b';
    for (var i = 0; i < this.n; i++) {
      var p = (i + 0.5) / this.n;
      var w = this.waves[i];
      w.className = 'lp-wave ' + cls;
      w.style.animationDelay = Math.round(Math.abs(p - x) * 900) + 'ms';
    }
  };
  LinePattern.prototype.paint = function () {
    var t = this.tone, act = this.act && !reduce ? 1 : 0;
    for (var i = 0; i < this.n; i++) {
      var p = (i + 0.5) / this.n, d = p - this.mx;
      var g = act * Math.exp(-(d * d) / (2 * 0.07 * 0.07));
      var h = 100, tr = 'none', c = t.base;
      if (this.effect === 'magnet') {
        h = 58 + 42 * g; c = g > 0.6 ? t.hot : (g > 0.2 ? t.warm : t.base);
      } else if (this.effect === 'lean') {
        var reach = act * Math.exp(-(d * d) / (2 * 0.2 * 0.2));
        tr = 'rotate(' + (Math.max(-26, Math.min(26, -d * 170)) * reach).toFixed(2) + 'deg)';
        c = reach > 0.75 ? t.hot : (reach > 0.35 ? t.warm : t.base);
      } else if (this.effect === 'part') {
        var push = act * Math.exp(-(d * d) / (2 * 0.09 * 0.09));
        tr = 'translateX(' + ((d < 0 ? -1 : 1) * 30 * push).toFixed(1) + 'px)';
        h = 100 - 45 * g; c = push > 0.5 ? t.warm : t.base;
      } else {
        c = g > 0.5 ? t.warm : t.base;
      }
      var f = this.fills[i];
      f.style.height = h.toFixed(1) + '%';
      f.style.transform = tr;
      f.style.background = c;
    }
  };
  Array.prototype.forEach.call(document.querySelectorAll('.line-pattern'), function (el) { new LinePattern(el); });
})();

/* ---------- 4. Scroll-animation fallback ----------
 * Chrome/Edge (115+) and Safari (26+) run the scroll animations natively from styles.css
 * (CSS scroll-driven animations). Other browsers (e.g. Firefox, older Safari) get the
 * same animations here, driven by JavaScript (Web Animations API) from the same keyframes.
 */
(function () {
  'use strict';
  var native = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (native || reduce || !Element.prototype.animate) return;

  var RULES = [{"sel": ".progress", "anims": [{"name": "progress", "timeline": "scroll", "range": ["cover", 0.0, 0.0, "cover", 100.0, 0.0]}]}, {"sel": ".hero-wrap", "define": "--hero"}, {"sel": ".hero-xfade", "anims": [{"name": "xfadeOut", "timeline": "--hero", "range": ["contain", 5.0, 0.0, "contain", 55.0, 0.0]}]}, {"sel": ".hero-text", "anims": [{"name": "heroTextOut", "timeline": "--hero", "range": ["contain", 0.0, 0.0, "contain", 35.0, 0.0]}]}, {"sel": ".hero-quote", "anims": [{"name": "quoteIn", "timeline": "--hero", "range": ["contain", 35.0, 0.0, "contain", 80.0, 0.0]}]}, {"sel": ".beyond-wrap", "define": "--beyond"}, {"sel": ".beyond-lens", "anims": [{"name": "lensGrow", "timeline": "--beyond", "range": ["contain", 2.0, 0.0, "contain", 40.0, 0.0]}]}, {"sel": ".beyond-img", "anims": [{"name": "lensZoom", "timeline": "--beyond", "range": ["contain", 0.0, 0.0, "contain", 50.0, 0.0]}]}, {"sel": ".lens-cue", "anims": [{"name": "cueAway", "timeline": "--beyond", "range": ["contain", 0.0, 0.0, "contain", 8.0, 0.0]}]}, {"sel": ".line-in", "anims": [{"name": "lineUp", "timeline": "--beyond", "range": ["entry", 35.0, 12.0, "entry", 80.0, 12.0]}]}, {"sel": ".op-fade", "anims": [{"name": "reveal", "timeline": "--beyond", "range": ["entry", 50.0, 7.0, "entry", 95.0, 4.0]}]}, {"sel": ".tile", "anims": [{"name": "tileIn", "timeline": "view", "range": ["entry", 0.0, 9.0, "entry", 75.0, 9.0]}]}, {"sel": ".reveal", "anims": [{"name": "reveal", "timeline": "view", "range": ["entry", 0.0, 8.0, "entry", 70.0, 8.0]}]}, {"sel": ".count", "anims": [{"name": "countUp", "timeline": "view", "range": ["entry", 10.0, 10.0, "entry", 80.0, 10.0]}]}, {"sel": ".about-wrap", "define": "--about"}, {"sel": ".aw", "anims": [{"name": "wordOn", "timeline": "--about", "range": ["contain", 2.0, 2.3, "contain", 7.0, 2.3]}]}, {"sel": ".mk", "anims": [{"name": "wordOn", "timeline": "--about", "range": ["contain", 2.0, 2.3, "contain", 7.0, 2.3]}, {"name": "markDraw", "timeline": "--about", "range": ["contain", 5.0, 2.3, "contain", 11.0, 2.3]}]}, {"sel": ".about-inner", "anims": [{"name": "aboutOut", "timeline": "--about", "range": ["contain", 86.0, 0.0, "contain", 100.0, 0.0]}]}, {"sel": ".sheet", "anims": [{"name": "sheetUp", "timeline": "view", "range": ["entry", 0.0, 0.0, "entry", 60.0, 0.0]}]}, {"sel": ".about-prog", "anims": [{"name": "progress", "timeline": "--about", "range": ["contain", 2.0, 0.0, "contain", 58.0, 0.0]}]}, {"sel": ".about-img", "anims": [{"name": "aboutZoom", "timeline": "--about", "range": ["contain", 0.0, 0.0, "contain", 100.0, 0.0]}]}, {"sel": ".astat", "anims": [{"name": "countUp", "timeline": "--about", "range": ["contain", 58.0, 4.0, "contain", 68.0, 4.0]}]}, {"sel": ".px-box", "define": "--px"}, {"sel": ".px-img", "anims": [{"name": "parallax", "timeline": "--px", "range": ["cover", 0.0, 0.0, "cover", 100.0, 0.0]}]}, {"sel": ".curtain", "anims": [{"name": "curtain", "timeline": "view", "range": ["entry", 0.0, 0.0, "entry", 90.0, 0.0]}]}, {"sel": ".from-left", "anims": [{"name": "fromLeft", "timeline": "view", "range": ["entry", 0.0, 0.0, "entry", 85.0, 0.0]}]}, {"sel": ".from-right", "anims": [{"name": "fromRight", "timeline": "view", "range": ["entry", 10.0, 0.0, "entry", 95.0, 0.0]}]}];          // generated from the @supports block in styles.css
  var NAMED = {};                  // timeline name -> selector of the element that defines it
  RULES.forEach(function (r) { if (r.define) NAMED[r.define] = r.sel; });

  // keyframes by name, read from the stylesheet
  var KF = {};
  function camel(p) { return p.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }
  Array.prototype.forEach.call(document.styleSheets, function (sh) {
    var rules; try { rules = sh.cssRules; } catch (e) { return; }
    Array.prototype.forEach.call(rules || [], function (rule) {
      if (rule.type !== 7) return; // CSSKeyframesRule
      var frames = [];
      Array.prototype.forEach.call(rule.cssRules, function (k) {
        k.keyText.split(',').forEach(function (t) {
          t = t.trim();
          var off = t === 'from' ? 0 : t === 'to' ? 1 : parseFloat(t) / 100;
          var f = { offset: off };
          for (var i = 0; i < k.style.length; i++) {
            var prop = k.style[i];
            f[prop === 'float' ? 'cssFloat' : camel(prop)] = k.style.getPropertyValue(prop);
          }
          frames.push(f);
        });
      });
      frames.sort(function (a, b) { return a.offset - b.offset; });
      KF[rule.name] = frames;
    });
  });

  function docTop(el) { var y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; }
  var items = [];
  function build() {
    RULES.forEach(function (r) {
      if (!r.anims) return;
      Array.prototype.forEach.call(document.querySelectorAll(r.sel), function (el) {
        var iv = parseFloat(getComputedStyle(el).getPropertyValue('--i')) || 0;
        r.anims.forEach(function (a) {
          var frames = KF[a.name]; if (!frames) return;
          var subject = el;
          if (a.timeline === 'scroll') subject = null;
          else if (a.timeline !== 'view') {
            var sel = NAMED[a.timeline]; subject = sel ? el.closest(sel) : null;
            if (!subject) return;
          }
          var anim;
          try {
            // complete the implied start/end frames
            var fr = frames.slice();
            if (fr[0].offset !== 0) fr.unshift({ offset: 0 });
            if (fr[fr.length - 1].offset !== 1) fr.push({ offset: 1 });
            anim = el.animate(fr.map(function (f) { return Object.assign({}, f); }).filter(function (f) { return Object.keys(f).length > 1 || true; }), { duration: 1000, fill: 'both', easing: 'linear' });
          } catch (e) {
            try { anim = el.animate(frames, { duration: 1000, fill: 'both', easing: 'linear' }); } catch (e2) { return; }
          }
          anim.pause();
          items.push({ el: el, anim: anim, subject: subject, range: a.range, i: iv });
        });
      });
    });
  }
  var V = window.innerHeight, geo = [];
  function measure() {
    V = window.innerHeight;
    geo = items.map(function (it) {
      if (!it.subject) return null;
      return { T: docTop(it.subject), H: it.subject.offsetHeight };
    });
  }
  function rangeY(type, pct, g) {
    var s, e, T = g.T, H = g.H;
    if (type === 'cover') { s = T - V; e = T + H; }
    else if (type === 'contain') { if (H > V) { s = T; e = T + H - V; } else { s = T + H - V; e = T; } }
    else if (type === 'entry') { s = T - V; e = T - V + Math.min(H, V); }
    else { s = T + H - Math.min(H, V); e = T + H; } // exit
    return s + (e - s) * pct / 100;
  }
  var ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    var max = Math.max(1, document.documentElement.scrollHeight - V);
    for (var k = 0; k < items.length; k++) {
      var it = items[k], p;
      if (!it.subject) p = y / max;
      else {
        var r = it.range, g = geo[k];
        var y0 = rangeY(r[0], r[1] + r[2] * it.i, g);
        var y1 = rangeY(r[3], r[4] + r[5] * it.i, g);
        p = y1 === y0 ? (y >= y1 ? 1 : 0) : (y - y0) / (y1 - y0);
      }
      it.anim.currentTime = Math.max(0, Math.min(1, p)) * 999.9;
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  function start() { build(); measure(); update(); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); update(); });
})();
