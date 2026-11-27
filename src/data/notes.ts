import type { Lang } from '../i18n/ui';

// Chaque article de veille est un fichier Markdown dans src/content/notes/en ou src/content/notes/fr.
// Voir docs/modele-article.md pour le modèle.
export interface Note {
  slug: string;
  lang: Lang;
  title: string;
  date: string;
  summary: string;
  Content: any;
}

const files = {
  en: import.meta.glob('../content/notes/en/*.md', { eager: true }),
  fr: import.meta.glob('../content/notes/fr/*.md', { eager: true }),
};

export function getNotes(lang: Lang): Note[] {
  return Object.entries(files[lang])
    .map(([file, mod]: [string, any]) => ({
      slug: file.split('/').pop()!.replace(/\.md$/, ''),
      lang,
      title: mod.frontmatter.title,
      // Le YAML lit « 2027-01-15 » comme une date complète : on la ramène au format AAAA-MM-JJ.
      date: new Date(mod.frontmatter.date).toISOString().slice(0, 10),
      summary: mod.frontmatter.summary ?? '',
      draft: mod.frontmatter.draft === true,
      Content: mod.Content,
    }))
    .filter((n) => !n.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function formatDate(d: string, lang: Lang): string {
  const date = new Date(d + 'T12:00:00');
  return date.toLocaleDateString(lang === 'en' ? 'en-IE' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}
