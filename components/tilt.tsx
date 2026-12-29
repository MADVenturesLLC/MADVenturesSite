"use client";

import { useCallback, useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { useMotionPermission } from "./motion-permission";

const DESKTOP = "(hover: hover) and (pointer: fine) and (min-width: 960px)";

/** Only the planes behind the content tilt. The type and hit targets stay put. */
export function Tilt({
  children,
  className,
  contentClassName,
  max = 5,
}: {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { allowed } = useMotionPermission();
  const pointerQuery = useRef<MediaQueryList | null>(null);
  const frame = useRef(0);
  const target = useRef({ x: 0, y: 0 });

  const reset = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    const el = ref.current;
    if (!el) return;
    for (const prop of ["--rx", "--ry", "--mx", "--my"]) el.style.removeProperty(prop);
    delete el.dataset.lit;
  }, []);

  useEffect(() => {
    if (!allowed) {
      reset();
      return;
    }
    const desktop = window.matchMedia(DESKTOP);
    pointerQuery.current = desktop;
    desktop.addEventListener("change", reset);
    return () => {
      desktop.removeEventListener("change", reset);
      pointerQuery.current = null;
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [allowed, reset]);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !allowed || event.pointerType !== "mouse" || !pointerQuery.current?.matches) return;
    target.current.x = event.clientX;
    target.current.y = event.clientY;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.max(0, Math.min(1, (target.current.x - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (target.current.y - rect.top) / rect.height));
      el.style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
      el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      el.dataset.lit = "true";
    });
  };

  return (
    <div
      ref={ref}
      className={className ? `spatial ${className}` : "spatial"}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div className="spatial__body" aria-hidden="true">
        <span className="spatial__glass" />
        <span className="spatial__grid" />
        <span className="spatial__glare" />
        <span className="spatial__ticks" />
      </div>
      <div className={contentClassName ? `spatial__content ${contentClassName}` : "spatial__content"}>
        {children}
      </div>
    </div>
  );
}
