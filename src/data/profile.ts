import type { T } from '../i18n/ui';

export const facts: { k: T; v: T }[] = [
  { k: { en: 'Available', fr: 'Disponible' }, v: { en: 'From June 2027', fr: 'À partir de juin 2027' } },
  { k: { en: 'Open to', fr: 'Pays visés' }, v: { en: 'Switzerland, Ireland, Luxembourg, the Netherlands, France', fr: 'Suisse, Irlande, Luxembourg, Pays-Bas, France' } },
  { k: { en: 'Languages', fr: 'Langues' }, v: { en: 'French (native), English (fluent, IELTS Academic 6.5)', fr: 'Français (langue maternelle), anglais (courant, IELTS Academic 6.5)' } },
  { k: { en: 'Work status', fr: 'Statut' }, v: { en: 'EU citizen, eligible for a Swiss work permit', fr: 'Citoyen de l’UE, éligible à un permis de travail suisse' } },
  { k: { en: 'Before law', fr: 'Avant le droit' }, v: { en: 'Two years writing GDPR and compliance procedures at SNCF Voyageurs, Paris', fr: 'Deux ans de rédaction de procédures RGPD et de conformité chez SNCF Voyageurs, à Paris' } },
];

export const skills: { s: T; w: T }[] = [
  { s: { en: 'EU digital regulation as it is made', fr: 'La régulation numérique européenne en train de se faire' }, w: { en: 'Tested the Digital Fairness Act proposal against the UCPD, DSA, GDPR and AI Act; tracked the Digital Omnibus delay to the AI Act’s high-risk rules.', fr: 'Évaluation de la proposition de Digital Fairness Act face à la directive PCD, au DSA, au RGPD et à l’AI Act ; suivi du report des règles « haut risque » de l’AI Act par l’Omnibus numérique.' } },
  { s: { en: 'Data protection in practice', fr: 'La protection des données en pratique' }, w: { en: 'Wrote internal GDPR and compliance procedures at SNCF Voyageurs; analysed the right to an explanation of automated credit decisions.', fr: 'Rédaction de procédures internes RGPD et de conformité chez SNCF Voyageurs ; analyse du droit à l’explication des décisions de crédit automatisées.' } },
  { s: { en: 'Intellectual property', fr: 'Propriété intellectuelle' }, w: { en: 'Trade mark dilution and unfair advantage in CJEU case law; platform liability for copyright under Article 17.', fr: 'Dilution et profit indûment tiré de la marque dans la jurisprudence de la CJUE ; responsabilité des plateformes en droit d’auteur au titre de l’article 17.' } },
  { s: { en: 'Irish law and transposition', fr: 'Droit irlandais et transposition' }, w: { en: 'Reviewed Ireland’s 2021 Regulations implementing Article 17 and found two drafting errors; the Trade Marks Act 1996; a Supreme Court judgment.', fr: 'Analyse du règlement irlandais de 2021 transposant l’article 17, avec deux erreurs de rédaction relevées ; le Trade Marks Act 1996 ; un arrêt de la Cour suprême.' } },
  { s: { en: 'Legal research', fr: 'Recherche juridique' }, w: { en: 'Primary sources first, on EUR-Lex and the Irish Statute Book; Westlaw, vLex and Légifrance; every claim footnoted.', fr: 'Les sources primaires d’abord, sur EUR-Lex et l’Irish Statute Book ; Westlaw, vLex et Légifrance ; chaque affirmation sourcée en note.' } },
  { s: { en: 'Concrete recommendations', fr: 'Des recommandations concrètes' }, w: { en: 'The platform, trade mark and consumer essays end with specific reforms a legislator could act on, down to the regulation number.', fr: 'Les essais sur les plateformes, les marques et la consommation se terminent par des réformes précises, jusqu’au numéro d’article.' } },
  { s: { en: 'Business and finance literacy', fr: 'Culture économique et financière' }, w: { en: 'Accounting and VAT apprenticeship; business administration degree; budget and monitoring tools built at SNCF.', fr: 'Alternance en comptabilité et TVA ; diplôme en gestion des entreprises ; outils de suivi budgétaire conçus à la SNCF.' } },
];

export interface TimelineItem { when: string; what: T; where: T; detail: T }

