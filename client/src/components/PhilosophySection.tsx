/**
 * Philosophy — the problem the business owner faces today, and the house answer.
 * Owner direction 18-dic-2026: philosophy first (problem → solution), then the
 * modules with real captures. Differentiation: anyone can manage leads or build
 * a website; here the website connects and comes alive, and the documents are
 * born from the estimate — one single flow.
 */
import { useLang } from "@/lib/i18n";

const COPY = {
  en: {
    badge: "The problem",
    title: { before: "Your business runs on", highlight: "disconnected pieces." },
    pieces: [
      "Leads in one app",
      "A pretty document made somewhere else",
      "Signatures through another system",
      "A website that just sits there",
    ],
    answerTitle: "LeadPrime is one living system.",
    answer:
      "Your website plugs in and feeds your pipeline. Your estimate becomes the contract, the change order and the invoice. Nothing is retyped, nothing gets lost between tools.",
    diffTitle: "Anyone can manage leads. Anyone can build a website.",
    diff:
      "The difference is the connection: here the website comes alive inside the system, and the documents are born from the estimate — not made in another app and sent through an outside signer. One flow, from first click to final payment.",
  },
  es: {
    badge: "El problema",
    title: { before: "Tu negocio corre en", highlight: "piezas desconectadas." },
    pieces: [
      "Los leads en una app",
      "Un documento bonito hecho en otro lado",
      "Las firmas por otro sistema",
      "Un website que solo está ahí, quieto",
    ],
    answerTitle: "LeadPrime es un solo sistema vivo.",
    answer:
      "Tu website se conecta y alimenta tu pipeline. Tu estimado se convierte en el contrato, el change order y el invoice. Nada se vuelve a teclear, nada se pierde entre herramientas.",
    diffTitle: "Gestionar leads lo hace todo mundo. Hacer websites, todo mundo.",
    diff:
      "Lo distinto es la conexión: aquí el website cobra vida dentro del sistema, y los documentos nacen del estimado — no se hacen en otra app para mandarlos por un firmador externo. Un solo flujo, del primer clic al pago final.",
  },
} as const;

export default function PhilosophySection() {
  const lang = useLang();
  const t = COPY[lang];

  return (
    <section id="philosophy" className="py-24 bg-[#050B18] relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[42rem] max-w-full h-96 bg-[#009FFE]/5 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#009FFE]/10 border border-[#009FFE]/30 mb-6">
            <span className="text-sm font-semibold text-[#009FFE]">{t.badge}</span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            {t.title.before}{" "}
            <span className="text-[#009FFE]">{t.title.highlight}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-14">
          {t.pieces.map((piece) => (
            <div
              key={piece}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-white/70 text-base flex items-start gap-3"
            >
              <span className="text-red-400 font-bold leading-none mt-0.5" aria-hidden="true">
                ✕
              </span>
              <span>{piece}</span>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto text-center mb-12">
          <h3
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            {t.answerTitle}
          </h3>
          <p className="text-lg text-white/60" style={{ fontFamily: "'Inter', sans-serif" }}>
            {t.answer}
          </p>
        </div>

        <div className="max-w-4xl mx-auto rounded-3xl border border-[#009FFE]/30 bg-[#009FFE]/[0.06] px-6 py-8 md:px-10 text-center">
          <p
            className="text-xl md:text-2xl font-semibold text-white mb-3"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            {t.diffTitle}
          </p>
          <p className="text-base md:text-lg text-white/65" style={{ fontFamily: "'Inter', sans-serif" }}>
            {t.diff}
          </p>
        </div>
      </div>
    </section>
  );
}
