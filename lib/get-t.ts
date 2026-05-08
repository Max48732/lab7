import { headers as _headers } from "next/headers";
import serverI18n from "./i18n";
import { HEADER_NAME } from "./i18n-config";

export async function getT(
  ns?: string | string[],
  lang?: string | null,
  keyPrefix?: string
) {
  const headersList = await _headers();
  const language = lang || headersList.get(HEADER_NAME);

  if (language && serverI18n.resolvedLanguage !== language) {
    await serverI18n.changeLanguage(language);
  }

  if (ns && !serverI18n.hasLoadedNamespace(ns)) {
    await serverI18n.loadNamespaces(ns);
  }

  return {
    t: serverI18n.getFixedT(
      language ?? serverI18n.resolvedLanguage!,
      ns,
      keyPrefix
    ),
    i18n: serverI18n,
  };
}
