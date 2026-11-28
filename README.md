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
| E-mail, LinkedIn, PDF du CV, identifiant Formspree | `src/config.ts` |
| Les essais (résumé, plan, propositions, sources, citation) | `src/data/essays.ts` |
| Les projets d'avant le droit (SNCF, COGEP, BUT GEA) | `src/data/projects.ts` (source : `docs/contenu-but-gea.md`) |
| La section « En détail » de chaque projet (récit complet, repris de l'ancien portfolio) | `src/data/stories.ts` |
| Les mentions légales et la confidentialité | `src/data/legal.ts` (à relire : tu en es responsable) |
| Faits clés, compétences, formation, expérience | `src/data/profile.ts` |
| Les textes de l'interface (titres, boutons) en anglais et en français | `src/i18n/ui.ts` |
| Les couleurs et la mise en page | `src/styles/global.css` (les couleurs sont en tête de fichier) |
| Les polices | `src/layouts/Base.astro` (auto-hébergées avec `@fontsource`) |
| La photo de l'accueil | remplace `public/photo.jpg` (format portrait 4:5) ; elle s'affiche à 220 px de large au plus (règle `.portrait.photo` de `global.css`), donc 440 px de large suffisent pour qu'elle reste nette sur les écrans haute densité ; avec une photo plus grande, cette largeur peut être augmentée ; sans ce fichier, un monogramme « LC » s'affiche |
| Les graphiques des projets, du CV et de l'accueil (dont le parcours en un coup d'œil) | `src/data/charts.ts` (chaque chiffre y est recopié tel quel depuis les données ; les dates du parcours sont lues dans `profile.ts`) |
| Les images des projets et les diplômes | `src/data/media.ts` et les fichiers dans `src/assets/media/` (optimisés automatiquement au build) |
| Les animations | `src/styles/global.css`, section 14 ; elles se coupent d'elles-mêmes si le système demande de réduire les animations |
| Le PDF du CV | remplace `public/cv/Leo_Coutif_CV.pdf` |
| L'adresse du site | `site.config.mjs` |

Chaque texte existe en deux versions, `en` et `fr` : pense à modifier les deux.

## Typographie française

Sur les pages françaises, les espaces insécables avant « : ; ! ? », après « et dans les nombres (« 7 000 € », « 25 % ») sont ajoutées automatiquement au build (`src/middleware.ts`).

## Section « Veille » retirée

L'onglet « Notes / Veille » a été retiré du site : il ne contenait encore aucun article. Pour le rétablir, il suffit de récupérer dans l'historique Git (avant le commit qui l'a retiré) les fichiers `src/pages/notes/`, `src/pages/fr/notes/`, `src/views/NotesIndex.astro`, `src/views/NotePage.astro`, `src/data/notes.ts` et `docs/modele-article.md`, puis de remettre le lien dans le menu (`src/layouts/Base.astro`).

## Activer le formulaire de contact

1. Crée un compte gratuit sur [formspree.io](https://formspree.io) et un nouveau formulaire.
2. Copie son identifiant (la fin de l'adresse `https://formspree.io/f/XXXXXXXX`).
3. Colle-le dans `FORMSPREE_ID` dans `src/config.ts`.

Tant que l'identifiant est vide, le bouton d'envoi est désactivé et la page affiche ton e-mail.

## Mettre le site en ligne sur GitHub Pages

Le code est déjà dans le dépôt `Leo-Laws/leo-laws.github.io`, qui est **privé** : tant qu'il l'est, rien n'est publié.

Pour mettre le site en ligne (après le 8 décembre 2026) :

1. Dépôt > **Settings > General > Danger Zone > Change visibility** : passe-le en **Public**.
2. Dépôt > **Settings > Pages > Build and deployment > Source : GitHub Actions**.
3. Onglet **Actions** > **Deploy to GitHub Pages** > **Run workflow**.
4. Le site est en ligne quelques minutes plus tard à **https://leo-laws.github.io**.
   Ensuite, chaque envoi sur `main` le met à jour automatiquement.

Pour un nom de domaine personnel (ex. `leocoutif.com`) : achète-le, ajoute-le dans **Settings > Pages > Custom domain**,
puis mets la même adresse dans `SITE_URL`.

## À vérifier avant de rendre le site public (après le 8 décembre 2026)

- [ ] Les essais ont été rendus : les citations peuvent être en ligne sans risque de correspondance Turnitin.
- [ ] Les citations correspondent bien aux versions rendues (surtout l'essai Digital Fairness Act).
- [ ] Le PDF du CV : il contient ton adresse postale et ton numéro de téléphone. Remplace-le par une version sans, si tu préfères.
- [ ] Formspree est configuré, ou tu acceptes que la page Contact renvoie vers ton e-mail.
- [ ] Les notes obtenues aux essais, si tu veux les afficher une fois publiées.
