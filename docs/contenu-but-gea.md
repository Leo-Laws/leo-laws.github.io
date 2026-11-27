# Travaux du BUT GEA de Leo Coutif

Récupérés depuis l'ancien portfolio Wix (https://leocoutif.wixsite.com/my-site-3), le 27 novembre 2026.
Les textes sont des **synthèses fidèles** des articles du site (pas des copies mot pour mot). Tous les chiffres,
outils et noms d'organisations ont été conservés.

**Formation :** Licence professionnelle « Bachelor universitaire de technologie » (BUT), spécialité Gestion des
entreprises et des administrations (GEA), parcours Gestion, entrepreneuriat et management d'activités (GEMA),
**mention Assez Bien**, **grade de licence**. IUT Paris – Rives de Seine (Université Paris Cité), 2022 – 2025,
en alternance. Diplôme délivré le 4 novembre 2025 au titre de l'année 2024-2025.
(C'est bien un BUT, pas un DUT.)
L'ancien site était organisé selon les compétences du BUT : **Analyser, Décider, Piloter, Entreprendre, Développer**.

---

## 1. Missions en entreprise (alternance)

### 1.1 SNCF Voyageurs (Transilien, CSIE), septembre 2023 – août 2025

Poste : gestionnaire de flotte et conformité RSE (alternance).

#### Contrôle interne : devenir garant de la conformité (compétence : Piloter)
*Article du 16 juin 2025.* **Le travail le plus utile pour un profil juridique et conformité.**
- **Contexte :** contrôle interne du parc informatique et téléphonique du CSIE, à la demande de Transilien,
  mission confiée par son tuteur. Objectif : fiabilité, traçabilité, sécurité et cohérence des processus.
- **Périmètre :** comptes utilisateurs, téléphones mobiles, PC fixes et portables, règles de gestion,
  identification des écarts, reporting.
- **Base de contrôle (fichier Pilot R d'octobre 2024) :** retraitement avec RECHERCHEV ; croisement des
  dotations, demandes, tickets RITM et inventaire ; colonnes automatiques de validation, de rapprochement et de
  détection de doublons ; comparaison de chaque agent avec l'annuaire (ED) ; alertes par date (ex. matériel
  encore attribué à un agent parti depuis plus de 6 mois). Fichier repris par un collègue en février 2025.
- **Consolidation et traçabilité (« Suite contrôle interne.xlsx ») :** liste de tous les contrôles, filtres de
  priorité (gravité, impact, urgence), comptes utilisateurs orphelins, chaque action reliée à une preuve
  (ticket, e-mail, restitution). Exemple : un PC portable encore actif au nom d'un agent parti en 2021, stocké
  sans être réintégré, passé inaperçu pendant 4 ans.
- **Référentiels internes appliqués :** G.ACH.ITT.01 (utilisateurs téléphones) et G.ACH.ITT.02 (téléphones
  mobiles et PC portables) : cartographie du matériel par agent, justification de chaque dotation, traçabilité
  des mouvements (commande, affectation, restitution), croisement SIRH / GLPI / ERP pour chaque ligne
  d'inventaire, plan de suivi avec preuves des corrections. Une feuille Excel par point de contrôle.
- **Pilotage (« Synthèse contrôle interne.docx ») :** compte rendu de comité avec les responsables :
  taux de détection des écarts, taux de correction, actions urgentes (restitution des téléphones inactifs,
  suppression des comptes obsolètes), priorités par site, engagements de chacun.
- **Plan correctif « PC fantômes » :** tri des PC non connectés depuis des mois, sans propriétaire ou stockés
  de façon informelle ; liste de sortie de l'ERP et retrait physique. Résultats : stockage libéré, données
  Pilot R corrigées, risque de vol ou d'usage non tracé réduit.
- **Outils :** Excel, Pilot R, tickets RITM, annuaire ED, SIRH, GLPI, ERP, Word.
- **Leçon :** « Le contrôle interne, ce n'est pas du flicage. C'est de la logique. »

#### Budgétisation : une expérience de chiffres et de projection (compétence : Analyser)
*Article du 15 juin 2025.*
- Trois exercices : budget prévisionnel 2025, reforecast 2024, première projection 2026.
- **Nettoyage des données :** extraction comptable GLAF (lignes de factures brutes, doublons, libellés
  changeants) ; tableaux croisés dynamiques par responsabilité de gestion, compte BUPO et axe local ;
  solde des dépenses facturées quasi en temps réel.
- **Reforecast 2024 et « accostage » :** comparaison prévu / réel. Exemple : ligne « Station d'accueil »
  budgétée à 123 unités, 145 consommées (retard de livraison 2023 reporté sur 2024 + maintenance sur deux sites).
- **Budget 2025 :** besoins recueillis auprès des équipes et directions, nouvelle grille tarifaire SNOW
  Propulse, arrêt des achats de PC neufs ; deux scénarios (prudent / réaliste).
- **Effets volume et prix 2023 / 2024** sur une quinzaine de familles de matériel. Exemple des casques
  filaires : 80 unités à 63,37 € en 2023, 75 unités à 59,09 € en 2024 ; effet volume −316,85 €,
  effet prix −321,00 € (réemploi et renégociation par le service achats).
- **Outils de synthèse Excel** (dotations recueillies par questionnaire Forms, commandes mensuelles, écarts
  justifiés), devenus un outil de pilotage mensuel ; **ébauche de budget 2026** (inflation, fin de certains
  modèles, besoins en baisse sur les PC).

#### Piloter le quotidien numérique : gestion du parc IT et téléphonie (compétence : Piloter)
*Article du 16 juin 2025.*
- **Téléphones PIVIF (urgence contractuelle) :** restitution à DAMS sous peine de pénalité contractuelle par
  appareil non rendu ; nettoyage de la base Pilot R, IMEI et statuts harmonisés, colonne « état de
  restitution », plan de relance par étapes.
- **Migration Windows 11 :** PC incompatibles (M710q, X270) ; liste priorisée par agent, site et machine ;
  remplacement budgété en investissement de faible valeur, justifié auprès de l'ESTI.
- **Suivi commandes-réceptions dans l'ERP** (2024) : casques 218 commandés pour 8 245 € (37,82 € en moyenne) ;
  bases 143 pour 18 639 € (130,34 €) ; autres accessoires 439 pour 12 619 € (28,75 €).
- **« Inventaire Bunker » créé de zéro :** stock de décembre 2023 : 51 Lenovo ThinkPad L14 (24 863 € immobilisés),
  13 Samsung A33 (3 042 €), 16 écrans incurvés (4 648 €), 7 Motorola G52 (2 135 €) ; priorité au reconditionné,
  alertes de seuil critique.
- **Dotations et demandes :** chaque dotation reliée à un agent, un ticket, une date et un motif ; analyse des
  demandes 2024 (casques 57, téléphones 54, bases 49, stations d'accueil 31, tapis de souris 15) pour commander
  au plus juste.
- **Outils :** ERP, portail e.SNCF, Pilot R, Excel, reporting mensuel « Digi 5 ».
- **Leçon :** « Le suivi informatique, ce n'est pas du support. C'est du pilotage stratégique. »

#### Photocopieurs : de la logistique à l'analyse stratégique (compétence : Piloter)
*Article du 15 juin 2025.*
- Parc d'environ 70 % Xerox et 30 % Konica, en location 4 à 6 ans avec coût à la page.
- Nettoyage des fichiers « EN SERVICE » / « RÉSILIÉE », rétroplanning machine par machine des retraits
  (12 machines sur 7 sites, de janvier à août 2025) avec circuit : référents BU, achats, technicien.
- **Analyse d'usage des 58 copieurs :** 9 faibles (< 2 000 copies/an), 24 moyens, 25 forts (> 10 000).
  Cas du copieur « fantôme » (environ 1 500 copies en 34 mois) retiré sans renouvellement ; cas du copieur
  saturé en RH (72 000 copies en 31 mois).
- **Démarche éco-impression (politique e.coPrint) :** recto verso par défaut, papier recyclé FSC/PEFC,
  suivi CO2 via e.Carbone, collecte des cartouches (contrat CONIBI).

#### Immersion dans la transformation numérique (compétence : Développer)
*Article du 28 mai 2025.* Trois cas étudiés :
- **SNCF Propulse :** refonte des demandes de services internes sur le portail e.SNCF pour plus de 70 000
  salariés ; 80 000 demandes en 6 mois sur 18 sites pilotes ; déploiement général prévu le 12 septembre 2024 ;
  délai de traitement réduit d'environ 25 %.
- **SNCF e.coPrint :** modernisation d'environ 8 000 copieurs (Xerox remplacés par Konica, authentification par
  badge safeQ) à partir du 1er janvier 2025 ; **effacement automatique des données à la restitution des
  copieurs**.
- **ARVAL (BNP Paribas), cas d'étude :** déclaration de sinistres sur mobile (MYARVAL, traitement en 48 h dans
  70 % des cas), maintenance prédictive (DRIVE), automatisation de l'assurance (CLEVA).
