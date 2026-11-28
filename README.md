# Site portfolio de Leo Coutif

Site personnel bilingue (anglais / français) qui présente mes travaux de LLM aux recruteurs :
accueil, une page par essai et par projet, CV et formulaire de contact.
Style : cabinet d'avocats classique sur une grille suisse (ivoire, encre, vert sapin, Cormorant Garamond et Inter).

Construit avec [Astro](https://astro.build) : un site statique, rapide, sans serveur, hébergé gratuitement sur GitHub Pages.

## Lancer le site sur ton ordinateur

Il faut [Node.js](https://nodejs.org) version 22 ou plus.

```bash
npm install      # une seule fois
npm run dev      # ouvre http://localhost:4321 et se met à jour à chaque modification
npm run build    # construit le site final dans le dossier dist/
```

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| E-mail, LinkedIn, PDF du CV, identifiant Formspree, essais publiés ou non (`ESSAYS_PUBLIC`) | `src/config.ts` |
| Les essais (résumé, plan, propositions, sources, citation) | `src/data/essays.ts` |
| Les projets d'avant le droit (SNCF, COGEP, BUT GEA) | `src/data/projects.ts` (source : `docs/contenu-but-gea.md`) |
| La section « En détail » de chaque projet (récit complet, repris de l'ancien portfolio) | `src/data/stories.ts` |
| Les mentions légales et la confidentialité | `src/data/legal.ts` (à relire : tu en es responsable) |
| Faits clés, compétences, formation, expérience | `src/data/profile.ts` |
| Les textes de l'interface (titres, boutons) en anglais et en français | `src/i18n/ui.ts` |
| Les couleurs et la mise en page | `src/styles/global.css` (les couleurs sont en tête de fichier) |
| Les polices | `src/layouts/Base.astro` (auto-hébergées avec `@fontsource`) |
| La photo de l'accueil | remplace `public/photo.jpg` (format portrait 4:5, 628 × 785 px actuellement, sans métadonnées) et mets ses dimensions dans `src/components/Portrait.astro` ; elle s'affiche à 220 px de large au plus (règle `.portrait.photo` de `global.css`) ; sans ce fichier, un monogramme « LC » s'affiche. Regénère ensuite l'image d'aperçu (ligne suivante) |
| L'image d'aperçu au partage (LinkedIn, e-mail) et l'icône iPhone | `scripts/og/og.html`, puis `node scripts/og/build-og.cjs` : écrit `public/og-en.jpg`, `public/og-fr.jpg` et `public/apple-touch-icon.png` |
| Les graphiques des projets, du CV et de l'accueil (dont le parcours en un coup d'œil) | `src/data/charts.ts` (chaque chiffre y est recopié tel quel depuis les données ; les dates du parcours sont lues dans `profile.ts`) |
| Les images des projets et les diplômes | `src/data/media.ts` et les fichiers dans `src/assets/media/` (optimisés automatiquement au build) |
| Les animations | `src/styles/global.css`, section 14 ; elles se coupent d'elles-mêmes si le système demande de réduire les animations |
| Le PDF du CV | `scripts/cv/cv-en.html`, puis `node scripts/cv/build-pdf.cjs` : écrit `public/cv/Leo_Coutif_CV.pdf` (une page A4, sans adresse ni téléphone ; le script prévient si le texte dépasse la page) |
| L'adresse du site | `site.config.mjs` |

Chaque texte existe en deux versions, `en` et `fr` : pense à modifier les deux.

## Typographie française

Sur les pages françaises, les espaces insécables avant « : ; ! ? », après « et dans les nombres (« 7 000 € », « 25 % ») sont ajoutées automatiquement au build (`src/middleware.ts`).

## Section « Veille » retirée

L'onglet « Notes / Veille » a été retiré du site : il ne contenait encore aucun article. Pour le rétablir, il suffit de récupérer dans l'historique Git (avant le commit qui l'a retiré) les fichiers `src/pages/notes/`, `src/pages/fr/notes/`, `src/views/NotesIndex.astro`, `src/views/NotePage.astro`, `src/data/notes.ts` et `docs/modele-article.md`, puis de remettre le lien dans le menu (`src/layouts/Base.astro`).

## Formulaire de contact

Il est actif : les messages passent par Formspree (identifiant dans `FORMSPREE_ID`, `src/config.ts`).
Si tu le vides, le bouton d'envoi est désactivé et la page affiche ton e-mail.

## Essais masqués jusqu'au 8 décembre 2026

Tant que `ESSAYS_PUBLIC` vaut `false` dans `src/config.ts`, les pages d'essais ne sont pas publiées :
la page « Travaux écrits » et l'accueil indiquent qu'ils seront en ligne en décembre et disponibles sur demande.
Une fois les essais rendus, passe la valeur à `true` : tout réapparaît tel quel (pages, liste, plan du site).

Le texte des essais reste visible dans le code du dépôt public (`src/data/essays.ts`) et dans son historique.

## Mettre le site en ligne sur GitHub Pages

Le site est en ligne depuis le 28 novembre 2026. Pour mémoire, les étapes suivies :

1. Dépôt > **Settings > General > Danger Zone > Change visibility** : passe-le en **Public**.
2. Dépôt > **Settings > Pages > Build and deployment > Source : GitHub Actions**.
3. Onglet **Actions** > **Deploy to GitHub Pages** > **Run workflow**.
4. Le site est en ligne quelques minutes plus tard à **https://leo-laws.github.io**.
   Ensuite, chaque envoi sur `main` le met à jour automatiquement.

Pour un nom de domaine personnel (ex. `leocoutif.com`) : achète-le, ajoute-le dans **Settings > Pages > Custom domain**,
puis mets la même adresse dans `SITE_URL`.

## À faire après le 8 décembre 2026

- [ ] Les essais ont été rendus : passe `ESSAYS_PUBLIC` à `true` dans `src/config.ts`.
- [ ] Les citations correspondent bien aux versions rendues (surtout l'essai Digital Fairness Act).
- [ ] Les notes obtenues aux essais, si tu veux les afficher une fois publiées.