export const education: TimelineItem[] = [
  {
    when: '2026 – 2027',
    what: { en: 'LLM in International Business Law', fr: 'LLM International Business Law' },
    where: { en: 'University College Cork, Ireland', fr: 'University College Cork, Irlande' },
    detail: {
      en: 'UCC is ranked 220th in the QS World University Rankings 2027. Planned dissertation: how the Central Bank of Ireland and FINMA supervise AI in credit decisions.',
      fr: 'UCC est classée 220e au QS World University Rankings 2027. Mémoire envisagé : la supervision de l’IA dans les décisions de crédit par la Banque centrale d’Irlande et par la FINMA.',
    },
  },
  {
    when: '2025',
    what: { en: 'Certificate, Learning AI Through Visualization', fr: 'Certificat « Learning AI Through Visualization »' },
    where: { en: 'Columbia University (Columbia+), online', fr: 'Columbia University (Columbia+), en ligne' },
    detail: {
      en: 'An introduction to how AI systems work, taken to understand the technology behind AI regulation.',
      fr: 'Une introduction au fonctionnement des systèmes d’IA, suivie pour comprendre la technologie derrière sa régulation.',
    },
  },
  {
    when: '2026',
    what: { en: 'IELTS Academic, overall band 6.5 (CEFR B2)', fr: 'IELTS Academic, score global 6.5 (niveau B2)' },
    where: { en: 'British Council, IDP and Cambridge University Press & Assessment', fr: 'British Council, IDP et Cambridge University Press & Assessment' },
    detail: {
      en: 'Reading 7.0, listening 6.0, writing 6.0, speaking 6.0. Test of March 2026.',
      fr: 'Compréhension écrite 7.0, compréhension orale 6.0, expression écrite 6.0, expression orale 6.0. Test de mars 2026.',
    },
  },
  {
    when: '2022 – 2025',
    what: { en: 'Bachelor of Technology (BUT) in Business and Administration Management, mention Assez Bien', fr: 'BUT Gestion des entreprises et des administrations, mention Assez Bien' },
    where: { en: 'Université Paris Cité (IUT Paris – Rives de Seine), France', fr: 'Université Paris Cité (IUT Paris – Rives de Seine), France' },
    detail: {
      en: 'National bachelor’s-level degree (grade de licence). Track: management, entrepreneurship and business management, completed through three years of work-study. Accounting, taxation, digital data processing, change management, corporate social responsibility.',
      fr: 'Diplôme national conférant le grade de licence. Parcours Gestion, entrepreneuriat et management d’activités, en alternance pendant trois ans. Comptabilité, fiscalité, traitement des données numériques, conduite du changement, responsabilité sociétale des entreprises.',
    },
  },
];

export const experience: TimelineItem[] = [
  {
    when: '2023 – 2025',
    what: { en: 'Fleet Manager and CSR Compliance (apprenticeship)', fr: 'Gestionnaire de flotte et conformité RSE (alternance)' },
    where: { en: 'SNCF Voyageurs, Paris', fr: 'SNCF Voyageurs, Paris' },
    detail: {
      en: 'Wrote internal GDPR and legal compliance procedures and communicated compliance rules across the organisation. Ran IT equipment checks for 1,500 employees and managed the IT and mobile fleet of the Transilien lines. Built budget, financial and quality-of-work-life monitoring tools; took part in meetings with central management teams.',
      fr: 'Rédaction de procédures internes RGPD et de conformité juridique, et diffusion des règles de conformité dans l’organisation. Contrôles du matériel informatique de 1 500 salariés et gestion du parc informatique et mobile des lignes Transilien. Conception d’outils de suivi budgétaire, financier et de qualité de vie au travail ; participation à des réunions avec les directions centrales.',
    },
  },
  {
    when: '2022 – 2023',
    what: { en: 'Junior Accountant and Tax Assistant (apprenticeship)', fr: 'Comptable junior et assistant fiscal (alternance)' },
    where: { en: 'COGEP, Paris', fr: 'COGEP, Paris' },
    detail: {
      en: 'Bookkeeping, bank reconciliations, VAT data and periodic tax returns, and monthly and year-end closing documents for a varied client portfolio.',
      fr: 'Saisie comptable, rapprochements bancaires, préparation des déclarations de TVA et des documents de clôture mensuelle et annuelle pour un portefeuille de clients variés.',
    },
  },
];

