import type { ImageMetadata } from 'astro';
import type { T } from '../i18n/ui';
import bokashiPrototype from '../assets/media/bokashi-prototype.jpg';
import bokashi3d from '../assets/media/bokashi-3d.jpg';
import secondSouffle from '../assets/media/second-souffle-montage.jpg';
import diplomaDut from '../assets/media/diploma-dut.jpg';
import diplomaBac from '../assets/media/diploma-bac.jpg';
import diplomaBut from '../assets/media/diploma-but.jpg';
import diplomaIelts from '../assets/media/diploma-ielts.jpg';
import certColumbia from '../assets/media/certificate-columbia.jpg';
import bokashiPoster from '../assets/media/bokashi-poster.jpg';
import bokashiShop from '../assets/media/bokashi-shop.jpg';
import bokashiLogistics from '../assets/media/bokashi-logistics.jpg';
import bokashiSurvey from '../assets/media/bokashi-survey.jpg';
import emeisIndicators from '../assets/media/emeis-indicators.jpg';
import emeisOutline from '../assets/media/emeis-outline.jpg';
import hrSurvey from '../assets/media/hr-survey.jpg';
import hrOnboarding from '../assets/media/hr-onboarding.jpg';
import asphalteCompetitors from '../assets/media/asphalte-competitors.jpg';
import asphaltePerception from '../assets/media/asphalte-perception.jpg';
import maiaBudget from '../assets/media/maia-budget.jpg';
import maiaSwot from '../assets/media/maia-swot.jpg';
import csrCover from '../assets/media/csr-cover.jpg';
import csrStorytelling from '../assets/media/csr-storytelling.jpg';
import arvalDiagram from '../assets/media/arval-diagram.jpg';
import ssQuestionnaire from '../assets/media/second-souffle-questionnaire.jpg';
import ssRole from '../assets/media/second-souffle-role.jpg';

/* Images reprises de l'ancien portfolio (leocoutif.wixsite.com/my-site-3), en pleine résolution.
   Seulement des travaux d'études de Leo (affiches, maquettes, diapositives). Écartés : les captures
   internes de la SNCF ou de COGEP (données d'employeur et de clients), les documents qui nomment ou
   évaluent des personnes réelles, les visuels qui ne sont pas de Leo, et toute personne tierce reconnaissable. Diplômes et certificats (ancien site, puis envoyés
   par Leo) : date et lieu de naissance, numéros d'identification et de diplôme, QR code
   et signatures masqués avant publication, ainsi que, à la demande de Leo, les mentions
   « One Skill Retake » du relevé IELTS ; seules les versions masquées sont ici. */

export interface Media { src: ImageMetadata; alt: T; caption: T }

