import { Link } from "@tanstack/react-router";
import { RoseMark } from "./RoseMark";
import { site } from "../lib/site";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8">
        <RoseMark className="h-10 w-10 text-ocre" />
        <p className="mt-6 font-display text-[clamp(3.4rem,13vw,10.5rem)] leading-[0.95] tracking-tight">
          Casa Ángel
        </p>
        <p className="meta-label mt-4 text-background/60">
          Pampaneira · Barranco de Poqueira · La Alpujarra de Granada
        </p>

        <div className="mt-14 grid gap-10 border-t border-background/20 pt-10 sm:grid-cols-3">
          <div>
            <h3 className="meta-label text-ocre">La casa</h3>
            <p className="mt-4 text-sm leading-relaxed text-background/80">
              {site.address}
              <br />A {site.altitude} de altitud, a media ladera del pueblo.
            </p>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm underline underline-offset-4 hover:text-ocre"
            >
              Ver en el mapa
            </a>
          </div>
          <div>
            <h3 className="meta-label text-ocre">La estancia</h3>
            <p className="mt-4 text-sm leading-relaxed text-background/80">
              Entrada de 15:00 a 22:00
              <br />
              Salida hasta las 11:00
              <br />
              Casa entera · hasta 6 huéspedes
            </p>
            <Link
              to="/reservar"
              className="mt-3 inline-block text-sm underline underline-offset-4 hover:text-ocre"
            >
              Consultar fechas por WhatsApp
            </Link>
          </div>
          <div>
            <h3 className="meta-label text-ocre">Legal</h3>
            <p className="mt-4 text-sm leading-relaxed text-background/80">
              Licencia turística {site.license}
              <br />
              Alojamiento gestionado por un anfitrión particular.
            </p>
            <Link
              to="/reservar"
              className="mt-3 inline-block text-sm underline underline-offset-4 hover:text-ocre"
            >
              Normas de la casa
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-background/20 pt-6 sm:flex-row">
          <p className="text-xs text-background/55">
            © {new Date().getFullYear()} {site.fullName} · Todas las fotografías son de la casa real.
          </p>
          <p className="text-xs text-background/55">Encalada con cariño en La Alpujarra.</p>
        </div>
      </div>
    </footer>
  );
}
