import { Seo } from "../components/Seo";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Marquee } from "../components/Marquee";
import { site } from "../lib/site";

const walking: [string, string, string][] = [
  ["01", "Pizzería El Castaño", "40 m — la vecina de la casa"],
  ["02", "Casa Diego", "150 m — cocina alpujarreña"],
  ["03", "Café Europa", "150 m — desayunos en la plaza"],
  ["04", "Plaza de la Libertad y telares", "3 min a pie, bajando por los tinaos"],
  ["05", "Fuente de San Antonio", "en el pueblo — dicen que quien bebe, se casa"],
  ["06", "Área recreativa Hoya del Portillo", "4 km — pinares y merenderos"],
  ["07", "Bubión y Capileira", "10 min en coche, barranco arriba"],
  ["08", "Pico del Veleta", "12 km en línea recta, siempre a la vista"],
  ["09", "Aeropuerto de Granada (GRX)", "74 km"],
];

const trails: { name: string; detail: string }[] = [
  {
    name: "La ruta de los tres pueblos",
    detail:
      "Pampaneira, Bubión y Capileira enlazados por senderos entre acequias, castaños y huertas. Media jornada perfecta, con paradas para comer.",
  },
  {
    name: "El GR-7 a su paso por el barranco",
    detail:
      "El sendero de gran recorrido que cruza la Alpujarra pasa por aquí. Etapas para todos los ritmos, señalizadas y con sombra de castaño.",
  },
  {
    name: "Subida hacia el Mulhacén",
    detail:
      "Desde Capileira, en temporada, el servicio de la Hoya del Portillo acerca a los tresmiles. El techo de la península, a la puerta de casa.",
  },
];

export function ElPueblo() {
  return (
    <>
      <Seo
        title="El pueblo — Casa Ángel · Pampaneira"
        description="Pampaneira, pueblo blanco del Barranco de Poqueira: tinaos, telares de jarapas, chocolate artesano y senderismo por el GR-7 y Sierra Nevada."
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24">
        <SectionHeading page="07" kicker="Pampaneira · desde 1982 Conjunto Histórico" title="Un pueblo colgado del barranco." />
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Reveal>
            <p className="text-lg leading-relaxed">
              Pampaneira es el primero de los tres pueblos blancos que trepan por
              el Barranco de Poqueira. Calles empedradas que se cruzan por encima
              de tu cabeza —los tinaos—, terraos de launa gris, chimeneas con
              sombrero y agua corriendo calle abajo todo el año.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              En la plaza siguen los telares de jarapas de toda la vida y una
              chocolatería artesana que perfuma la bajada. La casa queda a media
              ladera: se baja a la plaza paseando por los callejones más bonitos
              del pueblo.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="border-l-2 border-primary pl-6 font-display text-2xl leading-snug">
              «Localizada en la parte alta del pueblo; bajando a la plaza se pasa
              por unos callejones y rincones muy bonitos. Hay parking al lado.»
            </blockquote>
            <p className="meta-label mt-4 pl-6 text-ink-soft">Javier · España</p>
          </Reveal>
        </div>

        {/* Distancias */}
        <div className="mt-20">
          <Reveal>
            <h2 className="meta-label border-b-2 border-foreground/70 pb-3 text-primary">
              Desde la puerta de casa
            </h2>
          </Reveal>
          <ul>
            {walking.map(([n, name, d]) => (
              <Reveal key={n}>
                <li className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 border-b border-line py-4 sm:grid-cols-[3rem_1fr_auto]">
                  <span className="meta-label text-ink-soft">{n}</span>
                  <span className="font-display text-xl">{name}</span>
                  <span className="col-start-2 text-sm text-ink-soft sm:col-start-3 sm:text-right">
                    {d}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Marquee />

      {/* Pág. 08 — Para las botas + cómo llegar */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeading page="08" kicker="Senderismo" title="Para las botas." />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {trails.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="border-t-2 border-primary pt-4">
                <h3 className="font-display text-xl leading-tight">{t.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{t.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 border border-line bg-paper p-8 md:p-12">
          <h2 className="meta-label text-primary">Cómo llegar</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed">
            Desde Granada, algo más de una hora: A-44 hacia la costa, salida a la
            A-348 por Lanjarón y Órgiva, y subida al barranco por la A-4132. El
            aparcamiento público está junto a la casa — de ahí lo de «fácil
            acceso» — y si está lleno, se aparca en el lateral de la carretera.
          </p>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="meta-label mt-7 inline-block border-b-2 border-primary pb-1 transition-colors hover:text-primary"
          >
            Abrir en Google Maps
          </a>
        </Reveal>
      </section>
    </>
  );
}
