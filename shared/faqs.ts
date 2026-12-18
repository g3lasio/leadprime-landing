/**
 * FAQ copy (Brief E4 AEO) in both languages. The visible FAQ section and the
 * FAQPage JSON-LD in the static HTML are both rendered from this list, so
 * Google's "structured answers must be visible on the page" rule holds by
 * construction for /, /es, and any future language.
 */
import type { Lang } from "./pageMeta";

export type Faq = { q: string; a: string; compareLink?: boolean };

export const FAQS: Record<Lang, Faq[]> = {
  en: [
    {
      q: "Is LeadPrime a CRM?",
      a: "No. LeadPrime is an ARM — Agent Relationship Management. A CRM stores your contacts and waits for you to work them. LeadPrime's agents work the relationship for you: they follow up, book appointments, send estimates and contracts, and keep every client moving — you just close.",
    },
    {
      q: "What is an ARM (Agent Relationship Management)?",
      a: "It's the step after the CRM: instead of software that only stores information, an ARM puts AI agents to work on your relationships — answering, following up, scheduling, and keeping every conversation alive in English and Spanish, 24/7. You make the decisions and close; the agents do the chasing.",
    },
    {
      q: "How much does LeadPrime cost? Is there a free plan?",
      a: "Yes. LeadPrime starts at $0 with the Pay-As-You-Go plan — every new account gets $15 in welcome credits, no credit card required, and you only pay for what you use. Paid plans are optional: Pro is $19.90/month and Network Elite is $249/month.",
    },
    {
      q: "What's the difference between the plans and the Growth and Legacy programs?",
      a: "Pay-As-You-Go, Pro, and Network Elite are self-serve software: you set up and run LeadPrime yourself. Growth ($650/month) and Legacy ($1,200/month) are done-with-you programs that include LeadPrime Elite software ($249/month value). In Growth we build the machine and you run it; in Legacy we build it and run it with you. Ad spend is paid directly to Google and Meta, never inside the fee, and results are not guaranteed.",
    },
    {
      q: "Who is LeadPrime for?",
      a: "Contractors, property management companies, real estate investors, and childcare businesses — especially Latino-owned businesses in the U.S. It's fully bilingual (English and Spanish), starts at $0, and the agents work from your phone: estimates, contracts, payments, and follow-up without an office.",
    },
    {
      q: "Does LeadPrime include estimates, invoices, and contracts?",
      a: "Yes — in LeadPrime they're native, not paid add-ons. Build an estimate, turn it into an invoice with one tap, send the contract for e-signature (LeadSign), and take card or ACH payment, all inside the same platform.",
    },
    {
      q: "How is LeadPrime different from Jobber or ServiceTitan?",
      a: "Three honest differences: LeadPrime starts at $0 Pay-As-You-Go while competitors start at a monthly subscription; LeadPrime is built bilingual (English and Spanish) rather than translated; and estimates, invoices, contracts, payments, and the AI agent are all included natively. ServiceTitan targets larger operations; Jobber starts from about $39/month (publicly reported figures, July 2026).",
      compareLink: true,
    },
  ],
  es: [
    {
      q: "¿LeadPrime es un CRM?",
      a: "No. LeadPrime es un ARM — Agent Relationship Management. Un CRM guarda tus contactos y espera a que tú los trabajes. Los agentes de LeadPrime trabajan la relación por ti: dan seguimiento, agendan citas, mandan estimados y contratos y mantienen a cada cliente avanzando — tú solo cierras.",
    },
    {
      q: "¿Qué es un ARM (Agent Relationship Management)?",
      a: "Es el paso que sigue al CRM: en vez de software que solo guarda información, un ARM pone agentes de IA a trabajar tus relaciones — responden, dan seguimiento, agendan y mantienen cada conversación viva en español e inglés, 24/7. Tú decides y cierras; los agentes persiguen.",
    },
    {
      q: "¿Cuánto cuesta LeadPrime? ¿Hay un plan gratis?",
      a: "Sí. LeadPrime empieza en $0 con el plan de pago por uso (Pay-As-You-Go): toda cuenta nueva recibe $15 en créditos de bienvenida, sin tarjeta de crédito, y solo pagas lo que usas. Los planes pagados son opcionales: Pro cuesta $19.90 al mes y Network Elite $249 al mes.",
    },
    {
      q: "¿Cuál es la diferencia entre los planes y los programas Growth y Legacy?",
      a: "Pago por uso, Pro y Network Elite son software de autoservicio: tú configuras y manejas LeadPrime. Growth ($650 al mes) y Legacy ($1,200 al mes) son programas hechos con nosotros que incluyen el software LeadPrime Elite ($249 al mes de valor). En Growth te construimos la máquina y tú la operas; en Legacy te la construimos y la operamos contigo. La pauta se paga directo a Google y Meta, nunca dentro del fee, y no hay garantía de resultados.",
    },
    {
      q: "¿Para quién es LeadPrime?",
      a: "Para contratistas, compañías de property management, inversionistas de bienes raíces y negocios de childcare — en especial negocios latinos en Estados Unidos. Es totalmente bilingüe (español e inglés), empieza en $0 y los agentes trabajan desde tu teléfono: estimados, contratos, cobros y seguimiento sin oficina.",
    },
    {
      q: "¿LeadPrime incluye estimados, facturas y contratos?",
      a: "Sí — en LeadPrime vienen integrados, no son complementos pagados. Haz un estimado, conviértelo en factura con un toque, manda el contrato a firma electrónica (LeadSign) y cobra con tarjeta o ACH, todo dentro de la misma plataforma.",
    },
    {
      q: "¿En qué se diferencia LeadPrime de Jobber o ServiceTitan?",
      a: "Tres diferencias honestas: LeadPrime empieza en $0 con pago por uso, mientras que la competencia empieza con una suscripción mensual; LeadPrime está hecho bilingüe (inglés y español) desde el principio, no traducido después; y estimados, facturas, contratos, pagos y el agente de IA vienen incluidos de forma nativa. ServiceTitan está pensado para operaciones más grandes; Jobber empieza desde unos $39 al mes (cifras reportadas públicamente, julio 2026).",
      compareLink: true,
    },
  ],
};

/** FAQPage structured data mirroring the visible FAQ for `lang`. */
export function faqPageJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: FAQS[lang].map(f => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
