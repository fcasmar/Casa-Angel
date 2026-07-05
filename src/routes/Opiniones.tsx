import { motion, useReducedMotion } from "framer-motion";
import { Seo } from "../components/Seo";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { CtaButton } from "../components/CtaButton";
import { site } from "../lib/site";

const categories: [string, number][] = [
  ["Limpieza", 9.9],
  ["Instalaciones y servicios", 9.9],
  ["Confort", 9.9],
  ["Personal", 9.8],
  ["Ubicación", 9.7],
  ["Relación calidad-precio", 9.5],
];

const quotes: { text: string; author: string }[] = [
  {
    text: "Todo nuevo, muy limpio y Herminia un encanto y muy detallista. Me encantó, repetiremos sin duda.",
    author: "Luis",
  },
  {
    text: "La casa preciosa y nueva. Herminia, una mujer encantadora y atenta en todo momento.",
    author: "Justo",
  },
  {
    text: "Todo perfecto, muy limpio, muy bien equipado, fácil acceso y buena ubicación.",
    author: "Jose",
  },
  {
    text: "Los dueños son excepcionales y los electrodomésticos de la casa también. Las camas, muy cómodas.",
    author: "Rejano",
  },
  {
    text: "Estaba muy limpio, vajilla y cristalería nuevas y buena calefacción.",
    author: "Maria",
  },
  {
    text: "Todo perfecto, muy amplio y limpio, no faltaba un detalle. Herminia muy atenta y súper agradable; sin duda, para repetir.",
    author: "Jose",
  },
  {
    text: "¡Excelente! Totalmente recomendada. La casa está muy bien equipada y muy limpio todo. El trato, maravilloso. Gracias.",
    author: "Paz",
  },
  {
    text: "Estaba impecable y tenía de todo. La anfitriona fue muy amable, nos dio buenos consejos para visitar la zona y nos dejó unos detallitos para degustar.",
    author: "María",
  },
  {
    text: "La atención de Herminia y la limpieza, espectacular.",
    author: "Alicia",
  },
  {
    text: "Muy cómoda y bien equipada. Bajando a la plaza se pasa por unos callejones y rincones muy bonitos. Hay parking al lado.",
    author: "Javier",
  },
];

function ScoreBar({ label, score, delay }: { label: string; score: number; delay: number }) {
  const reduce = useReducedMotion();
  const pct = `${score * 10}%`;
  return (
    <div className="border-b border-line py-4">
      <div className="flex items-baseline justify-between gap-6">
        <span className="text-lg">{label}</span>
        <span className="font-display text-2xl">{score.toFixed(1).replace(".", ",")}</span>
      </div>
      <div className="mt-2.5 h-1.5 bg-line">
        <motion.div
          className="h-full bg-primary"
          initial={{ width: reduce ? pct : "0%" }}
          whileInView={{ width: pct }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export function Opiniones() {
  return (
    <>
      <Seo
        title="Opiniones — Casa Ángel · Pampaneira"
        description="9,8 «Excepcional» sobre 10 con 56 opiniones verificadas en Booking.com. Limpieza 9,9 · Confort 9,9 · Instalaciones 9,9."
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24">
        <SectionHeading page="09" kicker="Lo que dicen al despedirse" title="Nueve coma ocho sobre diez." />

        <div className="mt-12 grid items-start gap-12 md:grid-cols-2">
          <Reveal>
            <p className="font-display text-[clamp(6rem,18vw,13rem)] leading-none text-primary">
              {site.rating}
            </p>
            <p className="meta-label mt-4 text-ink-soft">
              «Excepcional» · {site.reviewCount} opiniones verificadas en Booking.com
            </p>
            <p className="mt-6 max-w-md leading-relaxed text-ink-soft">
              Las parejas puntúan la ubicación con un 10 para viajes de dos. Y hay
              un nombre que se repite en casi todas las opiniones: Herminia.
            </p>
          </Reveal>
          <div>
            {categories.map(([label, score], i) => (
              <ScoreBar key={label} label={label} score={score} delay={i * 0.08} />
            ))}
          </div>
        </div>

        <div className="mt-20 columns-1 gap-8 sm:columns-2 lg:columns-3">
          {quotes.map((q, i) => (
            <Reveal key={i} className="mb-8 break-inside-avoid">
              <figure className="border border-line bg-wall p-7 shadow-postal">
                <blockquote className="font-display text-xl leading-snug">«{q.text}»</blockquote>
                <figcaption className="meta-label mt-5 text-primary">
                  {q.author} · España
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 text-center">
          <CtaButton to="/reservar">Consultar fechas por WhatsApp</CtaButton>
          <p className="meta-label mt-5 text-ink-soft">
            Opiniones recogidas de huéspedes reales tras su estancia
          </p>
        </Reveal>
      </section>
    </>
  );
}
