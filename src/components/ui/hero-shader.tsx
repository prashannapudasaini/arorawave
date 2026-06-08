"use client";

import { MeshGradient } from "@paper-design/shaders-react";
import type { ReactNode } from "react";

interface ShaderBackgroundProps {
  children: ReactNode;
  className?: string;
}

export function ShaderBackground({ children, className }: ShaderBackgroundProps) {
  return (
    <div className={`relative isolate overflow-hidden ${className ?? ""}`}>
      <MeshGradient
        className="absolute inset-0 h-full w-full"
        colors={["#1a0608", "#3d0f12", "#6b1a1f", "#a8323a", "#e8d9a8"]}
        distortion={0.85}
        swirl={0.35}
        speed={0.35}
      />
      <MeshGradient
        className="absolute inset-0 h-full w-full opacity-50 mix-blend-overlay"
        colors={["#000000", "#5c1a1b", "#d4af6a", "#000000"]}
        distortion={1}
        swirl={0.6}
        speed={0.2}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
