"use client";

import { useEffect, useRef } from "react";
import { useMotionPermission } from "./motion-permission";
import type { createInstrument } from "./stage-instrument";

type Instrument = NonNullable<ReturnType<typeof createInstrument>>;

/** One persistent stage. Loading, motion permission and tab visibility can
 * change independently. Only the visible, permitted scene owns a frame loop. */
export function Stage3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { allowed } = useMotionPermission();
  const permission = useRef(false);
  const sync = useRef<(() => void) | null>(null);

  useEffect(() => {
    permission.current = allowed;
    sync.current?.();
  }, [allowed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let instrument: Instrument | null = null;
    let disposed = false;
    let lost = false;
    let frame = 0;
    let elapsed = 0;
    let last = 0;
    let x = 0, y = 0, scroll = 0;
    let targetX = 0, targetY = 0, targetScroll = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const tick = (now: number) => {
      if (!instrument) return;
      const dt = Math.max(0, Math.min(.05, (now - last) / 1000));
      last = now;
      elapsed += dt;
      const blend = 1 - Math.exp(-dt * 6);
      x += (targetX - x) * blend;
      y += (targetY - y) * blend;
      scroll += (targetScroll - scroll) * blend;
      instrument.draw(elapsed, scroll, x, y);
      frame = requestAnimationFrame(tick);
    };

    const onPointer = (event: PointerEvent) => {
      if (!frame || event.pointerType !== "mouse") return;
      targetX = 2 * event.clientX / window.innerWidth - 1;
      targetY = 2 * event.clientY / window.innerHeight - 1;
    };
    const onScroll = () => {
      if (!permission.current) return;
      targetScroll = Math.max(0, window.scrollY / window.innerHeight);
    };

    function update() {
      if (document.hidden || lost || !instrument || !permission.current) {
        stop();
        return;
      }
      if (!frame) {
        last = performance.now();
        onScroll();
        frame = requestAnimationFrame(tick);
      }
    }

    // Resizing the drawing buffer invalidates the last frame, even on pause.
    function resize() {
      if (!canvas || !instrument || lost || document.hidden) return;
      const { clientWidth: width, clientHeight: height } = canvas;
      if (!width || !height) return;
      instrument.resize(width, height);
      instrument.draw(elapsed, scroll, x, y);
      canvas.dataset.ready = "true";
    }

    const onContextLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      delete canvas.dataset.ready;
      stop();
    };
    const onRestore = () => {
      lost = false;
      resize();
      update();
    };
    const onVisibility = () => {
      if (!document.hidden) resize();
      update();
    };

    const observer = new ResizeObserver(resize);
    void import("./stage-instrument").then(({ createInstrument }) => {
      if (disposed) return;
      instrument = createInstrument(canvas);
      if (!instrument) return;
      sync.current = update;
      observer.observe(canvas);
      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      canvas.addEventListener("webglcontextlost", onContextLost);
      canvas.addEventListener("webglcontextrestored", onRestore);
      update();
    }).catch(() => {
      // A failed chunk or unavailable graphics driver leaves the static stage.
      delete canvas.dataset.ready;
    });

    return () => {
      disposed = true;
      sync.current = null;
      stop();
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onRestore);
      instrument?.dispose();
      delete canvas.dataset.ready;
    };
  }, []);

  return (
    <div className="stage" aria-hidden="true">
      <div className="stage__instrument">
        <canvas ref={canvasRef} className="stage__canvas" />
        <span className="stage__still" />
      </div>
    </div>
  );
}
