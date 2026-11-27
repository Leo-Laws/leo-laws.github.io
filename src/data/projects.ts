import type { T } from '../i18n/ui';

/* Missions d'alternance et projets du BUT GEA (2022 – 2025).
   Source : ancien portfolio Wix, voir docs/contenu-but-gea.md. */

export interface Project {
  slug: string;
  group: 'work' | 'university';
  org: string;
  when: T;
  skill: T;            // compétence du BUT GEA
  title: T;
  teaser: T;
  context: T;
  actions: T<string[]>;
  results: T<string[]>;
  tools: (string | T)[];   // une chaîne = identique dans les deux langues
  why: T;              // ce que ça apporte à une équipe juridique
  quote?: { fr: string; en: string };  // phrase de Leo, en français d'origine
}

const PILOTER: T = { en: 'Steering (Piloter)', fr: 'Piloter' };
const ANALYSER: T = { en: 'Analysing (Analyser)', fr: 'Analyser' };
const ENTREPRENDRE: T = { en: 'Entrepreneurship (Entreprendre)', fr: 'Entreprendre' };
const DEVELOPPER: T = { en: 'Developing (Développer)', fr: 'Développer' };
const SNCF_WHEN: T = { en: 'Work-study, 2023 – 2025', fr: 'Alternance, 2023 – 2025' };
const SAE: T = { en: 'BUT GEA group project', fr: 'Projet de groupe du BUT GEA' };