- **Administrations publiques (projet de groupe) :** FranceConnect, téléservices, fracture numérique,
  cybersécurité (exemple de la fuite de données de France Travail, 10 millions de dossiers).

### 1.2 COGEP Paris, cabinet d'expertise comptable, 2022 – 2023 (alternance)
*Article du 8 juin 2025, « De l'Excel scolaire aux hôtels parisiens ».*
- Portefeuille d'une quinzaine d'établissements de l'hôtellerie-restauration parisienne (hôtels 3 et 4 étoiles,
  bistronomie, cafés), sur **Sage**.
- Saisie (chaque écriture est une pièce légale), lettrage clients et fournisseurs, rapprochements bancaires
  hebdomadaires, clôtures mensuelles et déclarations de TVA, avec une check-list par client.
- En 3e année de BUT : conception d'un outil de gestion complet (plannings, marges, production, coût de revient)
  et simulations de scénarios face à la hausse des matières premières.

---

## 2. Projets universitaires (SAÉ du BUT GEA)

### French Bokashi : créer le composteur de demain (compétence : Entreprendre)
*Articles des 26 mai et 19 juin 2025.* **Le projet phare, avec un vrai fond juridique et réglementaire.**
- **Point de départ réglementaire : la loi AGEC (2020)**, qui impose le tri des biodéchets aux ménages depuis
  2024, alors que les solutions manquent en appartement.
