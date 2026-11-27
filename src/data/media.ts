import type { ImageMetadata } from 'astro';
import type { T } from '../i18n/ui';
import bokashiPrototype from '../assets/media/bokashi-prototype.jpg';
import bokashi3d from '../assets/media/bokashi-3d.jpg';
import secondSouffle from '../assets/media/second-souffle-montage.jpg';
import diplomaDut from '../assets/media/diploma-dut.jpg';
import diplomaBac from '../assets/media/diploma-bac.jpg';

/* Images reprises de l'ancien portfolio (leocoutif.wixsite.com/my-site-3).
   Pas de capture interne de la SNCF ou de COGEP (données d'employeur et de clients),
   pas de personne tierce reconnaissable. Diplômes : date et lieu de naissance,
   numéros et signatures masqués avant publication. */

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
