import type { T } from '../i18n/ui';

/* « En détail » : le récit complet de chaque projet, repris des articles de l'ancien portfolio
   (leocoutif.wixsite.com/my-site-3), resserré et traduit en anglais. Les chiffres sont ceux des
   articles d'origine. Rien ici ne remplace le contenu de projects.ts : cette section s'y ajoute. */

export interface StorySection {
  h: T;                 // intertitre
  p?: T[];              // paragraphes
  list?: T<string[]>;   // liste à puces, après les paragraphes
}

const t = (en: string, fr: string): T => ({ en, fr });
const l = (en: string[], fr: string[]): T<string[]> => ({ en, fr });

export const projectStories: Record<string, StorySection[]> = {
  'sncf-internal-control': [
    {
      h: t('Why internal control', 'Pourquoi le contrôle interne'),
      p: [
        t('When my tutor gave me this mission, I expected boxes to tick. It became one of the most demanding subjects of my apprenticeship: internal control is what keeps management processes reliable, traceable, secure and consistent. With a fleet of this size, the smallest gap costs money and creates a security risk.',
          'Quand ma tutrice m’a confié cette mission, je m’attendais à des cases à cocher. C’est devenu l’un des sujets les plus exigeants de mon alternance : le contrôle interne, c’est ce qui garantit la fiabilité, la traçabilité, la sécurité et la cohérence des processus de gestion. Avec un parc de cette taille, le moindre écart coûte de l’argent et crée un risque de sécurité.'),
        t('The aim was to secure the integrity of the IT and phone fleet of the CSIE, as required by Transilien: user accounts, mobile phones, desktop and laptop computers, management rules, detection of gaps and rigorous reporting.',
          'L’objectif : maîtriser l’intégrité du parc informatique et téléphonique du CSIE, conformément aux exigences de Transilien : comptes utilisateurs, téléphones mobiles, postes fixes et portables, règles de gestion, détection des écarts et reporting rigoureux.'),
      ],
    },
    {
      h: t('What the internal references require', 'Ce qu’exigent les référentiels'),
      p: [t('Two internal documents guided the work: G.ACH.ITT.01 on phone users, and G.ACH.ITT.02 on mobile phones and laptops. They require:',
        'Deux documents internes ont guidé le travail : G.ACH.ITT.01 sur les utilisateurs de téléphones, et G.ACH.ITT.02 sur les téléphones mobiles et les PC portables. Ils exigent :')],
      list: l(
        ['A map of the equipment assigned to each employee', 'A justification for every allocation', 'Traceability of every movement: order, allocation, return', 'A cross-check of the HR, IT asset and ERP systems for every line of the fleet', 'A follow-up plan, with evidence of each correction'],
        ['Une cartographie des matériels affectés à chaque agent', 'La justification de chaque dotation', 'La traçabilité des mouvements : commande, affectation, restitution', 'Le croisement SIRH, GLPI et ERP pour chaque ligne de parc', 'Un plan de suivi, avec les preuves de régularisation'],
      ),
    },
    {
      h: t('From the control base to the action plan', 'De la base de contrôle au plan d’action'),
      p: [
        t('Once the control base was running, a colleague and I listed every check carried out, prioritised gaps by severity, impact and urgency, identified orphan user accounts and linked each action to evidence: a ticket, an email or a returned device.',
          'Une fois la base de contrôle en place, nous avons, à deux, listé chaque contrôle effectué, priorisé les écarts selon leur gravité, leur impact et leur urgence, repéré les comptes utilisateurs orphelins et rattaché chaque action à une preuve : ticket, e-mail ou retour de matériel.'),
        t('The findings were presented at a steering meeting with the managers concerned: the rate of gaps detected and being corrected, urgent actions such as returning inactive phones or deleting obsolete accounts, priorities by site, and each contact’s commitment to resolve their gaps.',
          'Les constats ont été présentés lors d’une réunion de pilotage avec les responsables concernés : taux d’écarts détectés et en cours de correction, actions urgentes comme la restitution de téléphones inactifs ou la suppression de comptes obsolètes, priorités par site, et engagement de chaque interlocuteur à traiter ses écarts.'),
        t('The first corrective action decommissioned “ghost” PCs: devices not connected for months, without a declared owner, or stored informally. On its own, it freed up storage space, corrected the data in Pilot R and reduced the risk of theft or untraced use.',
          'La première action corrective a consisté à décommissionner les « PC fantômes » : postes non connectés depuis des mois, sans propriétaire déclaré ou stockés de façon informelle. À elle seule, elle a libéré de la place en stock, corrigé les données de Pilot R et réduit les risques de vol ou d’usage non tracé.'),
      ],
    },
    {
      h: t('What I learned', 'Ce que j’en retiens'),
      p: [t('This was the densest mission of my apprenticeship. It took me from carrying out tasks to steering a process: discussing data, risk, compliance and corrective action with logistics, IT and finance, and reporting to demanding management. Good internal control is not a constraint; it is a lever for performance.',
        'C’est la mission la plus dense de mon alternance. Elle m’a fait passer de l’exécution au pilotage : parler données, risques, conformité et actions correctives avec la logistique, l’informatique et la finance, et rendre compte à une hiérarchie exigeante. Un bon contrôle interne n’est pas une contrainte, c’est un levier de performance.')],
    },
  ],

  'sncf-budget': [
    {
      h: t('Cleaning the data first', 'D’abord, nettoyer les données'),
      p: [t('The accounting extracts looked like a forest of raw lines: invoices, obscure labels, duplicates, changing equipment names. I isolated the relevant data with pivot tables by management responsibility, accounting code and local cost centre, filtered by general ledger account and supplier, and structured the columns to follow invoiced spending in real time. The lesson: an analysis is only as good as its data.',
        'Les extractions comptables ressemblaient à une forêt de lignes brutes : factures, libellés obscurs, doublons, noms de matériel changeants. J’ai isolé les données utiles par tableaux croisés dynamiques (responsabilité de gestion, compte comptable, imputation locale), filtré par compte général et par fournisseur, et structuré les colonnes pour suivre la dépense facturée en temps réel. Leçon : une analyse ne vaut que par la propreté de ses données.')],
    },
    {
      h: t('Reforecasting 2024', 'La reprévision 2024'),
      p: [t('I then compared what had been planned with what actually happened, line by line. The aim was not to find culprits but to understand the operational logic behind each figure, a reflex I had not yet developed at that level.',
        'J’ai ensuite comparé, ligne par ligne, le prévu et le réalisé : l’« accostage ». Le but n’était pas de chercher des fautifs, mais de comprendre la logique de terrain derrière chaque chiffre, un réflexe que je n’avais pas encore à ce niveau.')],
    },
    {
      h: t('Building the 2025 budget', 'Construire le budget 2025'),
      list: l(
        ['Collected the needs estimated by operational teams and departments', 'Took into account planned new allocations and feedback on breakdowns', 'Applied the new SNOW Propulse price grid, under which we no longer ordered PCs, which lowered the annual budget', 'Modelled a conservative scenario (the previous year’s budget) and a realistic one (based on actual consumption)', 'Turned the summary files into a monthly steering tool for the team: allocations by type of equipment collected through a form, monthly order volumes and amounts, and variances with their justification'],
        ['Recueil des besoins estimés par les équipes opérationnelles et les directions', 'Prise en compte des dotations neuves prévues et des retours d’expérience sur les pannes', 'Intégration de la nouvelle grille tarifaire SNOW Propulse, avec laquelle nous ne commandions plus de PC, ce qui a fait baisser le budget annuel', 'Modélisation d’un scénario conservateur (le budget de l’année précédente) et d’un scénario réaliste (fondé sur la consommation réelle)', 'Des fichiers de synthèse devenus un outil de pilotage mensuel pour l’équipe : dotations par type de matériel recueillies par formulaire, volumes et montants de commande par mois, écarts justifiés'],
      ),
    },
    {
      h: t('A worked example: wired headsets', 'Un exemple : les casques filaires'),
      p: [t('In 2023, 80 headsets were bought at €63.37 each; in 2024, 75 at €59.09. Five fewer units give a volume effect of −€316.85, and a unit price €4.28 lower gives a price effect of −€321.00. Spending fell because we allocated reused headsets and the purchasing department renegotiated the contracts. I ran the same analysis for about fifteen equipment families to refine the 2025 budget product by product.',
        'En 2023, 80 casques achetés à 63,37 € l’unité ; en 2024, 75 à 59,09 €. Cinq unités de moins donnent un effet volume de −316,85 €, et un prix unitaire inférieur de 4,28 € un effet prix de −321,00 €. La dépense a baissé grâce à des dotations de casques d’occasion et à la renégociation des contrats par le service achats. J’ai mené la même analyse sur une quinzaine de familles de matériel pour affiner le budget 2025 produit par produit.')],
    },
    {
      h: t('Projecting 2026', 'Projeter 2026'),
      p: [t('Before leaving the company, I drafted a first 2026 budget by extending the trends: inflation on some equipment, models replaced by new generations, and needs that had changed since 2025, with many phones already allocated, no more PCs to order and no large November order.',
        'Avant mon départ, j’ai esquissé un premier budget 2026 en prolongeant les tendances : inflation sur certains matériels, modèles remplacés par de nouvelles générations, et besoins différents de 2025, avec beaucoup de téléphones déjà dotés, plus de PC à commander et pas de grosse commande en novembre.')],
    },
    {
      h: t('What I learned', 'Ce que j’en retiens'),
      p: [t('Knowing Excel means little without a structured analysis. Finding a variance is not enough: it has to be understood, explained and answered. Behind every budget line there is a person, a need and a constraint, and a file must stay readable for whoever uses it next.',
        'Maîtriser Excel ne veut rien dire sans savoir structurer une analyse. Constater un écart ne suffit pas : il faut le comprendre, l’expliquer et proposer une solution. Derrière chaque ligne budgétaire, il y a une personne, un besoin, une contrainte, et un fichier doit rester lisible pour celui qui le reprend.')],
    },
  ],

  'sncf-it-fleet': [
    {
      h: t('More than logistics', 'Bien plus que de la logistique'),
      p: [t('I thought I would be following stock levels and placing a few orders. In practice, the mission put me at the centre of a complex organisation, between the ERP, the e.SNCF portal, several tracking files, regulations, budgets, people and technical constraints, with allocation requests arriving every day rather than every week.',
        'Je pensais suivre des stocks et passer quelques commandes. En pratique, la mission m’a placé au cœur d’une organisation complexe, entre l’ERP, le portail e.SNCF, plusieurs fichiers de suivi, la réglementation, les budgets, les relations humaines et les contraintes techniques, avec des demandes de dotation chaque jour plutôt que chaque semaine.')],
    },
    {
      h: t('Two urgent files', 'Deux dossiers urgents'),
      p: [
        t('Field phones: smartphones issued to field staff had to be returned to DAMS, and every device not returned could trigger a contractual penalty. The starting file listed models, IMEI numbers and a few names, with gaps, duplicates and devices still assigned to staff who had left months earlier.',
          'Les téléphones de terrain : les smartphones fournis aux agents devaient être rendus à DAMS, et chaque appareil non restitué pouvait entraîner une pénalité contractuelle. Le fichier de départ listait des modèles, des numéros IMEI et quelques noms, avec des zones d’ombre, des doublons et des appareils encore affectés à des agents partis depuis des mois.'),
        t('Windows 11: some desktop models (M710q, X270) were too old to migrate, with blocking processors or too little memory. The list of affected PCs had to become an action plan, with prioritised replacements and a budget to match.',
          'Windows 11 : certains postes fixes (M710q, X270) étaient trop anciens pour migrer, avec des processeurs bloquants ou une mémoire insuffisante. La liste des PC concernés devait devenir un plan d’action, avec des remplacements priorisés et le budget correspondant.'),
      ],
    },
    {
      h: t('Connecting the files', 'Relier les fichiers entre eux'),
      list: l(
        ['ERP order tracking, turned into an operational dashboard: in 2024, 218 headsets for €8,245 (€37.82 on average), 143 docking bases for €18,639 (€130.34) and 439 other accessories for €12,619 (€28.75)', 'A stock inventory built from scratch, giving a monthly snapshot of quantities, location, unit and total value, and every movement in and out', 'An allocation register linking each device to a person, with a ticket number, a date and a reason; it proved, for example, that a computer had been returned in April 2023 while the original file still showed it as assigned', 'User requests collected through a form, with the reason (new arrival, breakdown, replacement), so that orders followed real needs: no point ordering 30 docking stations when only 6 are requested in a month'],
        ['Le suivi des commandes ERP, transformé en tableau de bord opérationnel : en 2024, 218 casques pour 8 245 € (37,82 € en moyenne), 143 bases pour 18 639 € (130,34 €) et 439 autres accessoires pour 12 619 € (28,75 €)', 'Un inventaire des stocks construit de zéro, avec chaque mois les quantités, la localisation, la valeur unitaire et totale, et l’historique des entrées et sorties', 'Un registre des dotations qui rattache chaque matériel à un agent, avec un numéro de ticket, une date et un motif ; il a par exemple prouvé qu’un poste avait été restitué en avril 2023 alors que le fichier d’origine le considérait toujours affecté', 'Les demandes des utilisateurs, recueillies par formulaire avec leur motif (nouvel arrivant, panne, remplacement), pour commander selon les besoins réels : inutile de commander 30 stations d’accueil si seules 6 sont demandées dans le mois'],
      ),
    },
    {
      h: t('What I learned', 'Ce que j’en retiens'),
      p: [t('I learned to work with imperfect tools and give them structure, to build bridges between purchasing, IT and HR, and to think in total cost of ownership: purchase price, use, lifespan and storage. The result was a single, connected set of files and a monthly summary chart for the team.',
        'J’ai appris à travailler avec des outils imparfaits et à les structurer, à créer des passerelles entre les achats, l’informatique et les RH, et à raisonner en coût total de possession : prix d’achat, usage, durée de vie, stockage. Le résultat : des fichiers nettoyés et reliés entre eux, et un graphique de synthèse mis à jour chaque mois pour l’équipe.')],
    },
  ],

  'sncf-copier-fleet': [
    {
      h: t('An overlooked fleet', 'Un parc oublié'),
      p: [t('“You’ll be handling the copiers.” I did not smile when I heard it. Behind these grey machines, often forgotten in a corner, there was in fact a real lever for steering, cost control and environmental impact. Each copier was leased for four to six years, with a maintenance contract and a cost per page, but there was little visibility on how much each one was actually used.',
        '« Tu vas t’occuper des copieurs. » Je n’ai pas souri en l’entendant. Derrière ces machines grises, souvent oubliées dans un coin, se cachait pourtant un vrai levier de pilotage, de maîtrise budgétaire et d’impact écologique. Chaque copieur était loué pour quatre à six ans, avec un contrat de maintenance et un coût à la page, mais sans réelle visibilité sur son usage.')],
    },
    {
      h: t('Cleaning the data', 'Fiabiliser les données'),
      list: l(
        ['Harmonised date formats, which ranged from “10/02/2021” to “February 2021” to nothing at all', 'Cross-checked models and serial numbers against the withdrawal schedule', 'Added the missing local contacts and entered print volumes by hand where they were missing', 'Flagged active machines with no recorded activity, so that they could be decommissioned'],
        ['Harmonisation des formats de date, qui allaient de « 10/02/2021 » à « février 2021 », voire à rien du tout', 'Recoupement des modèles et numéros de série avec le rétroplanning', 'Ajout des référents locaux manquants et saisie manuelle des volumes d’impression absents', 'Repérage des machines actives sans aucune activité, pour les décommissionner'],
      ),
    },
    {
      h: t('A withdrawal schedule, machine by machine', 'Un rétroplanning machine par machine'),
      p: [t('Most contracts ended between January and August 2025. For each copier, I set a colour code, a planned withdrawal date, a status, a local contact and, where needed, a replacement. Each withdrawal followed the same five steps:',
        'La plupart des contrats arrivaient à échéance entre janvier et août 2025. Pour chaque copieur, j’ai fixé un code couleur, une date de retrait prévue, un statut, un référent et, si besoin, un remplaçant. Chaque retrait suivait les mêmes cinq étapes :')],
      list: l(
        ['One month before the end of the contract: inform the local business unit', 'Three weeks before: order a replacement if needed, with purchasing', 'Two weeks before: send the logistics details to purchasing', 'On the day: the technician removes the machine', 'The same day: I update the tracking file'],
        ['Un mois avant l’échéance : informer l’unité concernée', 'Trois semaines avant : commander un remplaçant si besoin, avec les achats', 'Deux semaines avant : transmettre les informations logistiques aux achats', 'Le jour J : retrait de la machine par le technicien', 'Le jour même : mise à jour du fichier de suivi'],
      ),
    },
    {
      h: t('When the volumes speak', 'Quand les volumes parlent'),
      p: [
        t('Using the 2023 and 2024 indicators, I sorted the copiers into three levels of use: low (under 2,000 copies a year), medium (2,000 to 10,000) and high (over 10,000).',
          'À partir des indicateurs 2023 et 2024, j’ai classé les copieurs en trois niveaux d’usage : faible (moins de 2 000 copies par an), moyen (de 2 000 à 10 000) et élevé (plus de 10 000).'),
        t('The “ghost” copier was still leased and maintained, in a little-used area, for several hundred euros a year, while hardly anyone used it. I proposed withdrawing it at the end of its contract, without renewal, and replacing it with a printer. At the other extreme, a copier in an HR unit made about 2,300 copies a month, with frequent toner alerts and breakdowns; I recommended redirecting part of its volume to a nearby copier so that staff could keep printing when it was down.',
          'Le copieur « fantôme » était toujours loué et entretenu, dans une zone peu fréquentée, pour plusieurs centaines d’euros par an, alors que presque personne ne s’en servait. J’ai proposé de le retirer à l’échéance, sans renouvellement, et de le remplacer par une imprimante. À l’autre extrême, un copieur d’une unité RH tournait à environ 2 300 copies par mois, avec des alertes de toner et des pannes fréquentes ; j’ai recommandé de reporter une partie du volume sur un copieur voisin, pour que les agents puissent continuer à imprimer en cas de panne.'),
      ],
    },
    {
      h: t('Responsible printing', 'Une impression responsable'),
      p: [t('Following SNCF’s e.coPrint policy, every withdrawal or renewal was also an environmental decision. The practices built into the plan:',
        'Avec la politique e.coPrint de la SNCF, chaque retrait ou renouvellement devenait aussi une décision environnementale. Les pratiques intégrées au plan :')],
      list: l(
        ['Double-sided printing by default on new machines', 'Recycled paper (FSC or PEFC labels)', 'Automatic standby', 'Fewer colour prints', 'Tracking of the CO2 emissions of printing', 'Collection of used cartridges'],
        ['Recto-verso par défaut sur les nouvelles machines', 'Papier recyclé (labels FSC ou PEFC)', 'Mise en veille automatique', 'Moins d’impressions en couleur', 'Suivi des émissions de CO2 liées aux impressions', 'Collecte des cartouches usagées'],
      ),
    },
  ],
  'digital-transformation': [
    {
      h: t('SNCF Propulse: one portal for internal requests', 'SNCF Propulse : un portail unique pour les demandes internes'),
      p: [t('Propulse answers the historical complexity of internal requests across SNCF: simpler exchanges between units and support services, with full traceability. After a pilot, the offer was extended to all SNCF units from 12 September 2024. Its main changes:',
        'Propulse répond à la complexité historique des demandes internes à la SNCF : simplifier les échanges entre les établissements et les services supports, sans rien perdre en traçabilité. Après une phase pilote, l’offre a été généralisée à l’ensemble des établissements à partir du 12 septembre 2024. Ses principales évolutions :')],
      list: l(
        ['A new architecture for the e.SNCF portal, with a smoother user journey', 'Requests segmented by type', 'An updated map of collection sites, organised by territory', 'Unified pricing by operating unit', 'Real-time tracking, and special cases updated from field feedback'],
        ['Une nouvelle architecture du portail e.SNCF, avec un parcours utilisateur plus fluide', 'Une segmentation des demandes par type', 'Une cartographie des sites de retrait mise à jour, selon une logique territoriale', 'Une tarification unifiée par unité opérationnelle', 'Un suivi en temps réel, et des cas particuliers mis à jour à partir des retours du terrain'],
      ),
    },
    {
      h: t('SNCF e.coPrint: secure, responsible printing', 'SNCF e.coPrint : une impression sécurisée et responsable'),
      p: [t('e.coPrint changes how staff print, scan and share documents, as part of a digital workplace strategy. Deployment was planned from 1 January 2025, with Xerox machines replaced by Konica printers and copiers, badge authentication so that no document is left forgotten in a tray, transparent billing per unit including maintenance and consumables, and a “follow me” feature planned within five years to print from any SNCF copier. It is an invisible but powerful transformation: printing is not reinvented, it is made secure, centralised and responsible.',
        'e.coPrint transforme la façon dont les agents impriment, numérisent et partagent leurs documents, dans une logique de « digital workplace ». Le déploiement était prévu à partir du 1er janvier 2025 : remplacement des machines Xerox par des imprimantes et copieurs Konica, authentification par badge pour qu’aucun document ne reste oublié dans un bac, facturation transparente par unité d’œuvre incluant maintenance et consommables, et fonction « follow me » prévue d’ici cinq ans pour imprimer depuis n’importe quel copieur de la SNCF. Une transformation invisible mais puissante : on ne réinvente pas l’impression, on la sécurise, la centralise et la rend responsable.')],
    },
    {
      h: t('ARVAL: putting the user first', 'ARVAL : l’usager d’abord'),
      p: [t('At ARVAL, the BNP Paribas subsidiary for long-term vehicle leasing, claims were tracked by hand and could take up to 15 days, at the cost of customer patience and competitiveness. Three tools changed this: MyArval, to report a claim from a phone with photo assessment; Drive, for predictive vehicle maintenance, with 25% fewer service interruptions; and Cleva, to automate insurance processes. Here, digital tools serve customer satisfaction and loyalty as much as cost. My takeaway: innovation only makes sense if it serves the user, and that starts with listening.',
        'Chez ARVAL, filiale de BNP Paribas spécialisée dans la location longue durée de véhicules, le suivi des sinistres était manuel et un dossier pouvait prendre jusqu’à 15 jours, au détriment de la patience des clients et de la compétitivité. Trois outils ont changé la donne : MyArval, pour déclarer un sinistre depuis un téléphone avec photo-expertise ; Drive, pour la maintenance prédictive, avec 25 % d’interruptions de service en moins ; et Cleva, pour automatiser les processus d’assurance. Ici, le numérique sert la satisfaction et la fidélisation autant que les coûts. Ce que j’en retiens : l’innovation n’a de sens que si elle sert l’usage, et cela commence par écouter.')],
    },
    {
      h: t('The State and digital services', 'L’État face au numérique'),
      p: [t('A more academic study of French public administration showed mixed results. On one side, FranceConnect gives a single login for public services, online procedures cut travel and its carbon footprint, and automation saves staff time on repetitive tasks. On the other, the digital divide leaves rural areas, older and vulnerable people behind, cyberattacks such as the France Travail breach expose millions of records, and staff training does not keep pace. A transformation only succeeds if it is inclusive, responsible and secure.',
        'Une étude plus académique des administrations publiques françaises a montré des résultats contrastés. D’un côté, FranceConnect offre un identifiant unique pour les services publics, les téléservices réduisent les déplacements et leur empreinte carbone, et l’automatisation fait gagner du temps aux agents sur les tâches répétitives. De l’autre, la fracture numérique laisse de côté les zones blanches, les personnes âgées et précaires, les cyberattaques comme la fuite de France Travail exposent des millions de données, et la formation des agents ne suit pas. Une transformation ne réussit que si elle est inclusive, responsable et sécurisée.')],
    },
  ],
  'cogep-accounting': [
    {
      h: t('From the classroom to real clients', 'De l’amphithéâtre aux vrais clients'),
      p: [t('My first accounting entry was a printer bought for €600, with €120 of VAT. I booked it as an expense; it took me twenty minutes to understand it was a fixed asset. That is where I learned rigour, supporting documents and the chart of accounts. My second year moved from recording the past to forecasting it, with forecast income statements, budgets and variances; my third year to building a management tool for a manager. At COGEP, accounting became real: actual clients, actual deadlines, actual consequences, in a fast-moving sector with tight margins.',
        'Ma première écriture comptable : une imprimante achetée 600 €, avec 120 € de TVA. Je l’avais passée en charge ; il m’a fallu vingt minutes pour comprendre que c’était une immobilisation. C’est là que j’ai appris la rigueur, les pièces justificatives et le plan comptable. La deuxième année m’a fait passer du passé au prévisionnel, avec comptes de résultat prévisionnels, budgets et écarts ; la troisième, à la conception d’un outil de gestion pour un manager. Chez COGEP, la comptabilité est devenue réelle : de vrais clients, de vraies échéances, de vraies conséquences, dans un secteur qui va vite et où les marges sont serrées.')],
    },
    {
      h: t('Bookkeeping without approximation', 'Une saisie sans approximation'),
      p: [t('Every day I received batches of invoices, on paper or scanned, to record in Sage: date, net amount, VAT, gross amount, account number, supplier. Speed came quickly, but never at the expense of checking: a wrong figure means a false return and an unhappy client.',
        'Chaque jour, je recevais des lots de factures, papier ou numérisées, à enregistrer dans Sage : date, montant HT, TVA, TTC, numéro de compte, fournisseur. La vitesse est venue vite, mais jamais au détriment de la vérification : un chiffre mal saisi, c’est une déclaration fausse et un client mécontent.')],
    },
    {
      h: t('Matching as an investigation', 'Le lettrage, une enquête'),
      p: [t('A payment of €3,240.55 arrives: which invoices does it settle? Three, four, partly or in full? When amounts do not match, there is a forgotten discount, an unrecorded credit note or a double payment to find. A badly matched account distorts the whole client follow-up; a clean one gives clarity to the client and the accountant.',
        'Un règlement de 3 240,55 € arrive : quelles factures solde-t-il ? Trois, quatre, partiellement ou en totalité ? Quand les montants ne tombent pas juste, il faut trouver la remise oubliée, l’avoir non comptabilisé ou le paiement en double. Un compte mal lettré fausse tout le suivi client ; un compte net apporte de la sérénité au client comme au comptable.')],
    },
    {
      h: t('Reconciliations and closings', 'Rapprochements et clôtures'),
      p: [t('Each week, I compared bank statements line by line with the books, and every gap had to be explained: an uncashed cheque, a missing entry, a typing error. It gave me a view of cash flow, upcoming receipts, late direct debits, payments to chase. At month end, clients expected balances, journals and VAT on short deadlines; I turned that pressure into a method, with a checklist per client and inconsistencies noted to be corrected at the next entry.',
        'Chaque semaine, je comparais ligne par ligne les relevés bancaires et les écritures, et chaque écart devait être justifié : chèque non encaissé, écriture oubliée, erreur de saisie. J’y ai gagné une vision de la trésorerie : encaissements à venir, prélèvements en retard, paiements à relancer. En fin de mois, les clients attendaient balances, journaux et TVA dans des délais courts ; j’ai transformé cette pression en méthode, avec une check-list par client et les incohérences notées pour être corrigées dès la saisie suivante.')],
    },
    {
      h: t('The people behind the numbers', 'L’humain derrière les chiffres'),
      p: [t('What stays with me most is the people: colleagues who trained, corrected and challenged me, and clients who were sometimes demanding, often in a hurry, and always grateful for work done well. Accounting is a language, and a bridge between the firm and the business on the ground.',
        'Ce que je retiens le plus, ce sont les relations humaines : des collègues qui m’ont formé, corrigé, challengé, et des clients parfois exigeants, souvent pressés, toujours reconnaissants quand le travail est bien fait. La comptabilité est un langage, et un pont entre le cabinet et le terrain.')],
    },
  ],
  'french-bokashi': [
    {
      h: t('A law, and a gap in the market', 'Une loi, et un manque sur le marché'),
      p: [t('The AGEC law made sorting biowaste compulsory for every household from 2024, yet almost nothing suited city flats. With my team, we chose the Japanese Bokashi method: anaerobic composting, with no worms and no smell, that fits even in a small Parisian studio. We had three aims: reduce urban organic waste, offer a practical, good-looking object for small spaces, and make it locally with durable materials and inclusive production.',
        'La loi AGEC a rendu obligatoire le tri des biodéchets pour tous les foyers à partir de 2024, mais presque rien n’était adapté aux appartements. Avec mon équipe, nous avons choisi la méthode japonaise Bokashi : un compostage anaérobie, sans ver ni odeur, qui tient même dans un studio parisien. Trois objectifs : réduire les déchets organiques urbains, proposer un objet pratique et beau pour les petits espaces, et fabriquer localement, avec des matériaux durables et une production inclusive.')],
    },
    {
      h: t('Listening before designing', 'Écouter avant de concevoir'),
      p: [t('Before prototyping, we surveyed 80 people through an online form and met people in Paris through street interviews, messaging groups and face-to-face conversations. 53% wanted a small, compact composter, 47% a wooden model, 34% cited odours as the main obstacle and 19% lacked space at home. The need was real, and so was the expectation of simplicity and good design.',
        'Avant de prototyper, nous avons interrogé 80 personnes par questionnaire en ligne et rencontré des Parisiens en micro-trottoirs, sur WhatsApp et en face à face. 53 % voulaient un composteur petit et compact, 47 % un modèle en bois, 34 % citaient les odeurs comme principal frein et 19 % manquaient de place. Le besoin était réel, tout comme l’attente de simplicité et d’esthétique.')],
    },
    {
      h: t('The product and the business model', 'Le produit et le modèle économique'),
      list: l(
        ['A compact composter, 33.5 cm high and 22.5 cm wide, in recycled wood and galvanised steel, with a charcoal filter against odours and only four parts', 'Supplied with fermented wheat bran, the Bokashi activator', 'Sold at €120, with an activator refill subscription at €4.99 a month or €50 a year', 'A planned manufacturing cost of €50 per unit, including materials, labour and logistics', 'Sales through a showcase website, specialist shops and pre-orders to avoid overstock, aimed at eco-conscious parents, city flat dwellers and interior designers'],
        ['Un composteur compact, 33,5 cm de haut et 22,5 cm de large, en bois recyclé et acier galvanisé, avec un filtre à charbon contre les odeurs et seulement quatre pièces', 'Livré avec du son de blé fermenté, l’activateur Bokashi', 'Vendu 120 € TTC, avec un abonnement de recharge d’activateur à 4,99 € par mois ou 50 € par an', 'Un coût de fabrication prévu de 50 € par unité, matériaux, main-d’œuvre et logistique compris', 'Une vente par site vitrine, boutiques spécialisées et précommande pour éviter le surstock, à destination des parents écoresponsables, des urbains en appartement et des décorateurs d’intérieur'],
      ),
    },
    {
      h: t('Beyond the IUT', 'Au-delà de l’IUT'),
      p: [
        t('Once the project was validated at the IUT, I wanted to test it in real life. I was selected among 20 young founders for an entrepreneurship event in Paris, with public speaking coaching and a 30-second pitch video shot with Yomi Denzel’s team; shared on Instagram and TikTok, it gathered several thousand views in three days. I then had a minimum viable product handmade with friends from CAD plans, photographed it in small city interiors and designed its packaging, and built a three-year financial projection.',
          'Une fois le projet validé à l’IUT, j’ai voulu le tester en conditions réelles. J’ai été sélectionné parmi 20 jeunes porteurs de projet pour un événement entrepreneurial à Paris, avec un coaching en prise de parole et une vidéo de pitch de 30 secondes tournée avec l’équipe de Yomi Denzel ; partagée sur Instagram et TikTok, elle a cumulé plusieurs milliers de vues en trois jours. J’ai ensuite fait fabriquer à la main, avec des amis et à partir de plans CAO, un premier produit minimum viable, que j’ai photographié dans de petits intérieurs urbains, conçu son emballage et bâti une projection financière à trois ans.'),
        t('Sourcing was the wall. The 7 French suppliers I contacted offered long lead times, high minimum orders and a unit cost above €110. Through Alibaba, after quotes, factory videos and a delivered-duty-paid simulation, I got down to €41 a unit, but with a minimum order of 1,000 and customs risks not covered. With no margin, not enough reliability and a supply chain at odds with the project’s values, I chose not to compromise the project to make it profitable.',
          'L’approvisionnement a été le mur. Les 7 fournisseurs français contactés proposaient des délais longs, des minimums de commande élevés et un coût unitaire supérieur à 110 €. Via Alibaba, après devis, vidéos d’usine et simulation en DDP, je suis descendu à 41 € l’unité, mais avec un minimum de 1 000 unités et des risques douaniers non couverts. Sans marge, sans fiabilité suffisante et avec une chaîne contraire aux valeurs du projet, j’ai choisi de ne pas le trahir pour le rentabiliser.'),
      ],
    },
    {
      h: t('The Ulule campaign, and what it taught us', 'La campagne Ulule, et ses leçons'),
      p: [
        t('To test the market before producing, we ran a 90-day campaign on Ulule with a €7,000 target: enough for a first run of 50 units, packaging at the ESAT and the first social media ads. Rewards ranged from €5, a name in the “Hall of Thanks”, to €160, a pair of composters with a year of refills. 128 people signed up to the newsletter beforehand, and 37 backers contributed €3,630.',
          'Pour tester le marché avant de produire, nous avons lancé une campagne de 90 jours sur Ulule avec un objectif de 7 000 € : de quoi financer une première série de 50 unités, le conditionnement en ESAT et les premières publicités sur les réseaux sociaux. Les contreparties allaient de 5 €, un nom dans le « Hall of Thanks », à 160 €, un pack de deux composteurs avec un an de recharges. 128 personnes s’étaient inscrites à la lettre d’information en amont, et 37 contributeurs ont apporté 3 630 €.'),
        t('Our post-mortem: €120 was a high price for a first purchase without a real demonstration, the logistics between Portugal, France and China worried some partners, and our young Instagram community was not engaged enough despite the ads. What we gained was a strong proof of concept, a tested sales page and a network of supportive entrepreneurs.',
          'Notre analyse après coup : 120 € restait un prix élevé pour un premier achat sans démonstration réelle, la logistique entre le Portugal, la France et la Chine inquiétait certains partenaires, et notre jeune communauté Instagram manquait d’engagement malgré les publicités. Ce que nous y avons gagné : une preuve de concept solide, une page de vente testée et un réseau d’entrepreneurs solidaires.'),
      ],
    },
  ],
  'csr-societe-a-mission': [
    {
      h: t('CSR as a foundation, not a bonus', 'La RSE, un socle et non un bonus'),
      p: [t('The European Commission defines CSR as companies voluntarily integrating social and environmental concerns into their business. In other words, a responsible company does not only sell: it considers its impact on the world, its employees, its customers and its territory, and that approach is not reserved for large groups.',
        'La Commission européenne définit la RSE comme l’intégration volontaire, par les entreprises, de préoccupations sociales et environnementales à leurs activités commerciales. Autrement dit, une entreprise responsable ne fait pas que vendre : elle réfléchit à son impact sur le monde, sur ses salariés, ses clients et son territoire, et cette démarche n’est pas réservée aux grands groupes.')],
    },
    {
      h: t('McDonald’s: responsible giant or storytelling?', 'McDonald’s : géant responsable ou storytelling ?'),
      p: [t('McDonald’s communicates on 28,000 partner farmers in France, videos showcasing its staff, local litter clean-ups, a “100% local” McBaguette and its “Scale for Good” campaign on TikTok and TV. Looking at each announced action:',
        'McDonald’s communique sur 28 000 agriculteurs partenaires en France, des vidéos qui valorisent ses salariés, des opérations locales de ramassage des déchets, une McBaguette « 100 % locale » et sa campagne « Scale for Good » sur TikTok et à la télévision. Action par action :')],
      list: l(
        ['Wooden straws and cutlery: visible, but marginal', 'Carbon neutrality by 2050: a vague target with no detailed plan', '75% French ingredients: a real local footprint, but not across the board', 'Annual CSR reports: good transparency', 'Vegan, gluten-free and lower-salt options: listening to customers, but a minority of the menu', 'A US advertising campaign with Travis Scott: a marketing gimmick, not an environmental measure'],
        ['Pailles et couverts en bois : une mesure visible, mais marginale', 'Neutralité carbone d’ici 2050 : un objectif flou, sans plan détaillé', '75 % d’ingrédients français : un vrai ancrage local, mais pas généralisé', 'Rapports RSE annuels : une bonne transparence', 'Options véganes, sans gluten, moins salées : une écoute du client, mais minoritaire', 'Une publicité avec Travis Scott aux États-Unis : un coup marketing, pas une mesure écologique'],
      ),
    },
    {
      h: t('Applying ISO 26000 to French Bokashi', 'L’ISO 26000 appliquée à French Bokashi'),
      list: l(
        ['Governance: shared roles and an internal commitment charter', 'Human rights: packaging entrusted to an ESAT, a sheltered employment organisation', 'Working conditions: respecting our providers’ pace, in constant dialogue', 'Environment: no plastic, rail transport, a compact design', 'Fair practices: no questionable dropshipping, transparency on margins', 'Consumers: a product co-designed through a survey of 80 people', 'Local development: production in the EU, an ESAT in France, awareness-raising in cities'],
        ['Gouvernance : répartition des rôles et charte d’engagement interne', 'Droits de l’homme : conditionnement confié à un ESAT', 'Conditions de travail : respect du rythme des prestataires, dialogue constant', 'Environnement : zéro plastique, transport ferroviaire, design compact', 'Loyauté des pratiques : refus du dropshipping douteux, transparence sur les marges', 'Consommateurs : un produit co-construit grâce à une enquête de 80 réponses', 'Développement local : production en Europe, ESAT en France, sensibilisation en milieu urbain'],
      ),
    },
    {
      h: t('Going further: the société à mission', 'Aller plus loin : la société à mission'),
      p: [t('Some companies write their commitment into their articles of association: the société à mission, created by the PACTE law in 2019. It states a purpose, sets measurable social and environmental objectives that are checked, and from 50 employees is overseen by an independent mission committee, within a stable and transparent legal framework. Yves Rocher, for example, trained all its employees in ecology through a “Nature Academy”. CSR then stops being a communication tool and becomes a legal commitment.',
        'Certaines entreprises inscrivent leur engagement dans leurs statuts : c’est la société à mission, créée par la loi PACTE en 2019. Elle affiche une raison d’être, se fixe des objectifs sociaux et environnementaux mesurables et contrôlés, et, à partir de 50 salariés, est suivie par un comité de mission indépendant, dans un cadre juridique stable et transparent. Yves Rocher, par exemple, a formé tous ses salariés à l’écologie avec sa « Nature Academy ». La RSE cesse alors d’être un outil de communication pour devenir un engagement juridique.')],
    },
  ],

  'emeis-crisis-communication': [
    {
      h: t('A reputation in crisis', 'Une réputation en crise'),
      p: [t('After the publication of “Les Fossoyeurs”, which exposed serious abuse in some of the group’s care homes, Emeis (formerly Orpea) saw its share price collapse, public trust vanish, staff and candidates turn away, and a storm of criticism on social media. Our task: a complete corporate communication plan, with a targeted multichannel campaign, to rebuild trust and the employer brand.',
        'Après la publication des « Fossoyeurs », qui a révélé de graves dérives dans certains établissements du groupe, Emeis (ex-Orpea) a vu son cours de bourse s’effondrer, la confiance du public disparaître, salariés et candidats se détourner, et une vague de critiques déferler sur les réseaux sociaux. Notre mission : un plan de communication corporate complet, avec une campagne multicanale ciblée, pour reconstruire la confiance et la marque employeur.')],
    },
    {
      h: t('The diagnosis', 'Le diagnostic'),
      p: [t('A year of press coverage on Europresse, the tone of social media, employer reviews on Glassdoor, Indeed and Google, the careers website’s user experience and search ranking, and the existing content strategy all pointed to three fractures: a gap between the human values on display and the testimonies of abuse, a lack of transparency and responsiveness that fed public distrust, and a cold, institutional HR image that did not show carers’ daily work.',
        'Un an de presse sur Europresse, la tonalité des réseaux sociaux, les avis employeurs sur Glassdoor, Indeed et Google, l’expérience utilisateur et le référencement du site carrières, la stratégie de contenus existante : tout pointait trois fractures. Un écart entre les valeurs humaines affichées et les témoignages de maltraitance ; un manque de transparence et de réactivité qui nourrissait la défiance ; une image RH froide et institutionnelle, qui ne montrait pas le quotidien des soignants.')],
    },
    {
      h: t('Rebranding, and one message per audience', 'Une nouvelle identité, et un message par public'),
      p: [t('The new identity: a logo with two protective hands around the name, the slogan “Le soin et l’accompagnement personnalisés”, warm orange and yellow tones, smiling faces and bright premises, and four pillars: mutual support, a taste for life, learning and human commitment. The campaign then spoke to each audience on its own channel:',
        'La nouvelle identité : un logo où deux mains protectrices entourent le nom, le slogan « Le soin et l’accompagnement personnalisés », des tons orange et jaune chaleureux, des visages souriants et des locaux lumineux, et quatre piliers : l’entraide, le goût de la vie, l’apprentissage et l’engagement humain. La campagne s’adressait ensuite à chaque public sur son canal :')],
      list: l(
        ['Young graduates, 18 to 24, on TikTok: “you are never alone when you start”, with a 60-second vlog of a morning with the night team', 'Carers early in their career, 25 to 35, on Instagram: “moving forward together”, with carousels and stories about mutual support', 'Experienced carers, 30 to 45, on LinkedIn: “growing within a human team”, with short individual portraits', 'Senior care assistants, 35 to 50, on Facebook: “my experience has found its place”, with first-hand accounts of integration'],
        ['Jeunes diplômés, 18 – 24 ans, sur TikTok : « tu n’es jamais seul pour débuter », avec un vlog de 60 secondes sur une matinée avec l’équipe de nuit', 'Soignants en début de carrière, 25 – 35 ans, sur Instagram : « avancer ensemble », avec des carrousels et des stories sur l’entraide', 'Soignants expérimentés, 30 – 45 ans, sur LinkedIn : « évoluer dans un collectif humain », avec de courts portraits individuels', 'Aides-soignants confirmés, 35 – 50 ans, sur Facebook : « mon expérience a trouvé sa place », avec des retours d’expérience sur l’intégration'],
      ),
    },
    {
      h: t('Measuring the result', 'Mesurer le résultat'),
      p: [t('Beyond the targets on Indeed, LinkedIn and spontaneous applications, we set two more indicators: one hire in five through employee referral, and 75% of employees perceiving better HR communication. The lesson I keep: in a crisis, corporate communication cannot be cosmetic. It has to be true, consistent with actions, and respectful.',
        'Au-delà des objectifs sur Indeed, LinkedIn et les candidatures spontanées, nous avons fixé deux indicateurs de plus : un recrutement sur cinq par cooptation, et 75 % des collaborateurs percevant une communication RH améliorée. La leçon que je garde : en situation de crise, la communication corporate ne peut pas être cosmétique. Elle doit être vraie, cohérente avec les actes, et respectueuse.')],
    },
  ],
  'maia-village-erp': [
    {
      h: t('The challenge', 'L’enjeu'),
      p: [t('An ERP only works if people use it. Our plan had three aims: reduce resistance to change, which often comes from not knowing the tool; train each group of users according to its own needs; and support the roll-out with targeted actions and follow-up.',
        'Un ERP ne fonctionne que si on s’en sert. Notre plan visait trois choses : réduire les résistances au changement, souvent liées à la méconnaissance de l’outil ; former chaque groupe d’utilisateurs selon ses besoins ; accompagner le déploiement par des actions ciblées et un suivi de qualité.')],
    },
    {
      h: t('One message, one action per audience', 'Un message et une action par public'),
      list: l(
        ['Management: “Run Maïa Village with efficiency and vision”, in a two-hour strategy workshop to build a shared vision of the ERP', 'Finance director: “Automate your processes and simplify management”, in an interactive webinar with a PDF guide to reduce resistance to the technical change', 'IT director: “A secure tool that is easy to integrate”, in an online technical workshop to build confidence in the solution', 'Educators: “Less paperwork, more time with the children”, with a tablet demonstration in a pilot nursery', 'Parents: “Connect easily with the nursery”, with video tutorials sent by email'],
        ['Direction générale : « Pilotez Maïa Village avec efficacité et vision », lors d’un atelier stratégique de deux heures pour construire une vision commune de l’ERP', 'DAF : « Automatisez vos processus et simplifiez la gestion », lors d’un webinaire interactif avec un support PDF, pour réduire la résistance au changement technique', 'DSI : « Un outil sécurisé et facile à intégrer », lors d’un atelier technique en ligne, pour renforcer la confiance dans la solution', 'Équipes éducatives : « Moins de paperasse, plus de temps avec les enfants », avec une démonstration sur tablette dans une crèche pilote', 'Parents : « Connectez-vous facilement à la crèche », avec des tutoriels vidéo envoyés par e-mail'],
      ),
    },
    {
      h: t('What I learned', 'Ce que j’en retiens'),
      p: [t('The project also taught me about teamwork: good communication cannot be taken for granted, even in a capable group. I now ask for specific responsibilities instead of waiting to be given them, voice concerns constructively before frustration builds up, and draw on each teammate’s strengths. A project rests on tools and spreadsheets, but above all on the bridges built between people.',
        'Ce projet m’a aussi appris le travail d’équipe : une bonne communication ne va jamais de soi, même dans un groupe compétent. Aujourd’hui, je demande des responsabilités précises plutôt que d’attendre qu’on me les confie, j’exprime mes réserves de façon constructive avant que la frustration ne s’installe, et je m’appuie sur les forces de chacun. Un projet repose sur des outils et des tableaux, mais d’abord sur les ponts qu’on construit entre les personnes.')],
    },
  ],

  'hr-projects': [
    {
      h: t('Year 1: onboarding is not a detail', '1re année : l’accueil n’est pas un détail'),
      p: [t('Onboarding is much more than a welcome coffee: it is the first step of a relationship in which a company and a person learn to work together. We designed the whole journey:',
        'L’intégration, c’est bien plus qu’un café de bienvenue : c’est la première étape d’une relation où l’entreprise et la personne apprennent à travailler ensemble. Nous avons conçu tout le parcours :')],
      list: l(
        ['Before arrival: a welcome guide, a tailored schedule and a designated mentor', 'Day one: a formal welcome by HR or the manager, meeting the team and a welcome pack', 'The first weeks: team meetings, training on the tools and an online resource platform', 'Follow-up: interviews at 30, 60 and 90 days to adjust the process and measure how well the integration is going'],
        ['Avant l’arrivée : un livret d’accueil, un planning sur mesure et un parrain désigné', 'Le jour J : un accueil formel par les RH ou le manager, la présentation de l’équipe et un « welcome pack »', 'Les premières semaines : réunions d’équipe, formation aux outils et plateforme de ressources en ligne', 'Le suivi : des entretiens à 30, 60 et 90 jours pour ajuster le processus et mesurer la qualité de l’intégration'],
      ),
    },
    {
      h: t('Year 2: training across an international group', '2e année : former à l’échelle d’un groupe international'),
      p: [t('For Hilton Hotels & Resorts, we collected needs through an internal survey, employee feedback and skills assessments, then built separate tracks for hotels (hygiene, safety, guest reception, room service) and restaurants (fine dining, wine service, service and loyalty). We compared quotes from training providers to prioritise spending. Training only works if it starts from a real need, fits into daily work and is treated as a measurable investment.',
        'Pour Hilton Hotels & Resorts, nous avons recueilli les besoins par une enquête interne, les retours des collaborateurs et des bilans de compétences, puis construit des parcours distincts pour l’hôtellerie (hygiène, sécurité, accueil, service en chambre) et la restauration (cuisine gastronomique, sommellerie, service et fidélisation). Les devis de plusieurs organismes ont été comparés pour hiérarchiser les dépenses. Une formation n’est efficace que si elle part d’un besoin réel, s’intègre au quotidien et se pense comme un investissement mesurable.')],
    },
    {
      h: t('Year 3: turning a team around', '3e année : transformer une équipe'),
      p: [t('At Excellence Hotels, the sales team was held back by poor communication, silos, little use of digital tools and generational tensions. After mapping the 10 profiles in depth (strengths, weaknesses, soft skills, how they work together), we proposed:',
        'Chez Excellence Hotels, l’équipe commerciale était freinée par une communication difficile, du cloisonnement, un faible usage du numérique et des tensions entre générations. Après une cartographie approfondie des 10 profils (forces, faiblesses, savoir-être, complémentarités), nous avons proposé :')],
      list: l(
        ['Two years of training in CRM, social selling, AI, stress management and collaborative leadership', 'Strategic recruitment of a digital project manager, and a supported early retirement', 'Team rituals: an annual team-building seminar, monthly “Sharing Thursdays” after-work sessions and a quarterly gamified CRM challenge', 'A detailed €70,000 budget for the two years'],
        ['Deux ans de formations : CRM, social selling, IA, gestion du stress et leadership collaboratif', 'Un recrutement stratégique, un chef de projet digital, et un départ en retraite anticipé accompagné', 'Des rituels d’équipe : un séminaire annuel de cohésion, des afterworks mensuels « Jeudis du partage » et un challenge CRM trimestriel gamifié', 'Un budget détaillé de 70 000 € sur les deux ans'],
      ),
    },
    {
      h: t('What the three projects built', 'Ce que ces trois projets ont construit'),
      p: [t('From employee experience in year 1, to needs diagnosis and course design in year 2, to strategic HR and team engagement in year 3, I learned that human resources are first of all human relations, and the quiet engine of a company that performs.',
        'De l’expérience collaborateur en 1re année au diagnostic des besoins et à l’ingénierie pédagogique en 2e année, puis à la RH stratégique et à l’engagement collectif en 3e année, j’ai appris que les ressources humaines sont d’abord des relations humaines, et le moteur silencieux d’une entreprise performante.')],
    },
  ],
  'asphalte-brand-study': [
    {
      h: t('A brand that breaks the codes', 'Une marque qui casse les codes'),
      p: [t('Asphalte is a French menswear brand built on local production, pre-orders, a strong environmental commitment and a digital strategy on Instagram, TikTok and newsletters. The project was carried out entirely in English, in a bilingual pair, combining marketing strategy, fieldwork, quantitative analysis and brand storytelling.',
        'Asphalte est une marque française de prêt-à-porter masculin fondée sur la production locale, la précommande, un fort engagement écologique et une stratégie digitale sur Instagram, TikTok et par newsletter. Le projet a été mené entièrement en anglais, en binôme bilingue, entre stratégie marketing, enquête de terrain, analyse quantitative et storytelling de marque.')],
    },
    {
      h: t('Little known, well perceived', 'Peu connue, mais bien perçue'),
      p: [t('Our online survey gathered 32 responses, completed by street interviews with young adults. 84.4% of respondents did not know the brand and only one had ever ordered from it, yet the words they associated with it were “durable”, “streetwear” and “authentic”. We identified three customer types, eco-conscious buyers, minimalists who buy less but better, and young professionals sensitive to ethics, who all want durable products, fair prices and full transparency on how things are made.',
        'Notre questionnaire en ligne a recueilli 32 réponses, complétées par un micro-trottoir auprès de jeunes adultes. 84,4 % des répondants ne connaissaient pas la marque et une seule personne y avait déjà commandé, mais les mots qu’ils y associaient étaient « durable », « streetwear » et « authentique ». Nous avons identifié trois profils, les écoresponsables, les minimalistes qui achètent moins mais mieux, et les jeunes actifs sensibles à l’éthique, qui veulent tous des produits durables, des prix justes et une transparence totale sur la fabrication.')],
    },
    {
      h: t('Competition and positioning', 'Concurrence et positionnement'),
      p: [t('Compared with Le Slip Français (made in France, shared values), Patagonia (recycling and outdoor, partly shared values) and Nike or Adidas (indirect competitors focused on style and performance), Asphalte stands out through a consistent system: pre-orders mean no unnecessary stock, production on demand means no waste, and transparency builds trust. Its weaknesses are low awareness, little visibility in shops and a narrow, menswear-only target.',
        'Face au Slip Français (made in France, valeurs partagées), à Patagonia (recyclage et outdoor, valeurs en partie partagées) et à Nike ou Adidas (concurrents indirects, axés sur le style et la performance), Asphalte se distingue par un écosystème cohérent : la précommande évite le stock inutile, la production à la demande évite le gaspillage, et la transparence crée la confiance. Ses faiblesses : une notoriété faible, peu de visibilité en magasin et une cible encore étroite, uniquement masculine.')],
    },
    {
      h: t('Our recommendations', 'Nos recommandations'),
      list: l(
        ['Build awareness through physical pop-up stores in Paris, Bordeaux and Lyon', 'Invest in video storytelling, such as “how is my jeans made?”', 'Add a carbon impact simulator to the website', 'Gamify the customer journey with “committed” or “loyal” badges', 'Work on the brand’s reputation on TikTok, where it remains under-used'],
        ['Gagner en notoriété grâce à des boutiques éphémères à Paris, Bordeaux et Lyon', 'Miser sur la vidéo et le storytelling, par exemple « comment est fabriqué mon jean ? »', 'Ajouter un simulateur d’impact carbone sur le site', 'Gamifier le parcours client avec des badges « engagé » ou « fidèle »', 'Travailler l’e-réputation sur TikTok, où la marque reste sous-exploitée'],
      ),
    },
  ],

  'second-souffle': [
    {
      h: t('Why this subject', 'Pourquoi ce sujet'),
      p: [t('Some people close to me had changed careers, and it was rarely talked about, almost a taboo. With my team, we made it the heart of a short documentary: to show the stories of people who left everything to change direction, challenge prejudices and show that a career change is possible at any age.',
        'Dans mon entourage, certains avaient entamé une reconversion, et on en parlait peu, presque comme d’un sujet tabou. Avec mon équipe, nous en avons fait le cœur d’un court documentaire : mettre en lumière ceux qui ont tout quitté pour changer de voie, déconstruire les préjugés et montrer que la reconversion est possible à tout âge.')],
    },
    {
      h: t('Four career changes', 'Quatre reconversions'),
      p: [t('We interviewed a communications manager who became an interior architect, a professional poker player who joined a bank, a marketing director in the gaming industry who became a carpenter, and a history teacher who became a project manager at the Centre des monuments nationaux. Each agreed to talk openly about their doubts, failures, turning points and new joys.',
        'Nous avons interrogé une responsable communication devenue architecte d’intérieur, une joueuse de poker professionnelle passée à la banque, un directeur marketing du jeu vidéo devenu menuisier charpentier, et une professeure d’histoire devenue cheffe de projet au Centre des monuments nationaux. Chacun a accepté de raconter sans filtre ses doutes, ses échecs, ses moments de bascule et ses nouvelles joies.')],
    },
    {
      h: t('My role', 'Mon rôle'),
      p: [t('As audiovisual lead and functional support, I filmed and recorded sound on location, organised the interviews, took part in editing and building the story, and coordinated the team’s planning on Notion. I learned to place a microphone, but also to ask the right questions, handle the unexpected on a shoot, fix sound problems and reassure a nervous interviewee.',
        'Responsable audiovisuel et soutien fonctionnel, j’ai assuré le tournage et la prise de son sur le terrain, organisé les interviews, participé au montage et à la construction du récit, et coordonné la planification de l’équipe sur Notion. J’ai appris à poser un micro, mais aussi à poser les bonnes questions, à gérer les imprévus de tournage, à rattraper les problèmes de son et à rassurer une intervenante stressée.')],
    },
    {
      h: t('Obstacles, and lessons', 'Obstacles et leçons'),
      p: [t('Few replies on LinkedIn despite a premium subscription, some people reluctant to be filmed, tight schedules between the interviewees’ work and our work-study timetable, sound and synchronisation problems in post-production, and job descriptions redefined after the review panel’s feedback: we adapted. The lessons: an interview is not a script but a space of trust; coordinating a team of five work-study students across several locations is project management at speed; and the hardest part is not filming but editing a story that holds together.',
        'Peu de réponses sur LinkedIn malgré un abonnement premium, des personnes réticentes à être filmées, des agendas serrés entre les disponibilités des intervenants et notre rythme d’alternance, des problèmes de son et de synchronisation au montage, des fiches de poste redéfinies après les remarques du jury de suivi : nous nous sommes adaptés. Les leçons : une interview n’est pas un script mais un espace de confiance ; coordonner une équipe de cinq alternants sur plusieurs lieux, c’est de la gestion de projet en accéléré ; et le plus dur n’est pas de filmer, mais de monter un récit qui tient.')],
    },
  ],
};