export const modules: string[] = [
  'Law, Regulation and Emerging Technology',
  'Intellectual Property Law',
  'Right to Privacy and Data Protection',
  'Law and Policy of the EU Digital Market',
  'Digital Finance and FinTech: Law and Regulation',
  'International Trade Law',
  'Contemporary Issues in Company Law',
  'Business Law in Practice',
  'Legal Research Methods and Writing',
];

export const competencies: { k: T; v: T }[] = [
  { k: { en: 'Legal and regulatory', fr: 'Juridique et réglementaire' }, v: { en: 'GDPR (procedure drafting in practice); EU digital regulation and IP; legal research with Westlaw, vLex and Légifrance', fr: 'RGPD (rédaction de procédures en entreprise) ; régulation numérique européenne et propriété intellectuelle ; recherche sur Westlaw, vLex et Légifrance' } },
  { k: { en: 'Compliance and finance', fr: 'Conformité et finance' }, v: { en: 'Internal equipment and process checks, CSR and ESG standards, accounting and VAT fundamentals', fr: 'Contrôles internes du matériel et des processus, normes RSE et ESG, bases de comptabilité et de TVA' } },
  { k: { en: 'Software', fr: 'Logiciels' }, v: { en: 'Excel (pivot tables, lookups, steering files), Sage, ERP, GLPI, Microsoft 365, Notion, Shopify, Adobe Premiere Pro and Photoshop', fr: 'Excel (tableaux croisés, recherches, fichiers de pilotage), Sage, ERP, GLPI, Microsoft 365, Notion, Shopify, Adobe Premiere Pro et Photoshop' } },
  { k: { en: 'AI tools', fr: 'Outils d’IA' }, v: { en: 'Generative AI tools such as Claude and ChatGPT; building automated agents with Zapier and n8n', fr: 'Outils d’IA générative comme Claude et ChatGPT ; création d’agents automatisés avec Zapier et n8n' } },
  { k: { en: 'Languages', fr: 'Langues' }, v: { en: 'French (native); English (fluent: IELTS Academic 6.5, CEFR B2, with 7.0 in reading, March 2026; LLM taught in English; based in Ireland since September 2025)', fr: 'Français (langue maternelle) ; anglais (courant : IELTS Academic 6.5, niveau B2 du CECRL, dont 7.0 en compréhension écrite, mars 2026 ; LLM enseigné en anglais ; installé en Irlande depuis septembre 2025)' } },
];

export const activities: T[] = [
  {
    en: 'Member of the UCC Law Society since 2026: seminars and corporate workshops on commercial law (corporate governance, M&A, cross-border transactions), and panels on AI regulation, data privacy and emerging technologies.',
    fr: 'Membre de la UCC Law Society depuis 2026 : séminaires et ateliers sur le droit des affaires (gouvernance, fusions-acquisitions, opérations transfrontalières), et conférences sur la régulation de l’IA, la protection des données et les technologies émergentes.',
  },
];

export const interests: T[] = [
  { en: 'Competitive cycling for more than ten years, with the club PAC 95', fr: 'Cyclisme en compétition depuis plus de dix ans, au club PAC 95' },
  { en: 'Mixed martial arts for more than three years', fr: 'Arts martiaux mixtes depuis plus de trois ans' },
  { en: 'Video and photo editing, and content creation', fr: 'Montage vidéo et photo, création de contenu' },
  { en: 'Japanese culture and reading', fr: 'Culture japonaise et lecture' },
];

export const pathText: T = {
  en: 'After a scientific track at secondary school, I chose business over engineering and joined a work-study bachelor’s degree in business administration in 2022. Accounting at COGEP, then budgets and internal control at SNCF, showed me that rules only matter once someone turns them into decisions. I took English from a weak subject to a working language, moved to Ireland in 2025, and started an LLM in International Business Law in 2026 to work on the rules themselves.',
  fr: 'Après un parcours scientifique au lycée, j’ai choisi la gestion plutôt que l’ingénierie et intégré en 2022 un BUT Gestion des entreprises et des administrations en alternance. La comptabilité chez COGEP, puis les budgets et le contrôle interne à la SNCF, m’ont montré que les règles ne comptent que lorsque quelqu’un les traduit en décisions. J’ai fait de l’anglais, matière où je peinais, une langue de travail, je me suis installé en Irlande en 2025 et j’ai commencé en 2026 un LLM en droit international des affaires pour travailler sur les règles elles-mêmes.',
};

