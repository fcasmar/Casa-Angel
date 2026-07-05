import { Seo } from "../components/Seo";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { WhatsAppForm } from "../components/WhatsAppForm";
import { site } from "../lib/site";

const steps: { n: string; title: string; text: string }[] = [
  {
    n: "1",
    title: "Rellena el formulario",
    text: "Elige entrada, salida y cuántos venís. Se abre WhatsApp con la consulta ya escrita: solo tienes que darle a enviar.",
  },
  {
    n: "2",
    title: "Te contestamos al momento",
    text: "Te confirmamos disponibilidad y precio por WhatsApp, sin esperas y hablando con nosotros directamente.",
  },
  {
    n: "3",
    title: "Te esperamos con las llaves",
    text: "Ángel o Herminia te reciben en la puerta, te enseñan la casa y te dejan algún detalle de la tierra para empezar bien.",
  },
];

const ficha: [string, string][] = [
  ["Entrada", "De 15:00 a 22:00, avisando de la hora"],
  ["Salida", "Hasta las 11:00"],
  ["Capacidad", "6 huéspedes · casa entera"],
  ["Depósito", "100 € en efectivo a la llegada; se devuelve al salir tras revisar la casa"],
  ["Aparcamiento", "Público, junto a la casa"],
  ["Pago", "Se acuerda al confirmar la reserva"],
  ["Fumar", "No se puede fumar"],
  ["Mascotas", "No se admiten"],
  ["Fiestas", "No se permiten fiestas ni eventos"],
  ["Niños", "Alojamiento solo para adultos"],
];

export function Reservar() {
  return (
    <>
      <Seo
        title="Consultar fechas — Casa Ángel · Pampaneira"
        description="Consulta disponibilidad de Casa Ángel en Pampaneira por WhatsApp: elige tus fechas y te contestamos al momento. Casa entera para 6 huéspedes."
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24">
        <SectionHeading page="10" kicker="Reservas e información práctica" title="Consulta tus fechas por WhatsApp." />

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.07}>
              <div className="border-t-2 border-primary pt-4">
                <span className="font-display text-4xl leading-none text-primary">{s.n}</span>
                <h2 className="mt-3 font-display text-xl leading-tight">{s.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid items-start gap-14 lg:grid-cols-2">
          <Reveal>
            <WhatsAppForm />
            <p className="mt-6 text-sm leading-relaxed text-ink-soft">
              ¿Prefieres reservar por tu cuenta? La casa también está en{" "}
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-colors hover:text-primary"
              >
                Booking.com
              </a>
              , con {site.rating} «Excepcional» y {site.reviewCount} opiniones.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-line bg-paper p-8 md:p-10">
              <h2 className="meta-label border-b-2 border-foreground/70 pb-3 text-primary">
                La ficha de la casa
              </h2>
              <dl>
                {ficha.map(([k, v]) => (
                  <div
                    key={k}
                    className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3.5 sm:grid-cols-[9rem_1fr]"
                  >
                    <dt className="meta-label pt-0.5 text-ink-soft">{k}</dt>
                    <dd className="text-[0.95rem] leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-xs leading-relaxed text-ink-soft">
                Licencia turística {site.license}. Alojamiento gestionado por un
                anfitrión particular; es posible que no se aplique la legislación
                de consumidores prevista para anfitriones profesionales.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-20 border-t-2 border-foreground/70 pt-10">
          <p className="max-w-2xl font-display text-2xl leading-snug">
            ¿Dudas antes de reservar? Pregunta por la casa, por el pueblo o por
            las rutas: {site.rating} de nota se consigue contestando.
          </p>
          <p className="meta-label mt-5 text-ink-soft">
            Se habla español · Idioma del anfitrión
          </p>
        </Reveal>
      </section>
    </>
  );
}
