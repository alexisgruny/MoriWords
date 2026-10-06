// Page où revenir après connexion (paramètre ?suivant=). Seuls les chemins
// internes sont acceptés : "//site.com" ou "/\site.com" enverraient vers un
// autre domaine (redirection ouverte). Les navigateurs retirent tabulations et
// retours à la ligne d'une URL : "/<tab>/site.com" deviendrait "//site.com",
// donc tout caractère de contrôle ou antislash est refusé.
const FORBIDDEN_CHARACTERS = /[\u0000-\u001f\u007f\\]/;

export function safeRedirectPath(value: string | string[] | undefined): string {
  const path = Array.isArray(value) ? value[0] : value;

  if (!path || !path.startsWith("/") || path.startsWith("//") || FORBIDDEN_CHARACTERS.test(path)) {
    return "/";
  }

  return path;
}
