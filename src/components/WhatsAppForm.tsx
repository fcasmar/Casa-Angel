import { useState } from "react";
import { site } from "../lib/site";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const inputClass =
  "w-full border-0 border-b-2 border-foreground/30 bg-transparent py-2.5 text-lg outline-none transition-colors focus:border-primary";

function formatear(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/** Formulario de consulta de fechas: abre WhatsApp con el mensaje ya escrito. */
export function WhatsAppForm() {
  const [entrada, setEntrada] = useState("");
  const [salida, setSalida] = useState("");
  const [huespedes, setHuespedes] = useState("2");
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState("");

  const hoy = new Date().toISOString().split("T")[0];

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!entrada || !salida) {
      setError("Elige la fecha de entrada y la de salida.");
      return;
    }
    if (salida <= entrada) {
      setError("La salida tiene que ser posterior a la entrada.");
      return;
    }
    setError("");
    const mensaje =
      `Hola${nombre.trim() ? ", soy " + nombre.trim() : ""}. ` +
      `Quería consultar si Casa Ángel (Pampaneira) está libre ` +
      `del ${formatear(entrada)} al ${formatear(salida)} ` +
      `para ${huespedes} ${huespedes === "1" ? "persona" : "personas"}. ¡Gracias!`;
    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensaje)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border border-line bg-wall p-8 shadow-postal md:p-10"
      aria-label="Consultar fechas por WhatsApp"
    >
      <h2 className="meta-label border-b-2 border-foreground/70 pb-3 text-primary">
        Consulta tus fechas por WhatsApp
      </h2>
      <p className="mt-5 text-sm leading-relaxed text-ink-soft">
        Rellena las fechas y se abrirá WhatsApp con el mensaje ya escrito.
        Te contestamos en cuanto lo veamos, casi siempre al momento.
      </p>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="entrada" className="meta-label block text-ink-soft">
            Entrada
          </label>
          <input
            id="entrada"
            type="date"
            required
            min={hoy}
            value={entrada}
            onChange={(e) => setEntrada(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="salida" className="meta-label block text-ink-soft">
            Salida
          </label>
          <input
            id="salida"
            type="date"
            required
            min={entrada || hoy}
            value={salida}
            onChange={(e) => setSalida(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="huespedes" className="meta-label block text-ink-soft">
            Huéspedes
          </label>
          <select
            id="huespedes"
            value={huespedes}
            onChange={(e) => setHuespedes(e.target.value)}
            className={inputClass}
          >
            {["1", "2", "3", "4", "5", "6"].map((n) => (
              <option key={n} value={n}>
                {n} {n === "1" ? "persona" : "personas"}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="nombre" className="meta-label block text-ink-soft">
            Tu nombre <span className="normal-case tracking-normal">(opcional)</span>
          </label>
          <input
            id="nombre"
            type="text"
            autoComplete="name"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Para saludarte como es debido"
            className={inputClass}
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-5 text-sm font-bold text-primary">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-8 inline-flex items-center gap-3 bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-background shadow-postal transition-colors hover:bg-primary-deep"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Enviar consulta
      </button>
      <p className="mt-4 text-xs leading-relaxed text-ink-soft">
        Sin compromiso: solo se abre tu WhatsApp con la consulta preparada.
        No guardamos ningún dato.
      </p>
    </form>
  );
}
