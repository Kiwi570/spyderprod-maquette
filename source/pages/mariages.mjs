/* Mariages : ouverture « grand titre puis bande panoramique », préparation, la soirée moment par moment,
   réserver sans mauvaise surprise, questions, bande courte de fin. */
import { html, brut } from '../../outils/gabarit.mjs';

const GRADUATIONS = '<line x1="50" y1="8" x2="50" y2="15" transform="rotate(0 50 50)"/><line x1="50" y1="8" x2="50" y2="12" transform="rotate(30 50 50)"/><line x1="50" y1="8" x2="50" y2="12" transform="rotate(60 50 50)"/><line x1="50" y1="8" x2="50" y2="15" transform="rotate(90 50 50)"/><line x1="50" y1="8" x2="50" y2="12" transform="rotate(120 50 50)"/><line x1="50" y1="8" x2="50" y2="12" transform="rotate(150 50 50)"/><line x1="50" y1="8" x2="50" y2="15" transform="rotate(180 50 50)"/><line x1="50" y1="8" x2="50" y2="12" transform="rotate(210 50 50)"/><line x1="50" y1="8" x2="50" y2="12" transform="rotate(240 50 50)"/><line x1="50" y1="8" x2="50" y2="15" transform="rotate(270 50 50)"/><line x1="50" y1="8" x2="50" y2="12" transform="rotate(300 50 50)"/><line x1="50" y1="8" x2="50" y2="12" transform="rotate(330 50 50)"/>';

export const page = { cle: 'mariages', fichier: 'mariages', imagePartage: 'grok/mariages-ouverture-1280.webp' };

export default (c) => html`
<section class="ouv ouv--bande ecran" id="debut">
  <div class="ouv-texte conteneur bande-texte">
    <div>
      <p class="sur ouv-anim masque-ecran-tres-bas" data-anime="gsap">${c.t('mariages.ouv.sur')}</p>
      <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-masque"><span class="ouv-ligne">${c.t('mariages.ouv.titre1')}</span></span> <span class="ouv-masque"><span class="ouv-ligne">${c.t('mariages.ouv.titre2')}</span></span></h1>
    </div>
    <div class="bande-cote">
      <p class="ouv-intro ouv-anim masque-ecran-bas" data-anime="gsap">${c.t('mariages.ouv.texte')}</p>
      <p class="ouv-actions ouv-anim" data-anime="gsap">${c.lien('contact', { ancre: 'devis', params: 'sujet=mariage', classe: 'bouton', texte: c.t('mariages.ouv.action'), attrs: 'data-action-principale' })}</p>
      <p class="ouv-info ouv-anim" data-info-cle data-anime="gsap"><span class="point-vif" aria-hidden="true"></span>${c.t('mariages.ouv.info')}</p>
    </div>
  </div>
  <div class="conteneur bande-cadre">
    ${c.media({ nom: 'grok/mariages-ouverture', alt: c.s('mariages.ouv.alt'), cadrage: '50% 62%', cadrageMobile: '50% 70%', priorite: true, classe: 'bande-media', sizes: '(max-width: 1300px) 100vw, 1240px', attrs: 'data-iris-centre data-fx="zoom" data-fx-force="12"' })}
  </div>
</section>

<section class="prep fond-ivoire bloc-page" id="preparation">
  <div class="conteneur prep-grille">
    <div class="prep-texte">
      <h2 data-anime="lignes">${c.t('mariages.prep.titre')}</h2>
      <p data-anime>${c.t('mariages.prep.texte')}</p>
      <ol class="titres-cles" data-anime="cascade">
        <li><span class="disque" aria-hidden="true"></span><span>${c.t('mariages.prep.t1')}</span></li>
        <li><span class="disque" aria-hidden="true"></span><span>${c.t('mariages.prep.t2')}</span></li>
        <li><span class="disque" aria-hidden="true"></span><span>${c.t('mariages.prep.t3')}</span></li>
      </ol>
      <p data-anime>${c.t('mariages.prep.fin')}</p>
    </div>
    ${c.media({ nom: 'regie', alt: c.s('mariages.prep.alt'), cadrage: '55% 45%', classe: 'prep-media', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="nuit fond-nuit bloc-page" id="deroule">
  <div class="conteneur nuit-grille">
    <div class="nuit-cote">
      <div class="nuit-collant">
        <h2 data-anime="lignes">${c.t('mariages.nuit.titre')}</h2>
        <p data-anime>${c.t('mariages.nuit.texte')}</p>
        <div class="nuit-image">
          ${c.media({ nom: 'grok/mariages-bal', alt: c.s('mariages.nuit.alt'), cadrage: '50% 55%', classe: 'nuit-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
          <svg class="horloge" viewBox="0 0 100 100" aria-hidden="true" data-visuel data-superpose>
            <circle cx="50" cy="50" r="46" class="horloge-cadran"/>
            <g class="horloge-graduations">${brut(GRADUATIONS)}</g>
            <line x1="50" y1="50" x2="50" y2="26" class="horloge-heures" data-effet="horloge"/>
            <line x1="50" y1="50" x2="50" y2="14" class="horloge-minutes"/>
            <circle cx="50" cy="50" r="3.5" class="horloge-axe"/>
          </svg>
        </div>
      </div>
    </div>
    <div class="nuit-piste">
    <svg class="nuit-fil" viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden="true" data-fx="trace" data-visuel><path d="M2 0 V100" vector-effect="non-scaling-stroke"/></svg>
    <ol class="nuit-liste">
      ${c.donnees.nuit.map((m, i) => html`<li class="nuit-etape" data-anime style="--delai:${(i % 2) * 60}ms">
        <p class="nuit-moment">${m.moment}</p>
        <h3>${m.titre}</h3>
        <p>${m.texte}</p>
      </li>`)}
    </ol>
    </div>
  </div>
</section>

<section class="reserver fond-ivoire bloc-page" id="reserver">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('mariages.reserver.titre')}</h2>
    <ul class="garanties" data-anime="cascade">
      <li><strong class="garantie-gros">30 %</strong><h3>${c.t('mariages.reserver.a1')}</h3><p>${c.t('mariages.reserver.a1t')}</p></li>
      <li><strong class="garantie-gros" aria-hidden="true">↺</strong><h3>${c.t('mariages.reserver.a2')}</h3><p>${c.t('mariages.reserver.a2t')}</p></li>
      <li><strong class="garantie-gros">150</strong><h3>${c.t('mariages.reserver.a3')}</h3><p>${c.t('mariages.reserver.a3t')}</p></li>
      <li><strong class="garantie-gros" aria-hidden="true">✓</strong><h3>${c.t('mariages.reserver.a4')}</h3><p>${c.t('mariages.reserver.a4t')}</p></li>
    </ul>
  </div>
</section>

<section class="faq fond-nuit bloc-page" id="questions">
  <div class="conteneur faq-grille">
    <h2 data-anime="lignes">${c.t('mariages.faq.titre')}</h2>
    <div class="faq-liste" data-anime="cascade">
      ${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}
    </div>
  </div>
</section>

<section class="fin-bande fond-cyan" id="date">
  <div class="conteneur">
    <div>
      <h2 data-anime="lignes">${c.t('mariages.fin.titre')}</h2>
      <p data-anime>${c.t('mariages.fin.texte')}</p>
    </div>
    <p data-anime>${c.lien('contact', { ancre: 'devis', params: 'sujet=mariage', classe: 'bouton bouton--sombre', texte: c.t('mariages.fin.action') })}</p>
  </div>
</section>
`;
