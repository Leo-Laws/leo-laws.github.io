export type Lang = 'en' | 'fr';
export type T<V = string> = Record<Lang, V>;
export const LANGS: Lang[] = ['en', 'fr'];

const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';

/** Lien interne : path('fr', 'essays/') -> /fr/essays/ */
export function path(lang: Lang, p = ''): string {
  const clean = p.replace(/^\/+/, '');
  return BASE + (lang === 'fr' ? 'fr/' : '') + clean;
}

/** Fichier de /public : asset('cv/x.pdf') -> /cv/x.pdf */
export function asset(p: string): string {
  return BASE + p.replace(/^\/+/, '');
}

export const other = (lang: Lang): Lang => (lang === 'en' ? 'fr' : 'en');

export const ui = {
  nav: {
    home: { en: 'Home', fr: 'Accueil' },
    essays: { en: 'Essays', fr: 'Essais' },
    projects: { en: 'Projects', fr: 'Projets' },
    cv: { en: 'CV', fr: 'CV' },
    notes: { en: 'Notes', fr: 'Veille' },
    contact: { en: 'Contact', fr: 'Contact' },
    switchTo: { en: 'Français', fr: 'English' },
    switchShort: { en: 'FR', fr: 'EN' },
    menu: { en: 'Main menu', fr: 'Menu principal' },
    skip: { en: 'Skip to content', fr: 'Aller au contenu' },
  },
  meta: {
    ogAlt: {
      en: 'Leo Coutif, LLM International Business Law, University College Cork: tech, data and digital regulation.',
      fr: 'Leo Coutif, LLM International Business Law, University College Cork : droit du numérique, des données et de la régulation tech.',
    },
    description: {
      en: 'Leo Coutif, LLM candidate in International Business Law at University College Cork. Writing samples on AI regulation, dark patterns, platform liability and trade marks. Seeking a summer 2027 legal internship in tech and data regulation.',
      fr: 'Leo Coutif, étudiant en LLM International Business Law à University College Cork. Travaux sur la régulation de l’IA, les dark patterns, la responsabilité des plateformes et le droit des marques. Recherche un stage juridique d’été 2027 en droit du numérique.',
    },
  },
  hero: {
    lead: {
      en: 'LLM candidate in International Business Law at University College Cork, focused on tech, data and digital regulation. Looking for a summer 2027 legal internship.',
      fr: 'Étudiant en LLM International Business Law à University College Cork, spécialisé en droit du numérique, des données et de la régulation tech. Je recherche un stage juridique pour l’été 2027.',
    },
    email: { en: 'Email me', fr: 'M’écrire' },
    cv: { en: 'View my CV', fr: 'Voir mon CV' },
    contact: { en: 'Get in touch', fr: 'Me contacter' },
    photoAlt: { en: 'Portrait of', fr: 'Portrait de' },
    kicker: { en: 'LLM International Business Law · University College Cork', fr: 'LLM International Business Law · University College Cork' },
    tagline: {
      en: 'Tech, data and digital regulation. Seeking a summer 2027 legal internship.',
      fr: 'Droit du numérique, des données et de la régulation tech. Je recherche un stage juridique pour l’été 2027.',
    },
    download: { en: 'Download CV', fr: 'Télécharger le CV' },
  },
  home: {
    facts: { en: 'Key facts', fr: 'En bref' },
    writing: { en: 'Selected writing', fr: 'Sélection de travaux' },
    writingIntro: { en: 'LLM coursework, University College Cork, 2026.', fr: 'Travaux de LLM, University College Cork, 2026.' },
    before: { en: 'Before law', fr: 'Avant le droit' },
  },
  map: {
    title: { en: 'Four essays, one connected rulebook', fr: 'Quatre essais, un même corpus de règles' },
    intro: {
      en: 'Each line is an essay from my LLM. Each stop is a law or judgment it analyses. Stops with a heavy ring are interchanges: rules two essays examine from different angles.',
      fr: 'Chaque ligne est un essai de mon LLM. Chaque arrêt est un texte ou une décision qu’il analyse. Les arrêts cerclés de noir sont des correspondances : des règles que deux essais examinent sous des angles différents.',
    },
    stop: { en: 'Law or judgment analysed', fr: 'Texte ou décision analysé' },
    interchange: { en: 'Interchange between two essays', fr: 'Correspondance entre deux essais' },
    select: { en: 'Select a line to open its essay', fr: 'Choisissez une ligne pour ouvrir son essai' },
    with: { en: 'Interchange with', fr: 'Correspondance avec' },
    and: { en: 'and', fr: 'et' },
    aria: { en: 'Line map of four essays and the laws and judgments each one analyses', fr: 'Plan des lignes : quatre essais et les textes et décisions que chacun analyse' },
  },
  essays: {
    title: { en: 'Writing samples', fr: 'Travaux écrits' },
    intro: {
      en: 'Coursework from my LLM at University College Cork, autumn 2026. Each page gives my argument, the structure, what the work proposes or shows, and a line in my own words. Full texts are available on request.',
      fr: 'Travaux de mon LLM à University College Cork, automne 2026. Chaque page présente mon argument, le plan, ce que le travail propose ou démontre, et une phrase tirée du texte. Les textes complets sont disponibles sur demande.',
    },
    read: { en: 'Read the summary', fr: 'Lire la synthèse' },
    all: { en: 'All essays', fr: 'Tous les essais' },
    argument: { en: 'The argument', fr: 'L’argument' },
    structure: { en: 'Structure', fr: 'Plan' },
    authorities: { en: 'Authorities', fr: 'Sources' },
    quoteNote: { en: '', fr: 'Citation originale, en anglais' },
    request: { en: 'Request the full text', fr: 'Demander le texte complet' },
    soon: {
      en: 'My LLM coursework, on AI regulation, dark patterns, platform liability and trade marks, will be published here in December 2026, once it has been submitted. Until then, I am happy to send it on request.',
      fr: 'Mes travaux de LLM, sur la régulation de l’IA, les dark patterns, la responsabilité des plateformes et le droit des marques, seront publiés ici en décembre 2026, une fois rendus. D’ici là, je peux vous les envoyer sur demande.',
    },
    soonAsk: { en: 'Ask for the essays', fr: 'Demander les essais' },
    soonSubject: { en: 'Essays request', fr: 'Demande des essais' },
    module: { en: 'Module', fr: 'Module' },
    format: { en: 'Format', fr: 'Format' },
    length: { en: 'Length', fr: 'Longueur' },
    words: { en: 'about 3,000 words', fr: 'environ 3 000 mots' },
    year: { en: 'Year', fr: 'Année' },
    prev: { en: 'Previous essay', fr: 'Essai précédent' },
    next: { en: 'Next essay', fr: 'Essai suivant' },
    originalTitle: { en: '', fr: 'Titre original' },
    mailSubject: { en: 'Full text request', fr: 'Demande de texte complet' },
    details: { en: 'About this essay', fr: 'À propos de cet essai' },
  },
  projects: {
    title: { en: 'Projects before law', fr: 'Projets avant le droit' },
    intro: {
      en: 'Three years of work-study and university projects in business, from 2022 to 2025: internal control, budgets and IT fleet management at SNCF, accounting at COGEP, and group projects of my bachelor’s degree in business administration (BUT GEA).',
      fr: 'Trois ans d’alternance et de projets universitaires en gestion, de 2022 à 2025 : contrôle interne, budgets et gestion du parc informatique à la SNCF, comptabilité chez COGEP, et projets de groupe de mon BUT Gestion des entreprises et des administrations.',
    },
    homeTitle: { en: 'Before law: compliance and business work', fr: 'Avant le droit : conformité et gestion' },
    homeIntro: {
      en: 'Before my LLM, I spent three years in work-study at SNCF and COGEP. A selection of the work most relevant to a legal team.',
      fr: 'Avant mon LLM, j’ai passé trois ans en alternance à la SNCF et chez COGEP. Une sélection des travaux les plus utiles à une équipe juridique.',
    },
    all: { en: 'All projects', fr: 'Tous les projets' },
    work: { en: 'Work-study missions', fr: 'Missions en alternance' },
    university: { en: 'University projects (BUT GEA)', fr: 'Projets universitaires (BUT GEA)' },
    read: { en: 'Read the project', fr: 'Lire le projet' },
    context: { en: 'Context', fr: 'Contexte' },
    did: { en: 'What I did', fr: 'Ce que j’ai fait' },
    results: { en: 'Results', fr: 'Résultats' },
    story: { en: 'In detail', fr: 'En détail' },
    why: { en: 'Why it matters for a legal team', fr: 'Ce que ça apporte à une équipe juridique' },
    org: { en: 'Organisation', fr: 'Organisation' },
    when: { en: 'Setting', fr: 'Cadre' },
    skill: { en: 'BUT competency', fr: 'Compétence du BUT' },
    tools: { en: 'Tools', fr: 'Outils' },
    quoteNote: { en: 'My words, translated from French', fr: 'Extrait de mon retour d’expérience' },
    prev: { en: 'Previous project', fr: 'Projet précédent' },
    next: { en: 'Next project', fr: 'Projet suivant' },
    details: { en: 'About this project', fr: 'À propos de ce projet' },
    figures: { en: 'In figures', fr: 'En chiffres' },
    images: { en: 'Images from the project', fr: 'Images du projet' },
  },
  skills: {
    title: { en: 'What I bring to a tech law team', fr: 'Ce que j’apporte à une équipe de droit du numérique' },
    intro: { en: 'Each skill is tied to the work that shows it.', fr: 'Chaque compétence renvoie au travail qui la démontre.' },
    skill: { en: 'Skill', fr: 'Compétence' },
    where: { en: 'Where it shows', fr: 'Où elle se voit' },
  },
  cv: {
    title: { en: 'CV', fr: 'CV' },
    intro: {
      en: 'Three years of work-study in Paris, in compliance and accounting, before an LLM in Ireland focused on digital regulation.',
      fr: 'Trois ans d’alternance à Paris, en conformité et en comptabilité, avant un LLM en Irlande centré sur la régulation du numérique.',
    },
    download: { en: 'Download my CV (PDF, in English)', fr: 'Télécharger mon CV (PDF, en anglais)' },
    profile: { en: 'Profile', fr: 'Profil' },
    education: { en: 'Education', fr: 'Formation' },
    experience: { en: 'Experience', fr: 'Expérience' },
    competencies: { en: 'Key competencies', fr: 'Compétences clés' },
    activities: { en: 'Activities', fr: 'Activités' },
    modules: { en: 'LLM modules', fr: 'Modules du LLM' },
    path: { en: 'How I got here', fr: 'Mon parcours' },
    interests: { en: 'Interests', fr: 'Centres d’intérêt' },
    seeProjects: { en: 'See the projects from these years', fr: 'Voir les projets de ces années' },
    teaser: { en: 'Education and experience', fr: 'Formation et expérience' },
    teaserLink: { en: 'Full CV', fr: 'CV complet' },
    ielts: { en: 'English level', fr: 'Niveau d’anglais' },
    diplomas: { en: 'Diplomas and certificates', fr: 'Diplômes et certificats' },
    masked: { en: 'Personal details, identification numbers, signatures and some administrative notes are masked. Select a document to see it in full size.', fr: 'Données personnelles, numéros d’identification, signatures et certaines mentions administratives masqués. Choisissez un document pour l’afficher en grand.' },
    fullSize: { en: 'full size', fr: 'en grand' },
  },
  notes: {
    title: { en: 'Notes', fr: 'Veille' },
    intro: {
      en: 'Short notes on tech law and regulation: new texts, judgments and what they change in practice.',
      fr: 'De courtes analyses sur l’actualité du droit du numérique : nouveaux textes, décisions, et ce qu’ils changent en pratique.',
    },
    empty: { en: 'The first notes are on their way.', fr: 'Les premières analyses arrivent bientôt.' },
    back: { en: 'All notes', fr: 'Toute la veille' },
  },
  contact: {
    title: { en: 'Contact', fr: 'Contact' },
    band: { en: 'Available for summer 2027', fr: 'Disponible pour l’été 2027' },
    bandText: {
      en: 'I am applying to tech, data protection and digital regulation teams for a summer 2027 internship, from June. Full essays are available on request.',
      fr: 'Je postule auprès d’équipes en droit du numérique, protection des données et régulation tech pour un stage à partir de juin 2027. Les essais complets sont disponibles sur demande.',
    },
    intro: {
      en: 'For an internship, a question about my work or a full essay, write to me here or by email.',
      fr: 'Pour un stage, une question sur mon travail ou un essai complet, écrivez-moi ici ou par e-mail.',
    },
    name: { en: 'Name', fr: 'Nom' },
    emailField: { en: 'Email', fr: 'E-mail' },
    org: { en: 'Organisation (optional)', fr: 'Organisation (facultatif)' },
    message: { en: 'Message', fr: 'Message' },
    send: { en: 'Send message', fr: 'Envoyer le message' },
    sending: { en: 'Sending…', fr: 'Envoi…' },
    ok: { en: 'Thank you, your message has been sent.', fr: 'Merci, votre message a bien été envoyé.' },
    fail: { en: 'The message could not be sent. Please email me directly at', fr: 'Le message n’a pas pu être envoyé. Écrivez-moi directement à' },
    off: { en: 'The form is not active yet. Please email me directly at', fr: 'Le formulaire n’est pas encore actif. Écrivez-moi directement à' },
    privacy: { en: 'Your details are used only to reply to you. More in the', fr: 'Vos coordonnées servent uniquement à vous répondre. Plus de détails dans les' },
    privacyLink: { en: 'legal notice and privacy page', fr: 'mentions légales' },
    direct: { en: 'Or directly', fr: 'Ou directement' },
  },
  footer: {
    rights: { en: 'Summaries of my own LLM coursework, University College Cork.', fr: 'Synthèses de mes propres travaux de LLM, University College Cork.' },
    legal: { en: 'Legal notice and privacy', fr: 'Mentions légales et confidentialité' },
  },
  notFound: {
    title: { en: 'Page not found', fr: 'Page introuvable' },
    text: { en: 'This page does not exist. Go back to the home page.', fr: 'Cette page n’existe pas. Retour à l’accueil.' },
  },
} as const;
