import { motion, useReducedMotion } from "framer-motion";

/**
 * Silueta dibujada de Pampaneira: casas encaladas escalonadas en la ladera,
 * terraos de launa, chimeneas alpujarreñas con su sombrerete humeando,
 * la torre de la iglesia de la Santa Cruz y Sierra Nevada al fondo.
 */

type House = {
  x: number;
  w: number;
  h: number;
  lift: number; // cuánto sube la casa por la ladera
  door?: number; // posición relativa de la puerta
  chimneys?: number[]; // posiciones relativas de las chimeneas
};

const BASE = 372;

const houses: House[] = [
  { x: 18, w: 112, h: 66, lift: 0, chimneys: [0.3] },
  { x: 118, w: 92, h: 92, lift: 8, door: 0.62 },
  { x: 198, w: 128, h: 78, lift: 20, chimneys: [0.72] },
  { x: 314, w: 100, h: 108, lift: 27, door: 0.3 },
  { x: 402, w: 122, h: 90, lift: 36, chimneys: [0.25] },
  { x: 512, w: 96, h: 118, lift: 41, door: 0.55 },
  { x: 596, w: 142, h: 98, lift: 48, chimneys: [0.6] },
  { x: 884, w: 120, h: 106, lift: 45, door: 0.7, chimneys: [0.35] },
  { x: 994, w: 100, h: 86, lift: 36 },
  { x: 1084, w: 130, h: 98, lift: 27, door: 0.35, chimneys: [0.55] },
  { x: 1204, w: 112, h: 78, lift: 14 },
  { x: 1304, w: 122, h: 64, lift: 3, chimneys: [0.4] },
];

const chimneyTip = (h: House, rel: number) => ({
  x: h.x + h.w * rel,
  y: BASE - h.lift - h.h - 34,
});

const smokeTips = [
  chimneyTip(houses[2], 0.72),
  chimneyTip(houses[6], 0.6),
  chimneyTip(houses[9], 0.55),
];

function Chimney({ cx, top }: { cx: number; top: number }) {
  return (
    <g>
      <rect x={cx - 5} y={top - 26} width={10} height={28} fill="var(--color-wall)" stroke="var(--color-line)" />
      <rect x={cx - 9} y={top - 32} width={18} height={6} rx={3} fill="var(--color-foreground)" opacity={0.68} />
      <circle cx={cx} cy={top - 35} r={2.4} fill="var(--color-foreground)" opacity={0.5} />
    </g>
  );
}

export function SkylineHero({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 1440 420"
      className={`block h-auto w-full ${className}`}
      role="img"
      aria-label="Dibujo de Pampaneira: casas encaladas escalonadas, chimeneas alpujarreñas humeando y Sierra Nevada nevada al fondo"
    >
      {/* Sierra Nevada, al fondo */}
      <path
        d="M0 236 L120 196 L250 210 L385 158 L520 198 L648 148 L780 188 L905 136 L1040 182 L1175 152 L1305 192 L1440 168 L1440 420 L0 420 Z"
        fill="var(--color-accent)"
        opacity={0.16}
      />
      <g fill="var(--color-wall)" opacity={0.92}>
        <path d="M352 172 L385 158 L414 170 L400 178 L368 179 Z" />
        <path d="M618 160 L648 148 L676 160 L662 169 L632 168 Z" />
        <path d="M876 149 L905 136 L933 148 L919 157 L889 156 Z" />
        <path d="M1148 164 L1175 152 L1202 163 L1189 171 L1160 170 Z" />
      </g>
      {/* Ladera del barranco */}
      <path
        d="M0 302 L180 264 L400 290 L610 254 L830 284 L1060 258 L1280 290 L1440 268 L1440 420 L0 420 Z"
        fill="var(--color-accent)"
        opacity={0.22}
      />

      {/* Humo de las chimeneas */}
      {!reduce &&
        smokeTips.map((t, i) => (
          <g key={i}>
            {[0, 1].map((j) => (
              <motion.circle
                key={j}
                cx={t.x}
                cy={t.y}
                r={7}
                fill="var(--color-foreground)"
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
                initial={{ opacity: 0 }}
                animate={{ y: [0, -28, -56], opacity: [0, 0.2, 0], scale: [0.5, 1, 1.5] }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  delay: i * 1.3 + j * 3.5,
                  ease: "easeOut",
                }}
              />
            ))}
          </g>
        ))}

      {/* El pueblo */}
      {houses.map((hs, i) => {
        const top = BASE - hs.lift - hs.h;
        const windows: [number, number][] = [
          [0.24, 0.3],
          [0.64, 0.3],
        ];
        if (hs.h > 100) windows.push([0.44, 0.62]);
        return (
          <g key={i}>
            <rect
              x={hs.x}
              y={top}
              width={hs.w}
              height={hs.h + hs.lift + 4}
              fill="var(--color-wall)"
              stroke="var(--color-line)"
            />
            {/* terrao de launa */}
            <rect x={hs.x - 3} y={top - 3} width={hs.w + 6} height={6} rx={1.5} fill="var(--color-foreground)" opacity={0.58} />
            {windows.map(([wx, wy], k) => (
              <rect
                key={k}
                x={hs.x + hs.w * wx - 4.5}
                y={top + hs.h * wy}
                width={9}
                height={12}
                rx={1.5}
                fill="var(--color-foreground)"
                opacity={0.72}
              />
            ))}
            {hs.door !== undefined && (
              <rect
                x={hs.x + hs.w * hs.door - 6}
                y={348}
                width={12}
                height={20}
                rx={1.5}
                fill="var(--color-ocre)"
              />
            )}
            {hs.chimneys?.map((c, k) => (
              <Chimney key={k} cx={hs.x + hs.w * c} top={top} />
            ))}
          </g>
        );
      })}

      {/* Iglesia de la Santa Cruz */}
      <g>
        <rect x={782} y={240} width={104} height={132} fill="var(--color-wall)" stroke="var(--color-line)" />
        <rect x={779} y={237} width={110} height={6} rx={1.5} fill="var(--color-foreground)" opacity={0.58} />
        <rect x={744} y={174} width={38} height={198} fill="var(--color-wall)" stroke="var(--color-line)" />
        <rect x={752} y={186} width={9} height={15} rx={4.5} fill="var(--color-foreground)" opacity={0.72} />
        <rect x={765} y={186} width={9} height={15} rx={4.5} fill="var(--color-foreground)" opacity={0.72} />
        <path d="M740 174 L763 156 L786 174 Z" fill="var(--color-foreground)" opacity={0.68} />
        <rect x={761.5} y={136} width={3} height={20} fill="var(--color-foreground)" opacity={0.8} />
        <rect x={755.5} y={141} width={15} height={3} fill="var(--color-foreground)" opacity={0.8} />
        <rect x={822} y={300} width={12} height={20} rx={1.5} fill="var(--color-ocre)" />
        <rect x={845} y={268} width={9} height={12} rx={1.5} fill="var(--color-foreground)" opacity={0.72} />
      </g>

      {/* Suelo empedrado */}
      <rect x={0} y={368} width={1440} height={52} fill="var(--color-foreground)" opacity={0.09} />
      <rect x={0} y={368} width={1440} height={1.5} fill="var(--color-foreground)" opacity={0.25} />
    </svg>
  );
}
