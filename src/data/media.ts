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

/* Images reprises de l'ancien portfolio (leocoutif.wixsite.com/my-site-3).
   Pas de capture interne de la SNCF ou de COGEP (données d'employeur et de clients),
   pas de personne tierce reconnaissable. Diplômes et certificats (ancien site, puis envoyés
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
    },
  ],
  'second-souffle': [
    {
      src: secondSouffle,
      alt: { en: 'Video editing software showing the documentary’s timeline and interview footage', fr: 'Logiciel de montage montrant la timeline du documentaire et les images d’entretien' },
      caption: { en: 'Editing the documentary', fr: 'Montage du documentaire' },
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
