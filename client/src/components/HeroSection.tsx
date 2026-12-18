/**
 * Hero — ARM positioning (Dec 2026, owner's order): canonical headline
 * "LeadPrime is not a CRM. It's an ARM" + EN/ES subhead for the four
 * audiences. Background is pure CSS (Brief C: the CloudFront hero image
 * was removed — better LCP, zero external asset dependencies); the
 * lockup reuses the navbar's logo file, so it adds no request.
 */
import { appLink } from "@/lib/appLinks";
import { useLang } from "@/lib/i18n";

const COPY = {
  en: {
    slogan: "Agent Relationship Management",
    headline: {
      before: "LeadPrime is not a CRM. It's an",
      highlight: "ARM",
      after: "— agents work the relationship; you just close.",
    },
    subhead:
      "AI agents follow up on every lead, book appointments, send estimates and contracts, and keep every relationship moving — while you run the business. For contractors, property managers, real estate investors, and childcare. In English and Spanish.",
    primaryCta: "Start free — $0 Pay-As-You-Go",
    secondaryCta: "See how it works",
    programsLink: "Talked to our team? See the Growth & Legacy programs →",
    stats: [
      { value: "24/7", label: "Agents working your relationships" },
      { value: "$0", label: "To Get Started" },
      { value: "EN·ES", label: "Fully bilingual" },
    ],
  },
  es: {
    slogan: "Agent Relationship Management",
    headline: {
      before: "LeadPrime no es un CRM. Es un",
      highlight: "ARM",
      after: "— los agentes trabajan la relación; tú solo cierras.",
    },
    subhead:
      "Agentes de IA que dan seguimiento a cada lead, agendan citas, mandan estimados y contratos y mantienen cada relación avanzando — mientras tú llevas el negocio. Para contratistas, property management, inversionistas de bienes raíces y childcare. En español e inglés.",
    primaryCta: "Empieza gratis — $0 pago por uso",
    secondaryCta: "Mira cómo funciona",
    programsLink: "¿Hablaste con nuestro equipo? Ver programas Growth y Legacy →",
    stats: [
      { value: "24/7", label: "Agentes trabajando tus relaciones" },
      { value: "$0", label: "Para empezar" },
      { value: "ES·EN", label: "Totalmente bilingüe" },
    ],
  },
} as const;

export default function HeroSection() {
  const t = COPY[useLang()];
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050B18]">
      {/* CSS-only background: brand glows over the dark base */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] max-w-[150vw] h-[600px] rounded-full bg-[#00D4FF]/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] max-w-[100vw] h-[400px] rounded-full bg-[#F59E0B]/5 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-[#050B18]/60" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-24 sm:pt-28 pb-20 text-center">
        {/* Brand lockup — official slogan under the logo. Mobile spacing
            above the programs link is tightened (pt/mb) so at first paint
            the link clears the fixed KEEN chat button floating at the
            bottom-right corner (responsive audit 18-dic-2026, defect D3). */}
        <div className="flex flex-col items-center mb-4 sm:mb-8">
          <img
            src="/logo-full.png"
            alt="LeadPrime"
            className="h-14 md:h-20 w-auto"
            width={240}
            height={80}
          />
          <p
            className="-mt-1 text-base md:text-lg font-semibold tracking-wide text-[#00D4FF]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {t.slogan}
          </p>
        </div>

        <h1
          className="text-4xl md:text-6xl font-black text-white leading-[1.08] mb-4 sm:mb-6 max-w-5xl mx-auto text-balance"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {t.headline.before}{" "}
          <span className="lp-text-gradient-cyan">{t.headline.highlight}</span>{" "}
          {t.headline.after}
        </h1>

        <p
          className="text-base md:text-lg text-white/70 max-w-2xl mx-auto mb-6 sm:mb-10 leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {t.subhead}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4 sm:mb-6">
          <a
            href={appLink("hero", "signup")}
            target="_blank"
            rel="noopener noreferrer"
            className="lp-btn-primary px-8 py-4 rounded-xl text-base font-bold w-full sm:w-auto"
          >
            {t.primaryCta}
          </a>
          <button
            onClick={() => scrollTo("how-it-works")}
            className="px-8 py-4 rounded-xl text-base font-bold w-full sm:w-auto border border-white/20 text-white/80 hover:border-[#00D4FF]/50 hover:text-white transition-colors"
          >
            {t.secondaryCta}
          </button>
        </div>

        {/* Visitors coming from a call with the team go straight to Growth/Legacy */}
        <button
          onClick={() => scrollTo("programas")}
          className="text-sm font-semibold text-[#F59E0B] hover:text-[#FBBF24] underline-offset-4 hover:underline mb-14"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {t.programsLink}
        </button>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {t.stats.map(s => (
            <div key={s.label} className="text-center">
              <p
                className="text-2xl md:text-3xl font-black lp-text-gradient-cyan"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {s.value}
              </p>
              <p className="text-xs text-white/50 mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
