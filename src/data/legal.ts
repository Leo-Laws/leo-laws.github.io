import type { T } from '../i18n/ui';

/* Mentions légales et confidentialité.
   Dans les paragraphes : {email} devient le lien vers l'adresse e-mail, et [en:…] marque un passage
   en anglais sur la page française (attribut lang). À relire et ajuster par Leo, qui en est responsable. */

export const legalTitle: T = { en: 'Legal notice and privacy', fr: 'Mentions légales et confidentialité' };
export const legalIntro: T = {
  en: 'Who publishes this site, who hosts it, and what happens to your data when you visit it or write to me.',
  fr: 'Qui publie ce site, qui l’héberge, et ce que deviennent vos données lorsque vous le consultez ou m’écrivez.',
};
export const legalUpdated: T = { en: 'Last updated: November 2026.', fr: 'Dernière mise à jour : novembre 2026.' };

export const legalSections: { id: string; h: T; p: T[] }[] = [
  {
    id: 'publisher',
    h: { en: 'Publisher', fr: 'Éditeur' },
    p: [{
      en: 'This site is the personal portfolio of Leo Coutif, who is responsible for its content. Contact: {email}.',
      fr: 'Ce site est le portfolio personnel de Leo Coutif, directeur de la publication. Contact : {email}.',
    }],
  },
  {
    id: 'hosting',
    h: { en: 'Hosting', fr: 'Hébergement' },
    p: [{
      en: 'GitHub Pages, a service of GitHub, Inc., 88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States.',
      fr: 'GitHub Pages, service de GitHub, Inc., 88 Colin P Kelly Jr Street, San Francisco, CA 94107, États-Unis.',
    }],
  },
  {
    id: 'cookies',
    h: { en: 'No cookies, no tracking', fr: 'Ni cookies ni traceurs' },
    p: [
      {
        en: 'This site sets no cookies and uses no analytics or advertising tools. Fonts and images are served by the site itself, so browsing it sends no request to Google Fonts or any other third party.',
        fr: 'Ce site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience ou de publicité. Les polices et les images sont servies par le site lui-même : le consulter n’envoie aucune requête à Google Fonts ni à un autre tiers.',
      },
      {
        en: 'As host, GitHub records the IP address of visitors for security purposes, as it does for every GitHub Pages site.',
        fr: 'En tant qu’hébergeur, GitHub enregistre l’adresse IP des visiteurs à des fins de sécurité, comme pour tout site GitHub Pages.',
      },
    ],
  },
  {
    id: 'messages',
    h: { en: 'Messages you send me', fr: 'Vos messages' },
    p: [
      {
        en: 'If you write to me by email or through the contact form, I use your name, email address, organisation and message only to read and answer you. The legal basis is my legitimate interest in replying to you (Article 6(1)(f) GDPR). Nothing is used for marketing or passed on to anyone else.',
        fr: 'Si vous m’écrivez par e-mail ou par le formulaire de contact, j’utilise votre nom, votre adresse e-mail, votre organisation et votre message uniquement pour vous lire et vous répondre. La base légale est mon intérêt légitime à vous répondre (article 6, paragraphe 1, point f, du RGPD). Rien n’est utilisé à des fins commerciales ni transmis à qui que ce soit.',
      },
      {
        en: 'Messages sent through the form are forwarded to my mailbox by Formspree, Inc., which acts as my processor. Formspree and GitHub are based in the United States, so this data may be processed outside the European Union.',
        fr: 'Les messages envoyés par le formulaire me sont transmis par Formspree, Inc., qui agit comme sous-traitant. Formspree et GitHub sont établis aux États-Unis : ces données peuvent donc être traitées hors de l’Union européenne.',
      },
      {
        en: 'I keep messages only as long as needed to follow up on them.',
        fr: 'Je ne conserve les messages que le temps nécessaire pour y donner suite.',
      },
    ],
  },
  {
    id: 'rights',
    h: { en: 'Your rights', fr: 'Vos droits' },
    p: [{
      en: 'You can ask me to access, correct or delete your data, to restrict its processing or to object to it, by writing to {email}. You can also lodge a complaint with a data protection authority, such as the Data Protection Commission in Ireland or the CNIL in France.',
      fr: 'Vous pouvez me demander d’accéder à vos données, de les rectifier ou de les effacer, d’en limiter le traitement ou de vous y opposer, en écrivant à {email}. Vous pouvez aussi saisir une autorité de protection des données, comme la [en:Data Protection Commission] en Irlande ou la CNIL en France.',
    }],
  },
  {
    id: 'content',
    h: { en: 'Content', fr: 'Contenus' },
    p: [{
      en: 'Texts and images © Leo Coutif, unless stated otherwise. The essay pages summarise my own LLM coursework at University College Cork; full texts are available on request. Diplomas and certificates are reproduced with personal details masked; the logos they carry belong to their owners.',
      fr: 'Textes et images © Leo Coutif, sauf mention contraire. Les pages d’essais résument mes propres travaux de LLM à [en:University College Cork] ; les textes complets sont disponibles sur demande. Les diplômes et certificats sont reproduits avec les données personnelles masquées ; les logos qui y figurent appartiennent à leurs titulaires.',
    }],
  },
];