export const projects: Project[] = [
  {
    slug: 'sncf-internal-control',
    group: 'work',
    org: 'SNCF Voyageurs (Transilien)',
    when: SNCF_WHEN,
    skill: PILOTER,
    title: { en: 'Internal control of the IT and telephone fleet', fr: 'Contrôle interne du parc informatique et téléphonique' },
    teaser: {
      en: 'Built an internal control framework from scratch to check every device and account against written internal rules, with evidence for each correction.',
      fr: 'Construction d’un dispositif de contrôle interne pour vérifier chaque appareil et chaque compte au regard des règles internes écrites, avec une preuve pour chaque correction.',
    },
    context: {
      en: 'At the request of Transilien, my tutor asked me to run internal control over the IT and telephone fleet of my unit: user accounts, mobile phones, desktop and laptop computers. The aim was reliability, traceability, security and consistency of management processes. It turned out to be one of the most demanding missions of my work-study.',
      fr: 'À la demande de Transilien, mon tuteur m’a confié le contrôle interne du parc informatique et téléphonique de mon unité : comptes utilisateurs, téléphones mobiles, PC fixes et portables. L’objectif : fiabilité, traçabilité, sécurité et cohérence des processus de gestion. C’est devenu l’une des missions les plus exigeantes de mon alternance.',
    },
    actions: {
      en: [
        'Built a control base from the October 2024 Pilot R file, cross-checking allocations, requests, RITM tickets and inventory, with automatic matching and duplicate detection',
        'Checked every assigned user against the staff directory and set date-based alerts, for example equipment still assigned to someone who had left more than six months earlier',
        'Turned the internal references G.ACH.ITT.01 and G.ACH.ITT.02 into one control sheet per requirement: who holds what, why each allocation was made, how each device moved, cross-checked across HR, IT and ERP systems',
        'Linked every action to its evidence (ticket, email, returned device) and ranked findings by severity, impact and urgency',
        'Wrote the steering-committee summary: detection and correction rates, urgent actions, priorities by site and the commitments of each owner',
        'Led a first corrective plan to decommission “ghost” PCs: unused, ownerless or informally stored equipment',
      ],
      fr: [
        'Construction d’une base de contrôle à partir du fichier Pilot R d’octobre 2024, en croisant dotations, demandes, tickets RITM et inventaire, avec rapprochement et détection des doublons automatiques',
        'Vérification de chaque utilisateur dans l’annuaire et alertes par date, par exemple du matériel encore attribué à un agent parti depuis plus de six mois',
        'Traduction des référentiels internes G.ACH.ITT.01 et G.ACH.ITT.02 en une feuille de contrôle par exigence : qui détient quoi, pourquoi, comment chaque appareil a circulé, avec un croisement SIRH, GLPI et ERP',
        'Rattachement de chaque action à sa preuve (ticket, e-mail, restitution) et priorisation des écarts par gravité, impact et urgence',
        'Rédaction de la synthèse du comité de pilotage : taux de détection et de correction, actions urgentes, priorités par site, engagements de chaque responsable',
        'Pilotage d’un premier plan correctif pour sortir les « PC fantômes » : matériel inutilisé, sans propriétaire ou stocké de façon informelle',
      ],
    },
    results: {
      en: [
        'Orphan user accounts and untracked devices identified',
        'A laptop still active under a user who left in 2021, unnoticed for four years, traced and corrected',
        'Storage freed, inventory data corrected and the risk of theft or untracked use reduced',
        'The control file was taken over by a colleague in February 2025',
      ],
      fr: [
        'Comptes utilisateurs orphelins et appareils non suivis identifiés',
        'Un PC portable encore actif au nom d’un agent parti en 2021, passé inaperçu pendant quatre ans, retrouvé et régularisé',
        'Stockage libéré, données d’inventaire corrigées, risque de vol ou d’usage non tracé réduit',
        'Fichier de contrôle repris par un collègue en février 2025',
      ],
    },
    tools: ['Excel', 'Pilot R', 'RITM', 'SIRH', 'GLPI', 'ERP', 'Word'],
    why: {
      en: 'Compliance work in the strict sense: applying written internal rules, keeping an audit trail and proving each correction.',
      fr: 'De la conformité au sens strict : appliquer des règles internes écrites, garder une piste d’audit et prouver chaque correction.',
    },
    quote: { fr: 'Le contrôle interne, ce n’est pas du flicage. C’est de la logique.', en: 'Internal control is not policing. It is logic.' },
  },
  {
    slug: 'sncf-budget',
    group: 'work',
    org: 'SNCF Voyageurs (Transilien)',
    when: SNCF_WHEN,
    skill: ANALYSER,
    title: { en: 'Budgeting the equipment spend: 2024 reforecast, 2025 budget, 2026 projection', fr: 'Budget du parc : reforecast 2024, budget 2025, projection 2026' },
    teaser: {
      en: 'Turned raw invoice extracts into a reliable budget base, explained every variance and built a monthly steering file.',
      fr: 'Transformation d’extractions de factures brutes en base budgétaire fiable, explication de chaque écart et création d’un fichier de pilotage mensuel.',
    },
    context: {
      en: 'Soon after joining SNCF, I was given three budget exercises at once: adjusting the 2024 budget, building the 2025 forecast budget and drafting a first projection for 2026.',
      fr: 'Peu après mon arrivée à la SNCF, on m’a confié trois exercices budgétaires à la fois : ajuster le budget 2024, construire le budget prévisionnel 2025 et esquisser une première projection pour 2026.',
    },
    actions: {
      en: [
        'Cleaned the GLAF accounting extract (raw invoice lines, duplicates, changing labels) and built pivot tables by cost centre, account and local axis',
        'Compared the 2024 forecast with actual spend line by line and explained each variance',
        'Built the 2025 budget from operational needs and the new SNOW Propulse price grid, with a cautious and a realistic scenario',
        'Split 2023 – 2024 variances into volume and price effects across about fifteen equipment families',
        'Created Excel summary files, fed by a Forms questionnaire, that became a monthly steering tool for colleagues',
        'Drafted the 2026 budget from trends: inflation, the end of some models, fewer PCs to order',
      ],
      fr: [
        'Nettoyage de l’extraction comptable GLAF (lignes de factures brutes, doublons, libellés changeants) et tableaux croisés dynamiques par responsabilité de gestion, compte et axe local',
        'Comparaison ligne à ligne du prévisionnel 2024 et du réalisé, avec l’explication de chaque écart',
        'Construction du budget 2025 à partir des besoins opérationnels et de la nouvelle grille tarifaire SNOW Propulse, avec un scénario prudent et un scénario réaliste',
        'Décomposition des écarts 2023 – 2024 en effet volume et effet prix sur une quinzaine de familles de matériel',
        'Fichiers de synthèse Excel, alimentés par un questionnaire Forms, devenus un outil de pilotage mensuel pour les collègues',
        'Ébauche du budget 2026 à partir des tendances : inflation, fin de certains modèles, moins de PC à commander',
      ],
    },
    results: {
      en: [
        'Docking stations: 123 budgeted and 145 used in 2024, explained by a delayed 2023 delivery and maintenance on two sites',
        'Wired headsets: a volume effect of −€316.85 and a price effect of −€321.00, thanks to reuse and renegotiated prices',
      ],
      fr: [
        'Stations d’accueil : 123 budgétées et 145 consommées en 2024, écart expliqué par une livraison 2023 retardée et des travaux sur deux sites',
        'Casques filaires : effet volume de −316,85 € et effet prix de −321,00 €, grâce au réemploi et à des prix renégociés',
      ],
    },
    tools: [{ en: 'Excel (pivot tables)', fr: 'Excel (tableaux croisés dynamiques)' }, 'GLAF', 'SNOW Propulse', 'Microsoft Forms'],
    why: {
      en: 'Comfort with figures and budgets, and the habit of documenting every number, useful in regulatory, finance and fintech work.',
      fr: 'L’aisance avec les chiffres et les budgets, et l’habitude de justifier chaque nombre : utile en régulation, en finance et en fintech.',
    },
  },
  {
    slug: 'sncf-it-fleet',
    group: 'work',
    org: 'SNCF Voyageurs (Transilien)',
    when: SNCF_WHEN,
    skill: PILOTER,
    title: { en: 'Managing the IT and telephone fleet', fr: 'Pilotage du parc informatique et téléphonique' },
    teaser: {
      en: 'Allocations, orders, stock and returns for the whole establishment, including a contractual deadline on phone returns.',
      fr: 'Dotations, commandes, stock et restitutions pour tout l’établissement, avec une échéance contractuelle sur le retour des téléphones.',
    },
    context: {
      en: 'I was in charge of the establishment’s IT and telephone fleet, at the crossroads of the ERP, the e.SNCF portal, tracking files, internal rules, budgets and technical issues.',
      fr: 'J’étais responsable du parc informatique et téléphonique de l’établissement, au croisement de l’ERP, du portail e.SNCF, des fichiers de suivi, des règles internes, des budgets et des questions techniques.',
    },
    actions: {
      en: [
        'PIVIF phones: field smartphones had to be returned to DAMS, with a contractual penalty for each device not returned; cleaned the database, standardised IMEI numbers and statuses, and ran a staged recovery plan',
        'Windows 11: listed incompatible PCs (M710q, X270) by user, site and model, and justified a prioritised replacement budget',
        'Order tracking in the ERP, with statuses, filters and order numbers for depreciation',
        'Created the “Bunker” stock inventory from scratch, with monthly values and low-stock alerts, giving priority to refurbished equipment',
        'Linked every allocation to a user, a ticket, a date and a reason, and analysed requests to order only what was needed',
      ],
      fr: [
        'Téléphones PIVIF : les smartphones des agents de terrain devaient être rendus à DAMS, avec une pénalité contractuelle par appareil non restitué ; nettoyage de la base, harmonisation des IMEI et des statuts, plan de relance par étapes',
        'Windows 11 : liste des PC incompatibles (M710q, X270) par agent, site et modèle, et justification d’un budget de remplacement priorisé',
        'Suivi des commandes dans l’ERP, avec statuts, filtres et numéros de commande pour l’amortissement',
        'Création de zéro de l’inventaire « Bunker », avec valorisation mensuelle et alertes de seuil, en donnant la priorité au reconditionné',
        'Chaque dotation reliée à un agent, un ticket, une date et un motif, et analyse des demandes pour commander au plus juste',
      ],
    },
    results: {
      en: [
        '2024 orders tracked: 218 headsets (€8,245), 143 docking bases (€18,639) and 439 other accessories (€12,619)',
        'December 2023 stock valued, including 51 ThinkPad L14 laptops (€24,863)',
        '2024 requests analysed: 57 headsets, 54 phones, 49 bases, 31 docking stations and 15 mouse mats',
      ],
      fr: [
        'Commandes 2024 suivies : 218 casques (8 245 €), 143 bases (18 639 €) et 439 autres accessoires (12 619 €)',
        'Stock de décembre 2023 valorisé, dont 51 PC ThinkPad L14 (24 863 €)',
        'Demandes 2024 analysées : 57 casques, 54 téléphones, 49 bases, 31 stations d’accueil et 15 tapis de souris',
      ],
    },
    tools: ['ERP', { en: 'e.SNCF portal', fr: 'portail e.SNCF' }, 'Pilot R', 'Excel'],
    why: {
      en: 'Managing a contractual penalty risk and keeping a traceable record for every device.',
      fr: 'Gérer un risque de pénalités contractuelles et garder une trace de chaque appareil.',
    },
    quote: { fr: 'Le suivi informatique, ce n’est pas du support. C’est du pilotage stratégique.', en: 'IT tracking is not support. It is strategic steering.' },
  },
  {
    slug: 'sncf-copier-fleet',
    group: 'work',
    org: 'SNCF Voyageurs (Transilien)',
    when: SNCF_WHEN,
    skill: PILOTER,
    title: { en: 'Copier fleet: from logistics to strategic analysis', fr: 'Parc de copieurs : de la logistique à l’analyse stratégique' },
    teaser: {
      en: 'Classified 58 leased copiers by real use to decide which to withdraw, keep or move, with an eco-printing approach.',
      fr: 'Classement de 58 copieurs en location selon leur usage réel, pour décider lesquels retirer, garder ou déplacer, avec une démarche d’éco-impression.',
    },
    context: {
      en: 'My unit leased its copiers for four to six years, with maintenance billed per page (about 70% Xerox and 30% Konica), but usage data was often missing.',
      fr: 'Mon unité louait ses copieurs pour quatre à six ans, avec une maintenance facturée à la page (environ 70 % Xerox et 30 % Konica), mais les données d’usage manquaient souvent.',
    },
    actions: {
      en: [
        'Cleaned and consolidated the in-service and terminated fleet files',
        'Built a machine-by-machine schedule for withdrawals at contract end, with local contacts, purchasing and technicians',
        'Classified all 58 copiers by annual volume: 9 low, 24 medium and 25 high',
        'Applied SNCF’s e.coPrint policy: double-sided printing by default, recycled paper, CO2 tracking and cartridge recycling',
      ],
      fr: [
        'Nettoyage et consolidation des fichiers du parc en service et résilié',
        'Rétroplanning machine par machine des retraits en fin de contrat, avec les référents locaux, les achats et les techniciens',
        'Classement des 58 copieurs selon leur volume annuel : 9 faibles, 24 moyens et 25 forts',
        'Application de la politique e.coPrint de la SNCF : recto verso par défaut, papier recyclé, suivi du CO2 et recyclage des cartouches',
      ],
    },
    results: {
      en: [
        '12 machines across 7 sites scheduled for withdrawal between January and August 2025',
        'A barely used copier (about 1,500 copies in 34 months) withdrawn at term without renewal',
        'A saturated copier in an HR unit (72,000 copies in 31 months) relieved',
      ],
      fr: [
        '12 machines sur 7 sites planifiées pour un retrait entre janvier et août 2025',
        'Un copieur presque inutilisé (environ 1 500 copies en 34 mois) retiré à l’échéance, sans renouvellement',
        'Un copieur saturé dans une unité RH (72 000 copies en 31 mois) soulagé',
      ],
    },
    tools: ['Excel', 'e.coPrint', 'e.Carbone'],
    why: {
      en: 'Reading lease and maintenance contracts against real use to decide what happens at contract end.',
      fr: 'Confronter les contrats de location et de maintenance à l’usage réel pour décider de la suite à l’échéance.',
    },
  },
  {
    slug: 'digital-transformation',
    group: 'work',
    org: 'SNCF, ARVAL and public services',
    when: { en: 'Work-study and case studies, 2024 – 2025', fr: 'Alternance et études de cas, 2024 – 2025' },
    skill: DEVELOPPER,
    title: { en: 'Inside digital transformation: SNCF, ARVAL and public services', fr: 'Au cœur de la transformation numérique : SNCF, ARVAL et services publics' },
    teaser: {
      en: 'Three cases of digital change, from an internal service portal to fleet insurance and online public services.',
      fr: 'Trois cas de transformation numérique, d’un portail de services interne à l’assurance de flottes et aux services publics en ligne.',
    },
    context: {
      en: 'Alongside my work-study, I studied how digital projects change organisations: from the inside at SNCF, and through case studies of ARVAL and French public administrations.',
      fr: 'En parallèle de mon alternance, j’ai étudié la manière dont les projets numériques transforment les organisations : de l’intérieur à la SNCF, et à travers les cas d’ARVAL et des administrations françaises.',
    },
    actions: {
      en: [
        'SNCF Propulse: redesign of internal service requests on the e.SNCF portal for more than 70,000 employees',
        'SNCF e.coPrint: modernisation of about 8,000 copiers, with badge authentication and automatic data erasure when a copier is returned',
        'ARVAL (BNP Paribas): mobile claims with photo assessment, predictive maintenance and automated insurance processes',
        'French public administrations (group project): FranceConnect, online services, the digital divide and cybersecurity',
      ],
      fr: [
        'SNCF Propulse : refonte des demandes de services internes sur le portail e.SNCF pour plus de 70 000 salariés',
        'SNCF e.coPrint : modernisation d’environ 8 000 copieurs, avec authentification par badge et effacement automatique des données à la restitution',
        'ARVAL (BNP Paribas) : déclaration de sinistres sur mobile avec expertise photo, maintenance prédictive et automatisation de l’assurance',
        'Administrations françaises (projet de groupe) : FranceConnect, téléservices, fracture numérique et cybersécurité',
      ],
    },
    results: {
      en: [
        'Propulse pilot: 80,000 requests in six months across 18 sites, with processing time cut by about 25%',
        'ARVAL: claims handled within 48 hours in 70% of cases',
        'Public sector: the France Travail breach (10 million records) studied as a lesson on data security',
      ],
      fr: [
        'Pilote Propulse : 80 000 demandes en six mois sur 18 sites, avec un délai de traitement réduit d’environ 25 %',
        'ARVAL : sinistres traités en 48 heures dans 70 % des cas',
        'Secteur public : la fuite de données de France Travail (10 millions de dossiers) étudiée comme leçon de sécurité des données',
      ],
    },
    tools: [{ en: 'e.SNCF portal', fr: 'portail e.SNCF' }, 'SharePoint', 'safeQ'],
    why: {
      en: 'Data erasure, cybersecurity and the digital divide: the very issues that digital regulation deals with.',
      fr: 'Effacement des données, cybersécurité et fracture numérique : exactement les sujets que traite la régulation du numérique.',
    },
  },
  {
    slug: 'cogep-accounting',
    group: 'work',
    org: 'COGEP Paris',
    when: { en: 'Work-study, 2022 – 2023', fr: 'Alternance, 2022 – 2023' },
    skill: ANALYSER,
    title: { en: 'Accounting for Parisian hotels and restaurants', fr: 'Comptabilité d’hôtels et de restaurants parisiens' },
    teaser: {
      en: 'Bookkeeping, matching, bank reconciliations and VAT for about fifteen hospitality clients, then a full management tool in my final year.',
      fr: 'Saisie, lettrage, rapprochements bancaires et TVA pour une quinzaine de clients de l’hôtellerie-restauration, puis un outil de gestion complet en dernière année.',
    },
    context: {
      en: 'COGEP is an accounting firm specialised in hospitality. I handled about fifteen clients, from 3- and 4-star hotels to bistronomy restaurants and Parisian cafés, on Sage.',
      fr: 'COGEP est un cabinet d’expertise comptable spécialisé dans l’hôtellerie-restauration. Je suivais une quinzaine de clients, des hôtels 3 et 4 étoiles aux restaurants bistronomiques et cafés parisiens, sur Sage.',
    },
    actions: {
      en: [
        'Recorded daily invoices, each entry being a legal record',
        'Matched customer and supplier payments, including partial payments, missing credit notes and duplicate payments',
        'Ran weekly bank reconciliations and justified every gap',
        'Prepared monthly closings and VAT returns under tight deadlines, with a checklist per client',
        'In the final year of my BUT, designed a management tool (schedules, margins, production, unit cost) and simulated scenarios for rising raw material prices',
      ],
      fr: [
        'Saisie quotidienne des factures, chaque écriture étant une pièce légale',
        'Lettrage des paiements clients et fournisseurs, y compris paiements partiels, avoirs oubliés et doublons',
        'Rapprochements bancaires hebdomadaires, avec la justification de chaque écart',
        'Clôtures mensuelles et déclarations de TVA dans des délais serrés, avec une check-list par client',
        'En dernière année de BUT, conception d’un outil de gestion (plannings, marges, production, coût de revient) et simulation de scénarios de hausse des matières premières',
      ],
    },
    results: {
      en: ['Full autonomy on Sage, across several client files at once'],
      fr: ['Autonomie complète sur Sage, sur plusieurs dossiers clients en parallèle'],
    },
    tools: ['Sage', 'Excel'],
    why: {
      en: 'Rigour with supporting documents, VAT and deadlines.',
      fr: 'La rigueur des pièces justificatives, de la TVA et des délais.',
    },
  },
  {
    slug: 'french-bokashi',
    group: 'university',
    org: 'IUT Paris – Rives de Seine, then independent',
    when: { en: 'BUT project, then a launch attempt', fr: 'Projet de BUT, puis tentative de lancement' },
    skill: ENTREPRENDRE,
    title: { en: 'French Bokashi: an odourless composter for city flats', fr: 'French Bokashi : un composteur sans odeur pour les appartements' },
    teaser: {
      en: 'From a law that made biowaste sorting compulsory to a prototype, a supply chain and a crowdfunding campaign.',
      fr: 'D’une loi qui rend le tri des biodéchets obligatoire à un prototype, une chaîne d’approvisionnement et une campagne de financement participatif.',
    },
    context: {
      en: 'The AGEC law (2020) requires households to sort biowaste from 2024, but city flats lacked a practical solution. With my team, I designed a compact composter based on the Japanese Bokashi fermentation method, then tried to launch it outside the IUT.',
      fr: 'La loi AGEC (2020) impose aux ménages de trier leurs biodéchets depuis 2024, mais les appartements manquaient de solution pratique. Avec mon équipe, j’ai conçu un composteur compact fondé sur la fermentation japonaise Bokashi, puis j’ai tenté de le lancer hors de l’IUT.',
    },
    actions: {
      en: [
        'Market study: 80 survey responses and street interviews in Paris',
        'Product: 33.5 × 22.5 cm, recycled wood and galvanised steel, charcoal filter; €120 retail, refills at €4.99 a month',
        'Supply chain: wood and steel from France, filter imported from China on DDP terms, assembly in Portugal, packaging by an ESAT (sheltered employment organisation), rail delivery',
        'Applied the seven core subjects of ISO 26000 across the value chain',
        'Selected among 20 young founders for an entrepreneurship event in Paris; pitch video shot with Yomi Denzel’s team',
        'Negotiated with 7 French suppliers, then via Alibaba down to €41 a unit, with a minimum order of 1,000 and uncovered customs risks',
        'Ran an Ulule crowdfunding campaign with a €7,000 target over 90 days',
      ],
      fr: [
        'Étude de marché : 80 réponses à un questionnaire et des micro-trottoirs à Paris',
        'Produit : 33,5 × 22,5 cm, bois recyclé et acier galvanisé, filtre à charbon ; 120 € TTC, recharges à 4,99 € par mois',
        'Chaîne d’approvisionnement : bois et acier français, filtre importé de Chine en DDP, assemblage au Portugal, conditionnement en ESAT, livraison par le rail',
        'Application des sept questions centrales de l’ISO 26000 à toute la chaîne de valeur',
        'Sélection parmi 20 jeunes porteurs de projet pour un événement entrepreneurial à Paris ; vidéo de pitch tournée avec l’équipe de Yomi Denzel',
        'Négociation avec 7 fournisseurs français, puis via Alibaba jusqu’à 41 € l’unité, avec un minimum de 1 000 unités et des risques douaniers non couverts',
        'Campagne de financement participatif sur Ulule : objectif de 7 000 € en 90 jours',
      ],
    },
    results: {
      en: [
        'Survey: 53% wanted a compact model and 34% cited odours as the main obstacle',
        'Crowdfunding: 37 backers and €3,630 raised (about 52%); the campaign was not funded',
        'I chose not to compromise the project’s social and environmental commitments to make it profitable',
      ],
      fr: [
        'Questionnaire : 53 % voulaient un modèle compact et 34 % citaient les odeurs comme principal frein',
        'Financement participatif : 37 contributeurs et 3 630 € collectés (environ 52 %) ; campagne non financée',
        'Choix de ne pas sacrifier les engagements sociaux et environnementaux du projet pour le rendre rentable',
      ],
    },
    tools: ['Google Forms', 'CAD', 'Alibaba', 'Ulule', 'Shopify', 'Instagram', 'TikTok', { en: 'Three-year financial model', fr: 'Prévisionnel financier sur trois ans' }],
    why: {
      en: 'A product built around a legal obligation (the AGEC law), with supplier negotiation, Incoterms and customs risk.',
      fr: 'Un produit né d’une obligation légale (la loi AGEC), avec négociation fournisseurs, incoterms et risque douanier.',
    },
  },
  {
    slug: 'csr-societe-a-mission',
    group: 'university',
    org: 'BUT GEA, Université Paris Cité',
    when: SAE,
    skill: ANALYSER,
    title: { en: 'CSR: from greenwashing to the société à mission', fr: 'RSE : du greenwashing à la société à mission' },
    teaser: {
      en: 'A critical look at McDonald’s CSR claims, then at the legal form that writes a company’s purpose into its articles of association.',
      fr: 'Un regard critique sur la RSE affichée par McDonald’s, puis sur la forme juridique qui inscrit la raison d’être d’une entreprise dans ses statuts.',
    },
    context: {
      en: 'This work asks when corporate social responsibility is a real commitment and when it is image management.',
      fr: 'Ce travail cherche à distinguer la responsabilité sociétale réelle de la simple gestion d’image.',
    },
    actions: {
      en: [
        'Assessed McDonald’s announced actions one by one, from wooden straws to its 2050 carbon neutrality target',
        'Studied the société à mission created by the PACTE law (2019): a purpose written into the articles of association, measurable objectives and a mission committee from 50 employees',
        'Used Yves Rocher as an example of a company that trained all its staff in ecology',
      ],
      fr: [
        'Évaluation une à une des actions annoncées par McDonald’s, des pailles en bois à la neutralité carbone en 2050',
        'Étude de la société à mission créée par la loi PACTE (2019) : raison d’être inscrite dans les statuts, objectifs mesurables et comité de mission à partir de 50 salariés',
        'Exemple d’Yves Rocher, qui a formé l’ensemble de ses salariés à l’écologie',
      ],
    },
    results: {
      en: ['Conclusion: good image-building does not make a company responsible'],
      fr: ['Conclusion : une bonne image ne rend pas une entreprise responsable'],
    },
    tools: [],
    why: {
      en: 'Company law in practice: the société à mission and the purpose clause under the PACTE law.',
      fr: 'Du droit des sociétés en pratique : la société à mission et la raison d’être issues de la loi PACTE.',
    },
  },
  {
    slug: 'emeis-crisis-communication',
    group: 'university',
    org: 'BUT GEA, Université Paris Cité',
    when: SAE,
    skill: ANALYSER,
    title: { en: 'Emeis (formerly Orpea): rebuilding trust after a scandal', fr: 'Emeis (ex-Orpea) : reconstruire la confiance après un scandale' },
    teaser: {
      en: 'A crisis communication and employer-brand plan after the abuses revealed by “Les Fossoyeurs”.',
      fr: 'Un plan de communication de crise et de marque employeur après les maltraitances révélées par « Les Fossoyeurs ».',
    },
    context: {
      en: 'After the book and documentary Les Fossoyeurs exposed abuse in some of the group’s care homes, Emeis faced a collapse in public trust, in its share price and in its appeal to staff and candidates.',
      fr: 'Après la révélation de maltraitances dans certains établissements du groupe par le livre et le documentaire Les Fossoyeurs, Emeis a vu s’effondrer la confiance du public, son cours de bourse et son attractivité auprès des salariés et des candidats.',
    },
    actions: {
      en: [
        'Audit: one year of press coverage (Europresse), social media tone, employer reviews (Glassdoor, Indeed, Google) and the careers website',
        'Diagnosis: a gap between stated values and reality, a lack of transparency and a cold HR image',
        'Plan: a new identity and slogan, and campaigns tailored by age and platform (TikTok, Instagram, LinkedIn, Facebook)',
      ],
      fr: [
        'Audit : un an de presse (Europresse), tonalité des réseaux sociaux, avis employeurs (Glassdoor, Indeed, Google) et site carrières',
        'Diagnostic : un écart entre les valeurs affichées et la réalité, un manque de transparence et une image RH froide',
        'Plan : nouvelle identité et nouveau slogan, campagnes adaptées par âge et par plateforme (TikTok, Instagram, LinkedIn, Facebook)',
      ],
    },
    results: {
      en: ['Targets set: an Indeed rating from 2.9 to 3.5 out of 5 within six months, +35% LinkedIn engagement and +25% spontaneous applications'],
      fr: ['Objectifs fixés : note Indeed de 2,9 à 3,5 sur 5 en six mois, +35 % d’engagement sur LinkedIn et +25 % de candidatures spontanées'],
    },
    tools: ['Europresse', 'Glassdoor', 'Indeed'],
    why: {
      en: 'Crisis communication after a care scandal: what a company can say, and what it has to change.',
      fr: 'La communication de crise après un scandale : ce qu’une entreprise peut dire, et ce qu’elle doit changer.',
    },
  },
  {
    slug: 'maia-village-erp',
    group: 'university',
    org: 'BUT GEA, Université Paris Cité',
    when: SAE,
    skill: ANALYSER,
    title: { en: 'Maïa Village: getting a nursery network to adopt an ERP', fr: 'Maïa Village : faire adopter un ERP dans un réseau de crèches' },
    teaser: {
      en: 'A nine-part communication plan with a €5,000 budget to help managers, staff and parents adopt a new management system.',
      fr: 'Un plan de communication en neuf parties, avec un budget de 5 000 €, pour faire adopter un nouveau logiciel de gestion aux dirigeants, aux équipes et aux parents.',
    },
    context: {
      en: 'Maïa Village runs nurseries in a French overseas territory. Ageing infrastructure, fragile finances, dependence on CAF subsidies and growing competition led it to adopt an ERP.',
      fr: 'Maïa Village gère des crèches en outre-mer. Des infrastructures vieillissantes, des finances fragiles, une forte dépendance aux subventions de la CAF et une concurrence croissante l’ont conduite à adopter un ERP.',
    },
    actions: {
      en: [
        'Mapped every audience: management, finance director, IT director, educators and parents',
        'Wrote a key message and an action for each: a strategic workshop, a webinar, a technical session, a tablet demonstration in a pilot nursery and video tutorials',
        'Built a reverse schedule and a detailed €5,000 budget',
      ],
      fr: [
        'Cartographie des publics : direction, DAF, DSI, équipes éducatives et parents',
        'Un message clé et une action par public : atelier stratégique, webinaire, session technique, démonstration sur tablette dans une crèche pilote et tutoriels vidéo',
        'Rétroplanning et budget détaillé de 5 000 €',
      ],
    },
    results: {
      en: ['A complete nine-part plan to reduce resistance to change'],
      fr: ['Un plan complet en neuf parties pour réduire la résistance au changement'],
    },
    tools: ['Excel'],
    why: {
      en: 'Change management and stakeholder communication, which every compliance rollout needs.',
      fr: 'La conduite du changement et la communication auprès des parties prenantes, indispensables à tout déploiement de conformité.',
    },
  },
  {
    slug: 'hr-projects',
    group: 'university',
    org: 'BUT GEA, Université Paris Cité',
    when: { en: 'BUT GEA group projects, years 1 to 3', fr: 'Projets de groupe du BUT GEA, de la 1re à la 3e année' },
    skill: PILOTER,
    title: { en: 'Three HR projects: onboarding, training and team change', fr: 'Trois projets RH : intégration, formation et transformation d’équipe' },
    teaser: {
      en: 'Three years, three levels of HR work, from a welcome process to a two-year plan for a sales team.',
      fr: 'Trois ans, trois niveaux d’intervention RH, d’un parcours d’intégration à un plan sur deux ans pour une équipe commerciale.',
    },
    context: {
      en: 'Across the three years of the BUT, these group projects moved from operational HR to strategic HR.',
      fr: 'Sur les trois années du BUT, ces projets de groupe sont passés de la RH opérationnelle à la RH stratégique.',
    },
    actions: {
      en: [
        'Year 1: an onboarding policy, with a welcome guide, a mentor and check-ins at 30, 60 and 90 days',
        'Year 2: a training plan for Hilton Hotels & Resorts, based on an internal survey and skills assessments',
        'Year 3: a two-year development plan for the sales team of Excellence Hotels: 10 profiles mapped, training in CRM, social selling and AI, and team rituals',
      ],
      fr: [
        '1re année : une politique d’intégration, avec livret d’accueil, parrain et points à 30, 60 et 90 jours',
        '2e année : un plan de formation pour Hilton Hotels & Resorts, à partir d’une enquête interne et de bilans de compétences',
        '3e année : un plan de développement sur deux ans pour l’équipe commerciale d’Excellence Hotels : 10 profils cartographiés, formations CRM, social selling et IA, rituels d’équipe',
      ],
    },
    results: {
      en: [
        'Training needs measured: customer service 90%, hygiene 75%, languages 70% and wine service 65%',
        'A €70,000 budget for the two-year plan',
      ],
      fr: [
        'Besoins de formation mesurés : service client 90 %, hygiène 75 %, langues 70 % et sommellerie 65 %',
        'Un budget de 70 000 € pour le plan sur deux ans',
      ],
    },
    tools: [{ en: 'Internal survey', fr: 'Enquête interne' }, { en: 'Skills assessments', fr: 'Bilans de compétences' }, 'CRM'],
    why: {
      en: 'The people side of a company: onboarding, training and change.',
      fr: 'Le versant humain de l’entreprise : intégration, formation et changement.',
    },
  },
  {
    slug: 'second-souffle',
    group: 'university',
    org: 'BUT GEA, Université Paris Cité',
    when: SAE,
    skill: ENTREPRENDRE,
    title: { en: 'Second Souffle: a documentary on career changes', fr: 'Second Souffle : un documentaire sur les reconversions' },
    teaser: {
      en: 'A short documentary with four people who changed careers, filmed and edited by a team of five.',
      fr: 'Un court documentaire avec quatre personnes en reconversion, tourné et monté par une équipe de cinq.',
    },
    context: {
      en: 'Why do so few people change careers, even when they are unhappy at work? Our team of five work-study students set out to show that it is possible at any age.',
      fr: 'Pourquoi si peu de gens changent-ils de métier, même lorsqu’ils sont malheureux au travail ? Notre équipe de cinq alternants a voulu montrer que c’est possible à tout âge.',
    },
    actions: {
      en: [
        'Found and interviewed four people: a communications manager turned interior architect, a professional poker player now working in banking, a gaming marketing director turned carpenter, and a history teacher turned cultural project manager',
        'Led filming and sound, organised the interviews and took part in the edit',
        'Planned the project on Notion and coordinated the team',
      ],
      fr: [
        'Recherche et interview de quatre personnes : une responsable communication devenue architecte d’intérieur, une joueuse de poker professionnelle devenue référente métier dans la banque, un directeur marketing du jeu vidéo devenu charpentier et une professeure d’histoire devenue cheffe de projet culturel',
        'Responsable du tournage et du son, organisation des interviews et participation au montage',
        'Planification du projet sur Notion et coordination de l’équipe',
      ],
    },
    results: {
      en: ['A finished mini-documentary, reworked after the follow-up jury’s feedback'],
      fr: ['Un mini-documentaire terminé, retravaillé après les remarques du jury de suivi'],
    },
    tools: ['Notion', 'LinkedIn', { en: 'Video and sound equipment', fr: 'Matériel vidéo et son' }],
    why: {
      en: 'Interviewing people with care and building a clear narrative from their accounts.',
      fr: 'Mener des entretiens avec tact et construire un récit clair à partir de témoignages.',
    },
  },
  {
    slug: 'asphalte-brand-study',
    group: 'university',
    org: 'BUT GEA, Université Paris Cité',
    when: SAE,
    skill: ANALYSER,
    title: { en: 'Asphalte: understanding a brand, not just a product', fr: 'Asphalte : comprendre une marque, pas seulement un produit' },
    teaser: {
      en: 'An English-language strategy study of an ethical French clothing brand.',
      fr: 'Une étude stratégique menée en anglais sur une marque de vêtements éthique française.',
    },
    context: {
      en: 'With two classmates, I analysed Asphalte, a French clothing brand built on ethical and social commitments.',
      fr: 'Avec deux camarades, j’ai analysé Asphalte, une marque de vêtements française fondée sur des engagements éthiques et sociaux.',
    },
    actions: {
      en: [
        'Surveys, street interviews and a study of the responsible clothing market',
        'Recommendations: video storytelling, a carbon-impact simulator and pop-up stores',
      ],
      fr: [
        'Questionnaires, micro-trottoirs et étude du marché de la mode responsable',
        'Recommandations : storytelling vidéo, simulateur d’impact carbone et boutiques éphémères',
      ],
    },
    results: {
      en: ['A strategy study carried out entirely in English'],
      fr: ['Une étude stratégique menée entièrement en anglais'],
    },
    tools: [{ en: 'Surveys', fr: 'Questionnaires' }, { en: 'Street interviews', fr: 'Micro-trottoirs' }],
    why: {
      en: 'Turning a company’s stated values into concrete commitments.',
      fr: 'Traduire les valeurs affichées d’une entreprise en engagements concrets.',
    },
  },
];

export const featuredProjects = ['sncf-internal-control', 'sncf-it-fleet', 'french-bokashi', 'csr-societe-a-mission'];
