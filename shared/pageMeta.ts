/**
 * Per-route <head> metadata for the bilingual marketing pages — one source of
 * truth for the server (server/_core/landingHtml.ts renders it into the static
 * HTML, so crawlers and Google Ads read the localized title/description
 * without executing JS) and the client (document.title on SPA navigation).
 *
 * Copy is aligned with the hero on purpose: title/description feed the
 * Google Ads landing-page Quality Score.
 */

export type Lang = "en" | "es";

export const SITE_URL = "https://leadprimecrm.chyrris.com";

export type PagePath =
  | "/"
  | "/es"
  | "/programs"
  | "/programas"
  | "/support"
  | "/soporte"
  | "/eventos"
  | "/taller";

export type PageMeta = {
  path: PagePath;
  lang: Lang;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  /**
   * Same page in the other language (hreflang + the EN/ES toggle).
   * Null for Spanish-only pages with no English counterpart (/eventos).
   */
  alternate: PagePath | null;
  /** Home pages render the visible FAQ, so they carry the FAQPage JSON-LD. */
  hasFaq: boolean;
};

export const PAGE_META: Record<PagePath, PageMeta> = {
  "/": {
    path: "/",
    lang: "en",
    title:
      "LeadPrime — Not a CRM. An ARM: agents work the relationship, you just close",
    description:
      "LeadPrime is not a CRM. It's an ARM — Agent Relationship Management. AI agents follow up on every lead, book appointments, and keep every relationship moving while you close. Estimates, contracts, payments, and licenses in one place — for contractors, property managers, real estate investors, and childcare. In English & Spanish.",
    ogImage: "/og-image.png?v=3",
    ogImageAlt:
      "LeadPrime — Not a CRM. An ARM. Agents work the relationship; you just close.",
    alternate: "/es",
    hasFaq: true,
  },
  "/es": {
    path: "/es",
    lang: "es",
    title:
      "LeadPrime — No es un CRM. Es un ARM: los agentes trabajan la relación, tú solo cierras",
    description:
      "LeadPrime no es un CRM. Es un ARM — Agent Relationship Management. Agentes de IA dan seguimiento a cada lead, agendan citas y mantienen cada relación avanzando mientras tú cierras. Estimados, contratos, cobros y licencias en un solo lugar — para contratistas, property management, inversionistas de bienes raíces y childcare. En español e inglés.",
    ogImage: "/og-image-es.png?v=2",
    ogImageAlt:
      "LeadPrime — No es un CRM. Es un ARM. Los agentes trabajan la relación; tú solo cierras.",
    alternate: "/",
    hasFaq: true,
  },
  "/programs": {
    path: "/programs",
    lang: "en",
    title: "Growth & Legacy programs | LeadPrime ARM",
    description:
      "Growth ($650/mo): we build the machine, you run it. Legacy ($1,200/mo): we build it and run it with you. Both include LeadPrime Elite software. Book a free diagnostic.",
    ogImage: "/og-image.png?v=3",
    ogImageAlt:
      "LeadPrime — Not a CRM. An ARM. Agents work the relationship; you just close.",
    alternate: "/programas",
    hasFaq: false,
  },
  "/programas": {
    path: "/programas",
    lang: "es",
    title: "Programas Growth y Legacy | LeadPrime ARM",
    description:
      "Growth ($650/mes): te construimos la máquina y tú la operas. Legacy ($1,200/mes): te la construimos y la operamos contigo. Ambos incluyen LeadPrime Elite. Agenda un diagnóstico gratis.",
    ogImage: "/og-image-es.png?v=2",
    ogImageAlt:
      "LeadPrime — No es un CRM. Es un ARM. Los agentes trabajan la relación; tú solo cierras.",
    alternate: "/programs",
    hasFaq: false,
  },
  "/support": {
    path: "/support",
    lang: "en",
    title: "Support | LeadPrime — Help for the business you run",
    description:
      "LeadPrime is the AI-powered ARM that brings leads, messages, estimates, contracts, and payments into one place. Get help with your account, billing, privacy, and sign-in — in English and Spanish.",
    ogImage: "/og-image.png?v=3",
    ogImageAlt:
      "LeadPrime — Not a CRM. An ARM. Agents work the relationship; you just close.",
    alternate: "/soporte",
    hasFaq: false,
  },
  "/soporte": {
    path: "/soporte",
    lang: "es",
    title: "Soporte | LeadPrime — Ayuda para el negocio que manejas",
    description:
      "LeadPrime es el ARM impulsado por IA que reúne prospectos, mensajes, estimados, contratos y pagos en un solo lugar. Recibe ayuda con tu cuenta, cobros, privacidad e inicio de sesión — en español e inglés.",
    ogImage: "/og-image-es.png?v=2",
    ogImageAlt:
      "LeadPrime — No es un CRM. Es un ARM. Los agentes trabajan la relación; tú solo cierras.",
    alternate: "/support",
    hasFaq: false,
  },
  "/eventos": {
    path: "/eventos",
    lang: "es",
    title: "Eventos | LeadPrime — Comunidad de contratistas inversionistas",
    description:
      "Eventos y desayunos privados de Legacy Prime para contratistas inversionistas: elige tu ciudad, aparta tu asiento y revisa el historial de la comunidad. Página en español.",
    ogImage: "/og-image-es.png?v=2",
    ogImageAlt:
      "LeadPrime — No es un CRM. Es un ARM. Los agentes trabajan la relación; tú solo cierras.",
    alternate: null,
    hasFaq: false,
  },
  "/taller": {
    path: "/taller",
    lang: "es",
    title: "Taller gratis por Zoom | LeadPrime",
    description:
      "Taller gratis por Zoom, en español, para contratistas: qué te van a pedir, cómo dejar tu contrato en regla y cómo cobrar el depósito con tarjeta antes de empezar. Próxima fecha por anunciar.",
    ogImage: "/og-image-es.png?v=2",
    ogImageAlt:
      "LeadPrime — No es un CRM. Es un ARM. Los agentes trabajan la relación; tú solo cierras.",
    alternate: null,
    hasFaq: false,
  },
};

/** Home page for each language (nav anchors like `#pricing` live there). */
export const HOME_PATH: Record<Lang, PagePath> = { en: "/", es: "/es" };

/** Standalone programs page for each language. */
export const PROGRAMS_PATH: Record<Lang, PagePath> = {
  en: "/programs",
  es: "/programas",
};

/** Resolves a request/location path ("/ES/", "/programas") to its page. */
export function pageMetaFor(pathname: string): PageMeta | undefined {
  const normalized = (pathname.replace(/\/+$/, "") || "/").toLowerCase();
  return PAGE_META[normalized as PagePath];
}