export const profileText: T = {
  en: 'LLM student in International Business Law at University College Cork, with coursework in EU digital market regulation, tech and AI regulation, intellectual property and digital finance. Before law, a two-year apprenticeship at SNCF Voyageurs writing GDPR and compliance procedures, preceded by an apprenticeship in accounting. Seeking a legal or compliance internship in data protection and tech regulation from June 2027.',
  fr: 'Étudiant en LLM International Business Law à University College Cork, avec des cours en régulation du marché numérique européen, régulation des technologies et de l’IA, propriété intellectuelle et finance numérique. Avant le droit, deux ans d’alternance chez SNCF Voyageurs à rédiger des procédures RGPD et de conformité, après une alternance en comptabilité. Je recherche un stage juridique ou conformité en protection des données et régulation tech à partir de juin 2027.',
};

/* Plan des lignes : une ligne par essai, un arrêt par texte ou décision.
   Deux arrêts avec la même clé sur deux lignes voisines, au même rang, forment une correspondance. */
export interface MapStop { key: string; label: T }
export interface MapLine { slug: string; line: 'amber' | 'red' | 'blue' | 'green'; name: T; stops: MapStop[] }

const s = (key: string, en: string, fr = en): MapStop => ({ key, label: { en, fr } });

export const mapLines: MapLine[] = [
  {
    slug: 'ai-regulation-irish-financial-services', line: 'amber', name: { en: 'AI & finance', fr: 'IA & finance' },
    stops: [s('ccd', 'Consumer Credit Directive', 'Directive crédit aux consommateurs'), s('db', 'Dun & Bradstreet (CJEU)', 'Dun & Bradstreet (CJUE)'), s('gdpr', 'GDPR', 'RGPD'), s('aia', 'AI Act'), s('omni', 'Digital Omnibus on AI', 'Omnibus numérique IA'), s('cbi', 'Central Bank of Ireland', 'Banque centrale d’Irlande'), s('finma', 'FINMA (Switzerland)', 'FINMA (Suisse)')],
  },
  {
    slug: 'digital-fairness-act-dark-patterns', line: 'red', name: { en: 'Consumers', fr: 'Consommateurs' },
    stops: [s('ucpd', 'UCPD', 'Directive PCD'), s('crd', 'Consumer Rights Directive', 'Directive droits des consommateurs'), s('gdpr', 'GDPR', 'RGPD'), s('aia', 'AI Act'), s('dsa', 'DSA'), s('compass', 'Compass Banca (CJEU)', 'Compass Banca (CJUE)'), s('dfa', 'Digital Fairness Act proposal', 'Proposition de Digital Fairness Act')],
  },
  {
    slug: 'article-17-copyright-platforms', line: 'blue', name: { en: 'Platforms', fr: 'Plateformes' },
    stops: [s('ecd', 'E-Commerce Directive', 'Directive commerce électronique'), s('yt', 'YouTube & Cyando (CJEU)', 'YouTube & Cyando (CJUE)'), s('a17', 'CDSM Directive, Art. 17', 'Directive DAMUN, art. 17'), s('pol', 'Poland v Parliament (CJEU)', 'Pologne c. Parlement (CJUE)'), s('dsa', 'DSA'), s('si', 'Irish 2021 Regulations', 'Règlement irlandais de 2021'), s('parody', 'Parody exception', 'Exception de parodie')],
  },
  {
    slug: 'cjeu-trade-mark-protection', line: 'green', name: { en: 'Brands', fr: 'Marques' },
    stops: [s('tmd', 'Trade Mark Directive', 'Directive sur les marques'), s('bellure', 'L’Oréal v Bellure', 'L’Oréal c. Bellure'), s('intel', 'Intel'), s('gf', 'Google France'), s('interflora', 'Interflora'), s('ikea', 'IKEA v Vlaams Belang', 'IKEA c. Vlaams Belang'), s('parody', 'Parody exception', 'Exception de parodie')],
  },
];
