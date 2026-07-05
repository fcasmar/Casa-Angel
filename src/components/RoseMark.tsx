/** Rosa en espiral — el mismo motivo de los cabeceros forjados de la casa. */
export function RoseMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 24 m0 -3.2 a3.2 3.2 0 1 1 -6.4 0 a6.4 6.4 0 1 1 12.8 0 a9.6 9.6 0 1 1 -19.2 0 a12.8 12.8 0 1 1 25.6 0 a16 16 0 1 1 -32 0"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
