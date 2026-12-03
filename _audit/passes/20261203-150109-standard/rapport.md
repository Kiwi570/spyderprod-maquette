# Rapport d’audit

Projet : `spyderprod-maquette` · 03/12/2026 16:19:29 · 18 min · 6 page(s) · audit standard

## Résumé

- Statut : **15 échec(s)**
- Passe : `20261203-150109-standard` · version ?v=1
- Échecs : **15**
- À regarder : **40**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (4), quiz (1), filtres (1), devis prérempli (1), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (3), souris immobile (3), vitesse (5), captures (1)

## Échecs

### contraste insuffisant (3)

- **contraste insuffisant** — `/` — section#avis > div.conteneur.avis-grille > div.avis-texte > p.avis-etoiles:nth-of-type(1) « ★★★★★ » — 3.17:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/contact` — div.fpe__carton:nth-of-type(2) > form.fpe__form > fieldset.fpe__etape:nth-of-type(4) > p.mention-donnees « Vos réponses servent seulement à préparer le devis » — 1.82:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/contact` — form.fpe__form > fieldset.fpe__etape:nth-of-type(4) > p.mention-donnees > a « Politique de confidentialité » — 1.82:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### contraste sur image (2)

- **contraste sur image** — `/` — section#debut > div.ouv-texte.conteneur > p.ouv-actions.ouv-anim:nth-of-type(3) > a.bouton.bouton--contour:nth-of-type(2) « Jouer au quiz » — 4.09:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/404` — div.ouv-texte.conteneur > h1.ouv-titre > span.ouv-masque > span.ouv-ligne « LA PISTE EST VIDE » — 2.86:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_

### élément recouvert (1)

- **élément recouvert** — `/` — h2#quiz-titre « LE QUIZ DE SPYDER » — par section#quiz > div.quiz-scene:nth-of-type(2) > div.quiz-faisceau:nth-of-type(1) _(1366×768 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/animations` — div.conteneur.index-grille > div.index-texte > p.ouv-actions.ouv-anim:nth-of-type(3) > a.bouton « Composer ma soirée » _(320×568 normal, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/animations` — div.conteneur.index-grille > div.index-texte > p.ouv-actions.ouv-anim:nth-of-type(3) > span.ouv-info « Devis gratuit, réponse de Spyder en personne » _(320×568 normal, 320×568 sansJs)_

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/animations` — div.pb-visuels:nth-of-type(1) > figure.media.pb-media:nth-of-type(1) > picture > img « Le photobooth SpyBox, cadre en bois, dans une sall » — spybox (3/5, faible, 40 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### texte coupé (3)

- **texte coupé** — `/contact` — div.fpe__progression:nth-of-type(1) > ol.fpe__reperes > li.fpe__repere:nth-of-type(4) > span.fpe__nom:nth-of-type(2) « Vos coordonnées » — le contenu dépasse de son cadre _(844×390 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte coupé** — `/contact` — div.fpe__progression:nth-of-type(1) > ol.fpe__reperes > li.fpe__repere:nth-of-type(3) > span.fpe__nom:nth-of-type(2) « Les animations » — le contenu dépasse de son cadre _(768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte coupé** — `/contact` — div.fpe__progression:nth-of-type(1) > ol.fpe__reperes > li.fpe__repere:nth-of-type(5) > span.fpe__nom:nth-of-type(2) « Votre demande » — le contenu dépasse de son cadre _(768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/gravure` — section#debut > div.conteneur.atelier-grille > figure.tgd__scene > p.tgd__repli:nth-of-type(1) « Votre prénom, gravé au laser sur une planche en bo » — avec section#debut > div.conteneur.atelier-grille > figure.tgd__scene > figcaption.tgd__legende « Aperçu indicatif : le rendu réel dépend du bois. » _(320×568 sansJs)_

### débordement horizontal (1)

- **débordement horizontal** — `/contact` — page large de 705 px — largeurs : 680, 1000, 1040, 1080, 1120, 1160 px _(balayage 320–1920 normal)_

### clavier (1)

- **clavier** — `/gravure` — input#tgd-texte «  » — focus invisible (aucun contour) _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### clearProps « all » (1)

- **clearProps « all »** — assets/js/modules/formulaire-par-etapes.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')

### section sans visuel (8)

