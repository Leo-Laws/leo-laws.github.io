import type { T } from '../i18n/ui';
import { education, experience } from './profile';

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
  /* chiffres clés, sans graphique (ils défilent jusqu'à leur valeur à l'apparition) */
  | { kind: 'figures'; title?: T; note?: T; items: { pre?: T; shown: T; label: T }[] };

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
    {
      // « A barely used copier (about 1,500 copies in 34 months) withdrawn at term without renewal »
      // « A saturated copier in an HR unit (72,000 copies in 31 months) relieved »
      kind: 'bars',
      title: t('Copies made by two copiers at the extremes', 'Copies réalisées par deux copieurs aux extrêmes'),
      note: t('The first figure is approximate', 'Le premier chiffre est approximatif'),
      rows: [
        { label: t('Barely used copier, 34 months', 'Copieur presque inutilisé, 34 mois'), value: 1500, shown: t('≈ 1,500', '≈ 1 500'), context: true },
        { label: t('Saturated copier in an HR unit, 31 months', 'Copieur saturé d’une unité RH, 31 mois'), value: 72000, shown: t('72,000', '72 000') },
      ],
    },
    {
      // « Classified 58 leased copiers by real use » ; « 12 machines across 7 sites scheduled for withdrawal between January and August 2025 »
      kind: 'figures',
      items: [
        { shown: t('58', '58'), label: t('leased copiers classified by real use', 'copieurs en location classés selon leur usage réel') },
        { shown: t('12', '12'), label: t('machines scheduled for withdrawal between January and August 2025', 'machines dont le retrait est planifié entre janvier et août 2025') },
        { shown: t('7', '7'), label: t('sites concerned by these withdrawals', 'sites concernés par ces retraits') },
      ],
    },
  ],
  'digital-transformation': [
    {
      // « Propulse pilot: 80,000 requests in six months across 18 sites, with processing time cut by about 25% »
      // « ARVAL: claims handled within 48 hours in 70% of cases »
      kind: 'figures',
      title: t('Results reported', 'Résultats annoncés'),
      items: [
        { shown: t('80,000', '80 000'), label: t('requests in six months across 18 sites, Propulse pilot', 'demandes en six mois sur 18 sites, pilote Propulse') },
        { pre: t('about', 'environ'), shown: t('25%', '25 %'), label: t('shorter processing time, Propulse pilot', 'de délai de traitement en moins, pilote Propulse') },
        { shown: t('70%', '70 %'), label: t('of ARVAL claims handled within 48 hours', 'des sinistres ARVAL traités en 48 heures') },
      ],
    },
    {
      // « redesign of internal service requests on the e.SNCF portal for more than 70,000 employees »
      // « modernisation of about 8,000 copiers » ; « the France Travail breach (10 million records) »
      kind: 'figures',
      title: t('Scale of the cases studied', 'Ampleur des cas étudiés'),
      items: [
        { pre: t('more than', 'plus de'), shown: t('70,000', '70 000'), label: t('employees served by the e.SNCF portal redesigned with Propulse', 'salariés concernés par la refonte Propulse du portail e.SNCF') },
        { pre: t('about', 'environ'), shown: t('8,000', '8 000'), label: t('copiers modernised by SNCF e.coPrint', 'copieurs modernisés par SNCF e.coPrint') },
        { shown: t('10', '10'), label: t('million records exposed in the France Travail breach', 'millions de dossiers dans la fuite de données de France Travail') },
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
    {
      // « €120 retail » ; « via Alibaba down to €41 a unit, with a minimum order of 1,000 »
      kind: 'bars',
      title: t('Price per unit', 'Prix à l’unité'),
      note: t('Unit price negotiated via Alibaba, with a minimum order of 1,000', 'Prix unitaire négocié via Alibaba, avec un minimum de 1 000 unités'),
      rows: [
        { label: t('Retail price', 'Prix de vente TTC'), value: 120, shown: t('€120', '120 €') },
        { label: t('Unit price from the supplier', 'Prix unitaire fournisseur'), value: 41, shown: t('€41', '41 €'), context: true },
      ],
    },
  ],
  'emeis-crisis-communication': [
    {
      // « Targets set: an Indeed rating from 2.9 to 3.5 out of 5 within six months »
      kind: 'bars',
      title: t('Indeed employer rating, out of 5', 'Note employeur sur Indeed, sur 5'),
      note: t('Target set for within six months', 'Objectif fixé à six mois'),
      max: 5,
      track: true,
      rows: [
        { label: t('Starting rating', 'Note de départ'), value: 2.9, shown: t('2.9', '2,9'), context: true },
        { label: t('Target', 'Objectif'), value: 3.5, shown: t('3.5', '3,5') },
      ],
    },
    {
      // « +35% LinkedIn engagement and +25% spontaneous applications »
      kind: 'figures',
      title: t('Other targets', 'Autres objectifs'),
      items: [
        { shown: t('+35%', '+35 %'), label: t('LinkedIn engagement', 'd’engagement sur LinkedIn') },
        { shown: t('+25%', '+25 %'), label: t('spontaneous applications', 'de candidatures spontanées') },
      ],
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
    {
      // « 10 profiles mapped » ; « A €70,000 budget for the two-year plan »
      kind: 'figures',
      title: t('Development plan for Excellence Hotels', 'Plan de développement pour Excellence Hotels'),
      items: [
        { shown: t('10', '10'), label: t('sales profiles mapped', 'profils commerciaux cartographiés') },
        { shown: t('€70,000', '70 000 €'), label: t('budget for the two-year plan', 'de budget pour le plan sur deux ans') },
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

/* Accueil, « Before law » : trois chiffres de l'alternance à la SNCF.
   « Ran IT equipment checks for 1,500 employees » (profile.ts) ; « Classified 58 leased copiers by real use »
   et « December 2023 stock valued, including 51 ThinkPad L14 laptops (€24,863) » (projects.ts) */
export const homeFigures: Chart = {
  kind: 'figures',
  items: [
    { shown: t('1,500', '1 500'), label: t('employees whose IT equipment I checked at SNCF Voyageurs', 'salariés dont j’ai contrôlé le matériel informatique chez SNCF Voyageurs') },
    { shown: t('58', '58'), label: t('leased copiers classified by real use to decide which to withdraw', 'copieurs en location classés selon leur usage réel, pour décider des retraits') },
    { shown: t('€24,863', '24 863 €'), label: t('of ThinkPad L14 laptops (51 units) in the December 2023 stock I valued', 'de PC ThinkPad L14 (51 unités) dans le stock de décembre 2023 que j’ai valorisé') },
  ],
};

/* Parcours en un coup d'œil (accueil et CV).
   Les dates viennent telles quelles des champs « when » de profile.ts, retrouvés par l'établissement :
   si l'un d'eux change de nom, la construction du site s'arrête avec un message clair. */
export interface PathRow { label: T; when: T; start: number; end: number; goal?: boolean }

const whenOf = (key: string): string => {
  const it = [...education, ...experience].find((i) => i.where.en.includes(key));
  if (!it) throw new Error(`charts.ts, parcours : « ${key} » introuvable dans profile.ts`);
  return it.when;
};
const yearsOf = (w: string): [number, number] => {
  const m = w.match(/(\d{4})(?:\s*[–-]\s*(\d{4}))?/);
  if (!m) throw new Error(`charts.ts, parcours : date illisible « ${w} »`);
  return [Number(m[1]), Number(m[2] ?? m[1])];
};
const row = (key: string, label: T): PathRow => {
  const w = whenOf(key);
  const [start, end] = yearsOf(w);
  return { label, when: t(w, w), start, end };
};

export const pathTitle = t('My path at a glance', 'Mon parcours en un coup d’œil');
export const pathNote = t('Studies, work-study and what comes next', 'Études, alternance et la suite');
export const pathRows: PathRow[] = [
  row('Université Paris Cité', t('Bachelor (BUT), Université Paris Cité', 'BUT GEA, Université Paris Cité')),
  row('COGEP', t('Apprenticeship, COGEP', 'Alternance, COGEP')),
  row('SNCF', t('Apprenticeship, SNCF Voyageurs', 'Alternance, SNCF Voyageurs')),
  row('Columbia', t('Columbia+ certificate in AI', 'Certificat Columbia+ en IA')),
  row('UCC Language Centre', t('English studies, UCC Language Centre', 'Anglais, UCC Language Centre')),
  row('British Council', t('IELTS Academic', 'IELTS Academic')),
  row('Costa Coffee', t('Seasonal work in hospitality', 'Saisonnier en restauration')),
  row('University College Cork', t('LLM, University College Cork', 'LLM, University College Cork')),
  // « Available: From June 2027 » (profile.ts, facts)
  { label: t('Legal internship sought', 'Stage juridique recherché'), when: t('From June 2027', 'Dès juin 2027'), start: 2027, end: 2027, goal: true },
];