export const projectMedia: Record<string, Media[]> = {
  'french-bokashi': [
    {
      src: bokashiPrototype,
      alt: { en: 'Wooden box-shaped composter prototype with a lid, photographed outdoors', fr: 'Prototype de composteur en bois, en forme de caisse avec couvercle, photographié en extérieur' },
      caption: { en: 'Prototype of the composter', fr: 'Prototype du composteur' },
    },
    {
      src: bokashi3d,
      alt: { en: '3D model of a cylindrical version of the composter', fr: 'Modélisation 3D d’une version cylindrique du composteur' },
      caption: { en: '3D model of a cylindrical version', fr: 'Modélisation 3D d’une version cylindrique' },
    },    {
      src: bokashiShop,
      alt: { en: 'Product page of the French Bokashi online shop, showing a cylindrical wooden composter and a pre-order button', fr: 'Page produit de la boutique en ligne French Bokashi, avec un composteur cylindrique en bois et un bouton de précommande' },
      caption: { en: 'Product page of the online shop (Shopify)', fr: 'Page produit de la boutique en ligne (Shopify)' },
    },
    {
      src: bokashiPoster,
      alt: { en: 'French Bokashi flyer: the wooden composter with food scraps, the slogan “Rejoignez l’aventure !” and the three steps to use it', fr: 'Affiche French Bokashi : le composteur en bois avec des épluchures, le slogan « Rejoignez l’aventure ! » et les trois étapes d’utilisation' },
      caption: { en: 'Launch flyer', fr: 'Affiche de lancement' },
    },
    {
      src: bokashiSurvey,
      alt: { en: 'Slide on the survey method, with a pie chart of the types of composter respondents prefer', fr: 'Diapositive sur la méthode d’enquête, avec un camembert des types de composteur préférés' },
      caption: { en: 'Market study slide', fr: 'Diapositive de l’étude de marché' },
    },
    {
      src: bokashiLogistics,
      alt: { en: 'Slide “Aspect logistique”: a map of the supply chain between China, France, Portugal and the ESAT, in four steps', fr: 'Diapositive « Aspect logistique » : carte de la chaîne d’approvisionnement entre la Chine, la France, le Portugal et l’ESAT, en quatre étapes' },
      caption: { en: 'Supply chain slide', fr: 'Diapositive sur la chaîne d’approvisionnement' },
    },
  ],
  'emeis-crisis-communication': [
    {
      src: emeisOutline,
      alt: { en: 'Outline of the communication plan, in seven parts', fr: 'Sommaire du plan de communication, en sept parties' },
      caption: { en: 'Outline of the plan', fr: 'Sommaire du plan' },
    },
    {
      src: emeisIndicators,
      alt: { en: 'Slide “Évaluation & indicateurs de performance” presenting four targets of the campaign', fr: 'Diapositive « Évaluation & indicateurs de performance » présentant quatre objectifs de la campagne' },
      caption: { en: 'Performance indicators of the campaign', fr: 'Indicateurs de performance de la campagne' },
    },
  ],
  'hr-projects': [
    {
      src: hrOnboarding,
      alt: { en: 'Slide “Période d’intégration” on training, team meetings and an online resource platform for new employees', fr: 'Diapositive « Période d’intégration » : formation, réunions d’équipe et plateforme de ressources en ligne pour les nouveaux salariés' },
      caption: { en: 'Onboarding period', fr: 'Période d’intégration' },
    },
    {
      src: hrSurvey,
      alt: { en: 'Slide “Analyse des réponses des salariés” listing training needs in hotels and restaurants, as percentages', fr: 'Diapositive « Analyse des réponses des salariés » : besoins de formation en hôtellerie et en restauration, en pourcentages' },
      caption: { en: 'Analysis of employee responses', fr: 'Analyse des réponses des salariés' },
    },
  ],
  'asphalte-brand-study': [
    {
      src: asphalteCompetitors,
      alt: { en: 'Survey slide “Marques concurrentes”: a pie chart of the clothing brands that inspire respondents most', fr: 'Diapositive de sondage « Marques concurrentes » : camembert des marques de vêtements qui inspirent le plus les répondants' },
      caption: { en: 'Survey: competing brands', fr: 'Sondage : marques concurrentes' },
    },
    {
      src: asphaltePerception,
      alt: { en: 'Survey slide on the words that best describe the brand Asphalte, with two pie charts and three key findings', fr: 'Diapositive de sondage sur les mots qui décrivent le mieux la marque Asphalte, avec deux camemberts et trois enseignements' },
      caption: { en: 'Survey: brand perception', fr: 'Sondage : perception de la marque' },
    },
  ],
  'maia-village-erp': [
    {
      src: maiaBudget,
      alt: { en: 'Slide “Budget et répartition”: a table of the €5,000 budget by item and a pie chart of its breakdown', fr: 'Diapositive « Budget et répartition » : tableau du budget de 5 000 € par poste et camembert de sa répartition' },
      caption: { en: 'Budget of the communication plan', fr: 'Budget du plan de communication' },
    },
    {
      src: maiaSwot,
      alt: { en: 'Table of weaknesses, strengths and opportunities by area of the business', fr: 'Tableau des points faibles, points forts et opportunités par domaine de l’entreprise' },
      caption: { en: 'Internal analysis', fr: 'Analyse interne' },
    },
  ],
  'csr-societe-a-mission': [
    {
      src: csrCover,
      alt: { en: 'Cover of the reflective analysis of McDonald’s CSR communication, by Léo Coutif', fr: 'Couverture de l’analyse réflexive de la communication RSE de McDonald’s, par Léo Coutif' },
      caption: { en: 'Cover of the analysis', fr: 'Couverture de l’analyse' },
    },
    {
      src: csrStorytelling,
      alt: { en: 'Slide “Un storytelling réactif et ancré dans le local” on McDonald’s communication, with a diagram crossing inspiring, reactive and local', fr: 'Diapositive « Un storytelling réactif et ancré dans le local » sur la communication de McDonald’s, avec un schéma croisant inspirant, réactif et local' },
      caption: { en: 'Extract: storytelling rooted in local life', fr: 'Extrait : un storytelling ancré dans le local' },
    },
  ],
  'digital-transformation': [
    {
      src: arvalDiagram,
      alt: { en: 'Diagram of the initial context and stakes of ARVAL’s digital transformation, in four ideas', fr: 'Schéma du contexte et des enjeux initiaux de la transformation numérique chez ARVAL, en quatre idées' },
      caption: { en: 'ARVAL case study', fr: 'Étude de cas ARVAL' },
    },
  ],
  'second-souffle': [
    {
      src: secondSouffle,
      alt: { en: 'Video editing software showing the documentary’s timeline and interview footage', fr: 'Logiciel de montage montrant la timeline du documentaire et les images d’entretien' },
      caption: { en: 'Editing the documentary', fr: 'Montage du documentaire' },
    },    {
      src: ssRole,
      alt: { en: 'Job sheet “Responsable fonctionnel et soutien” describing my role on the shoot: equipment, logistics, technical support and budget', fr: 'Fiche de poste « Responsable fonctionnel et soutien » décrivant mon rôle sur le tournage : matériel, logistique, assistance technique et budget' },
      caption: { en: 'My role on the shoot', fr: 'Mon rôle sur le tournage' },
    },
    {
      src: ssQuestionnaire,
      alt: { en: 'Interview questionnaire of the documentary, with ten questions on changing careers', fr: 'Questionnaire d’entretien du documentaire, avec dix questions sur la reconversion' },
      caption: { en: 'Interview questionnaire', fr: 'Questionnaire d’entretien' },
    },
  ],
};

