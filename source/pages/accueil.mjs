/* Accueil Spyder Prod : ouverture (piste et étincelles), Spyder, animations et prix, LE QUIZ (moment), avis,
   Le Feeling, SabProd, appel final. Plan validé le 3 décembre 2026 (direction A « Nuit électrique »). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

const LETTRES = ['A', 'B', 'C', 'D'];

export default (c) => {
  const q = c.donnees.quiz;
  const anims = c.donnees.animations;
  const avis = c.donnees.avis;
  return html`
<section class="ouv ouv--accueil ecran" id="debut">
  ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.hero.alt'), cadrage: '70% 62%', cadrageMobile: '50% 64%', priorite: true, classe: 'ouv-fond', sizes: '100vw', attrs: 'data-iris-centre data-etincelles="76x79|87x80" data-etincelles-mobile="80x78|93x76"' })}
  <canvas class="etincelles" data-effet="etincelles" data-souris data-audit-ignorer aria-hidden="true"></canvas>
  <div class="ouv-texte conteneur">
    <p class="sur ouv-anim masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.sur')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-masque"><span class="ouv-ligne">${c.t('accueil.hero.titre1')}</span></span> <span class="ouv-masque"><span class="ouv-ligne">${c.t('accueil.hero.titre2')}</span></span> <span class="ouv-masque"><span class="ouv-ligne">${c.t('accueil.hero.titre3')}</span></span></h1>
    <p class="ouv-intro ouv-anim masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="ouv-actions ouv-anim" data-anime="gsap">
      ${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour masque-ecran-tres-bas" href="#quiz">${c.t('accueil.hero.action2')}</a>
    </p>
    <p class="ouv-info ouv-anim" data-info-cle data-anime="gsap"><span class="point-vif" aria-hidden="true"></span>${c.t('accueil.hero.info')}</p>
  </div>
</section>

<section class="spyder fond-nuit" id="spyder">
  <div class="conteneur spyder-grille">
    <div class="spyder-texte">
      <h2 data-anime="lignes">${c.t('accueil.spyder.titre')}</h2>
      <p data-anime>${c.t('accueil.spyder.texte')}</p>
      <p data-anime>${c.lien('mariages', { classe: 'lien-fleche', texte: c.t('accueil.spyder.lien') })}</p>
    </div>
    ${c.media({ nom: 'stephane-sabine', alt: c.s('accueil.spyder.legende'), cadrage: '38% 30%', classe: 'spyder-portrait', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <ul class="reperes" data-anime="cascade">
      <li><strong>${c.t('accueil.spyder.r1v')}</strong><span>${c.t('accueil.spyder.r1t')}</span></li>
      <li><strong>${c.t('accueil.spyder.r2v')}</strong><span>${c.t('accueil.spyder.r2t')}</span></li>
      <li><strong>${c.t('accueil.spyder.r3v')}</strong><span>${c.t('accueil.spyder.r3t')}</span></li>
    </ul>
  </div>
</section>

<section class="anims fond-ivoire" id="animations">
  <div class="conteneur">
    <header class="tete-section">
      <h2 data-anime="lignes">${c.t('accueil.animations.titre')}</h2>
      <p data-anime>${c.t('accueil.animations.texte')}</p>
    </header>
    <ul class="anims-grille" data-anime="cascade">
      ${anims.map((a, i) => html`<li class="anim-carte anim-carte--${a.cle}">
        <a href="${c.url(a.page, a.ancre)}" data-libelle="${c.s('pages.animations.nav')}" data-survol="incline" data-survol-force="4">
          ${c.media({ nom: a.image, alt: a.alt, classe: 'anim-media', sizes: i === 0 ? '(max-width: 760px) 100vw, 60vw' : '(max-width: 760px) 100vw, 30vw' })}
          <span class="anim-corps">
            <span class="anim-titre">${a.titre}</span>
            <span class="anim-prix" data-prix>${a.prix}</span>
            <span class="anim-texte">${a.texte}</span>
          </span>
        </a>
      </li>`)}
    </ul>
  </div>
</section>

<section class="quiz fond-nuit" id="quiz" data-moment data-effet="quiz" aria-labelledby="quiz-titre" data-vbonne="${c.s('accueil.quiz.bonne')}" data-vrate="${c.s('accueil.quiz.rate')}" data-vtemps="${c.s('accueil.quiz.temps')}">
  ${c.media({ nom: 'grok/quiz-salle', alt: c.s('accueil.quiz.salle'), cadrage: '50% 50%', classe: 'quiz-salle', sizes: '100vw' })}
  <div class="quiz-tete conteneur">
    <h2 id="quiz-titre" data-anime="lignes">${c.t('accueil.quiz.titre')}</h2>
    <p class="masque-ecran-bas" data-anime>${c.t('accueil.quiz.texte')}</p>
  </div>
  <div class="quiz-scene">
    <div class="quiz-faisceau" aria-hidden="true"></div>
    <div class="quiz-ecran" data-quiz-ecran>
      <div class="quiz-barre">
        <span class="quiz-num" data-quiz-num>${c.t('accueil.quiz.question')} 1 ${c.t('accueil.quiz.sur')} 4</span>
        <span class="quiz-chrono" aria-hidden="true"><span data-quiz-chrono></span></span>
        <span class="quiz-points" data-quiz-points data-indicateur>0 / 4</span>
        <button type="button" class="quiz-son" data-quiz-son aria-pressed="true" data-oui="${c.s('accueil.quiz.sonOui')}" data-non="${c.s('accueil.quiz.sonNon')}">${c.t('accueil.quiz.sonOui')}</button>
      </div>
      ${q.map((x, i) => html`<div class="quiz-q" data-quiz-q="${i}"${i ? ' hidden' : ''}>
        <p class="quiz-question">${x.q}</p>
        <div class="quiz-reponses" role="group" aria-label="${x.q}">
          ${x.r.map((r, j) => html`<button type="button" class="quiz-rep quiz-rep--${LETTRES[j].toLowerCase()}" data-lettre="${LETTRES[j]}"${j === x.bonne ? ' data-bonne' : ''}><span class="quiz-lettre" aria-hidden="true">${LETTRES[j]}</span><span class="quiz-rep-texte">${r}</span></button>`)}
        </div>
        <div class="quiz-info" data-quiz-info hidden>
          <p class="quiz-verdict" data-quiz-verdict></p>
          <p class="quiz-explication">${x.info}</p>
          <button type="button" class="bouton quiz-suite" data-quiz-suite>${i < q.length - 1 ? c.t('accueil.quiz.suivante') : c.t('accueil.quiz.score')}</button>
        </div>
      </div>`)}
      <div class="quiz-fin" data-quiz-fin hidden>
        <p class="quiz-fin-sur">${c.t('accueil.quiz.votreScore')}</p>
        <p class="quiz-fin-score"><span data-quiz-total>0</span> / 4</p>
        <p class="quiz-fin-message" data-quiz-message data-m4="${c.s('accueil.quiz.score4')}" data-m23="${c.s('accueil.quiz.score23')}" data-m01="${c.s('accueil.quiz.score01')}"></p>
        <p class="quiz-fin-actions">
          ${c.lien('contact', { ancre: 'devis', params: 'options=quiz', classe: 'bouton', texte: c.t('accueil.quiz.ajouter') })}
          <button type="button" class="bouton bouton--contour" data-quiz-rejouer>${c.t('accueil.quiz.rejouer')}</button>
        </p>
      </div>
      <p class="quiz-repli">${c.t('accueil.quiz.repli')}</p>
      <p class="visuellement-cache" role="status" aria-live="polite" data-quiz-annonce></p>
    </div>
    <div class="quiz-zapette" aria-hidden="true" data-superpose>
      <span class="zap-ecran"></span>
      ${LETTRES.map((l) => html`<span class="zap-touche zap-touche--${l.toLowerCase()}" data-zap="${l}">${l}</span>`)}
      <span class="zap-nom">SPYDER</span>
    </div>
  </div>
</section>

<section class="avis fond-ivoire" id="avis">
  <div class="conteneur avis-grille">
    <div class="avis-texte">
      <p class="avis-etoiles" aria-hidden="true">★★★★★</p>
      <h2 data-anime="lignes">${c.t('accueil.avis.titre')}</h2>
      <p data-anime>${c.t('accueil.avis.texte')}</p>
      <p class="avis-nav" data-anime>
        <button type="button" class="bouton bouton--sombre" data-avis-suivant>${c.t('accueil.avis.suivant')}</button>
      </p>
    </div>
    <ol class="avis-pile" data-avis-pile data-anime aria-live="polite">
      ${avis.map((a, i) => html`<li class="avis-carte" style="--n:${i}" data-superpose>
        <blockquote><p>«&nbsp;${a.texte}&nbsp;»</p></blockquote>
        <p class="avis-qui"><strong>${a.qui}</strong><span>${a.quand} · ${a.note}</span></p>
      </li>`)}
    </ol>
  </div>
</section>

<section class="feeling fond-cyan" id="feeling">
  <div class="conteneur feeling-grille">
    ${c.media({ nom: 'logo-feeling', alt: 'Le Feeling, karaoké et discothèque', classe: 'feeling-logo', sizes: '240px', attrs: 'data-anime="rideau"' })}
    <div>
      <h2 data-anime="lignes">${c.t('accueil.feeling.titre')}</h2>
      <p data-anime>${c.t('accueil.feeling.texte')}</p>
    </div>
    <p class="feeling-action" data-anime><a class="bouton bouton--sombre" href="http://www.lefeelingkaraoke.fr" target="_blank" rel="noopener">${c.t('accueil.feeling.lien')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></p>
  </div>
</section>

<section class="sab fond-ivoire" id="sabprod">
  <div class="conteneur sab-grille">
    <div class="sab-photos" data-anime="cascade">
      ${c.media({ nom: 'prod-planches', alt: 'Planches apéro gravées au laser', classe: 'sab-photo', sizes: '(max-width: 760px) 50vw, 22vw' })}
      ${c.media({ nom: 'prod-verre', alt: 'Flûtes, verres et miroir gravés', classe: 'sab-photo', sizes: '(max-width: 760px) 50vw, 22vw' })}
      ${c.media({ nom: 'prod-mugs', alt: 'Mugs personnalisés', classe: 'sab-photo', sizes: '(max-width: 760px) 50vw, 22vw' })}
    </div>
    <div class="sab-texte">
      <p class="sur">${c.t('accueil.sabprod.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.sabprod.titre')}</h2>
      <p data-anime>${c.t('accueil.sabprod.texte')}</p>
      <p data-anime>${c.lien('gravure', { classe: 'bouton bouton--sombre', texte: c.t('accueil.sabprod.action') })}</p>
    </div>
  </div>
</section>

<section class="appel fond-nuit" id="appel">
  ${c.media({ nom: 'grok/accueil-appel', alt: c.s('accueil.appel.alt'), cadrage: '50% 70%', cadrageMobile: '50% 72%', classe: 'appel-fond', sizes: '100vw', attrs: 'data-etincelles="65x79" data-etincelles-mobile="67x80"' })}
  <canvas class="etincelles etincelles--appel" data-audit-ignorer aria-hidden="true"></canvas>
  <div class="conteneur appel-texte">
    <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <p class="appel-actions" data-anime>
      ${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('accueil.appel.action'), attrs: 'data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a>
    </p>
  </div>
</section>
`;
};
