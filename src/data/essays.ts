import type { T } from '../i18n/ui';

export type LineColor = 'amber' | 'red' | 'blue' | 'green' | 'slate';

export interface Section { h: T; subs?: T[] }
export interface Group { label: T; items: string[] }

export interface Essay {
  slug: string;
  line: LineColor;
  badge: T;
  code: string;
  module: string;          // nom officiel du module (en anglais)
  kind: T;
  title: string;           // titre original
  titleFr: string;         // traduction affichée sur les pages françaises
  teaser: T;
  summary: T<string[]>;
  structure: Section[];
  outcomeLabel: T;
  outcomes: T<string[]>;
  authorities: Group[];
  quote: string;           // phrase exacte de l'essai, en anglais
  quoteFrom: T;
}

const LEG: T = { en: 'Legislation', fr: 'Textes' };
const CASES: T = { en: 'Case law', fr: 'Jurisprudence' };
const SHOWS: T = { en: 'What it shows', fr: 'Ce que ce travail démontre' };
const PROPOSED: T = { en: 'What I proposed', fr: 'Mes propositions' };
const CONCLUSION: T = { en: 'From the conclusion', fr: 'Extrait de la conclusion' };
const INTRO: T = { en: 'Introduction', fr: 'Introduction' };
const CONCL: T = { en: 'Conclusion', fr: 'Conclusion' };

