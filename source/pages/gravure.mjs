/* Gravure et flocage (SabProd) : ouverture « un prénom qui se grave en direct sur une planche » (module de la
   bibliothèque texte-grave-en-direct), créations filtrables, offre APE, marchés de Noël (statut automatique), Sabine. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'gravure', fichier: 'gravure', imagePartage: 'grok/sabprod-atelier-1280.webp' };

const CATS = ['tout', 'maison', 'mariage', 'textile', 'cadeaux'];

export default (c) => html`
<section class="ouv ouv--atelier fond-ivoire ecran" id="debut">
  <div class="conteneur atelier-grille tgd" data-module="texte-grave-en-direct">
    <div class="atelier-texte">
      <p class="sur ouv-anim masque-ecran-tres-bas" data-anime="gsap">${c.t('gravure.ouv.sur')}</p>
      <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-masque"><span class="ouv-ligne">${c.t('gravure.ouv.titre1')}</span></span> <span class="ouv-masque"><span class="ouv-ligne">${c.t('gravure.ouv.titre2')}</span></span></h1>
      <p class="ouv-intro ouv-anim masque-ecran-bas" data-anime="gsap">${c.t('gravure.ouv.texte')}</p>
      <p class="ouv-info ouv-anim" data-info-cle data-anime="gsap"><span class="point-vif" aria-hidden="true"></span>${c.t('gravure.ouv.info')}</p>
      <div class="ouv-anim" data-anime="gsap"><form class="tgd__form" action="#" autocomplete="off">
        <div class="tgd__champ">
          <label class="tgd__etiquette" for="tgd-texte">${c.t('gravure.ouv.label')}</label>
          <div class="tgd__saisie">
            <input class="tgd__entree" id="tgd-texte" name="texte" type="text" maxlength="40" placeholder="${c.s('gravure.ouv.vide')}" spellcheck="false" aria-describedby="tgd-compteur">
            <span class="tgd__compteur" id="tgd-compteur">0 / 16</span>
          </div>
        </div>
        <fieldset class="tgd__groupe visuellement-cache"><legend>${c.t('gravure.ouv.finition')}</legend><div class="tgd__liste"><label class="tgd__choix"><input type="radio" name="style" value="grave" checked>${c.t('gravure.ouv.grave')}</label></div></fieldset>
        <fieldset class="tgd__groupe visuellement-cache"><legend>${c.t('gravure.ouv.support')}</legend><div class="tgd__liste"><label class="tgd__choix"><input type="radio" name="support" value="plaque" data-article="une" data-libelle="planche" checked>${c.t('gravure.ouv.planche')}</label></div></fieldset>
        <div class="tgd__actions">
          ${c.lien('contact', { ancre: 'devis', params: 'sujet=gravure', classe: 'bouton bouton--sombre', texte: c.t('gravure.ouv.action'), attrs: 'data-action-principale' })}
          <button class="bouton bouton--contour" type="submit">${c.t('gravure.ouv.regraver')}</button>
        </div>
      </form></div>
    </div>
    <figure class="tgd__scene" data-iris-centre data-effet="gravure">
      <canvas class="tgd__toile" aria-hidden="true"></canvas>
      <p class="tgd__repli">${c.t('gravure.ouv.repli')}</p>
      <figcaption class="tgd__legende">${c.t('gravure.ouv.legende')}</figcaption>
      <p class="tgd__annonce visuellement-cache" aria-live="polite"></p>
    </figure>
  </div>
</section>

<section class="catalogue fond-nuit bloc-page" id="creations">
  <div class="conteneur">
    <header class="tete-section">
      <h2 data-anime="lignes">${c.t('gravure.catalogue.titre')}</h2>
      <p data-anime>${c.t('gravure.catalogue.texte')}</p>
    </header>
    <div class="filtres" role="group" aria-label="${c.s('gravure.catalogue.filtres')}" data-filtres>
      ${CATS.map((k, i) => html`<button type="button" class="filtre" data-filtre="${k}" aria-pressed="${i === 0 ? 'true' : 'false'}">${c.t('gravure.catalogue.' + k)}</button>`)}
    </div>
    <ul class="produits" data-produits data-anime="cascade">
      ${c.donnees.produits.map((p) => html`<li class="produit" data-cat="${p.cat}">
        ${c.media({ nom: p.image, alt: p.titre, classe: 'produit-media', sizes: '(max-width: 760px) 50vw, 23vw', ratio: '1 / 1' })}
        <div class="produit-corps"><h3>${p.titre}</h3><p class="produit-prix" data-prix>${p.prix}</p><p>${p.texte}</p></div>
      </li>`)}
    </ul>
    <p class="produits-vide" data-produits-vide hidden>${c.t('gravure.catalogue.vide')}</p>
  </div>
</section>

<section class="ape fond-ivoire bloc-page" id="ape">
  <div class="conteneur">
    <div class="ape-tete">
      <div>
        <p class="sur">${c.t('gravure.ape.sur')}</p>
        <h2 data-anime="lignes">${c.t('gravure.ape.titre')}</h2>
        <p data-anime>${c.t('gravure.ape.texte')}</p>
      </div>
      ${c.media({ nom: 'logo-sabprod', alt: 'SabProd', classe: 'ape-logo', sizes: '220px' })}
    </div>
    <div class="ape-grille">
      <div class="ape-photos" data-anime="cascade">
        ${c.donnees.ape.filter((a) => a.image).slice(0, 6).map((a) => c.media({ nom: a.image, alt: `${a.titre}${a.variante ? ' ' + a.variante.toLowerCase() : ''}`, classe: 'ape-photo', sizes: '(max-width: 760px) 50vw, 16vw' }))}
      </div>
      <div>
        <table class="ape-table">
          <thead><tr><th scope="col">${c.t('gravure.ape.produit')}</th><th scope="col">${c.t('gravure.ape.prixApe')}</th><th scope="col">${c.t('gravure.ape.prixConseille')}</th></tr></thead>
          <tbody>
            ${c.donnees.ape.map((a) => html`<tr><th scope="row">${a.titre}${a.variante ? html`<span>${a.variante}</span>` : ''}</th><td data-prix>${a.ape}</td><td data-prix>${a.conseille}</td></tr>`)}
          </tbody>
        </table>
        <p class="ape-note">${c.t('gravure.ape.dessin')}</p>
        <p class="ape-note">${c.t('gravure.ape.minimum')}</p>
        <p>${c.lien('contact', { ancre: 'devis', params: 'sujet=ape', classe: 'bouton bouton--sombre', texte: c.t('gravure.ape.action') })}</p>
      </div>
    </div>
  </div>
</section>

<section class="marches fond-nuit" id="marches">
  ${c.media({ nom: 'grok/sabprod-atelier', alt: c.s('gravure.marches.atelier'), cadrage: '60% 50%', classe: 'marches-fond', sizes: '100vw' })}
  <div class="conteneur marches-grille">
    <div>
      <h2 data-anime="lignes">${c.t('gravure.marches.titre')}</h2>
      <p data-anime>${c.t('gravure.marches.texte')}</p>
      <ul class="marches-liste" data-marches data-anime="cascade" data-avenir="${c.s('gravure.marches.avenir')}" data-passe="${c.s('gravure.marches.passe')}" data-jour="${c.s('gravure.marches.aujourdhui')}">
        ${c.donnees.marches.map((m) => html`<li data-jours="${m.jours.join('|')}"><span class="marche-date">${m.libelle}</span><span class="marche-lieu">${m.lieux}</span><span class="marche-statut" data-statut></span></li>`)}
      </ul>
    </div>
    ${c.media({ nom: 'sabine-marche', alt: c.s('gravure.marches.alt'), cadrage: '72% 30%', classe: 'marches-photo', sizes: '(max-width: 760px) 100vw, 36vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="fin-bande fond-cyan" id="sabine">
  <div class="conteneur">
    <div>
      <h2 data-anime="lignes">${c.t('gravure.contact.titre')}</h2>
      <p data-anime>${c.t('gravure.contact.texte')}</p>
      <p class="sabine-coord" data-anime><a href="tel:+33674173180">06 74 17 31 80</a> · <a class="courriel" href="mailto:contact@sabprod.fr">contact@sabprod.fr</a> · <a href="https://www.etsy.com/fr/shop/SabProd37" target="_blank" rel="noopener">${c.t('gravure.contact.etsy')}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></p>
    </div>
    <p data-anime>${c.lien('contact', { ancre: 'devis', params: 'sujet=gravure', classe: 'bouton bouton--sombre', texte: c.t('gravure.ouv.action') })}</p>
  </div>
</section>
`;
