import { Reveal } from "./Reveal";

/** Cabecera editorial con número de página, como una guía de viaje impresa. */
export function SectionHeading({
  page,
  kicker,
  title,
  dark = false,
}: {
  page: string;
  kicker: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <Reveal>
      <div
        className={`flex items-baseline justify-between gap-6 border-t-2 pt-3 ${
          dark ? "border-background/50" : "border-foreground/70"
        }`}
      >
        <span className={`meta-label ${dark ? "text-background/70" : "text-primary"}`}>
          Pág. {page}
        </span>
        <span className={`meta-label ${dark ? "text-background/70" : "text-ink-soft"}`}>
          {kicker}
        </span>
      </div>
      <h2 className="mt-6 max-w-3xl text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.05]">
        {title}
      </h2>
    </Reveal>
  );
}
