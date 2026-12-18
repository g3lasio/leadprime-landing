/**
 * Real flows — module by module, problem first, with REAL captures from the
 * live app (owner direction 18-dic-2026: no mockups, direct captures).
 * Every screenshot was taken in the production app with demo/test data only.
 * Review Pilot is intentionally absent: the module exists but could not be
 * verified working in the reference account, so it is not shown here.
 */
import { useLang } from "@/lib/i18n";

type Module = {
  img: string[];
  steps?: { en: string[]; es: string[] };
};

const MODULES: Module[] = [
  { img: ["/images/real/est-paso1.webp", "/images/real/est-paso2.webp", "/images/real/est-paso3.webp"], steps: { en: ["Describe the job", "Client & price", "Review & send"], es: ["Describe el trabajo", "Cliente y precio", "Revisa y envía"] } },
  { img: ["/images/real/contrato.webp"] },
  { img: ["/images/real/changeorder.webp"] },
  { img: ["/images/real/invoice.webp", "/images/real/invoice-detalle.webp"] },
  { img: ["/images/real/financiamiento.webp"] },
  { img: ["/images/real/leadsign.webp"] },
  { img: ["/images/real/agente.webp"] },
  { img: ["/images/real/passport.webp"] },
];

const COPY = {
  en: {
    badge: "See it working",
    title: { before: "Real screens.", highlight: "Real flows." },
    note: "Captured live in the app — demo data only, no mockups.",
    items: [
      {
        problem: "Estimates take hours — or live in a notebook.",
        solution:
          "Describe the job and the builder prices it for you: line items, your margin, and the market price side by side before you send.",
        alt: "Estimate builder in LeadPrime: describe the job, set client and price, review margin against the market and send",
      },
      {
        problem: "You won the job. Now retype everything into a contract.",
        solution:
          "One click: the client, the scope and the total flow from the approved estimate straight into the contract.",
        alt: "Contract builder starting from an approved estimate, pre-filling client, scope and total",
      },
      {
        problem: "Mid-job, the client asks for more — and it never gets written down.",
        solution:
          "Open a change order on the original contract: what changed, the added cost, the new project total. In writing, before you do it.",
        alt: "Change order form on an existing contract with additional cost and new project total",
      },
      {
        problem: "Chasing payments with screenshots and text messages.",
        solution:
          "One tap turns the estimate into an invoice — created from the estimate itself, with its own payment link and a collect button.",
        alt: "Invoice created from an estimate in one tap, and the invoice with its payment link and balance due",
      },
      {
        problem: "\u201CToo expensive\u201D kills good jobs at the kitchen table.",
        solution:
          "Every estimate carries its own financing link. Your client checks options with no impact to their credit — right from the estimate you sent.",
        alt: "Client view of an estimate with the financing options block included",
      },
      {
        problem: "Print it, sign it, scan it, chase it.",
        solution:
          "Place the signature and date fields with a click and send. Your client signs from their phone — no printer, no other app.",
        alt: "LeadSign field placement: signature and date fields placed on the document with one click",
      },
      {
        problem: "Leads go cold while you're up on a ladder.",
        solution:
          "Your AI agent answers, explains and keeps the conversation moving — under the rules and the autonomy level you set. This is KEEN, live on this very page.",
        alt: "KEEN, the LeadPrime AI agent, answering a contractor's question live in the website chat",
      },
      {
        problem: "Licenses, insurance and papers — scattered everywhere.",
        solution:
          "Business Passport keeps one map of your business: what's confirmed, what's missing, what needs attention — ready when a client, a bank or the state asks.",
        alt: "Business Passport: the business map with confirmed identity, operation and people routes",
      },
    ],
  },
  es: {
    badge: "Míralo trabajando",
    title: { before: "Pantallas reales.", highlight: "Flujos reales." },
    note: "Capturado en vivo en la app — solo datos de prueba, nada de maquetas.",
    items: [
      {
        problem: "Los estimados te toman horas — o viven en una libreta.",
        solution:
          "Describe el trabajo y el builder lo cotiza por ti: partidas, tu margen y el precio de mercado lado a lado antes de enviar.",
        alt: "Estimate builder de LeadPrime: describe el trabajo, define cliente y precio, revisa el margen contra el mercado y envía",
      },
      {
        problem: "Ganaste el trabajo. Ahora vuelve a teclear todo en un contrato.",
        solution:
          "Un clic: el cliente, el alcance y el total pasan del estimado aprobado directo al contrato.",
        alt: "Contract builder desde un estimado aprobado, con cliente, alcance y total precargados",
      },
      {
        problem: "A mitad del trabajo el cliente pide más — y nunca queda por escrito.",
        solution:
          "Abre un change order sobre el contrato original: qué cambió, el costo adicional y el nuevo total del proyecto. Por escrito, antes de hacerlo.",
        alt: "Formulario de change order sobre un contrato existente, con costo adicional y nuevo total del proyecto",
      },
      {
        problem: "Cobrar a punta de capturas y mensajes de texto.",
        solution:
          "Un toque convierte el estimado en invoice — creado desde el propio estimado, con su link de pago y botón de cobro.",
        alt: "Invoice creado desde un estimado con un toque, y el invoice con su link de pago y saldo",
      },
      {
        problem: "El \u201Cestá muy caro\u201D mata trabajos buenos en la mesa del cliente.",
        solution:
          "Cada estimado lleva su propio link de financiamiento. Tu cliente revisa opciones sin impacto a su crédito — desde el mismo estimado que le mandaste.",
        alt: "Vista del cliente de un estimado con el bloque de opciones de financiamiento incluido",
      },
      {
        problem: "Imprímelo, fírmalo, escanéalo, persíguelo.",
        solution:
          "Coloca los campos de firma y fecha con un clic y envía. Tu cliente firma desde su teléfono — sin impresora y sin otra app.",
        alt: "LeadSign: campos de firma y fecha colocados sobre el documento con un clic",
      },
      {
        problem: "Los leads se enfrían mientras tú estás en la obra.",
        solution:
          "Tu agente de IA contesta, explica y mantiene la conversación avanzando — bajo las reglas y el nivel de autonomía que tú defines. Este es KEEN, en vivo en esta misma página.",
        alt: "KEEN, el agente de IA de LeadPrime, respondiendo en vivo la pregunta de un contratista en el chat del website",
      },
      {
        problem: "Licencias, seguros y papeles — regados por todos lados.",
        solution:
          "Business Passport guarda un solo mapa de tu negocio: qué está confirmado, qué falta y qué necesita atención — listo cuando un cliente, un banco o el estado lo pide.",
        alt: "Business Passport: el mapa del negocio con las rutas de identidad, operación y personas confirmadas",
      },
    ],
  },
} as const;