- **Étude de marché :** 80 répondants (Google Forms) : 53 % veulent un composteur compact, 47 % en bois,
  34 % citent les odeurs comme frein, 19 % le manque de place ; micro-trottoirs dans le Marais.
- **Produit :** composteur Bokashi (fermentation anaérobie, sans odeur), 33,5 × 22,5 cm, bois recyclé et acier
  galvanisé, filtre à charbon. Prix 120 € TTC, recharge 4,99 €/mois ou 50 €/an, coût de fabrication visé 50 €.
- **Chaîne RSE complète :** achats en France, filtre importé de Chine en **DDP**, assemblage au Portugal,
  conditionnement en **ESAT**, livraison DHL Rail. Application des 7 questions centrales de l'**ISO 26000**.
- **Après l'IUT :** sélection parmi 20 porteurs de projet pour un événement entrepreneurial à Paris, vidéo
  pitch tournée avec l'équipe de Yomi Denzel (plusieurs milliers de vues en 3 jours), prototype en bois recyclé.
- **Fournisseurs :** 7 fournisseurs français contactés (coût unitaire supérieur à 110 €), puis négociation via
  Alibaba à 41 € l'unité, mais avec un minimum de 1 000 unités et des risques douaniers non couverts. Refus de
  sacrifier les valeurs RSE pour la rentabilité.
- **Financement participatif sur Ulule :** objectif 7 000 € en 90 jours ; 128 inscrits à la newsletter,
  37 contributeurs, 3 630 € collectés (environ 52 %) ; campagne non financée, retour d'expérience détaillé.

### RSE : quand les projets deviennent des engagements
*Article du 27 mai 2025.*
- **Cas McDonald's :** analyse de greenwashing (28 000 agriculteurs partenaires, 75 % d'ingrédients français,
  neutralité carbone 2050 jugée vague, etc.).
- **Société à mission et loi PACTE (2019) :** raison d'être inscrite dans les statuts, objectifs sociaux et
  environnementaux contrôlés, comité de mission obligatoire à partir de 50 salariés ; exemple d'Yves Rocher.

### Emeis (ex-Orpea) : redorer l'image après « Les Fossoyeurs »
*Article du 25 mai 2025.* Plan de communication de crise et de marque employeur : audit médias d'un an
(Europresse), analyse des réseaux, des avis employeurs (Glassdoor, Indeed, Google) et du site carrières ;
refonte de l'identité ; campagnes ciblées par âge et plateforme (TikTok, Instagram, LinkedIn, Facebook) ;
indicateurs visés : note Indeed de 2,9 à 3,5 sur 5, +35 % d'engagement LinkedIn, +25 % de candidatures spontanées.

