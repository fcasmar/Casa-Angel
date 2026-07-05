import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useNavigate } from "@tanstack/react-router";
import type { LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** CTA principal con imán suave hacia el cursor. `href` abre fuera; `to` navega dentro. */
export function CtaButton({
  href,
  to,
  children,
  inverse = false,
}: {
  href?: string;
  to?: LinkProps["to"];
  children: ReactNode;
  inverse?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 18 });
  const y = useSpring(my, { stiffness: 220, damping: 18 });

  function onMove(e: React.MouseEvent) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 8);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  function onClick(e: React.MouseEvent) {
    if (to) {
      e.preventDefault();
      navigate({ to });
    }
  }

  return (
    <motion.a
      ref={ref}
      href={href ?? (to as string)}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      className={`inline-block px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] shadow-postal transition-colors ${
        inverse
          ? "bg-background text-foreground hover:bg-paper"
          : "bg-primary text-background hover:bg-primary-deep"
      }`}
    >
      {children}
    </motion.a>
  );
}
