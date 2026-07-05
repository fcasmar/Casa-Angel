import { Link } from "@tanstack/react-router";
import { Seo } from "../components/Seo";
import { SkylineHero } from "../components/SkylineHero";
import { CtaButton } from "../components/CtaButton";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { PhotoFrame } from "../components/PhotoFrame";
import { Marquee } from "../components/Marquee";
import { site } from "../lib/site";

const facts: [string, string][] = [
  ["3", "dormitorios"],
  ["4", "camas"],
  ["2", "baños con ducha"],
  ["90", "m² reformados"],
  ["6", "huéspedes"],
];

const distances: [string, string][] = [
  ["Pizzería El Castaño", "40 m"],
  ["Casa Diego", "150 m"],
  ["Café Europa", "150 m"],
  ["La plaza y los telares de jarapas", "3 min a pie"],
  ["Área recreativa Hoya del Portillo", "4 km"],
];

export function Home() {
  return (
    <>
      <Seo
        title="Casa Ángel · Pampaneira — Casa entera para 6 en La Alpujarra"
        description="Casa recién reformada en lo alto de Pampaneira: 3 dormitorios, 2 baños, 90 m², WiFi gratis y fácil acceso. Puntuada con 9,8 «Excepcional» en Booking.com."
      />

      {/* Portada */}
      <section className="relative border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-14 text-center sm:px-8 md:pt-20">
          <Reveal>
            <p className="meta-label text-primary">
              Pampaneira · Barranco de Poqueira · {site.altitude} de altitud
            </p>
            <h1 className="mx-auto mt-6 max-w-4xl text-[clamp(2.6rem,7vw,5.6rem)] leading-[1.02]">
              Una casa encalada en lo alto de Pampaneira.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              Tres dormitorios, dos baños y noventa metros recién reformados a media
              ladera del pueblo. Sitio para seis, aparcamiento a un paso y toda La
              Alpujarra al abrir la puerta.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9">
              <CtaButton to="/reservar">Consultar fechas por WhatsApp</CtaButton>
            </div>
            <p className="meta-label mt-5 text-ink-soft">
              {site.rating} «Excepcional» en Booking.com · {site.reviewCount} opiniones
            </p>
          </Reveal>
        </div>
        <SkylineHero className="mt-4 md:-mt-2" />
      </section>

      {/* Cifras de la casa */}
      <section aria-label="La casa en cifras" className="border-b border-line">
        <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-5">
          {facts.map(([n, label], i) => (
            <div
              key={label}
              className={`border-line px-5 py-7 text-center sm:border-l ${i === 0 ? "sm:border-l-0" : ""} ${
                i % 2 === 1 ? "border-l" : ""
              } ${i >= 2 ? "border-t sm:border-t-0" : ""} ${i === 4 ? "col-span-2 border-t sm:col-span-1" : ""}`}
            >
              <span className="block font-display text-4xl md:text-5xl">{n}</span>
              <span className="meta-label mt-2 block text-ink-soft">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pág. 01 — La casa */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeading
          page="01"
          kicker="Una casa con nombre propio"
          title="Recién encalada por dentro y por fuera."
        />
        <div className="mt-12 grid items-start gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="text-lg leading-relaxed">
              En la Calle Peseta, a media altura del pueblo y con el aparcamiento
              público a un paso, Ángel y Herminia han reformado de arriba abajo la
              casa de siempre: noventa metros con tres dormitorios, dos baños y una
              cocina en la que no falta de nada.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Suelos nuevos, camas nuevas, vajilla nueva. Y las costumbres de
              siempre: recibirte en persona, dejarte algo rico para probar y
              contarte por dónde se sube al Veleta.
            </p>
            <Link
              to="/la-casa"
              className="meta-label mt-8 inline-block border-b-2 border-primary pb-1 text-foreground transition-colors hover:text-primary"
            >
              Recorrer la casa
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7">
            <PhotoFrame
              src="/photos/salon.jpg"
              alt="Salón de Casa Ángel con sofá, pared de piedra encalada y puerta de madera"
              caption="El salón, con la piedra vista encalada"
              plate="01"
              ratio="3 / 2"
            />
          </Reveal>
        </div>
      </section>

      <Marquee />

      {/* Pág. 02 — Tres láminas */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeading
          page="02"
          kicker="Tres láminas"
          title="Cocina grande, rosas en los cabeceros y agua caliente."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <Reveal>
            <PhotoFrame
              src="/photos/cocina-comedor.jpg"
              alt="Cocina equipada con mesa de comedor de madera para seis"
              caption="La cocina y la mesa grande"
              plate="02"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <PhotoFrame
              src="/photos/dormitorio-rosa-roja.jpg"
              alt="Dormitorio de matrimonio con cabecero de rosa roja forjada"
              caption="El dormitorio de la Rosa Roja"
              plate="03"
            />
          </Reveal>
          <Reveal delay={0.16}>
            <PhotoFrame
              src="/photos/bano-1.jpg"
              alt="Baño con ducha amplia de mampara y mueble de madera"
              caption="Baño principal, con ducha amplia"
              plate="04"
            />
          </Reveal>
        </div>
        <Reveal className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
          <Link
            to="/la-casa"
            className="meta-label border-b-2 border-primary pb-1 transition-colors hover:text-primary"
          >
            Ver la casa entera
          </Link>
          <Link
            to="/habitaciones"
            className="meta-label border-b-2 border-primary pb-1 transition-colors hover:text-primary"
          >
            Ver los tres dormitorios
          </Link>
        </Reveal>
      </section>

      {/* Opiniones — banda oscura */}
      <section className="bg-foreground text-background">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-24">
          <Reveal>
            <p className="font-display text-[clamp(5rem,15vw,11rem)] leading-none">
              {site.rating}
            </p>
            <p className="meta-label mt-3 text-background/70">
              «Excepcional» · {site.reviewCount} opiniones en Booking.com
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <blockquote className="border-l-2 border-ocre pl-6 font-display text-2xl leading-snug">
              «Todo nuevo, muy limpio… y Herminia, un encanto y muy detallista.
              Repetiremos sin duda.»
            </blockquote>
            <p className="meta-label mt-4 pl-6 text-background/70">Luis · España</p>
            <blockquote className="mt-8 border-l-2 border-ocre pl-6 font-display text-2xl leading-snug">
              «Las camas, muy cómodas. Los dueños, excepcionales.»
            </blockquote>
            <p className="meta-label mt-4 pl-6 text-background/70">Rejano · España</p>
            <Link
              to="/opiniones"
              className="meta-label mt-10 inline-block border-b-2 border-ocre pb-1 text-background transition-colors hover:text-ocre"
            >
              Leer todas las opiniones
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Pág. 03 — El pueblo */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeading
          page="03"
          kicker="Al salir por la puerta"
          title="Pampaneira: tinaos, telares y chocolate."
        />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <Reveal>
            <p className="text-lg leading-relaxed">
              Uno de los tres pueblos blancos del Barranco de Poqueira, Conjunto
              Histórico-Artístico desde 1982. Se baja a la plaza por callejones
              encalados y tinaos, entre telares de jarapas y el olor del chocolate
              artesano.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Y para las botas: el GR-7, la ruta de los tres pueblos y Sierra
              Nevada entera esperando arriba.
            </p>
            <Link
              to="/el-pueblo"
              className="meta-label mt-8 inline-block border-b-2 border-primary pb-1 transition-colors hover:text-primary"
            >
              Descubrir el pueblo
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <ul>
              {distances.map(([name, d]) => (
                <li
                  key={name}
                  className="flex items-baseline justify-between gap-6 border-b border-line py-3.5"
                >
                  <span className="text-lg">{name}</span>
                  <span className="meta-label shrink-0 text-primary">{d}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Cierre */}
      <section className="border-t border-line bg-primary text-background">
        <div className="mx-auto max-w-6xl px-5 py-20 text-center sm:px-8 md:py-24">
          <Reveal>
            <h2 className="mx-auto max-w-3xl text-[clamp(2.2rem,5.5vw,4rem)] leading-[1.05]">
              Las fechas buenas vuelan en La Alpujarra.
            </h2>
            <div className="mt-9">
              <CtaButton to="/reservar" inverse>
                Consultar fechas por WhatsApp
              </CtaButton>
            </div>
            <p className="meta-label mt-6 text-background/75">
              Entrada de 15:00 a 22:00 · Salida hasta las 11:00
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
