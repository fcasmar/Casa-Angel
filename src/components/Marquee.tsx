import { RoseMark } from "./RoseMark";

const items = [
  "Barranco de Poqueira",
  "Jarapas de telar",
  "Tinaos y terraos",
  "Mulhacén · 3.479 m",
  "Sendero GR-7",
  "Chocolate artesano",
  "Fuente de San Antonio",
  "Noches a 1.058 m",
];

export function Marquee() {
  const row = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((it) => (
        <span key={it} className="flex items-center gap-5 whitespace-nowrap pr-5">
          <span className="meta-label text-ink-soft">{it}</span>
          <RoseMark className="h-3.5 w-3.5 text-primary" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-y border-line bg-paper py-3.5">
      <div className="flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