export const essays: Essay[] = [
  {
    slug: 'ai-regulation-irish-financial-services',
    line: 'amber',
    badge: { en: 'AI & finance', fr: 'IA & finance' },
    code: 'LW6646',
    module: 'Business Law in Practice',
    kind: { en: 'Reflective essay', fr: 'Essai réflexif' },
    title: 'What Two LW6646 Seminars Taught Me About the Practical Effects of AI Regulation in Irish Financial Services',
    titleFr: 'Ce que deux séminaires m’ont appris sur les effets concrets de la régulation de l’IA dans les services financiers irlandais',
    teaser: {
      en: 'AI regulation in Irish finance runs through supervision by the Central Bank, well before the AI Act’s high-risk rules apply.',
      fr: 'En Irlande, la régulation de l’IA dans la finance passe par la supervision de la Banque centrale, bien avant l’application des règles « haut risque » de l’AI Act.',
    },
    summary: {
      en: [
        'Practitioner seminars, including one led by McCann FitzGerald on financial services regulation, showed me that AI regulation in Irish finance runs through supervision. The Central Bank of Ireland already expects firms to understand and oversee their AI before the AI Act’s high-risk rules on credit scoring apply, now postponed to December 2027 by the Digital Omnibus on AI.',
        'Explainability is already a legal duty: the CJEU’s Dun & Bradstreet ruling under the GDPR, and the new Consumer Credit Directive’s right to human intervention, apply today. Human oversight of AI is becoming a profession that combines technology, management and law.',
        'A second seminar, on regulatory advice, showed that compliance is driven by business decisions, through the case of an investor restructuring an unregulated payment company so that the group could be sold.',
      ],
      fr: [
        'Des séminaires animés par des praticiens, dont un du cabinet McCann FitzGerald sur la régulation des services financiers, m’ont montré qu’en Irlande la régulation de l’IA dans la finance passe par la supervision. La Banque centrale d’Irlande attend déjà des entreprises qu’elles comprennent et contrôlent leurs systèmes d’IA, avant même l’application des règles « haut risque » de l’AI Act sur la notation de crédit, désormais reportées à décembre 2027 par l’Omnibus numérique sur l’IA.',
        'L’explicabilité est déjà une obligation juridique : l’arrêt Dun & Bradstreet de la CJUE, fondé sur le RGPD, et le droit à une intervention humaine prévu par la nouvelle directive sur le crédit aux consommateurs s’appliquent dès aujourd’hui. Le contrôle humain de l’IA devient un métier à part entière, à la croisée de la technologie, de la gestion et du droit.',
        'Un second séminaire, consacré au conseil réglementaire, m’a montré que la conformité découle des décisions économiques, à travers le cas d’un investisseur restructurant une société de paiement non régulée pour pouvoir revendre le groupe.',
      ],
    },
    structure: [
      { h: INTRO },
      {
        h: { en: 'I. What? Learning that AI regulation is a matter of supervision', fr: 'I. Quoi ? Comprendre que la régulation de l’IA est une affaire de supervision' },
        subs: [
          { en: 'My starting point', fr: 'Mon point de départ' },
          { en: 'Three lessons from the seminar', fr: 'Trois leçons du séminaire' },
          { en: 'The critical moment', fr: 'Le moment décisif' },
        ],
      },
      {
        h: { en: 'II. Areas of interest, career path and a counterpoint on regulatory advice', fr: 'II. Centres d’intérêt, projet professionnel et contrepoint sur le conseil réglementaire' },
        subs: [
          { en: 'Why these seminars matched my interests', fr: 'Pourquoi ces séminaires rejoignaient mes centres d’intérêt' },
          { en: 'Compliance starts with business decisions', fr: 'La conformité commence par les décisions économiques' },
          { en: 'My career', fr: 'Mon parcours professionnel' },
        ],
      },
      {
        h: { en: 'III. How I conducted my research and how my skills developed', fr: 'III. Ma méthode de recherche et les compétences acquises' },
        subs: [
          { en: 'From slides to primary sources', fr: 'Des diapositives aux sources primaires' },
          { en: 'Three skills I developed', fr: 'Trois compétences développées' },
        ],
      },
      { h: { en: 'Conclusion: Now what?', fr: 'Conclusion : et maintenant ?' } },
    ],
    outcomeLabel: SHOWS,
    outcomes: {
      en: [
        'Checking slides against primary sources on EUR-Lex and the Irish Statute Book, which is how I found that a deadline had moved',
        'Turning a moving regulatory timeline into what a lender should do now',
        'A clear next step: an LLM dissertation comparing how the Central Bank of Ireland and FINMA supervise AI in credit decisions',
      ],
      fr: [
        'Vérifier les supports de cours à partir des sources primaires, sur EUR-Lex et l’Irish Statute Book : c’est ainsi que j’ai découvert qu’une échéance avait été repoussée',
        'Traduire un calendrier réglementaire mouvant en actions concrètes pour un prêteur',
        'Une suite logique : un mémoire de LLM comparant la supervision de l’IA dans les décisions de crédit par la Banque centrale d’Irlande et par la FINMA',
      ],
    },
    authorities: [
      { label: LEG, items: ['AI Act, Annex III', 'Digital Omnibus on AI', 'GDPR', 'Consumer Credit Directive (EU) 2023/2225'] },
      { label: CASES, items: ['Dun & Bradstreet Austria (CJEU)'] },
      { label: { en: 'Supervisors', fr: 'Autorités de supervision' }, items: ['Central Bank of Ireland', 'FINMA'] },
    ],
    quote: 'I now understand that, in the fields of AI and finance, a lawyer’s role is to transform uncertain and constantly evolving rules into decisions on which a client can rely to take action.',
    quoteFrom: CONCLUSION,
  },
  {
    slug: 'digital-fairness-act-dark-patterns',
    line: 'red',
    badge: { en: 'Consumers', fr: 'Consommateurs' },
    code: 'LW6657',
    module: 'Law and Policy of the EU Digital Market',
    kind: { en: 'Essay', fr: 'Essai' },
    title: 'Is a Digital Fairness Act Necessary? A Critical Evaluation of EU Consumer Law’s Response to Dark Patterns',
    titleFr: 'Un Digital Fairness Act est-il nécessaire ? Évaluation critique de la réponse du droit européen de la consommation aux dark patterns',
    teaser: {
      en: 'EU law has the principles to fight dark patterns; it lacks specific prohibitions and enforcement. I test the Commission’s Digital Fairness Act proposal against that diagnosis.',
      fr: 'Le droit de l’UE dispose des principes pour lutter contre les dark patterns ; il lui manque des interdictions précises et une application effective. J’évalue la proposition de Digital Fairness Act à l’aune de ce diagnostic.',
    },
    summary: {
      en: [
        'EU law does not lack principles against dark patterns: most manipulative interfaces already fall under Article 5 of the Unfair Commercial Practices Directive. It lacks specificity and enforcement. The average consumer benchmark, case-by-case assessment, a blacklist that predates platforms, overlapping instruments and the Article 25(2) DSA carve-out leave the rules hard to apply.',
        'A Digital Fairness Act is therefore necessary, on conditions. I tested the Commission’s proposal of 11 November 2026 against them: it replaces the UCPD, lists specific dark patterns with an update mechanism and eases evidence, but keeps open-textured wording, recalibrates the benchmark only in the recitals and depends on the revision of the CPC Regulation.',
      ],
      fr: [
        'Le droit de l’UE ne manque pas de principes contre les dark patterns : la plupart des interfaces manipulatrices relèvent déjà de l’article 5 de la directive sur les pratiques commerciales déloyales. Ce qui lui manque, c’est de la précision et une application effective. Le critère du consommateur moyen, l’appréciation au cas par cas, une liste noire antérieure aux plateformes, des instruments qui se chevauchent et l’exclusion prévue à l’article 25(2) du DSA rendent ces règles difficiles à appliquer.',
        'Un Digital Fairness Act est donc nécessaire, mais sous conditions. J’ai confronté la proposition de la Commission du 11 novembre 2026 à ces conditions : elle remplace la directive PCD, dresse une liste de dark patterns précis avec un mécanisme de mise à jour et facilite la preuve, mais conserve des formulations ouvertes, ne recalibre le critère du consommateur moyen que dans les considérants et dépend de la révision du règlement CPC.',
      ],
    },
    structure: [
      { h: INTRO },
      {
        h: { en: 'II. The current legal framework', fr: 'II. Le cadre juridique actuel' },
        subs: [
          { en: 'The Unfair Commercial Practices Directive', fr: 'La directive sur les pratiques commerciales déloyales' },
          { en: 'The Consumer Rights Directive', fr: 'La directive relative aux droits des consommateurs' },
          { en: 'Article 25 of the Digital Services Act', fr: 'L’article 25 du Digital Services Act' },
          { en: 'Data protection and artificial intelligence', fr: 'Protection des données et intelligence artificielle' },
        ],
      },
      {
        h: { en: 'III. Why the current framework is insufficient', fr: 'III. Pourquoi le cadre actuel est insuffisant' },
        subs: [
          { en: 'Behavioural reality of the average consumer', fr: 'La réalité comportementale du consommateur moyen' },
          { en: 'Case-by-case assessment and an outdated blacklist', fr: 'L’appréciation au cas par cas et une liste noire dépassée' },
          { en: 'Fragmentation and the Article 25(2) DSA carve-out', fr: 'La fragmentation et l’exclusion de l’article 25(2) du DSA' },
          { en: 'The enforcement deficit', fr: 'Le déficit d’application' },
        ],
      },
      {
        h: { en: 'IV. The reform agenda', fr: 'IV. Le programme de réforme' },
        subs: [
          { en: 'The evidence base', fr: 'Les données disponibles' },
          { en: 'The Commission’s choice: a regulation replacing the UCPD', fr: 'Le choix de la Commission : un règlement qui remplace la directive PCD' },
          { en: 'Does the proposal close the gaps?', fr: 'La proposition comble-t-elle les lacunes ?' },
        ],
      },
      { h: { en: 'V. Conclusion', fr: 'V. Conclusion' } },
    ],
    outcomeLabel: SHOWS,
    outcomes: {
      en: [
        'Mapping one problem across five instruments: UCPD, Consumer Rights Directive, DSA, GDPR and AI Act',
        'Evaluating a legislative proposal within days of its publication',
        'Using enforcement evidence, such as the 2023 screening of 399 online shops',
      ],
      fr: [
        'Cartographier un même problème à travers cinq instruments : directive PCD, directive droits des consommateurs, DSA, RGPD et AI Act',
        'Évaluer une proposition législative quelques jours après sa publication',
        'S’appuyer sur des données d’application, comme le contrôle de 399 boutiques en ligne mené en 2023',
      ],
    },
    authorities: [
      { label: LEG, items: ['Unfair Commercial Practices Directive 2005/29/EC', 'Consumer Rights Directive', 'Digital Services Act, Article 25', 'GDPR', 'AI Act, Article 5', 'Digital Fairness Act proposal, COM(2026) 1100', 'CPC Regulation'] },
      { label: CASES, items: ['Compass Banca (CJEU)', 'Gut Springenheide (CJEU)'] },
    ],
    quote: 'The benchmark assumes a well-informed consumer – precisely the type of consumer that dark patterns aim to circumvent.',
    quoteFrom: CONCLUSION,
  },
  {
    slug: 'article-17-copyright-platforms',
    line: 'blue',
    badge: { en: 'Platforms', fr: 'Plateformes' },
    code: 'LW6672',
    module: 'Law, Regulation & Emerging Technology',
    kind: { en: 'Essay', fr: 'Essai' },
    title: 'Article 17 of the Copyright in the Digital Single Market Directive',
    titleFr: 'L’article 17 de la directive sur le droit d’auteur dans le marché unique numérique',
    teaser: {
      en: 'Article 17 asks platforms to block unlawful uploads and never block lawful ones. Ireland copied that conflict into its own law.',
      fr: 'L’article 17 demande aux plateformes de bloquer les contenus illicites sans jamais bloquer les contenus licites. L’Irlande a recopié ce conflit dans son propre droit.',
    },
    summary: {
      en: [
        'Article 17 turned content-sharing platforms from hosts into licensees, and in that it worked. Its weakness is internal: it requires platforms to prevent unlawful uploads while forbidding them to block lawful ones, using filters that cannot tell an infringement from a parody. After Poland v Parliament and Council, its validity depends on how Member States transpose it.',
        'Ireland copied the provision almost word for word into the 2021 Regulations, carrying the conflict over, adding two drafting errors and sending disputes to general mediation and arbitration law.',
      ],
      fr: [
        'L’article 17 a transformé les plateformes de partage de contenus d’hébergeurs en licenciés, et sur ce point il a fonctionné. Sa faiblesse est interne : il impose aux plateformes d’empêcher les mises en ligne illicites tout en leur interdisant de bloquer les contenus licites, avec des filtres incapables de distinguer une contrefaçon d’une parodie. Depuis l’arrêt Pologne c. Parlement et Conseil, sa validité dépend de la manière dont les États membres le transposent.',
        'L’Irlande a recopié la disposition presque mot pour mot dans son règlement de 2021 : elle a reproduit le conflit, ajouté deux erreurs de rédaction et renvoyé les litiges au droit commun de la médiation et de l’arbitrage.',
      ],
    },
    structure: [
      { h: INTRO },
      {
        h: { en: 'II. The mechanism of Article 17', fr: 'II. Le mécanisme de l’article 17' },
        subs: [
          { en: 'From safe harbour to direct liability', fr: 'De l’exonération de l’hébergeur à la responsabilité directe' },
          { en: 'The ‘best efforts’ exemption', fr: 'L’exonération des « meilleurs efforts »' },
          { en: 'The safeguards', fr: 'Les garanties' },
        ],
      },
      {
        h: { en: 'III. A critical assessment', fr: 'III. Une évaluation critique' },
        subs: [
          { en: 'The value gap rationale', fr: 'La justification du « value gap »' },
          { en: 'Filtering and general monitoring', fr: 'Filtrage et surveillance générale' },
          { en: 'User rights and the limits of automation', fr: 'Les droits des utilisateurs et les limites de l’automatisation' },
          { en: 'Has Article 17 worked?', fr: 'L’article 17 a-t-il fonctionné ?' },
        ],
      },
      {
        h: { en: 'IV. Article 17 in Ireland', fr: 'IV. L’article 17 en Irlande' },
        subs: [
          { en: 'A copy-out transposition', fr: 'Une transposition par recopie' },
          { en: 'Drafting defects', fr: 'Des défauts de rédaction' },
          { en: 'User rights and redress', fr: 'Droits des utilisateurs et voies de recours' },
        ],
      },
      { h: { en: 'V. Conclusion', fr: 'V. Conclusion' } },
    ],
    outcomeLabel: PROPOSED,
    outcomes: {
      en: [
        'At EU level: write the ‘manifestly infringing’ threshold into the Directive and require platforms to publish data on blocking and complaints',
        'In Ireland: correct Regulations 19(2) and 20(3), set limits on automated blocking, and link Regulation 24 to the dispute bodies certified by Coimisiún na Meán',
      ],
      fr: [
        'Au niveau de l’UE : inscrire dans la directive le seuil des contenus « manifestement contrefaisants » et obliger les plateformes à publier des données sur les blocages et les réclamations',
        'En Irlande : corriger les articles 19(2) et 20(3) du règlement, encadrer le blocage automatisé et relier l’article 24 aux organismes de règlement des litiges certifiés par Coimisiún na Meán',
      ],
    },
    authorities: [
      { label: LEG, items: ['CDSM Directive (EU) 2019/790, Article 17', 'E-Commerce Directive 2000/31/EC', 'Copyright and Related Rights Act 2000', 'S.I. No. 567 of 2021', 'Digital Services Act, Article 21'] },
      { label: CASES, items: ['Poland v Parliament and Council (C-401/19)', 'YouTube and Cyando (C-682/18 and C-683/18)', 'SABAM v Netlog', 'Pelham', 'EMI Records v UPC [2010] IEHC 377'] },
    ],
    quote: 'Its text contains two requirements that pull in opposite directions: to block unlawful content and never to block lawful content.',
    quoteFrom: { en: 'From the introduction', fr: 'Extrait de l’introduction' },
  },
  {
    slug: 'cjeu-trade-mark-protection',
    line: 'green',
    badge: { en: 'Brands', fr: 'Marques' },
    code: 'LW6536',
    module: 'Intellectual Property Law',
    kind: { en: 'Essay', fr: 'Essai' },
    title: 'Has the CJEU Extended Trade Mark Protection Too Far?',
    titleFr: 'La CJUE est-elle allée trop loin dans la protection des marques ?',
    teaser: {
      en: 'From badge of origin to brand: the CJEU went too far in L’Oréal v Bellure, and its later corrections left competitors and speakers with uncertainty.',
      fr: 'De l’indication d’origine à la marque-image : la CJUE est allée trop loin dans L’Oréal c. Bellure, et ses corrections ultérieures ont surtout créé de l’incertitude pour les concurrents et la liberté d’expression.',
    },
    summary: {
      en: [
        'The CJEU has moved trade marks from badges of origin to protected brands. That shift is defensible, but in L’Oréal v Bellure the Court went too far: a proprietor can stop a competitor who causes no confusion and no harm. In Google France, Interflora and IKEA v Vlaams Belang the Court corrected course, but only through open-ended balancing tests, so the real cost today is uncertainty for competitors and speakers.',
        'On freedom of expression, trade mark law has no parody defence, only ‘due cause’. Since IKEA v Vlaams Belang, the language of unfair advantage has even been used to assess political speech, and the protection the Court offers depends on a case-by-case balance.',
      ],
      fr: [
        'La CJUE a fait passer la marque du statut d’indication d’origine à celui de marque-image protégée. Ce glissement se défend, mais dans L’Oréal c. Bellure la Cour est allée trop loin : le titulaire peut faire interdire un concurrent qui ne crée ni confusion ni préjudice. Dans Google France, Interflora et IKEA c. Vlaams Belang, la Cour a corrigé le tir, mais uniquement par des mises en balance ouvertes, si bien que le vrai coût aujourd’hui est l’incertitude pour les concurrents et pour la liberté d’expression.',
        'Sur la liberté d’expression, le droit des marques ne prévoit aucune exception de parodie, seulement le « juste motif ». Depuis IKEA c. Vlaams Belang, le vocabulaire du profit indûment tiré a même servi à apprécier un discours politique, et la protection offerte par la Cour dépend d’une mise en balance au cas par cas.',
      ],
    },
    structure: [
      { h: INTRO },
      { h: { en: 'II. From badge of origin to brand', fr: 'II. De l’indication d’origine à la marque-image' } },
      {
        h: { en: 'III. Too far for competitors?', fr: 'III. Trop loin pour les concurrents ?' },
        subs: [
          { en: 'Free-riding without confusion or harm', fr: 'Le parasitisme sans confusion ni préjudice' },
          { en: 'A partial retreat: Google France and Interflora', fr: 'Un recul partiel : Google France et Interflora' },
        ],
      },
      {
        h: { en: 'IV. Too far for freedom of expression?', fr: 'IV. Trop loin pour la liberté d’expression ?' },
        subs: [
          { en: 'No parody defence, only ‘due cause’', fr: 'Pas d’exception de parodie, seulement le « juste motif »' },
          { en: 'IKEA v Vlaams Belang: recognition without protection?', fr: 'IKEA c. Vlaams Belang : une reconnaissance sans protection ?' },
        ],
      },
      { h: { en: 'V. Conclusion', fr: 'V. Conclusion' } },
    ],
    outcomeLabel: PROPOSED,
    outcomes: {
      en: [
        'Limit ‘unfair advantage’ to uses that harm the mark or have no competitive or expressive justification',
        'Add an explicit parody and expressive-use exception to the Directive and the Trade Marks Act 1996, as copyright law already has',
      ],
      fr: [
        'Limiter le « profit indûment tiré » aux usages qui nuisent à la marque ou qui n’ont aucune justification concurrentielle ou expressive',
        'Ajouter une exception explicite de parodie et d’usage expressif dans la directive et dans le Trade Marks Act 1996, comme en droit d’auteur',
      ],
    },
    authorities: [
      { label: LEG, items: ['Trade Mark Directive (EU) 2015/2436, Article 10(2)(c)', 'Trade Marks Act 1996, section 14(3)'] },
      { label: CASES, items: ['L’Oréal v Bellure (C-487/07)', 'Intel (C-252/07)', 'Arsenal v Reed (C-206/01)', 'Davidoff v Gofkid (C-292/00)', 'Google France', 'Interflora v Marks & Spencer', 'IKEA v Vlaams Belang', 'Deckmyn', 'L’Oréal v Bellure [2010] EWCA Civ 535'] },
    ],
    quote: 'In my view, this is where the Court went too far. The rule protects the proprietor against a competitor who misleads no one and causes no harm.',
    quoteFrom: { en: 'On L’Oréal v Bellure', fr: 'À propos de L’Oréal c. Bellure' },
  },
  {
    slug: 'dunne-v-dpp',
    line: 'slate',
    badge: { en: 'Method', fr: 'Méthode' },
    code: 'LW6652',
    module: 'Legal Research Methods and Writing',
    kind: { en: 'Case analysis', fr: 'Commentaire d’arrêt' },
    title: 'Case analysis: Dunne v DPP [2016] IESC 24',
    titleFr: 'Commentaire : Dunne v DPP [2016] IESC 24',
    teaser: {
      en: 'The Irish Supreme Court was confident on causation and restrained on duress. I argue its deference on duress rests on weak foundations.',
      fr: 'La Cour suprême irlandaise s’est montrée assurée sur la causalité et réservée sur la contrainte. Je soutiens que sa déférence sur la contrainte repose sur des fondements fragiles.',
    },
    summary: {
      en: [
        'The Irish Supreme Court was confident on causation and restrained on duress. On causation it applied settled principles to a medical decision not to treat, but left two competing tests side by side and imported reasoning from a civil case on withdrawing treatment.',
        'On duress as a defence to murder it deferred to the Oireachtas, on foundations I show to be weak, without addressing the Law Reform Commission’s 2009 report or the mandatory life sentence. The two halves of the judgment are linked by a paradox: the legislative silence that justified judicial action in one case became, on duress, a reason for the Court to abstain.',
      ],
      fr: [
        'La Cour suprême irlandaise s’est montrée assurée sur la causalité et réservée sur la contrainte. Sur la causalité, elle a appliqué des principes établis à une décision médicale de ne pas traiter, mais elle a laissé coexister deux critères concurrents et importé le raisonnement d’une affaire civile relative à l’arrêt des soins.',
        'Sur la contrainte comme moyen de défense en cas de meurtre, elle s’en est remise à l’Oireachtas, sur des fondements que je démontre fragiles, sans examiner le rapport de la Law Reform Commission de 2009 ni la peine de réclusion à perpétuité obligatoire. Les deux volets de l’arrêt sont liés par un paradoxe : le silence du législateur qui avait justifié l’intervention du juge dans une affaire est devenu, sur la contrainte, une raison pour la Cour de s’abstenir.',
      ],
    },
    structure: [
      { h: INTRO },
      {
        h: { en: 'Part I: Medical causation and novus actus interveniens', fr: 'Partie I : Causalité médicale et novus actus interveniens' },
        subs: [
          { en: 'The abolition of the ‘year and a day rule’', fr: 'L’abolition de la règle « d’un an et un jour »' },
          { en: 'Competing causation standards: Smith and Davis', fr: 'Des critères de causalité concurrents : Smith et Davis' },
          { en: 'Medical non-intervention and the risks of civil transplantation', fr: 'L’abstention médicale et les risques d’une transposition civile' },
        ],
      },
      {
        h: { en: 'Part II: Duress and the limits of judicial law-making', fr: 'Partie II : La contrainte et les limites du pouvoir créateur du juge' },
        subs: [
          { en: 'The fragile foundations of the exclusion', fr: 'Les fondements fragiles de l’exclusion' },
          { en: 'The comparative debate', fr: 'Le débat comparé' },
          { en: 'Development, uprooting and legislative deference', fr: 'Évolution, rupture et déférence envers le législateur' },
        ],
      },
      { h: CONCL },
    ],
    outcomeLabel: SHOWS,
    outcomes: {
      en: [
        'Close reading of a Supreme Court judgment, paragraph by paragraph',
        'Comparative common law authority from England, Northern Ireland and the Commonwealth',
        'Questions of method: when courts should develop the law and when they should leave it to the legislature',
      ],
      fr: [
        'Une lecture serrée d’un arrêt de Cour suprême, paragraphe par paragraphe',
        'Des sources comparées de common law : Angleterre, Irlande du Nord et Commonwealth',
        'Des questions de méthode : quand le juge doit faire évoluer le droit, et quand il doit laisser la main au législateur',
      ],
    },
    authorities: [
      { label: LEG, items: ['Courts of Justice Act 1924, section 29', 'Criminal Justice Act 1990, section 2'] },
      { label: CASES, items: ['Dunne v DPP [2016] IESC 24', 'In re a Ward of Court', 'Attorney General v Whelan', 'DPP v MacEoin', 'DPP for Northern Ireland v Lynch', 'R v Howe', 'Abbott v The Queen', 'Smithers v The Queen'] },
      { label: { en: 'Reports', fr: 'Rapports' }, items: ['Law Reform Commission, Duress and Necessity (2009)'] },
    ],
    quote: 'The legislative silence that justified the judicial decision in Ward of Court has become, on duress, a ground for judicial abstention.',
    quoteFrom: CONCLUSION,
  },
];

export const essayBySlug = (slug: string) => essays.find((e) => e.slug === slug)!;
