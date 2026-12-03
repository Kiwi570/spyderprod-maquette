/* Contact : ouverture « deux personnes, un carnet » (Spyder et Sabine), demande de devis en quatre étapes
   (module de la bibliothèque formulaire-par-etapes), Spyder au Feeling. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-ouverture-1280.webp' };

const ICONES = {
  mariage: '<circle cx="12" cy="18" r="7"/><circle cx="20" cy="18" r="7"/><path d="M16 6l2 3h-4z"/>',
  anniversaire: '<path d="M7 26h18V16H7zM7 20c3 2 6-2 9 0s6-2 9 0M12 16v-4M16 16v-4M20 16v-4"/>',
  soiree: '<path d="M10 5h12l-6 10zM16 15v10M11 27h10"/>',
  entreprise: '<path d="M7 27V8h12v19M19 14h6v13M11 12h4M11 17h4M11 22h4"/>',
  asso: '<circle cx="11" cy="11" r="4"/><circle cx="22" cy="12" r="3"/><path d="M4 26c1-5 4-8 7-8s6 3 7 8M18 26c1-4 3-6 5-6s4 2 5 6"/>',
  gravure: '<path d="M6 24h20v3H6zM16 5v9M12 10l4 4 4-4"/><circle cx="16" cy="20" r="1.5"/>',
};
const TYPES = [['mariage', 'tMariage'], ['anniversaire', 'tAnniversaire'], ['soiree', 'tSoiree'], ['entreprise', 'tEntreprise'], ['ape', 'tAsso', 'asso'], ['gravure', 'tGravure']];
const OPTIONS = [['dj', 'oDj'], ['photobooth', 'oPhotobooth'], ['vinyles', 'oVinyles'], ['video', 'oVideo'], ['livre', 'oLivre'], ['quiz', 'oQuiz'], ['etincelles', 'oEtincelles'], ['fumee', 'oFumee'], ['location', 'oLocation']];

export default (c) => html`
<section class="ouv ouv--carnet ecran" id="debut">
  <div class="conteneur carnet-grille">
    <div class="carnet-texte">
      <p class="sur ouv-anim masque-ecran-tres-bas" data-anime="gsap">${c.t('contact.ouv.sur')}</p>
      <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-masque"><span class="ouv-ligne">${c.t('contact.ouv.titre1')}</span></span> <span class="ouv-masque"><span class="ouv-ligne">${c.t('contact.ouv.titre2')}</span></span></h1>
      <p class="ouv-intro ouv-anim masque-ecran-bas" data-anime="gsap">${c.t('contact.ouv.texte')}</p>
      <p class="ouv-actions ouv-anim" data-anime="gsap"><a class="bouton" href="#devis" data-action-principale>${c.t('contact.ouv.action')}</a><span class="ouv-info" data-info-cle><span class="point-vif" aria-hidden="true"></span>${c.t('contact.ouv.info')}</span></p>
      <ul class="personnes ouv-anim masque-ecran-tres-bas" data-anime="gsap">
        <li><strong>${c.t('commun.spyder')}</strong><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a><a class="courriel" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></li>
        <li><strong>${c.t('commun.sabine')}</strong><a href="tel:+33674173180">06 74 17 31 80</a><a class="courriel" href="mailto:contact@sabprod.fr">contact@sabprod.fr</a></li>
      </ul>
    </div>
    ${c.media({ nom: 'grok/contact-ouverture', alt: c.s('contact.ouv.alt'), cadrage: '72% 70%', cadrageMobile: '50% 72%', priorite: true, classe: 'carnet-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>

<section class="devis fond-ivoire bloc-page fpe" id="devis" data-module="formulaire-par-etapes" aria-labelledby="devis-titre">
  <div class="conteneur fpe__cadre">
    <div class="fpe__tete">
      <h2 id="devis-titre" data-anime="lignes">${c.t('contact.devis.titre')}</h2>
      <p class="fpe__intro" data-anime>${c.t('contact.devis.texte')}</p>
    </div>
    <div class="fpe__carton">
      <form class="fpe__form" action="#" method="post" novalidate data-devis>
        <div class="fpe__progression">
          <ol class="fpe__reperes" aria-label="${c.s('contact.devis.etape')}"></ol>
          <div class="fpe__barre" aria-hidden="true"><span></span></div>
          <p class="fpe__etat" aria-live="polite"></p>
        </div>

        <fieldset class="fpe__etape" data-etape="${c.s('contact.devis.c1')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('contact.devis.type')}</h3></legend>
          <div class="fpe__groupe fpe__cartes" data-libelle="${c.s('contact.devis.e1')}">
            ${TYPES.map(([v, k, ic], i) => html`<label class="fpe__carte"><input type="radio" name="type" value="${v}"${i === 0 ? ' required' : ''}><svg class="fpe__icone" viewBox="0 0 32 32" aria-hidden="true">${brut(ICONES[ic || v])}</svg><span class="fpe__carte-titre">${c.t('contact.devis.' + k)}</span></label>`)}
          </div>
        </fieldset>

        <fieldset class="fpe__etape" data-etape="${c.s('contact.devis.c2')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('contact.devis.e2')}</h3></legend>
          <div class="fpe__grille">
            <div class="fpe__champ"><label for="d-date">${c.t('contact.devis.date')}</label><input id="d-date" name="date" type="date" aria-describedby="d-date-aide"><p class="fpe__aide" id="d-date-aide">${c.t('contact.devis.dateAide')}</p></div>
            <div class="fpe__champ"><label for="d-commune">${c.t('contact.devis.commune')}</label><input id="d-commune" name="commune" autocomplete="address-level2"></div>
            <div class="fpe__champ"><label for="d-invites">${c.t('contact.devis.invites')}</label><input id="d-invites" name="invites" type="number" min="1" max="2000" inputmode="numeric"></div>
          </div>
        </fieldset>

        <fieldset class="fpe__etape" data-etape="${c.s('contact.devis.c3')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('contact.devis.options')}</h3></legend>
          <div class="fpe__puces" data-libelle="${c.s('contact.devis.e3')}">
            ${OPTIONS.map(([v, k]) => html`<label class="fpe__puce"><input type="checkbox" name="options" value="${v}"><span class="fpe__choix-texte">${c.t('contact.devis.' + k)}</span></label>`)}
          </div>
        </fieldset>

        <fieldset class="fpe__etape" data-etape="${c.s('contact.devis.c4')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('contact.devis.e4')}</h3></legend>
          <div class="fpe__grille">
            <div class="fpe__champ"><label for="d-nom">${c.t('contact.devis.nom')} <i aria-hidden="true">*</i></label><input id="d-nom" name="nom" autocomplete="name" required></div>
            <div class="fpe__champ"><label for="d-email">${c.t('contact.devis.email')} <i aria-hidden="true">*</i></label><input id="d-email" name="email" type="email" autocomplete="email" required></div>
            <div class="fpe__champ"><label for="d-tel">${c.t('contact.devis.tel')}</label><input id="d-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" pattern="[0-9 +().\\-]{10,20}"></div>
          </div>
          <div class="fpe__champ"><label for="d-message">${c.t('contact.devis.message')}</label><textarea id="d-message" name="message" rows="4"></textarea></div>
          <p class="mention-donnees">${c.tb('contact.devis.donnees')}</p>
        </fieldset>

        <fieldset class="fpe__etape" data-etape="${c.s('contact.devis.c5')}" data-recap>
          <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('contact.devis.recap')}</h3></legend>
          <div class="fpe__recap"><p>${c.t('contact.devis.recapVide')}</p></div>
        </fieldset>

        <div class="fpe__nav">
          <button class="fpe__bouton fpe__bouton--ligne" type="button" data-precedent>${c.t('contact.devis.precedent')}</button>
          <button class="fpe__bouton" type="button" data-suivant>${c.t('contact.devis.suivant')}</button>
          <button class="fpe__bouton" type="submit">${c.t('contact.devis.envoyer')}</button>
        </div>
      </form>
      <div class="fpe__fin" hidden>
        <svg class="fpe__coche" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="M20 33l8 8 16-17"/></svg>
        <h3>${c.t('contact.devis.merci')}</h3>
        <p data-resume></p>
        <p>${c.t('contact.devis.envoye')}</p>
        <div class="fpe__fin-actions"><button class="fpe__bouton fpe__bouton--ligne" type="button" data-recommencer>${c.t('contact.devis.nouvelle')}</button></div>
      </div>
    </div>
  </div>
</section>

<section class="fin-bande fond-nuit" id="feeling">
  <div class="conteneur">
    <div>
      <h2 data-anime="lignes">${c.t('contact.personnes.feeling')}</h2>
      <p data-anime>${c.t('contact.personnes.feelingT')}</p>
    </div>
    <p data-anime><a class="bouton bouton--contour" href="http://www.lefeelingkaraoke.fr" target="_blank" rel="noopener">${c.t('accueil.feeling.lien')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></p>
  </div>
</section>
`;
