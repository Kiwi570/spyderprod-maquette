# Rapport d’audit

Projet : `spyderprod-maquette` · 03/12/2026 16:27:20 · 6 min · 6 page(s) · audit complet (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **13 échec(s)**
- Passe : `20261203-152119-complet-partiel` · version ?v=1
- Échecs : **13**
- À regarder : **9**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-150109-standard | standard | toutes | toutes | 15 | 40 | 1 | échecs |
| **20261203-152119-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, ecran | 13 | 9 | 0 | échecs |

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — li.anim-carte.anim-carte--photobooth:nth-of-type(2) > a > span.anim-corps > span.anim-titre:nth-of-type(1) « PHOTOBOOTH SPYBOX » — avec li.anim-carte.anim-carte--photobooth:nth-of-type(2) > a > span.anim-corps > span.anim-prix:nth-of-type(2) « Dès 149 € » _(1024×768 normal, 1000×560 normal, 1024×768 sansJs, 1000×560 sansJs, 1024×768 sansWebgl, 1000×560 sansWebgl)_

### zone tactile sous 44 px (6)

- **zone tactile sous 44 px** — `/animations` — div.index-texte > ol.index-liste.ouv-anim > li:nth-of-type(1) > a « DJ, SON ET LUMIÈRE Sur devis » — 512 × 40 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/animations` — div.index-texte > ol.index-liste.ouv-anim > li:nth-of-type(2) > a « PHOTOBOOTH SPYBOX Dès 149 € » — 512 × 40 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/animations` — div.index-texte > ol.index-liste.ouv-anim > li:nth-of-type(3) > a « BAR À VINYLES Dès 250 € » — 512 × 40 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/animations` — div.index-texte > ol.index-liste.ouv-anim > li:nth-of-type(4) > a « FILM DE MARIAGE Dès 300 € » — 512 × 40 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/animations` — div.index-texte > ol.index-liste.ouv-anim > li:nth-of-type(5) > a « QUIZ ET JEUX Sur devis » — 512 × 40 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/animations` — div.index-texte > ol.index-liste.ouv-anim > li:nth-of-type(6) > a « LOCATION DE MATÉRIEL Dès 50 € » — 512 × 40 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/animations` — div.conteneur.index-grille > div.index-texte > p.ouv-actions.ouv-anim:nth-of-type(3) > a.bouton « Composer ma soirée » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/animations` — div.conteneur.index-grille > div.index-texte > p.ouv-actions.ouv-anim:nth-of-type(3) > span.ouv-info « Devis gratuit, réponse de Spyder en personne » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/gravure` — section#debut > div.conteneur.atelier-grille > div.atelier-texte > p.ouv-info.ouv-anim:nth-of-type(3) « Planche apéro dès 6 € » _(1000×560 sansJs)_

### débordement horizontal (2)

- **débordement horizontal** — `/contact` — div.fpe__progression:nth-of-type(1) > ol.fpe__reperes > li.fpe__repere:nth-of-type(5) > span.fpe__nom:nth-of-type(2) « Récapitulatif » — page large de 1005 px pour un écran de 1000 px _(1000×560 normal, 1000×560 sansWebgl)_
- **débordement horizontal** — `/contact` — page large de 1005 px — largeurs : 1000 px _(balayage 320–1920 normal)_

### contraste insuffisant (1)

- **contraste insuffisant** — `/gravure` — div.ouv-anim > form.tgd__form > div.tgd__actions:nth-of-type(2) > button.bouton.bouton--contour « Regraver » — 3.31:1 (minimum 4.5:1) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/` — section#avis « ★★★★★ 43 AVIS, 4,9 SUR 5 Mariages, anniversaires e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/animations` — section#composer « COMPOSEZ VOTRE SOIRÉE Cochez les animations qui vo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#devis « VOTRE DEMANDE DE DEVIS Quatre étapes, deux minutes » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#feeling « SPYDER AU FEELING Jeudi et vendredi dès 22 h, 20 r » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/gravure` — section#sabine « ÉCRIRE À SABINE Une idée, un cadeau, une série pou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/mariages` — section#reserver « RÉSERVER SANS MAUVAISE SURPRISE 30 % 30 % D'ACOMPT » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/mariages` — section#questions « VOS QUESTIONS Quand faut-il réserver ? Comment rés » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/mariages` — section#date « VOTRE DATE EST‑ELLE LIBRE ? Donnez la date et le l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 57 min de travail pour 95 min de budget, 5 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /animations : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /gravure : aucune section épinglée ou plein écran.
- Tient dans l'écran /mariages : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/animations,/contact,/gravure --seulement=fichiers,mesures
```