### Maïa Village : moderniser la gestion des crèches
*Article du 25 mai 2025.* Plan de communication en 9 parties pour faire adopter un ERP dans une PME ultramarine
de crèches (dépendante des subventions CAF) ; messages par public (direction, DAF, DSI, équipes éducatives,
parents), rétroplanning, budget détaillé de 5 000 €.

### Trois projets RH
*Article du 22 mai 2025.*
- **1re année :** politique d'intégration (onboarding) avec suivi à 30, 60 et 90 jours.
- **2e année :** plan de formation pour Hilton Hotels & Resorts (besoins : service client 90 %, hygiène 75 %,
  langues 70 %, sommellerie 65 %).
- **3e année :** plan de développement RH sur 2 ans pour l'équipe commerciale d'Excellence Hotels :
  cartographie de 10 profils, formations (CRM, social selling, IA), budget de 70 000 €.

### Second Souffle : rendre visibles les invisibles
*Article du 20 mai 2025.* Mini-documentaire vidéo sur 4 personnes en reconversion ; équipe de 5 en alternance ;
Leo responsable audiovisuel (tournage, son, montage) et de la planification sur Notion.

### Asphalte : comprendre une marque, pas juste un produit
Analyse de la marque de prêt-à-porter éthique Asphalte (avec Maxence et Yanis) : enquêtes, micro-trottoirs,
étude du marché responsable ; recommandations (storytelling vidéo, simulateur d'impact carbone, boutiques
éphémères). Mission menée en anglais. *Pas d'article détaillé sur le site.*

---

## 3. Anglais et ouverture internationale
- **Score à jour : IELTS Academic, score global 6.5, niveau B2 du CECRL** (test du 5 mars 2026, Writing
  repassé le 25 mars 2026) : Listening 6.0, Reading 7.0, Writing 6.0, Speaking 6.0.
- Ancien score : TOEIC 755/990 le 30 mars 2024 (compréhension orale 410, écrite 345), remplacé par l'IELTS.
  L'ancien site donnait un score de départ incohérent (530, 430 ou 420).
- Cours en ligne de Columbia University, entièrement en anglais, dont « Learning AI Through Visualization ».
- Rapports, SWOT et PESTEL en anglais pour un projet interculturel (« Ultratonic »).

## 4. Profil et centres d'intérêt (page « À propos »)
- Logiciels : Microsoft 365, Excel, Sage, Shopify, Adobe Premiere Pro et Photoshop.
- Cyclisme en compétition depuis plus de 10 ans (club PAC 95), arts martiaux mixtes depuis plus de 3 ans,
  montage vidéo et photo, culture japonaise.

---

## 5. Ce qui intéresse un recruteur juridique (pour le nouveau portfolio)

| Travail | Angle juridique ou conformité à mettre en avant |
| --- | --- |
| Contrôle interne SNCF | Application de référentiels internes, traçabilité, preuves, comptes orphelins, plan correctif : du travail de conformité au sens strict |
| Téléphones PIVIF | Gestion d'un risque de pénalités contractuelles |
| e.coPrint | Effacement des données à la restitution des copieurs : sécurité des données |
| French Bokashi | Mise en œuvre de la loi AGEC, ISO 26000, ESAT, incoterm DDP et risques douaniers, contrats fournisseurs, financement participatif |
| Société à mission | Droit des sociétés : loi PACTE, raison d'être statutaire, comité de mission |
| Emeis | Gestion de crise réputationnelle après un scandale de maltraitance |
| Administrations publiques | Cybersécurité et fuite de données (France Travail) |
| COGEP | Rigueur comptable, TVA, pièces justificatives |

## 6. Points à vérifier ou corriger
- **TOEIC remplacé par l'IELTS** (voir partie 3) : ne plus citer le TOEIC, qui date de 2024.
- **Durée chez COGEP :** « 9 mois » dans un article, « août 2022 – juin 2023 » sur la page À propos, et
  « septembre 2022 – juin 2023, 10 mois » sur le CV actuel.
- **Page « Décider » :** le texte d'introduction est resté celui du modèle Wix (« Accueillez les visiteurs… »).
- **Données personnelles :** la page « À propos » de l'ancien site affiche publiquement ton adresse postale et
  ta date de naissance.
- **Non récupéré :** le PDF « En savoir plus » est une image sans texte (envoie-le moi pour que je le lise),
  ainsi que les captures d'écran des articles (tableaux croisés, fichiers de suivi).
