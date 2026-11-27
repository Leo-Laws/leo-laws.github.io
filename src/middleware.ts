import { defineMiddleware } from 'astro:middleware';

// Typographie française : espace insécable avant « : ; ! ? » » et après « « »,
// pour qu'un deux-points ne se retrouve jamais seul en début de ligne.
// Ne modifie que les espaces du texte des pages /fr/, jamais les mots ni le code.
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const NBSP = ' ';

function frTypo(html: string): string {
  return html
    .split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/i)
    .map((part, i) =>
      i % 2 === 1
        ? part
        : part.replace(/>([^<]+)</g, (_m, text: string) =>
            '>' + text.replace(/ ([:;!?»])/g, NBSP + '$1').replace(/« /g, '«' + NBSP) + '<'),
    )
    .join('');
}

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  if (!ctx.url.pathname.startsWith(BASE + 'fr/')) return res;
  const html = await res.text();
  if (!html.trimStart().toLowerCase().startsWith('<!doctype html')) {
    return new Response(html, { status: res.status, headers: res.headers });
  }
  return new Response(frTypo(html), { status: res.status, headers: res.headers });
});
