import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { RoseMark } from "./RoseMark";

const links = [
  { to: "/la-casa", label: "La casa" },
  { to: "/habitaciones", label: "Habitaciones" },
  { to: "/el-pueblo", label: "El pueblo" },
  { to: "/opiniones", label: "Opiniones" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <RoseMark className="h-7 w-7 text-primary" />
          <span className="leading-none">
            <span className="block font-display text-lg font-semibold">Casa Ángel</span>
            <span className="meta-label block text-[0.56rem] text-ink-soft">Pampaneira · La Alpujarra</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="meta-label text-foreground transition-colors hover:text-primary"
              activeProps={{ className: "meta-label text-primary" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/reservar"
            className="meta-label bg-primary px-5 py-3 text-background transition-colors hover:bg-primary-deep"
            activeProps={{ className: "meta-label bg-primary-deep px-5 py-3 text-background" }}
          >
            Reservar
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-0.5 w-6 bg-foreground transition-transform ${open ? "translate-y-1 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-foreground transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-background px-5 pb-6 pt-2 md:hidden" aria-label="Principal móvil">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-4 font-display text-2xl"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/reservar"
            onClick={() => setOpen(false)}
            className="meta-label mt-5 inline-block bg-primary px-6 py-3.5 text-background"
          >
            Reservar
          </Link>
        </nav>
      )}
    </header>
  );
}
