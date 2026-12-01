"use client";

import React, { useRef, Suspense } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import {
  EffectComposer,
  Noise,
  Vignette,
  ChromaticAberration,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

import { GothicComponentScene } from "../../scenes/GothicComponentScene";
import { InteractiveGothicBackground } from "../InteractiveGothicBackground";
import {
  metrics,
  scroll,
  startScrollMetrics,
} from "@/shared/lib/scroll-metrics";

const CA_OFFSET = new THREE.Vector2(0.0015, 0.0015);

// Renders only while something visible is moving: the hero, the about
// section and the ring's return near the end. In between (the gallery) the
// canvas is an empty dark frame, so the render loop is stopped.
function RenderGovernor() {
  const setFrameloop = useThree((s) => s.setFrameloop);
  const invalidate = useThree((s) => s.invalidate);

  React.useEffect(() => {
    let current: "always" | "never" = "always";
    let idleSince = 0;
    const apply = () => {
      const p = scroll.progress;
      const inQuietZone =
        p > metrics.aboutEnd + 0.04 && p < metrics.pactStart - 0.06;
      const want = document.hidden || inQuietZone ? "never" : "always";
      if (want === "never" && current === "always") {
        // let the ring finish easing out before freezing the frame
        if (!idleSince) idleSince = performance.now();
        if (performance.now() - idleSince < 1200 && !document.hidden) return;
      } else {
        idleSince = 0;
      }
      if (want !== current) {
        current = want;
        setFrameloop(want);
        if (want === "always") invalidate();
      }
    };
    const id = window.setInterval(apply, 250);
    window.addEventListener("scroll", apply, { passive: true });
    document.addEventListener("visibilitychange", apply);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("scroll", apply);
      document.removeEventListener("visibilitychange", apply);
    };
  }, [setFrameloop, invalidate]);

  return null;
}

export function GlobalCanvas() {
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    const stop = startScrollMetrics();
    return () => {
      window.removeEventListener("resize", handleResize);
      stop();
    };
  }, []);

  if (isMobile) return null;

  return (
    <div className="fixed inset-0 z-0">
      <div
        ref={canvasWrapperRef}
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ opacity: 0, transition: "opacity 0.4s ease" }}
      >
        <Canvas
          camera={{ position: [0, 0, 8], fov: 35 }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.setClearColor(new THREE.Color("#050505"), 1);
            if (canvasWrapperRef.current) {
              canvasWrapperRef.current.style.opacity = "1";
            }
          }}
          eventSource={
            typeof window !== "undefined" ? document.body : undefined
          }
          eventPrefix="client"
        >
          <RenderGovernor />
          <Suspense fallback={null}>
            <InteractiveGothicBackground />

            <ambientLight intensity={0.35} />
            <spotLight
              position={[3, 8, 4]}
              angle={0.5}
              penumbra={1}
              intensity={30}
              color="#ffffff"
            />
            <pointLight
              position={[-2, -5, -2]}
              intensity={50}
              color="#22c55e"
              distance={10}
              decay={2}
            />

            <GothicComponentScene />

            <EffectComposer multisampling={0}>
              <Noise opacity={0.5} premultiply blendFunction={BlendFunction.OVERLAY} />
              <Vignette eskil={false} offset={0.15} darkness={1.2} />
              <ChromaticAberration offset={CA_OFFSET} />
            </EffectComposer>
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}
