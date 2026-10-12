// Typographie française : l'espace avant « : ; ! ? » et à l'intérieur des
// guillemets devient insécable, sinon le signe peut partir seul à la ligne
// sur un écran étroit. Insécable normale devant « : » et dans les guillemets,
// fine insécable devant « ; ! ? » (usage de l'Imprimerie nationale).
const NBSP = " ";
const NARROW_NBSP = " ";

export function frenchSpacing(text: string): string {
  return text
    .replace(/ +:/g, `${NBSP}:`)
    .replace(/ +([;!?])/g, `${NARROW_NBSP}$1`)
    .replace(/« +/g, `«${NBSP}`)
    .replace(/ +»/g, `${NBSP}»`);
}
