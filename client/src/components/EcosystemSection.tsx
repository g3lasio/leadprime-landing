/**
 * Chyrris Ecosystem — LeadPrime is the core of a family of products by
 * Chyrris Technologies (owner order, Dec 17 2026: ARM positioning launch).
 * Honest claims only: Chyrris Pay is marked "Coming soon" (under
 * construction, per chyrris.com), no invented features, no external links
 * except the Chyrris Technologies site. Drop into
 * client/src/components/ and render in Home.tsx between AIAgentSection
 * and ComparisonSection.
 */
import { useLang } from "@/lib/i18n";

const ICONS = ["🤖", "🎓", "🌳", "✍️", "🏦", "💳"];

const COPY = {
  en: {
    badge: "The Chyrris Ecosystem",
    title: { before: "LeadPrime is the core of", highlight: "a whole ecosystem." },
    intro:
      "One company behind your growth: agents that work your relationships, your license, your contracts, your financing — and your kids' care. Built by Chyrris Technologies for local business owners.",
    soon: "Coming soon",
    footer: "An ecosystem by",
    products: [
      {
        name: "LeadPrime",
        tag: "ARM · The core",
        desc: "Agent Relationship Management: AI agents work every relationship — follow-up, appointments, estimates, contracts, payments. You just close.",
      },
      {
        name: "LicensePrime",
        tag: "Licensing",
        desc: "Contractor license exam prep and license tracking, so your license is always active and up to date.",
      },
      {
        name: "Learning Tree",
        tag: "Childcare",
        desc: "The childcare side of the family: operations and family communication for childcare businesses.",
      },
      {
        name: "LeadSign",
        tag: "Contracts & e-sign",
        desc: "Digital contracts with e-signature, generated and sent from inside LeadPrime — no printer, no office.",
      },
      {
        name: "Owl Funding",
        tag: "Financing",
        desc: "Business financing access for contractors and local businesses, connected to your network membership.",
      },
      {
        name: "Chyrris Pay",
        tag: "Payments",
        desc: "Our own payment platform for local businesses — on its way.",
        soon: true,
      },
    ],
  },
  es: {
    badge: "El ecosistema Chyrris",
    title: { before: "LeadPrime es el núcleo de", highlight: "todo un ecosistema." },
    intro:
      "Una sola compañía detrás de tu crecimiento: agentes que trabajan tus relaciones, tu licencia, tus contratos, tu financiamiento — y el cuidado de tus niños. Hecho por Chyrris Technologies para dueños de negocios locales.",
    soon: "En construcción",
    footer: "Un ecosistema de",
    products: [
      {
        name: "LeadPrime",
        tag: "ARM · El núcleo",
        desc: "Agent Relationship Management: agentes de IA trabajan cada relación — seguimiento, citas, estimados, contratos y cobros. Tú solo cierras.",
      },
      {
        name: "LicensePrime",
        tag: "Licencias",
        desc: "Preparación para tu examen de licencia de contratista y control de tu licencia, para que siempre esté activa y al día.",
      },
      {
        name: "Learning Tree",
        tag: "Childcare",
        desc: "El lado childcare de la familia: operación y comunicación con familias para negocios de cuidado de niños.",
      },
      {
        name: "LeadSign",
        tag: "Contratos y firma electrónica",
        desc: "Contratos digitales con firma electrónica, generados y enviados desde LeadPrime — sin impresora ni oficina.",
      },
      {
        name: "Owl Funding",
        tag: "Financiamiento",
        desc: "Acceso a financiamiento para contratistas y negocios locales, conectado a tu membresía de la red.",
      },
      {
        name: "Chyrris Pay",
        tag: "Pagos",
        desc: "Nuestra propia plataforma de pagos para negocios locales — en camino.",
        soon: true,
      },
    ],
  },
} as const;

export default function EcosystemSection() {
  const t = COPY[useLang()];

  return (
    <section id="ecosystem" className="py-24 bg-[#050B18] relative overflow-hidden">
      <div
        className="absolute top-0 right-1/4 w-96 max-w-full h-96 bg-[#00D4FF]/5 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/30 mb-6">
            <span
              className="text-sm font-semibold text-[#00D4FF]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {t.badge}
            </span>
          </div>
          <h2
            className="text-4xl lg:text-6xl font-black text-white mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {t.title.before}{" "}
            <span className="lp-text-gradient-cyan">{t.title.highlight}</span>
          </h2>
          <p
            className="text-lg text-white/60 max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {t.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {t.products.map((p, i) => (
            <div
              key={p.name}
              className="rounded-2xl border border-white/10 bg-[#0A1628] p-6 text-left"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl" aria-hidden="true">
                  {ICONS[i]}
                </span>
                {"soon" in p && p.soon ? (
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#FBBF24]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {t.soon}
                  </span>
                ) : null}
              </div>
              <h3
                className="text-xl font-black text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {p.name}
              </h3>
              <p
                className="text-xs font-semibold uppercase tracking-wide text-[#00D4FF] mt-1 mb-3"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {p.tag}
              </p>
              <p
                className="text-sm text-white/70 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        <p
          className="text-center text-sm text-white/50 mt-12"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {t.footer}{" "}
          <a
            href="https://chyrris.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#00D4FF] hover:text-white transition-colors"
          >
            Chyrris Technologies
          </a>
        </p>
      </div>
    </section>
  );
}
