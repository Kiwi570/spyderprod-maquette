/* Effets propres à Spyder Prod. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets. Ici : les étincelles froides (WebGL), le quiz à la zapette (moment de
   l'accueil), la pile d'avis, puis ce qui est propre aux pages intérieures (gravure en direct, filtres, statuts,
   demande de devis). Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, etat, versObjet, quand } from './socle/index.js?v=2';
import { initPages } from './pages.js?v=2';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const tactile = window.matchMedia('(hover: none)').matches;

/* ———————————————————— Étincelles froides (WebGL) ————————————————————
   Les fontaines sont posées sur la photo, dans son repère (object-fit: cover et object-position réels),
   et penchent vers la souris. Sans WebGL : la photo seule, qui montre déjà les étincelles. */
function etincelles(canvas) {
  const section = canvas.parentElement;
  const fig = section.querySelector('[data-etincelles]');
  const img = fig && fig.querySelector('img');
  if (!img) return;
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return;
  const vs = `attribute vec4 a;uniform vec2 r;varying float al;varying float ch;void main(){vec2 p=a.xy/r*2.0-1.0;gl_Position=vec4(p.x,-p.y,0.,1.);gl_PointSize=a.z;al=a.w;ch=fract(a.w*7.13);}`;
  const fs = `precision mediump float;varying float al;varying float ch;void main(){vec2 d=gl_PointCoord-.5;float k=smoothstep(.5,0.,length(d));vec3 c=mix(vec3(1.,.72,.32),vec3(1.,.95,.82),k*k);gl_FragColor=vec4(c*k*al,k*al);}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  const la = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 4, gl.FLOAT, false, 0, 0);
  const ur = gl.getUniformLocation(pr, 'r');
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);

  const petit = window.matchMedia('(max-width: 760px)').matches;
  const MAX = petit ? 260 : 520;
  const data = new Float32Array(MAX * 4);
  const parts = [];
  let W = 0, H = 0, dpr = 1, buses = [], echelle = 1, vent = 0, ventCible = 0;

  function mesurer() {
    dpr = Math.min(window.devicePixelRatio || 1, petit ? 1 : 1.25);
    const r = section.getBoundingClientRect();
    W = Math.round(r.width * dpr); H = Math.round(r.height * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    gl.viewport(0, 0, W, H); gl.uniform2f(ur, W, H);
    /* Repère de l'image affichée : cover + object-position réels. */
    const mobile = /-mobile-/.test(img.currentSrc || '');
    const spec = (mobile && fig.dataset.etincellesMobile) || fig.dataset.etincelles || '';
    const nw = img.naturalWidth || 1600, nh = img.naturalHeight || 1000;
    const fr = img.getBoundingClientRect(), sr = r;
    const s = Math.max(fr.width / nw, fr.height / nh);
    const dw = nw * s, dh = nh * s;
    const op = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    const ox = (fr.width - dw) * (isNaN(op[0]) ? .5 : op[0]), oy = (fr.height - dh) * (isNaN(op[1]) ? .5 : op[1]);
    echelle = dh / 900;
    buses = spec.split('|').filter(Boolean).map((p) => {
      const [x, y] = p.split('x').map(Number);
      return { x: (fr.left - sr.left + ox + dw * x / 100) * dpr, y: (fr.top - sr.top + oy + dh * y / 100) * dpr };
    });
  }
  function naitre(b) {
    const v = (430 + Math.random() * 170) * Math.sqrt(echelle) * dpr;
    const a = (Math.random() - .5) * .32;
    return { x: b.x + (Math.random() - .5) * 6 * dpr, y: b.y, vx: Math.sin(a) * v * .55, vy: -Math.cos(a) * v, vie: 0, duree: .7 + Math.random() * .8, t: (1.2 + Math.random() * 2.2) * dpr * (petit ? 1.1 : 1) };
  }
  mesurer();
  const ro = new ResizeObserver(() => mesurer()); ro.observe(section);
  img.addEventListener('load', mesurer);
  if (!tactile) {
    section.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = section.getBoundingClientRect();
      ventCible = ((e.clientX - r.left) / r.width - .6) * 1.6;
    });
    section.addEventListener('pointerleave', () => { ventCible = 0; });
  }
  let reserve = 0;
  boucle(canvas, (dt) => {
    vent += (ventCible - vent) * Math.min(1, dt * 3);
    const g = 900 * echelle * dpr;
    reserve += dt * (petit ? 150 : 300);
    while (reserve > 1 && parts.length < MAX && buses.length) { reserve -= 1; parts.push(naitre(buses[(Math.random() * buses.length) | 0])); }
    if (reserve > 1) reserve = 1;
    let n = 0;
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.vie += dt;
      if (p.vie > p.duree) { parts.splice(i, 1); continue; }
      p.vx += vent * 260 * echelle * dpr * dt; p.vy += g * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      const f = 1 - p.vie / p.duree;
      data[n * 4] = p.x; data[n * 4 + 1] = p.y; data[n * 4 + 2] = p.t * (0.6 + f); data[n * 4 + 3] = Math.min(1, f * 1.6) * .95;
      n++;
    }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, n * 4), gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.POINTS, 0, n);
  });
}

/* ———————————————————— Le quiz à la zapette (moment de l'accueil) ———————————————————— */
function quiz() {
  const sec = $('[data-moment]');
  if (!sec) return;
  const ecran = $('[data-quiz-ecran]', sec);
  const qs = $$('[data-quiz-q]', sec);
  const fin = $('[data-quiz-fin]', sec);
  const num = $('[data-quiz-num]', sec), points = $('[data-quiz-points]', sec), chrono = $('[data-quiz-chrono]', sec);
  const annonce = $('[data-quiz-annonce]', sec), btnSon = $('[data-quiz-son]', sec);
  const libelleNum = num.textContent.replace(/\d+[^\d]+\d+\s*$/, '').trim();
  const sur = num.textContent.match(/\d+\s+(\S+)\s+\d+/);
  const DUREE = 15;
  let idx = 0, score = 0, reste = DUREE, actif = false, allume = 0, visible = false, sonOui = true, audio = null;
  const textes = { bonne: 'Bonne réponse !', rate: 'Raté !', temps: 'Temps écoulé !' };
  /* Les verdicts viennent des textes du site, posés en attributs par la page (jamais écrits ici). */
  ['bonne', 'rate', 'temps'].forEach((k) => { if (sec.dataset['v' + k]) textes[k] = sec.dataset['v' + k]; });

  function son(type) {
    if (!sonOui) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const t = audio.currentTime;
      const notes = type === 'bonne' ? [[660, 0], [990, .09]] : type === 'clic' ? [[1250, 0]] : [[190, 0], [150, .12]];
      notes.forEach(([f, d]) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = type === 'bonne' ? 'triangle' : type === 'clic' ? 'square' : 'sawtooth';
        o.frequency.value = f; g.gain.setValueAtTime(0.0001, t + d);
        g.gain.exponentialRampToValueAtTime(type === 'clic' ? .05 : .12, t + d + .01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d + (type === 'clic' ? .06 : .22));
        o.connect(g).connect(audio.destination); o.start(t + d); o.stop(t + d + .25);
      });
    } catch { /* son impossible : le quiz continue en silence */ }
  }
  btnSon.addEventListener('click', () => {
    sonOui = !sonOui;
    btnSon.setAttribute('aria-pressed', String(sonOui));
    btnSon.textContent = sonOui ? btnSon.dataset.oui : btnSon.dataset.non;
  });

  const majPoints = () => { points.textContent = `${score} / ${qs.length}`; };
  const majNum = () => { num.textContent = `${libelleNum} ${idx + 1} ${sur ? sur[1] : 'sur'} ${qs.length}`; };
  const majChrono = () => { chrono.style.setProperty('--reste', Math.max(0, reste / DUREE).toFixed(4)); };
  const courante = () => qs[idx];
  const peutJouer = () => visible && allume > .96 && !document.hidden;

  function repondre(j) {
    const q = courante();
    if (!q || q.classList.contains('repondu')) return;
    actif = false;
    const reps = $$('.quiz-rep', q);
    const bonne = reps.findIndex((b) => b.hasAttribute('data-bonne'));
    const ok = j === bonne;
    if (j >= 0) reps[j].classList.add('choisie');
    q.classList.add('repondu');
    reps.forEach((b) => { b.disabled = true; });
    if (ok) score++;
    majPoints();
    const verdict = $('[data-quiz-verdict]', q);
    verdict.textContent = j < 0 ? textes.temps : ok ? textes.bonne : textes.rate;
    son(ok ? 'bonne' : 'rate');
    const info = $('[data-quiz-info]', q);
    info.hidden = false;
    if (gsap) gsap.fromTo(info, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .35, ease: 'power2.out' });
    annonce.textContent = `${verdict.textContent} ${$('.quiz-explication', q).textContent}`;
    const suite = $('[data-quiz-suite]', q);
    if (document.activeElement && q.contains(document.activeElement)) suite.focus({ preventScroll: true });
    zapAllume(j >= 0 ? reps[j].dataset.lettre : null);
  }
  function montrer(el) {
    if (!gsap) return;
    gsap.fromTo(el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .4, ease: 'power2.out' });
    gsap.fromTo($$('.quiz-rep', el), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .35, stagger: .06, ease: 'power2.out', delay: .1, clearProps: 'transform,opacity' });
  }
  function suivante() {
    const ancienne = courante();
    const avaitFocus = ancienne && ancienne.contains(document.activeElement);
    ancienne.hidden = true;
    idx++;
    if (idx >= qs.length) {
      fin.hidden = false;
      $('[data-quiz-total]', fin).textContent = score;
      const m = $('[data-quiz-message]', fin);
      m.textContent = score === qs.length ? m.dataset.m4 : score >= 2 ? m.dataset.m23 : m.dataset.m01;
      num.textContent = `${libelleNum} ${qs.length} ${sur ? sur[1] : 'sur'} ${qs.length}`;
      reste = 0; majChrono();
      annonce.textContent = `${$('.quiz-fin-sur', fin).textContent} ${score} / ${qs.length}. ${m.textContent}`;
      if (gsap) gsap.fromTo(fin, { opacity: 0, scale: .96 }, { opacity: 1, scale: 1, duration: .45, ease: 'back.out(1.6)', clearProps: 'transform,opacity' });
      if (avaitFocus) $('a, button', fin).focus({ preventScroll: true });
      return;
    }
    const q = courante();
    q.hidden = false; majNum(); reste = DUREE; majChrono(); actif = true;
    annonce.textContent = $('.quiz-question', q).textContent;
    montrer(q);
    if (avaitFocus) $('.quiz-rep', q).focus({ preventScroll: true });
  }
  function rejouer() {
    qs.forEach((q, i) => {
      q.hidden = i > 0; q.classList.remove('repondu');
      $$('.quiz-rep', q).forEach((b) => { b.disabled = false; b.classList.remove('choisie'); });
      $('[data-quiz-info]', q).hidden = true;
    });
    fin.hidden = true; idx = 0; score = 0; reste = DUREE; actif = true;
    majPoints(); majNum(); majChrono(); montrer(qs[0]);
    $('.quiz-rep', qs[0]).focus({ preventScroll: true });
  }
  qs.forEach((q) => {
    $$('.quiz-rep', q).forEach((b, j) => b.addEventListener('click', () => { son('clic'); repondre(j); }));
    $('[data-quiz-suite]', q).addEventListener('click', suivante);
  });
  $('[data-quiz-rejouer]', sec).addEventListener('click', rejouer);

  /* La zapette : ses touches s'allument et répondent aussi (souris et doigt). */
  const zap = $$('[data-zap]', sec);
  function zapAllume(l) {
    zap.forEach((z) => z.classList.toggle('appui', z.dataset.zap === l));
    setTimeout(() => zap.forEach((z) => z.classList.remove('appui')), 260);
  }
  zap.forEach((z, j) => z.addEventListener('pointerdown', () => { const q = courante(); if (q && !q.classList.contains('repondu')) { son('clic'); repondre(j); } }));
  /* Clavier : A, B, C, D (ou 1 à 4) quand le quiz est à l'écran. */
  document.addEventListener('keydown', (e) => {
    if (!visible || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')) return;
    const k = e.key.toUpperCase();
    const j = 'ABCD'.indexOf(k) >= 0 ? 'ABCD'.indexOf(k) : '1234'.indexOf(k);
    const q = courante();
    if (j >= 0 && q && !q.classList.contains('repondu') && !q.hidden) { e.preventDefault(); zapAllume('ABCD'[j]); son('clic'); repondre(j); }
  });

  /* L'écran s'allume au défilement : le faisceau du vidéoprojecteur s'ouvre, puis l'écran. */
  const io = new IntersectionObserver(([e]) => { visible = e.intersectionRatio > .45; }, { threshold: [0, .45, .6, 1] });
  io.observe(ecran);
  if (gsap && window.ScrollTrigger && etat.arrivee !== 'retour') {
    allume = 0;
    sec.style.setProperty('--allume', 1); sec.style.setProperty('--faisceau', 0);
    window.ScrollTrigger.create({
      trigger: sec, start: 'top 88%', end: 'top 22%', scrub: .4, invalidateOnRefresh: true,
      onUpdate(st) {
        const p = st.progress;
        allume = p;
        sec.style.setProperty('--faisceau', Math.min(1, p * 1.6).toFixed(3));
        sec.style.setProperty('--allume', Math.max(0, 1 - p * 1.15).toFixed(3));
      },
      onRefresh(st) { allume = st.progress; sec.style.setProperty('--allume', Math.max(0, 1 - st.progress * 1.15).toFixed(3)); sec.style.setProperty('--faisceau', Math.min(1, st.progress * 1.6).toFixed(3)); },
    });
  } else { allume = 1; }
  actif = true;
  boucle(ecran, (dt) => {
    if (!actif || !peutJouer()) return;
    reste -= dt; majChrono();
    if (reste <= 0) { reste = 0; majChrono(); repondre(-1); }
  });
  majPoints(); majChrono();
}

/* ———————————————————— Avis en pile ———————————————————— */
function avisPile() {
  const pile = $('[data-avis-pile]');
  const btn = $('[data-avis-suivant]');
  if (!pile || !btn) return;
  const cartes = $$('.avis-carte', pile);
  const n = cartes.length;
  let rangs = cartes.map((_, i) => i);
  const poser = () => cartes.forEach((c, i) => { c.style.setProperty('--rang', rangs[i]); c.classList.toggle('avis-dessus', rangs[i] === 0); });
  poser();
  let occupe = false;
  btn.addEventListener('click', () => {
    if (occupe) return; occupe = true;
    const dessus = cartes[rangs.indexOf(0)];
    const fini = () => { rangs = rangs.map((r) => (r - 1 + n) % n); poser(); occupe = false; };
    if (!gsap) { fini(); return; }
    gsap.to(dessus, { xPercent: 115, rotate: 14, opacity: 0, duration: .38, ease: 'power2.in', onComplete() {
      fini();
      gsap.fromTo(dessus, { xPercent: 0, rotate: 0, opacity: 0 }, { opacity: 1, duration: .35, clearProps: 'transform,opacity' });
    } });
  });
}


/* ———————————————————— v2 : une petite animation tirée du métier par section ———————————————————— */
const ST = () => window.ScrollTrigger;
const retour = () => etat.arrivee === 'retour';

/* Spyder en trois repères : les faders montent au défilement jusqu'à leur niveau. */
function faders() {
  const ul = $('.reperes');
  if (!ul || !ST()) return;
  const poser = (p) => ul.style.setProperty('--pos', p.toFixed(3));
  if (!retour()) poser(0);
  ST().create({ trigger: ul, start: 'top 88%', end: 'top 45%', scrub: .5, invalidateOnRefresh: true, onUpdate: (st) => poser(st.progress), onRefresh: (st) => poser(st.progress) });
}

/* Cartes des animations : chaque geste se joue à l'arrivée de sa carte, puis à chaque survol. */
function gestes() {
  const liste = $$('.geste');
  if (!liste.length) return;
  const jouer = (g) => { g.classList.remove('joue'); void g.offsetWidth; g.classList.add('joue'); };
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { jouer(e.target); io.unobserve(e.target); } }), { threshold: .7 });
  liste.forEach((g, i) => {
    setTimeout(() => io.observe(g), i * 120);
    const carte = g.closest('a');
    if (carte && !tactile) carte.addEventListener('mouseenter', () => jouer(g));
  });
}

/* Avis : les cartes tombent une à une sur la pile, puis les étoiles se remplissent. */
function avisEntree() {
  const pile = $('[data-avis-pile]');
  if (!pile || !gsap || !ST() || retour()) return;
  const cartes = $$('.avis-carte', pile), etoiles = $$('.avis-etoiles span');
  gsap.set(cartes, { opacity: 0 });
  gsap.set(etoiles, { scale: 0 });
  ST().create({ trigger: pile, start: 'top 78%', once: true, onEnter() {
    const ordre = [...cartes].reverse();
    gsap.from(ordre, { y: -220, rotation: -14, duration: .7, stagger: .12, ease: 'back.out(1.3)', clearProps: 'transform' });
    gsap.to(ordre, { opacity: 1, duration: .3, stagger: .12, clearProps: 'opacity' });
    gsap.to(etoiles, { scale: 1, duration: .45, stagger: .1, ease: 'back.out(2.2)', delay: .5, clearProps: 'transform' });
  } });
}

/* Le Feeling : l'enseigne s'allume comme un néon quand elle arrive à l'écran. */
function neon() {
  const el = $('.feeling-logo');
  if (!el) return;
  if (retour()) { el.classList.add('allume'); return; }
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('allume'); io.disconnect(); } }, { threshold: .6 });
  io.observe(el);
}

/* Mariages : l'horloge avance avec les moments de la soirée et finit sur 4 h. */
function horloge() {
  const piste = $('.nuit-piste'), h = $('.horloge-heures'), m = $('.horloge-minutes');
  if (!piste || !h || !m || !ST()) return;
  const poser = (p) => { h.style.transform = `rotate(${(7 + 9 * p) * 30}deg)`; m.style.transform = `rotate(${9 * p * 360}deg)`; };
  ST().create({ trigger: piste, start: 'top 70%', end: 'bottom 55%', scrub: .6, invalidateOnRefresh: true, onUpdate: (st) => poser(st.progress), onRefresh: (st) => poser(st.progress) });
}

/* Photobooth : la bande de tirage s'imprime au défilement. */
function tirage() {
  const t = $('.tirage');
  if (!t || !ST()) return;
  const poser = (p) => t.style.setProperty('--imprime', p.toFixed(3));
  if (!retour()) poser(0);
  ST().create({ trigger: t.parentElement, start: 'top 75%', end: 'top 15%', scrub: .5, invalidateOnRefresh: true, onUpdate: (st) => poser(st.progress), onRefresh: (st) => poser(st.progress) });
}

/* ———————————————————— Ouverture ———————————————————— */
const OUV = '.ouv-ligne';
const ANIM = '.ouv-anim';

demarrer({
  preparer() {
    $$('canvas.etincelles').forEach((c) => { try { etincelles(c); } catch (err) { console.error(err); } });
    try { quiz(); } catch (err) { console.error('[quiz]', err); }
    try { avisPile(); } catch (err) { console.error('[avis]', err); }
    [faders, gestes, avisEntree, neon, horloge, tirage].forEach((f) => { try { f(); } catch (err) { console.error('[' + f.name + ']', err); } });
    try { initPages(); } catch (err) { console.error('[pages]', err); }
  },
  /* Intro, moins de 3 s : une étincelle s'allume, file au-dessus du logo qui s'écrit, le trait cyan suit ;
     le logo glisse jusqu'à l'objet d'ouverture de la page et le panneau s'ouvre en cercle depuis lui ;
     le titre monte ligne à ligne. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-etincelle', { scale: 0, x: -150 }, { scale: 1, duration: .3 }, 0)
      .fromTo('.ouverture-logo', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .65, ease: 'power2.inOut' }, .3)
      .to('.ouverture-etincelle', { x: 150, duration: .65, ease: 'power2.inOut' }, .3)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: .55 }, .4)
      .to('.ouverture-etincelle, .ouverture-trait, .ouverture-ligne', { opacity: 0, duration: .25 }, .95);
    versObjet(tl, { a: 1.0 });
    if ($(OUV)) tl.fromTo(OUV, { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: .8, stagger: .1 }, 1.5);
    if ($(ANIM)) tl.fromTo(ANIM, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .08 }, 1.75);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set([OUV, ANIM].join(', '), { clearProps: 'transform,opacity' });
    $$(OUV).forEach((e) => { e.style.transform = 'none'; });
    $$(ANIM).forEach((e) => { e.style.opacity = '1'; });
  },
  arrivee() {
    if (!gsap) return;
    if ($(OUV)) gsap.fromTo(OUV, { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: .8, stagger: .1, ease: 'power3.out', delay: .1 });
    if ($(ANIM)) gsap.fromTo(ANIM, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .08, delay: .35 });
  },
});

quand('pret', () => document.documentElement.classList.add('site-pret'));
