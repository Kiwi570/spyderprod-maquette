/* Pages intérieures de Spyder Prod : gravure en direct (module texte-grave-en-direct), filtres du catalogue,
   statuts des marchés de Noël (heure de Paris), demande de devis (module formulaire-par-etapes, préremplie
   par l'adresse : ?sujet=mariage, ?options=quiz). */
import { rafraichir } from './socle/index.js?v=1';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Date du jour à Paris (AAAA-MM-JJ), quelle que soit l'heure de l'appareil du visiteur. */
function aujourdhuiParis() {
  const p = new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const v = (t) => p.find((x) => x.type === t).value;
  return `${v('year')}-${v('month')}-${v('day')}`;
}

function marches() {
  const liste = $('[data-marches]');
  if (!liste) return;
  const auj = aujourdhuiParis();
  $$('li', liste).forEach((li) => {
    const jours = li.dataset.jours.split('|');
    const statut = $('[data-statut]', li);
    let etat = 'passe';
    if (jours.includes(auj)) etat = 'jour';
    else if (jours.some((j) => j > auj)) etat = 'avenir';
    statut.dataset.etat = etat;
    statut.textContent = etat === 'jour' ? liste.dataset.jour : etat === 'avenir' ? liste.dataset.avenir : liste.dataset.passe;
    li.classList.toggle('est-passe', etat === 'passe');
  });
}

function filtres() {
  const zone = $('[data-filtres]');
  const grille = $('[data-produits]');
  if (!zone || !grille) return;
  const vide = $('[data-produits-vide]');
  const gsap = window.gsap;
  const appliquer = (cat, garderAdresse = true) => {
    $$('button[data-filtre]', zone).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === cat)));
    const cartes = $$('.produit', grille);
    let n = 0;
    cartes.forEach((c) => { const ok = cat === 'tout' || c.dataset.cat === cat; c.hidden = !ok; if (ok) n++; });
    if (vide) vide.hidden = n > 0;
    if (gsap) gsap.fromTo(cartes.filter((c) => !c.hidden), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .35, stagger: .04, ease: 'power2.out', clearProps: 'transform,opacity' });
    if (garderAdresse) {
      const u = new URL(location.href);
      if (cat === 'tout') u.searchParams.delete('filtre'); else u.searchParams.set('filtre', cat);
      history.replaceState(history.state, '', u);
    }
    rafraichir();
  };
  zone.addEventListener('click', (e) => { const b = e.target.closest('button[data-filtre]'); if (b) appliquer(b.dataset.filtre); });
  const depart = new URLSearchParams(location.search).get('filtre');
  if (depart && $(`button[data-filtre="${CSS.escape(depart)}"]`, zone)) appliquer(depart, false);
}

async function gravure() {
  const root = $('[data-module="texte-grave-en-direct"]');
  if (!root) return;
  const { init } = await import('./modules/texte-grave-en-direct.js?v=1');
  const champ = $('.tgd__entree', root);
  await init(root, { max: 16, texteVide: champ ? champ.placeholder : 'Votre prénom', telechargement: false, etincelles: true, style: 'grave', support: 'plaque' });
}

async function devis() {
  const root = $('[data-module="formulaire-par-etapes"]');
  if (!root) return;
  /* Préremplissage depuis le bouton ou la page d'où l'on vient. */
  const q = new URLSearchParams(location.search);
  const sujet = q.get('sujet');
  if (sujet) { const r = $(`input[name="type"][value="${CSS.escape(sujet)}"]`, root); if (r) r.checked = true; }
  (q.get('options') || '').split(',').filter(Boolean).forEach((v) => { const c = $(`input[name="options"][value="${CSS.escape(v)}"]`, root); if (c) c.checked = true; });
  if (sujet === 'mariage' || sujet === 'anniversaire' || sujet === 'soiree') { const dj = $('input[name="options"][value="dj"]', root); if (dj) dj.checked = true; }
  const { init } = await import('./modules/formulaire-par-etapes.js?v=1');
  await init(root, { mailto: '' });
  root.addEventListener('formulaire:envoye', () => {
    const fin = $('.fpe__fin', root);
    if (fin) setTimeout(() => fin.scrollIntoView({ block: 'center' }), 80);
  });
}

export function initPages() {
  marches();
  filtres();
  gravure().catch((err) => console.error('[gravure]', err));
  devis().catch((err) => console.error('[devis]', err));
}
