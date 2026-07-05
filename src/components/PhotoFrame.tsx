/** Fotografía montada como lámina de guía impresa, con numeración. */
export function PhotoFrame({
  src,
  alt,
  caption,
  plate,
  ratio = "4 / 3",
  className = "",
}: {
  src: string;
  alt: string;
  caption: string;
  plate: string;
  ratio?: string;
  className?: string;
}) {
  const resolved = src.startsWith("/")
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;
  return (
    <figure className={`border border-line bg-wall p-2.5 pb-3 shadow-postal ${className}`}>
      <div className="overflow-hidden" style={{ aspectRatio: ratio }}>
        <img
          src={resolved}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
        />
      </div>
      <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 px-0.5">
        <span className="meta-label text-primary">Lám. {plate}</span>
        <span className="text-sm text-ink-soft">{caption}</span>
      </figcaption>
    </figure>
  );
}
