import type { T } from '../i18n/ui';

/* Graphiques des projets et du CV.
   Chaque chiffre est recopié tel quel depuis src/data/projects.ts ou src/data/profile.ts
   (la ligne source est indiquée en commentaire) : aucun chiffre n'est calculé ni arrondi.
   value = la grandeur tracée ; shown = le texte affiché, identique à la source. */

export interface Row { label: T; value: number; shown: T; context?: boolean }

export type Chart =
  /* barres horizontales ; max = la limite (100 %, 9…) ou, à défaut, la plus grande valeur */
  | { kind: 'bars'; title: T; note?: T; rows: Row[]; max?: number; track?: boolean }
  /* barres négatives, tracées vers la gauche depuis zéro */
  | { kind: 'negative'; title: T; note?: T; rows: Row[] }
  /* un rapport face à un objectif */
  | { kind: 'meter'; title: T; note?: T; value: number; max: number; shown: T }
  /* un tout découpé en parties ordonnées */
  | { kind: 'segments'; title: T; note?: T; parts: { label: T; value: number }[] }
  /* chiffres clés, sans graphique */
  | { kind: 'figures'; items: { pre?: T; shown: T; label: T }[] };

const t = (en: string, fr: string): T => ({ en, fr });

export const projectCharts: Record<string, Chart[]> = {
  'sncf-budget': [
    {
      // « Docking stations: 123 budgeted and 145 used in 2024 »
      kind: 'bars',
      title: t('Docking stations in 2024', 'Stations d’accueil en 2024'),
      rows: [
        { label: t('Budgeted', 'Budgétées'), value: 123, shown: t('123', '123'), context: true },
        { label: t('Used', 'Consommées'), value: 145, shown: t('145', '145') },
      ],
    },
    {
      // « Wired headsets: a volume effect of −€316.85 and a price effect of −€321.00 »
      kind: 'negative',
      title: t('Wired headsets: 2023 – 2024 variance', 'Casques filaires : écart 2023 – 2024'),
      note: t('Thanks to reuse and renegotiated prices', 'Grâce au réemploi et à des prix renégociés'),
      rows: [
        { label: t('Volume effect', 'Effet volume'), value: -316.85, shown: t('−€316.85', '−316,85 €') },
        { label: t('Price effect', 'Effet prix'), value: -321.0, shown: t('−€321.00', '−321,00 €') },
      ],
    },
  ],
  'sncf-it-fleet': [
    {
      // « 2024 orders tracked: 218 headsets (€8,245), 143 docking bases (€18,639) and 439 other accessories (€12,619) »
      kind: 'bars',
      title: t('2024 orders tracked, by amount', 'Commandes 2024 suivies, par montant'),
      rows: [
        { label: t('143 docking bases', '143 bases'), value: 18639, shown: t('€18,639', '18 639 €') },
        { label: t('439 other accessories', '439 autres accessoires'), value: 12619, shown: t('€12,619', '12 619 €') },
        { label: t('218 headsets', '218 casques'), value: 8245, shown: t('€8,245', '8 245 €') },
      ],
    },
    {
      // « 2024 requests analysed: 57 headsets, 54 phones, 49 bases, 31 docking stations and 15 mouse mats »
      kind: 'bars',
      title: t('2024 requests analysed', 'Demandes 2024 analysées'),
      rows: [
        { label: t('Headsets', 'Casques'), value: 57, shown: t('57', '57') },
        { label: t('Phones', 'Téléphones'), value: 54, shown: t('54', '54') },
        { label: t('Bases', 'Bases'), value: 49, shown: t('49', '49') },
        { label: t('Docking stations', 'Stations d’accueil'), value: 31, shown: t('31', '31') },
        { label: t('Mouse mats', 'Tapis de souris'), value: 15, shown: t('15', '15') },
      ],
    },
  ],
  'sncf-copier-fleet': [
    {
      // « Classified all 58 copiers by annual volume: 9 low, 24 medium and 25 high »
      kind: 'segments',
      title: t('The 58 copiers by annual volume', 'Les 58 copieurs selon leur volume annuel'),
      parts: [
        { label: t('Low', 'Faible'), value: 9 },
        { label: t('Medium', 'Moyen'), value: 24 },
        { label: t('High', 'Fort'), value: 25 },
      ],
    },
  ],
  'digital-transformation': [
    {
      // « Propulse pilot: 80,000 requests in six months across 18 sites, with processing time cut by about 25% »
      // « ARVAL: claims handled within 48 hours in 70% of cases »
      kind: 'figures',
      items: [
        { shown: t('80,000', '80 000'), label: t('requests in six months across 18 sites, Propulse pilot', 'demandes en six mois sur 18 sites, pilote Propulse') },
        { pre: t('about', 'environ'), shown: t('25%', '25 %'), label: t('shorter processing time, Propulse pilot', 'de délai de traitement en moins, pilote Propulse') },
        { shown: t('70%', '70 %'), label: t('of ARVAL claims handled within 48 hours', 'des sinistres ARVAL traités en 48 heures') },
      ],
    },
  ],
  'french-bokashi': [
    {
      // « Survey: 53% wanted a compact model and 34% cited odours as the main obstacle »
      kind: 'bars',
      title: t('Survey', 'Questionnaire'),
      note: t('Share of respondents', 'Part des répondants'),
      max: 100,
      track: true,
      rows: [
        { label: t('Wanted a compact model', 'Voulaient un modèle compact'), value: 53, shown: t('53%', '53 %') },
        { label: t('Cited odours as the main obstacle', 'Citaient les odeurs comme principal frein'), value: 34, shown: t('34%', '34 %') },
      ],
    },
    {
      // « Ran an Ulule crowdfunding campaign with a €7,000 target over 90 days »
      // « Crowdfunding: 37 backers and €3,630 raised (about 52%); the campaign was not funded »
      kind: 'meter',
      title: t('Ulule crowdfunding campaign', 'Campagne de financement participatif sur Ulule'),
      note: t('37 backers, about 52% of the €7,000 target; the campaign was not funded', '37 contributeurs, environ 52 % de l’objectif de 7 000 € ; campagne non financée'),
      value: 3630,
      max: 7000,
      shown: t('€3,630 raised', '3 630 € collectés'),
    },
  ],
  'hr-projects': [
    {
      // « Training needs measured: customer service 90%, hygiene 75%, languages 70% and wine service 65% »
      kind: 'bars',
      title: t('Training needs measured', 'Besoins de formation mesurés'),
      max: 100,
      track: true,
      rows: [
        { label: t('Customer service', 'Service client'), value: 90, shown: t('90%', '90 %') },
        { label: t('Hygiene', 'Hygiène'), value: 75, shown: t('75%', '75 %') },
        { label: t('Languages', 'Langues'), value: 70, shown: t('70%', '70 %') },
        { label: t('Wine service', 'Sommellerie'), value: 65, shown: t('65%', '65 %') },
      ],
    },
  ],
};

/* IELTS : « IELTS Academic, overall band 6.5 (CEFR B2) » et
   « Reading 7.0, listening 6.0, writing 6.0, speaking 6.0. Test of March 2026. » (profile.ts) */
export const ieltsChart: Chart = {
  kind: 'bars',
  title: t('IELTS Academic, March 2026', 'IELTS Academic, mars 2026'),
  note: t('Band scores out of 9; overall band 6.5 (CEFR B2)', 'Scores sur 9 ; score global 6.5 (niveau B2)'),
  max: 9,
  track: true,
  rows: [
    { label: t('Overall', 'Score global'), value: 6.5, shown: t('6.5', '6.5') },
    { label: t('Reading', 'Compréhension écrite'), value: 7.0, shown: t('7.0', '7.0') },
    { label: t('Listening', 'Compréhension orale'), value: 6.0, shown: t('6.0', '6.0') },
    { label: t('Writing', 'Expression écrite'), value: 6.0, shown: t('6.0', '6.0') },
    { label: t('Speaking', 'Expression orale'), value: 6.0, shown: t('6.0', '6.0') },
  ],
};