- **section sans visuel** — `/` — section#avis « ★★★★★ 43 AVIS, 4,9 SUR 5 Mariages, anniversaires e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/animations` — section#composer « COMPOSEZ VOTRE SOIRÉE Cochez les animations qui vo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#devis « VOTRE DEMANDE DE DEVIS Quatre étapes, deux minutes » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#feeling « SPYDER AU FEELING Jeudi et vendredi dès 22 h, 20 r » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/gravure` — section#sabine « ÉCRIRE À SABINE Une idée, un cadeau, une série pou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/mariages` — section#reserver « RÉSERVER SANS MAUVAISE SURPRISE 30 % 30 % D'ACOMPT » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/mariages` — section#questions « VOS QUESTIONS Quand faut-il réserver ? Comment rés » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/mariages` — section#date « VOTRE DATE EST‑ELLE LIBRE ? Donnez la date et le l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (17)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > figure.media.ouv-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.anim-carte.anim-carte--vinyles:nth-of-type(3) > a > figure.media.anim-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.anim-carte.anim-carte--video:nth-of-type(4) > a > figure.media.anim-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.anim-carte.anim-carte--location:nth-of-type(6) > a > figure.media.anim-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#quiz > figure.media.quiz-salle > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouv-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1366×768 sansJs, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/animations` — section#debut > div.conteneur.index-grille > figure.media.index-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/animations` — section#vinyles > div.conteneur.vinyles-grille > figure.media.vinyles-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/animations` — section#video > div.conteneur.video-grille > figure.media.video-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/animations` — section#location > div.conteneur.location-grille > figure.media.location-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > div.conteneur.carnet-grille > figure.media.carnet-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.fpe__carton:nth-of-type(2) > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « ÉTAPE 1 SUR 5 · L'ÉVÉNEMENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/gravure` — section#debut > div.conteneur.atelier-grille > figure.tgd__scene > figcaption.tgd__legende « Aperçu indicatif : le rendu réel dépend du bois. » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/gravure` — section#marches > figure.media.marches-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/mariages` — section#debut > div.conteneur.bande-cadre:nth-of-type(2) > figure.media.bande-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/mariages` — div.nuit-cote:nth-of-type(1) > div.nuit-collant > figure.media.nuit-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### typographie française (6)

- **typographie française** — `/` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(1) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/404` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(1) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/animations` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(1) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/contact` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(1) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/gravure` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(1) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/mariages` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(1) « Mentions légales : à compléter · Politique de conf » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### bouton sans effet visible (3)

- **bouton sans effet visible** — `/` — BVers 4 h _(1366×768)_
- **bouton sans effet visible** — `/` — CÀ midi, au brunch _(1366×768)_
- **bouton sans effet visible** — `/` — DQuand le DJ s'endort _(1366×768)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (5.1 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/animations` — écran différent à la même position après rechargement (17.1 %), voir comparaisons/rechargement-animations-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (6.9 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/` — 5 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 57 min de travail pour 95 min de budget, 5 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /animations, /contact, /gravure, /mariages.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2821 ms depuis le premier octet
- Ouverture /animations (1366×768) : 2686 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2701 ms depuis le premier octet
- Ouverture /gravure (1366×768) : 2779 ms depuis le premier octet
- Ouverture /mariages (1366×768) : 2778 ms depuis le premier octet
- Ouverture / (390×844) : 2740 ms depuis le premier octet
- Ouverture /animations (390×844) : 2732 ms depuis le premier octet
- Ouverture /contact (390×844) : 2736 ms depuis le premier octet
- Ouverture /gravure (390×844) : 2694 ms depuis le premier octet
- Ouverture /mariages (390×844) : 2684 ms depuis le premier octet
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 364 images d’intro, 33 de voile et 128 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /gravure : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /animations : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /gravure : aucune section épinglée ou plein écran.
- Tient dans l'écran /mariages : aucune section épinglée ou plein écran.
- Fluidité /animations 1366×768 (molette) : 0 % d'images lentes sur 338, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 135, tâche la plus longue 0 ms
- Fluidité /gravure 1366×768 (molette) : 0 % d'images lentes sur 286, tâche la plus longue 0 ms
- Fluidité /mariages 1366×768 (molette) : 0 % d'images lentes sur 287, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1467, tâche la plus longue 0 ms
- Fluidité /animations 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 55 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /gravure 390×844 (doigt) : 0 % d'images lentes sur 1409, tâche la plus longue 0 ms
- Fluidité /mariages 390×844 (doigt) : 0 % d'images lentes sur 1353, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /animations 1366×768 : 7 section(s) sur 8 bougent au défilement
- mouvement /contact 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /gravure 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /mariages 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /animations 390×844 : 7 section(s) sur 8 bougent au défilement
- mouvement /contact 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /gravure 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /mariages 390×844 : 6 section(s) sur 6 bougent au défilement
- Vitesse / : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /animations : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /gravure : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /mariages : 0.49 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/animations,/contact,/gravure --seulement=fichiers,mesures,parcours
```