function Shot({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`rounded-2xl border border-white/10 shadow-2xl shadow-black/50 w-full h-auto ${className ?? ""}`}
    />
  );
}

export default function RealFlowsSection() {
  const lang = useLang();
  const t = COPY[lang];

  return (
    <section id="real-flows" className="py-24 bg-[#050B18] relative overflow-hidden">
      <div
        className="absolute bottom-0 right-0 w-96 max-w-full h-96 bg-[#009FFE]/5 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#009FFE]/10 border border-[#009FFE]/30 mb-6">
            <span className="text-sm font-semibold text-[#009FFE]">{t.badge}</span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            {t.title.before} <span className="text-[#009FFE]">{t.title.highlight}</span>
          </h2>
          <p className="text-lg text-white/60" style={{ fontFamily: "'Inter', sans-serif" }}>
            {t.note}
          </p>
        </div>

        <div className="space-y-24 max-w-6xl mx-auto">
          {t.items.map((item, i) => {
            const mod = MODULES[i];
            const flipped = i % 2 === 1;
            return (
              <article
                key={item.problem}
                className={`grid grid-cols-1 ${mod.img.length > 1 && !mod.steps ? "lg:grid-cols-1" : "lg:grid-cols-5"} gap-8 items-center`}
              >
                <div className={`${mod.img.length > 1 && !mod.steps ? "" : "lg:col-span-2"} ${flipped && !(mod.img.length > 1 && !mod.steps) ? "lg:order-2" : ""}`}>
                  <h3
                    className="text-2xl md:text-3xl font-bold text-white mb-3"
                    style={{ fontFamily: "'Sora', sans-serif" }}
                  >
                    {item.problem}
                  </h3>
                  <p className="text-lg text-white/60" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {item.solution}
                  </p>
                </div>
                <div className={`${mod.img.length > 1 && !mod.steps ? "" : "lg:col-span-3"} ${flipped && !(mod.img.length > 1 && !mod.steps) ? "lg:order-1" : ""}`}>
                  {mod.steps ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {mod.img.map((src, j) => (
                        <figure key={src}>
                          <Shot src={src} alt={item.alt} />
                          <figcaption className="mt-2 text-sm font-semibold text-[#009FFE]">
                            {j + 1}. {mod.steps![lang][j]}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : mod.img.length > 1 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {mod.img.map((src) => (
                        <Shot key={src} src={src} alt={item.alt} />
                      ))}
                    </div>
                  ) : (
                    <Shot
                      src={mod.img[0]}
                      alt={item.alt}
                      className={mod.img[0].includes("agente") ? "max-w-sm mx-auto" : undefined}
                    />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
