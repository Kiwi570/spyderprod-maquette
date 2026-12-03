/* Animations : ouverture « index des animations avec leurs prix en grand », photobooth (formules), bar à vinyles,
   film de mariage, quiz et jeux, son et lumière, location, carte de fin. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'animations', fichier: 'animations', imagePartage: 'grok/animations-ouverture-1280.webp' };

export default (c) => {
  const pb = c.donnees.photobooth;
  return html`
<section class="ouv ouv--index ecran" id="debut">
  <div class="conteneur index-grille">
    <div class="index-texte">
      <p class="sur ouv-anim masque-ecran-tres-bas" data-anime="gsap">${c.t('animations.ouv.sur')}</p>
      <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-masque"><span class="ouv-ligne">${c.t('animations.ouv.titre1')}</span></span> <span class="ouv-masque"><span class="ouv-ligne">${c.t('animations.ouv.titre2')}</span></span></h1>
      <p class="ouv-intro ouv-anim masque-ecran-bas" data-anime="gsap">${c.t('animations.ouv.texte')}</p>
      <ol class="index-liste ouv-anim" data-anime="gsap">
        ${c.donnees.animations.map((a) => html`<li><a href="#${a.ancre === 'effets' ? 'effets' : a.ancre}"><span class="index-nom">${a.titre}</span><span class="index-prix" data-prix>${a.prix}</span></a></li>`)}
      </ol>
      <p class="ouv-actions ouv-anim" data-anime="gsap">${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('animations.ouv.action'), attrs: 'data-action-principale' })}<span class="ouv-info" data-info-cle><span class="point-vif" aria-hidden="true"></span>${c.t('animations.ouv.info')}</span></p>
    </div>
    ${c.media({ nom: 'grok/animations-ouverture', alt: c.s('animations.ouv.alt'), cadrage: '55% 55%', cadrageMobile: '50% 60%', priorite: true, classe: 'index-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>

<section class="pb fond-ivoire bloc-page" id="photobooth">
  <div class="conteneur pb-grille">
    <div class="pb-visuels">
      ${c.media({ nom: 'spybox', alt: c.s('animations.photobooth.alt'), cadrage: '45% 45%', classe: 'pb-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
      ${c.media({ nom: 'spybox-ecran', alt: c.s('animations.photobooth.alt2'), cadrage: '50% 55%', classe: 'pb-vignette', sizes: '200px' })}
      <div class="tirage" data-effet="tirage" data-superpose role="img" aria-label="${c.s('animations.photobooth.tirageAlt')}">
        ${[['couleur', 'tCouleur'], ['sepia', 'tSepia'], ['nb', 'tNb']].map(([m, k]) => html`<figure class="tirage-pose tirage-pose--${m}">${c.media({ nom: 'stephane-sabine', alt: '', cadrage: '36% 30%', classe: 'tirage-photo', sizes: '120px' })}<figcaption>${c.t('animations.photobooth.' + k)}</figcaption></figure>`)}
      </div>
    </div>
    <div class="pb-texte">
      <h2 data-anime="lignes">${c.t('animations.photobooth.titre')}</h2>
      <p data-anime>${c.t('animations.photobooth.texte')}</p>
      <h3 class="petit-titre">${c.t('animations.photobooth.formules')}</h3>
      <ul class="formules" data-anime="cascade">
        ${pb.formules.map((f) => html`<li><strong class="formule-prix" data-prix>${f.prix}</strong><span class="formule-titre">${f.titre}</span><span class="formule-texte">${f.texte}</span></li>`)}
      </ul>
      <div class="pb-colonnes">
        <div>
          <h3 class="petit-titre">${c.t('animations.photobooth.options')}</h3>
          <ul class="options">${pb.options.map((o) => html`<li><span>${o.titre}</span><strong data-prix>${o.prix}</strong></li>`)}</ul>
        </div>
        <div>
          <h3 class="petit-titre">${c.t('animations.photobooth.inclus')}</h3>
          <ul class="inclus">${pb.inclus.map((x) => html`<li>${x}</li>`)}</ul>
        </div>
      </div>
      <p>${c.lien('contact', { ancre: 'devis', params: 'options=photobooth', classe: 'bouton bouton--sombre', texte: c.t('animations.photobooth.action') })}</p>
    </div>
  </div>
</section>

<section class="vinyles fond-nuit bloc-page" id="vinyles">
  <div class="conteneur vinyles-grille">
    <div class="vinyles-texte">
      <p class="prix-tag" data-prix>${c.t('animations.vinyles.prix')}</p>
      <h2 data-anime="lignes">${c.t('animations.vinyles.titre')}</h2>
      <p data-anime>${c.t('animations.vinyles.texte')}</p>
      <p data-anime>${c.lien('contact', { ancre: 'devis', params: 'options=vinyles', classe: 'lien-fleche', texte: c.t('animations.fin.action') })}</p>
    </div>
    ${c.media({ nom: 'grok/animations-vinyles', alt: c.s('animations.vinyles.alt'), cadrage: '62% 50%', classe: 'vinyles-media', sizes: '(max-width: 760px) 100vw, 58vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="video fond-ivoire bloc-page" id="video">
  <div class="conteneur video-grille">
    ${c.media({ nom: 'grok/animations-video', alt: c.s('animations.video.alt'), cadrage: '40% 50%', classe: 'video-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
    <div class="video-texte">
      <p class="prix-tag" data-prix>${c.t('animations.video.prix')}</p>
      <h2 data-anime="lignes">${c.t('animations.video.titre')}</h2>
      <p data-anime>${c.t('animations.video.texte')}</p>
      <div class="livre-or" data-anime>
        ${c.media({ nom: 'maries-micro', alt: c.s('animations.video.alt2'), cadrage: '50% 35%', classe: 'livre-vignette', sizes: '160px' })}
        <p>${c.t('animations.video.livre')}</p>
      </div>
      <p data-anime><a class="lien-fleche" href="https://www.youtube.com/watch?v=4UVpM7qb2sY" target="_blank" rel="noopener">${c.t('animations.video.lien')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></p>
    </div>
  </div>
</section>

<section class="jeux fond-nuit bloc-page" id="jeux">
  <div class="conteneur">
    <header class="tete-section">
      <h2 data-anime="lignes">${c.t('animations.jeux.titre')}</h2>
      <p data-anime>${c.t('animations.jeux.texte')}</p>
    </header>
    <div class="jeux-grille">
      <div class="jeux-photos">
        ${c.media({ nom: 'quiz-invites', alt: c.s('animations.jeux.alt'), cadrage: '55% 45%', classe: 'jeux-photo', sizes: '(max-width: 760px) 100vw, 36vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
        ${c.media({ nom: 'quiz-invitees', alt: c.s('animations.jeux.alt2'), cadrage: '50% 40%', classe: 'jeux-photo', sizes: '(max-width: 760px) 100vw, 36vw' })}
      </div>
      <ul class="jeux-liste" data-anime="cascade">
        <li><h3>${c.t('animations.jeux.j1')}</h3><p>${c.t('animations.jeux.j1t')}</p><p>${c.lien('accueil', { ancre: 'quiz', classe: 'lien-fleche', texte: c.t('animations.jeux.essayer') })}</p></li>
        <li><h3>${c.t('animations.jeux.j2')}</h3><p>${c.t('animations.jeux.j2t')}</p></li>
        <li><h3>${c.t('animations.jeux.j3')}</h3><p>${c.t('animations.jeux.j3t')}</p></li>
        <li><h3>${c.t('animations.jeux.j4')}</h3><p>${c.t('animations.jeux.j4t')}</p></li>
      </ul>
    </div>
  </div>
</section>

<section class="effets fond-ivoire bloc-page" id="effets">
  <div class="conteneur effets-grille">
    <div class="effets-texte">
      <h2 data-anime="lignes">${c.t('animations.effets.titre')}</h2>
      <p data-anime>${c.t('animations.effets.texte')}</p>
      <div class="effets-listes">
        <div><h3 class="petit-titre">${c.t('animations.effets.son')}</h3><ul class="inclus" data-anime="cascade"><li>${c.t('animations.effets.son1')}</li><li>${c.t('animations.effets.son2')}</li><li>${c.t('animations.effets.son3')}</li><li>${c.t('animations.effets.son4')}</li><li>${c.t('animations.effets.son5')}</li></ul></div>
        <div><h3 class="petit-titre">${c.t('animations.effets.lumiere')}</h3><ul class="inclus" data-anime="cascade"><li>${c.t('animations.effets.lum1')}</li><li>${c.t('animations.effets.lum2')}</li><li>${c.t('animations.effets.lum3')}</li><li>${c.t('animations.effets.lum4')}</li><li>${c.t('animations.effets.lum5')}</li></ul></div>
      </div>
    </div>
    <div class="effets-photos">
      ${c.media({ nom: 'machines-etincelles', alt: c.s('animations.effets.alt'), cadrage: '50% 40%', classe: 'effets-photo', sizes: '(max-width: 760px) 50vw, 20vw' })}
      ${c.media({ nom: 'etincelles-salle', alt: c.s('animations.effets.alt2'), cadrage: '50% 50%', classe: 'effets-photo', sizes: '(max-width: 760px) 50vw, 20vw' })}
    </div>
  </div>
</section>

<section class="location fond-nuit bloc-page" id="location">
  <div class="conteneur location-grille">
    ${c.media({ nom: 'grok/animations-location', alt: c.s('animations.location.alt'), cadrage: '45% 55%', classe: 'location-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
    <div class="location-texte">
      <p class="prix-tag" data-prix>${c.t('animations.location.prix')}</p>
      <h2 data-anime="lignes">${c.t('animations.location.titre')}</h2>
      <p data-anime>${c.t('animations.location.texte')}</p>
      <p class="location-info" data-anime>${c.t('animations.location.info')}</p>
      <p data-anime>${c.lien('contact', { ancre: 'devis', params: 'options=location', classe: 'bouton', texte: c.t('animations.location.action') })}</p>
    </div>
  </div>
</section>

<section class="fin-carte fond-ivoire" id="composer">
  <div class="conteneur">
    <div class="carte-fin" data-anime>
      <div>
        <h2>${c.t('animations.fin.titre')}</h2>
        <p>${c.t('animations.fin.texte')}</p>
      </div>
      ${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('animations.fin.action') })}
    </div>
  </div>
</section>
`;
};
