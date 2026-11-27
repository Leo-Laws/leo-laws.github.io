/** Première phrase d'un texte (sans couper « c. Bellure » ni « art. 17 »). */
export function firstSentence(text: string): string {
  const m = text.match(/^.*?[a-zà-ÿ0-9)»”’]{2}[.!?](?=\s+[A-ZÀ-ÝÉ«“])/);
  return m ? m[0] : text;
}
