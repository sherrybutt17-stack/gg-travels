"use client";

import { ReactLenis } from "lenis/react";
import { LazyMotion, MotionConfig, domAnimation, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    // LazyMotion + `m` components ship only the animation features we use (no layout engine).
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 120, damping: 20, mass: 0.8 }}>
        {reduce ? children : <ReactLenis root options={{ lerp: 0.1, anchors: true }}>{children}</ReactLenis>}
      </MotionConfig>
    </LazyMotion>
  );
}
