# Spyder Prod — maquette v1

Maquette du futur site de Spyder Prod (Stéphane Borde, animateur DJ à Tours) et de SabProd (gravure et flocage, Sabine).
Adresse de la maquette : https://spyderprod-maquette.vercel.app

Direction « Nuit électrique » : nuit bleue, cyan du logo, étincelles froides ; titres Archivo étendu, texte Manrope.
Moment de l'accueil : le quiz à la zapette (quatre questions chronométrées qui apprennent l'essentiel : fin vers 4 h, 20 zapettes, plus de 500 vinyles, 30 % d'acompte).
V2 : une petite animation tirée du métier dans chaque section (faders, gestes des cartes, pile d'avis, néon du Feeling, planche gravée, horloge de la soirée, bande de tirage du photobooth).

## Pages

- Accueil (`/`) : ouverture avec étincelles froides en WebGL, Spyder en trois repères, animations et prix, quiz, avis, Le Feeling, SabProd, appel final.
- Mariages (`/mariages`) : préparation, la soirée moment par moment, réserver, questions fréquentes.
- Animations (`/animations`) : photobooth SpyBox (formules), bar à vinyles, film de mariage, quiz et jeux, son et lumière, location.
- Gravure (`/gravure`) : prénom gravé en direct, créations filtrables, offre APE, marchés de Noël, contact de Sabine.
- Contact (`/contact`) : demande de devis en quatre étapes, préremplie selon la page d'où l'on vient (`?sujet=mariage`, `?options=quiz`).
- 404 aux couleurs du site.

Pages du site actuel non reprises dans la v1 (possibles en v2) : Location et Matériel en pages séparées (repris dans Animations), Vidéaste et Jeux en pages séparées (repris dans Animations), Les avis (extraits sur l'accueil), F.A.Q (reprise dans Mariages), Boutique (lien Etsy).

## À fournir par le client (à compléter)

- Mentions légales : à compléter (éditeur, adresse du siège, SIRET 510 361 645 00029 à confirmer, directeur de la publication).
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (à vérifier au moment de la mise en ligne).
- Politique de confidentialité : à compléter (formulaire de devis).
- Assurance responsabilité civile professionnelle : nom de l'assureur à confirmer si le client souhaite l'afficher.
- Logo : la seule version est une bannière sur fond pailleté. La maquette utilise un logo écrit dans la police des titres ; fournir un logo vectoriel (SVG ou PDF) si un logo officiel existe.
- Crédits des illustrations : les images marquées « Illustration générée » ont été créées par IA (Grok) ; garder cette mention sur le site final.

## Retiré ou remplacé faute d'information

- Tarifs du DJ (forfait soirée) : « Sur devis » partout (accueil, Animations). Aucun prix sur le site actuel.
- Prix du quiz, des jeux et des effets (étincelles, fumée lourde) : « Sur devis ».
- Grille de location : seul le « pack dès 50 € » de l'affiche est repris ; la grille datée de janvier 2023 n'a pas de prix.
- Avis : les 43 avis de 2019 à 2022 (page « anciens avis ») ; aucun avis récent. Moyenne 4,9 sur 5 calculée sur ces 43 avis. Fournir des avis récents ou le lien de la fiche mariages.net / Google.
- Adresse et horaires de Spyder Prod : non indiqués ; seule la zone « Tours et sa région » est affichée.
- Marchés de Noël de SabProd : l'année n'est pas écrite sur le site actuel ; la maquette affiche 2026 (dates tombant sur des week-ends de 2026), avec un statut automatique (à venir, passé). À confirmer. L'attribution exacte des dates à Semblançay et Truyes (5 et 12 décembre) est à préciser.

## Incohérences relevées sur le site actuel

- Ancienneté : « plus de 25 ans » sur l'accueil, « 15 ans d'expérience » dans la description de la page Vidéaste. La maquette affiche 25 ans.
- Livre d'or vidéo : 99 € + 49 € de montage sur l'affiche du photobooth, 150 € (« VideoMaton ») sur la page Vidéaste. La maquette reprend l'affiche (choix validé).
- Fautes : « Vyniles », « spybix », « incourtournable ».
- Pages Photobooth, Bar à vinyles et Location : tout le contenu est dans des affiches en image (illisible sur téléphone, invisible pour Google). La maquette le passe en texte.
- Page « Les avis » vide ; copyright 2015.

## À retirer à la mise en ligne définitive

- `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`.
- Formulaire de devis et quiz simulés : brancher un vrai envoi (le quiz peut rester tel quel, il ne collecte rien).
- Mentions « à compléter » du pied de page : remplacer par les vraies pages.
- À garder : la mention « Illustration générée » sur les images créées par IA.

## Technique

Site statique (HTML, CSS, JavaScript), sans étape de construction. Les pages sont générées depuis `donnees/` et `source/` par `node outils/generer.mjs` ; ne jamais modifier les pages `.html` à la main.
Modules repris de la bibliothèque : `texte-grave-en-direct` (gravure du prénom), `formulaire-par-etapes` (devis).
Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