export const diplomas: Media[] = [
  {
    src: diplomaBut,
    alt: { en: 'Scan of the Bachelor of Technology (BUT) diploma awarded by Université Paris Cité, with personal details masked', fr: 'Diplôme de licence professionnelle « Bachelor universitaire de technologie » délivré par l’Université Paris Cité, données personnelles masquées' },
    caption: {
      en: 'Bachelor of Technology (BUT) in Business and Administration Management, mention Assez Bien, grade de licence, Université Paris Cité, academic year 2024 – 2025',
      fr: 'Licence professionnelle « Bachelor universitaire de technologie », Gestion des entreprises et des administrations, mention Assez Bien, grade de licence, Université Paris Cité, année 2024 – 2025',
    },
  },
  {
    src: diplomaIelts,
    alt: { en: 'IELTS Academic Test Report Form showing the band scores, with identification numbers, date of birth and administrative notes masked', fr: 'Relevé de résultats IELTS Academic avec les scores, numéros d’identification, date de naissance et mentions administratives masqués' },
    caption: {
      en: 'IELTS Academic Test Report Form: overall band 6.5 (CEFR B2), test of March 2026',
      fr: 'Relevé de résultats IELTS Academic : score global 6.5 (niveau B2), test de mars 2026',
    },
  },
  {
    src: certColumbia,
    alt: { en: 'Columbia+ certificate of completion for the course Learning AI Through Visualization, with signature and verification code masked', fr: 'Certificat Columbia+ du cours Learning AI Through Visualization, signature et code de vérification masqués' },
    caption: {
      en: 'Columbia+ certificate, Learning AI Through Visualization, online non-credit course, completed on 4 August 2025',
      fr: 'Certificat Columbia+, Learning AI Through Visualization, cours en ligne sans crédits, terminé le 4 août 2025',
    },
  },
  {
    src: diplomaDut,
    alt: { en: 'Scan of the Diplôme universitaire de technologie awarded by Université Paris Cité, with personal details masked', fr: 'Diplôme universitaire de technologie délivré par l’Université Paris Cité, données personnelles masquées' },
    caption: {
      en: 'Diplôme universitaire de technologie (DUT), Business and Administration Management, Université Paris Cité, academic year 2023 – 2024',
      fr: 'Diplôme universitaire de technologie (DUT), Gestion des entreprises et des administrations, Université Paris Cité, année 2023 – 2024',
    },
  },
  {
    src: diplomaBac,
    alt: { en: 'Scan of the Baccalauréat technologique diploma, Académie de Versailles, with personal details masked', fr: 'Diplôme du baccalauréat technologique, Académie de Versailles, données personnelles masquées' },
    caption: {
      en: 'Baccalauréat technologique STI2D (Innovation technologique et éco-conception), mention Assez Bien, 2022 session',
      fr: 'Baccalauréat technologique STI2D (Innovation technologique et éco-conception), mention Assez Bien, session 2022',
    },
  },
];
