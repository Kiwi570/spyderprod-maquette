/* Page 404 aux couleurs de Spyder Prod : la piste est vide. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="ouv ouv--404 ecran" id="debut">
  ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), cadrage: '50% 60%', priorite: true, classe: 'ouv-fond', sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="ouv-texte conteneur">
    <p class="sur ouv-anim" data-anime="gsap">404</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-masque"><span class="ouv-ligne">${c.t('introuvable.titre')}</span></span></h1>
    <p class="ouv-intro ouv-anim" data-anime="gsap">${c.t('introuvable.texte')}</p>
    <p class="ouv-actions ouv-anim" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
    <p class="ouv-info ouv-anim" data-info-cle data-anime="gsap"><span class="point-vif" aria-hidden="true"></span>${c.t('commun.zone')}</p>
  </div>
</section>
`;
