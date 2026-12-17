"use client";

import { useEffect, useState, type ComponentType } from "react";
import type { WireframeObjectProps } from "./canvasui/WireframeObject";

/**
 * Decorative wireframe of a network switch (public/models/switch.svg), drawn by
 * Canvas UI's WireframeObject. `three` is loaded only in browsers with WebGL2,
 * so the page works (and tests run) without it. The component itself honours
 * prefers-reduced-motion. pointer-events are off so touch scrolling is never
 * captured by the canvas.
 */
export function Wireframe({ className = "" }: { className?: string }) {
  const [Comp, setComp] = useState<ComponentType<WireframeObjectProps> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("WebGL2RenderingContext" in window)) return;
    let alive = true;
    import("./canvasui/WireframeObject").then((m) => {
      if (alive) setComp(() => m.WireframeObject);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div aria-hidden="true" className={`pointer-events-none relative ${className}`}>
      {Comp && (
        <Comp
          className="animate-[wire-in_900ms_cubic-bezier(0.23,1,0.32,1)_both]"
          // The component sets position: relative inline; override it to fill the box.
          style={{ position: "absolute", inset: 0 }}
          src="/models/switch.svg"
          lineColor="rgb(11 14 20)"
          lineWidth={1}
          hiddenLines={0.18}
          topology={0.06}
          nodes
          nodeSize={2}
          nodeColor="#2f6bff"
          glow={0.5}
          scan={0.7}
          scanSpeed={0.6}
          depth={0.42}
          scale={3.4}
          floatIntensity={0.6}
          rotationIntensity={0.8}
          floatSpeed={1.2}
          orbit={false}
          autoRotate
          autoRotateSpeed={0.8}
        />
      )}
    </div>
  );
}
