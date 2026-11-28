import type { Lang } from '../i18n/ui';

/** Attribut lang à poser sur un passage en anglais : seulement sur les pages françaises. */
export const enOn = (lang: Lang): 'en' | undefined => (lang === 'fr' ? 'en' : undefined);

/** Les noms d'organisation des projets sont en anglais quand ils contiennent « and » ou « then ». */
export const orgLang = (org: string, lang: Lang): 'en' | undefined =>
  lang === 'fr' && /\b(and|then)\b/.test(org) ? 'en' : undefined;
