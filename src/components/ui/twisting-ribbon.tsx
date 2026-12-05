"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface RibbonColors {
  face?: string;
  foldA?: string;
  foldB?: string;
  foldC?: string;
}

export interface TwistingRibbonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of segments along the ribbon. Higher = smoother but more expensive (default 400). */
  segments?: number;
  /** Speed of the wave motion (default 0.018) */
  waveSpeed?: number;
  /** Scale factor for the wave amplitude (default 1) */
  waveAmplitude?: number;
  /** Number of full twists along the ribbon length (default 6) */
  twistCycles?: number;
  /** Custom colors for light mode (accepts hex strings like "#ff3c0a") */
  lightColors?: RibbonColors;
  /** Custom colors for dark mode (accepts hex strings like "#1e2024") */
  darkColors?: RibbonColors;
}

type RGB = [number, number, number];
type Point = { x: number; y: number };

function hexToRgb(hex: string): RGB {
  hex = hex.replace(/^#/, "");
  if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
  const num = parseInt(hex, 16);
  return [num >> 16, (num >> 8) & 255, num & 255];
}

export function TwistingRibbon({
  className,
  style,
  segments = 400,
  waveSpeed = 0.018,
  waveAmplitude = 1,
  twistCycles = 6,
  lightColors,
  darkColors,
  ...props
}: TwistingRibbonProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // String key supaya objek warna baru di tiap render tidak me-restart animasi
  const lightKey = JSON.stringify(lightColors ?? {});
  const darkKey = JSON.stringify(darkColors ?? {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const light: RibbonColors = JSON.parse(lightKey);
    const dark: RibbonColors = JSON.parse(darkKey);

    // ── Configuration ───────────────────────────────────────────────────
    const RIBBON_HALF_W = 14;
    const RIBBON_X_SCALE = 1.4;
    const RIBBON_X_OFFSET = 0.2;

    // ── Wave / motion ───────────────────────────────────────────────────
    const WAVE1_FREQ = 3.5;
    const WAVE1_TIME_SPEED = 0.7;
    const WAVE1_AMP = 110 * waveAmplitude;
    const WAVE2_FREQ = 7.0;
    const WAVE2_TIME_SPEED = 1.1;
    const WAVE2_AMP = 30 * waveAmplitude;
    const TWIST_TIME_SPEED = 0.5;

    // ── Color palette ───────────────────────────────────────────────────
    const L_COLOR_FACE: RGB = light.face ? hexToRgb(light.face) : [255, 60, 10];
    const L_COLOR_FOLD_A: RGB = light.foldA ? hexToRgb(light.foldA) : [180, 255, 0];
    const L_COLOR_FOLD_B: RGB = light.foldB ? hexToRgb(light.foldB) : [60, 80, 255];
    const L_COLOR_FOLD_C: RGB = light.foldC ? hexToRgb(light.foldC) : [0, 220, 255];
    const L_SHADOW = "rgba(80, 60, 40, " + 14 / 255 + ")";
    const L_EDGE = "rgba(0, 0, 0, " + 22 / 255 + ")";

    const D_COLOR_FACE: RGB = dark.face ? hexToRgb(dark.face) : [255, 60, 10];
    const D_COLOR_FOLD_A: RGB = dark.foldA ? hexToRgb(dark.foldA) : [180, 255, 0];
    const D_COLOR_FOLD_B: RGB = dark.foldB ? hexToRgb(dark.foldB) : [60, 80, 255];
    const D_COLOR_FOLD_C: RGB = dark.foldC ? hexToRgb(dark.foldC) : [0, 220, 255];
    const D_SHADOW = "rgba(0, 0, 0, " + 120 / 255 + ")";
    const D_EDGE = "rgba(255, 255, 255, " + 30 / 255 + ")";

    const COLOR_CYCLE_FREQ = 2.0;
    const COLOR_CYCLE_SPEED = 0.3;
    const FACE_BLEND_GAMMA = 1.2;

    const SHADOW_OFFSET_X = 4;
    const SHADOW_OFFSET_Y = 7;
    const EDGE_MIN_TWIST = 0.08;
    const EDGE_WEIGHT = 0.5;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let t = 0;
    let frameId = 0;
    let running = false;
    let onScreen = true;

    // Buffer dipakai ulang tiap frame (tanpa alokasi array baru)
    const pts: Point[] = Array.from({ length: segments + 1 }, () => ({ x: 0, y: 0 }));
    const tops: Point[] = Array.from({ length: segments + 1 }, () => ({ x: 0, y: 0 }));
    const bots: Point[] = Array.from({ length: segments + 1 }, () => ({ x: 0, y: 0 }));
    const twists = new Float32Array(segments + 1);

    // ── Sizing ──────────────────────────────────────────────────────────
    function resize() {
      const rect = container!.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw(); // tetap tampil benar walau sedang pause
    }

    // ── Geometry ────────────────────────────────────────────────────────
    function buildGeometry(time: number) {
      for (let i = 0; i <= segments; i++) {
        const progress = i / segments;
        pts[i].x = progress * width * RIBBON_X_SCALE - width * RIBBON_X_OFFSET;
        pts[i].y =
          height / 2 +
          Math.sin(progress * Math.PI * WAVE1_FREQ + time * WAVE1_TIME_SPEED) * WAVE1_AMP +
          Math.sin(progress * Math.PI * WAVE2_FREQ + time * WAVE2_TIME_SPEED) * WAVE2_AMP;
      }

      const last = segments;
      for (let i = 0; i <= segments; i++) {
        const a = i === 0 ? 0 : i - 1;
        const b = i === last ? last : i + 1;
        const dx = pts[b].x - pts[a].x;
        const dy = pts[b].y - pts[a].y;
        const len = Math.sqrt(dx * dx + dy * dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        const twist = Math.cos((i / segments) * Math.PI * twistCycles + time * TWIST_TIME_SPEED);
        const w = RIBBON_HALF_W * Math.abs(twist);
        const sign = twist >= 0 ? 1 : -1;
        twists[i] = twist;

        tops[i].x = pts[i].x + nx * w * sign;
        tops[i].y = pts[i].y + ny * w * sign;
        bots[i].x = pts[i].x - nx * w * sign;
        bots[i].y = pts[i].y - ny * w * sign;
      }
    }

    // ── Colors ──────────────────────────────────────────────────────────
    function lerp(a: RGB, b: RGB, f: number): RGB {
      return [
        Math.round(a[0] + (b[0] - a[0]) * f),
        Math.round(a[1] + (b[1] - a[1]) * f),
        Math.round(a[2] + (b[2] - a[2]) * f),
      ];
    }

    function ribbonColor(frac: number, twist: number, time: number, isDark: boolean) {
      const cycle = (((frac * COLOR_CYCLE_FREQ + time * COLOR_CYCLE_SPEED) % 1) + 1) % 1;
      const A = isDark ? D_COLOR_FOLD_A : L_COLOR_FOLD_A;
      const B = isDark ? D_COLOR_FOLD_B : L_COLOR_FOLD_B;
      const C = isDark ? D_COLOR_FOLD_C : L_COLOR_FOLD_C;
      const fold =
        cycle < 1 / 3
          ? lerp(A, B, cycle * 3)
          : cycle < 2 / 3
          ? lerp(B, C, (cycle - 1 / 3) * 3)
          : lerp(C, A, (cycle - 2 / 3) * 3);
      const face = isDark ? D_COLOR_FACE : L_COLOR_FACE;
      const [r, g, b] = lerp(fold, face, Math.pow(Math.abs(twist), FACE_BLEND_GAMMA));
      return `rgb(${r}, ${g}, ${b})`;
    }

    // ── Drawing ─────────────────────────────────────────────────────────
    function quadPath(i: number, ox: number, oy: number) {
      ctx!.moveTo(tops[i].x + ox, tops[i].y + oy);
      ctx!.lineTo(tops[i + 1].x + ox, tops[i + 1].y + oy);
      ctx!.lineTo(bots[i + 1].x + ox, bots[i + 1].y + oy);
      ctx!.lineTo(bots[i].x + ox, bots[i].y + oy);
      ctx!.closePath();
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");

      buildGeometry(t);

      // Bayangan: satu path, satu fill
      ctx!.fillStyle = isDark ? D_SHADOW : L_SHADOW;
      ctx!.beginPath();
      for (let i = 0; i < segments; i++) quadPath(i, SHADOW_OFFSET_X, SHADOW_OFFSET_Y);
      ctx!.fill();

      // Badan ribbon: warna berbeda per segmen
      for (let i = 0; i < segments; i++) {
        ctx!.fillStyle = ribbonColor(i / segments, twists[i], t, isDark);
        ctx!.beginPath();
        quadPath(i, 0, 0);
        ctx!.fill();
      }

      // Garis tepi: satu path, satu stroke
      ctx!.strokeStyle = isDark ? D_EDGE : L_EDGE;
      ctx!.lineWidth = EDGE_WEIGHT;
      ctx!.beginPath();
      for (let i = 0; i < segments; i++) {
        if (Math.abs(twists[i]) <= EDGE_MIN_TWIST) continue;
        ctx!.moveTo(tops[i].x, tops[i].y);
        ctx!.lineTo(tops[i + 1].x, tops[i + 1].y);
        ctx!.moveTo(bots[i].x, bots[i].y);
        ctx!.lineTo(bots[i + 1].x, bots[i + 1].y);
      }
      ctx!.stroke();
    }

    // ── Loop (pause saat di luar layar / tab tersembunyi) ───────────────
    function loop() {
      t += waveSpeed;
      draw();
      frameId = requestAnimationFrame(loop);
    }

    function start() {
      if (running) return;
      running = true;
      frameId = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(frameId);
    }

    function syncRunning() {
      if (onScreen && !document.hidden) start();
      else stop();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncRunning();
    });
    intersectionObserver.observe(container);

    document.addEventListener("visibilitychange", syncRunning);

    resize();
    syncRunning();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", syncRunning);
    };
  }, [segments, waveSpeed, waveAmplitude, twistCycles, lightKey, darkKey]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-full w-full overflow-hidden rounded-[12px] [contain:strict]",
        className
      )}
      style={style}
      {...props}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
        style={{ transform: "translateZ(0)", willChange: "transform" }}
      />
    </div>
  );
}

export default TwistingRibbon;