import { Seo } from "../components/Seo";
import { SectionHeading } from "../components/SectionHeading";
import { PhotoFrame } from "../components/PhotoFrame";
import { Reveal } from "../components/Reveal";
import { CtaButton } from "../components/CtaButton";

type Room = {
  index: string;
  name: string;
  bed: string;
  text: string;
  specs: string[];
  photos: { src: string; alt: string; caption: string; plate: string }[];
};

const rooms: Room[] = [
  {
    index: "Dormitorio 01",
    name: "La Rosa Roja",
    bed: "Cama de matrimonio",
    text: "El dormitorio principal, presidido por la gran rosa roja forjada del cabecero — la que da nombre a la marca de la casa. Ventana de madera a la calle, televisor propio y armario amplio.",
    specs: ["Cama de matrimonio", "TV de pantalla plana", "Armario y mesitas", "Ventana de madera con cortinas"],
    photos: [
      {
        src: "/photos/dormitorio-rosa-roja.jpg",
        alt: "Dormitorio principal con cabecero de rosa roja forjada sobre cama de matrimonio",
        caption: "La rosa roja del cabecero",
        plate: "09",
      },
      {
        src: "/photos/dormitorio-rosa-roja-2.jpg",
        alt: "Dormitorio principal con ventana de madera y cortinas claras",
        caption: "La ventana a la Calle Peseta",
        plate: "10",
      },
    ],
  },
  {
    index: "Dormitorio 02",
    name: "La Rosa Negra",
    bed: "Cama de matrimonio",
    text: "El segundo matrimonio, con su rosa en negro sobre la cal blanca y contraventanas de madera para dormir a oscuras de verdad, como se duerme en los pueblos.",
    specs: ["Cama de matrimonio", "Contraventanas de madera", "Armario ropero", "Enchufe junto a la cama"],
    photos: [
      {
        src: "/photos/dormitorio-rosa-negra.jpg",
        alt: "Segundo dormitorio de matrimonio con cabecero de rosa negra y contraventanas de madera",
        caption: "La rosa negra, sobre la cal",
        plate: "11",
      },
    ],
  },
  {
    index: "Dormitorio 03",
    name: "El Cuarto Verde",
    bed: "Dos camas individuales",
    text: "Dos camas individuales bajo un cabecero artesano de listones de madera, con láminas de los ríos y castaños de la Alpujarra en las paredes. Perfecto para completar el grupo.",
    specs: ["Dos camas individuales", "Cabecero artesano de madera", "Láminas de la Alpujarra", "Mesita entre camas"],
    photos: [
      {
        src: "/photos/dormitorio-verde.jpg",
        alt: "Habitación con dos camas individuales con colchas verdes y cabecero de listones",
        caption: "Las dos camas del Cuarto Verde",
        plate: "12",
      },
      {
        src: "/photos/dormitorio-verde-2.jpg",
        alt: "Detalle de las dos camas individuales con lámina de un río alpujarreño",
        caption: "Los ríos de la Alpujarra, de lámina",
        plate: "13",
      },
    ],
  },
];

export function Habitaciones() {
  return (
    <>
      <Seo
        title="Habitaciones — Casa Ángel · Pampaneira"
        description="Tres dormitorios y cuatro camas: dos matrimonios con los cabeceros de rosa forjada y un cuarto con dos camas individuales. Capacidad para 6 huéspedes."
      />

      <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24">
        <SectionHeading page="06" kicker="Tres dormitorios · cuatro camas" title="Dormir bajo una rosa." />
        <Reveal className="mt-8 max-w-2xl">
          <p className="text-lg leading-relaxed text-ink-soft">
            En esta casa cada dormitorio tiene su rosa. Ángel las eligió al
            reformar: rosas de forja en espiral sobre los cabeceros, como las que
            se ven en las rejas de la Alpujarra. Nadie las olvida al escribir su
            opinión.
          </p>
        </Reveal>

        {rooms.map((room, ri) => (
          <article
            key={room.name}
            className="mt-16 grid items-start gap-10 border-t border-line pt-14 md:grid-cols-12"
          >
            <Reveal className={`md:col-span-5 ${ri % 2 === 1 ? "md:order-2" : ""}`}>
              <p className="meta-label text-primary">{room.index}</p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.9rem)] leading-tight">
                {room.name}
              </h2>
              <p className="meta-label mt-2 text-ink-soft">{room.bed}</p>
              <p className="mt-6 leading-relaxed text-ink-soft">{room.text}</p>
              <ul className="mt-6">
                {room.specs.map((s) => (
                  <li key={s} className="border-b border-line py-2.5 text-[0.95rem]">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
            <div
              className={`grid gap-6 md:col-span-7 ${room.photos.length > 1 ? "sm:grid-cols-2" : "sm:max-w-md"} ${
                ri % 2 === 1 ? "md:order-1" : ""
              }`}
            >
              {room.photos.map((p, pi) => (
                <Reveal key={p.plate} delay={pi * 0.08}>
                  <PhotoFrame src={p.src} alt={p.alt} caption={p.caption} plate={p.plate} ratio="3 / 4" />
                </Reveal>
              ))}
            </div>
          </article>
        ))}

        <Reveal className="mt-20 border-t-2 border-foreground/70 pt-10 text-center">
          <p className="mx-auto max-w-xl font-display text-2xl leading-snug">
            La casa se alquila siempre entera: los tres dormitorios, los dos baños
            y la cocina, solo para los tuyos.
          </p>
          <div className="mt-8">
            <CtaButton to="/reservar">Consultar fechas por WhatsApp</CtaButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
