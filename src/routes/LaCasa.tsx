import { Link } from "@tanstack/react-router";
import { Seo } from "../components/Seo";
import { SectionHeading } from "../components/SectionHeading";
import { PhotoFrame } from "../components/PhotoFrame";
import { Reveal } from "../components/Reveal";
import { CtaButton } from "../components/CtaButton";

const equipment: { title: string; items: string[] }[] = [
  {
    title: "La cocina",
    items: [
      "Nevera grande y congelador",
      "Horno y microondas",
      "Placa de cocina y campana",
      "Cafetera y tostadora",
      "Lavadora y tendedero",
      "Vajilla y cristalería nuevas",
      "Mesa para seis",
    ],
  },
  {
    title: "Los baños",
    items: [
      "Dos baños completos",
      "Ducha amplia con mampara",
      "Secador de pelo",
      "Toallas y artículos de aseo",
      "Espejo con luz",
      "Productos de limpieza",
    ],
  },
  {
    title: "El descanso",
    items: [
      "Aire acondicionado",
      "Calefacción para el invierno",
      "Ropa de cama nueva",
      "Armarios y vestidor",
      "Enchufe junto a cada cama",
      "Ventanas de madera",
    ],
  },
  {
    title: "Los detalles",
    items: [
      "WiFi gratis",
      "TV de pantalla plana",
      "Información turística de la zona",
      "Un detalle de bienvenida",
      "Trato en persona, de los de antes",
    ],
  },
];

export function LaCasa() {
  return (
    <>
      <Seo
        title="La casa — Casa Ángel · Pampaneira"
        description="90 m² recién reformados en Pampaneira: cocina totalmente equipada, dos baños con ducha, aire acondicionado, calefacción, lavadora y WiFi gratis."
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24">
        <SectionHeading page="04" kicker="La casa por dentro" title="Noventa metros pensados para seis." />
        <Reveal className="mt-8 max-w-2xl">
          <p className="text-lg leading-relaxed text-ink-soft">
            La reforma se terminó hace poco y se nota en todo: en el suelo, en la
            cocina de mueble gris pizarra, en las mamparas de las duchas y en esa
            sensación de estrenar casa que repiten las opiniones. Todo en una sola
            planta, con entrada fácil desde la calle.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <PhotoFrame
              src="/photos/cocina-comedor.jpg"
              alt="Cocina gris pizarra con mesa de comedor de madera puesta para seis"
              caption="La cocina, con la mesa puesta"
              plate="05"
              ratio="3 / 2"
            />
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-5">
            <PhotoFrame
              src="/photos/bano-1.jpg"
              alt="Baño principal con ducha amplia, mampara y mueble de madera"
              caption="Baño principal"
              plate="06"
              ratio="3 / 4"
            />
          </Reveal>
          <Reveal className="md:col-span-5">
            <PhotoFrame
              src="/photos/bano-2.jpg"
              alt="Segundo baño con ducha y toallas azules de jarapa"
              caption="El segundo baño"
              plate="07"
              ratio="3 / 4"
            />
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-7">
            <PhotoFrame
              src="/photos/cocina.jpg"
              alt="Vista completa de la cocina con lavadora, horno, microondas y nevera"
              caption="Horno, micro, lavadora y nevera grande"
              plate="08"
              ratio="3 / 2"
            />
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-20 max-w-3xl text-center">
          <blockquote className="font-display text-[clamp(1.6rem,3.4vw,2.4rem)] leading-snug">
            «Estaba impecable, muy limpio y tenía de todo. La anfitriona nos dejó
            unos detallitos para degustar.»
          </blockquote>
          <p className="meta-label mt-5 text-ink-soft">María · España</p>
        </Reveal>
      </section>

      {/* Pág. 05 — Equipamiento */}
      <section className="border-t border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <SectionHeading page="05" kicker="Ficha de equipamiento" title="No falta de nada. Y lo que falte, se pide." />
          <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {equipment.map((group, gi) => (
              <Reveal key={group.title} delay={gi * 0.06}>
                <h3 className="meta-label border-b-2 border-foreground/70 pb-3 text-primary">
                  {group.title}
                </h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item} className="border-b border-line py-3 text-[0.95rem] leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 flex flex-wrap items-center gap-8">
            <CtaButton to="/reservar">Consultar fechas por WhatsApp</CtaButton>
            <Link
              to="/habitaciones"
              className="meta-label border-b-2 border-primary pb-1 transition-colors hover:text-primary"
            >
              Seguir hacia los dormitorios
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
