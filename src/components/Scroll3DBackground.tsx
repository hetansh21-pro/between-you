"use client";

import { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
  hub?: boolean;
}

interface Edge {
  a: number;
  b: number;
  accent?: boolean;
}

function buildArchitectural3DGeometry(): { vertices: Vec3[]; edges: Edge[] } {
  const vertices: Vec3[] = [];
  const edges: Edge[] = [];

  const phi = (1 + Math.sqrt(5)) / 2;
  const rawIco: [number, number, number][] = [
    [-1, phi, 0],
    [1, phi, 0],
    [-1, -phi, 0],
    [1, -phi, 0],
    [0, -1, phi],
    [0, 1, phi],
    [0, -1, -phi],
    [0, 1, -phi],
    [phi, 0, -1],
    [phi, 0, 1],
    [-phi, 0, -1],
    [-phi, 0, 1],
  ];

  for (const [x, y, z] of rawIco) {
    const len = Math.hypot(x, y, z);
    vertices.push({
      x: (x / len) * 1.15,
      y: (y / len) * 1.15,
      z: (z / len) * 1.15,
      hub: true,
    });
  }

  for (let i = 0; i < 12; i++) {
    for (let j = i + 1; j < 12; j++) {
      const dx = vertices[i].x - vertices[j].x;
      const dy = vertices[i].y - vertices[j].y;
      const dz = vertices[i].z - vertices[j].z;
      if (Math.hypot(dx, dy, dz) < 1.35) {
        edges.push({ a: i, b: j, accent: (i + j) % 3 === 0 });
      }
    }
  }

  const outerOffset = 12;
  const s = 1.72;
  const cubeCoords: [number, number, number][] = [
    [-s, -s, -s],
    [s, -s, -s],
    [s, s, -s],
    [-s, s, -s],
    [-s, -s, s],
    [s, -s, s],
    [s, s, s],
    [-s, s, s],
  ];

  for (const [x, y, z] of cubeCoords) {
    vertices.push({ x, y, z, hub: false });
  }

  const cubePairs: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ];

  for (const [a, b] of cubePairs) {
    edges.push({ a: outerOffset + a, b: outerOffset + b, accent: false });
  }

  for (let c = 0; c < 8; c++) {
    const cubeVert = vertices[outerOffset + c];
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < 12; i++) {
      const d = Math.hypot(
        cubeVert.x - vertices[i].x,
        cubeVert.y - vertices[i].y,
        cubeVert.z - vertices[i].z
      );
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    edges.push({ a: outerOffset + c, b: bestIdx, accent: true });
  }

  return { vertices, edges };
}

export function Scroll3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const { vertices, edges } = buildArchitectural3DGeometry();

    let width = window.innerWidth;
    let height = window.innerHeight;
    let maxScroll = Math.max(
      document.documentElement.scrollHeight - height,
      1
    );
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const configureCanvas = (w: number, h: number) => {
      width = w;
      height = h;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maxScroll = Math.max(document.documentElement.scrollHeight - height, 1);
    };

    configureCanvas(width, height);

    const handleResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      // Ignore small mobile browser URL-bar height changes during scroll to avoid mid-scroll jank
      if (nextW === width && Math.abs(nextH - height) < 140) {
        maxScroll = Math.max(document.documentElement.scrollHeight - nextH, 1);
        return;
      }
      configureCanvas(nextW, nextH);
    };

    const resizeObserver = new ResizeObserver(() => {
      maxScroll = Math.max(document.documentElement.scrollHeight - height, 1);
    });
    resizeObserver.observe(document.body);

    let targetScrollRatio = Math.min(
      Math.max(window.scrollY / maxScroll, 0),
      1
    );
    let currentScrollRatio = targetScrollRatio;
    let pointerX = 0;
    let pointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    const handleScroll = () => {
      targetScrollRatio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX = (e.clientX / Math.max(width, 1) - 0.5) * 0.28;
      pointerY = (e.clientY / Math.max(height, 1) - 0.5) * 0.28;
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let rafId = 0;
    let time = 0;

    const renderFrame = () => {
      if (!prefersReducedMotion) {
        time += 0.004;
      }

      currentScrollRatio += (targetScrollRatio - currentScrollRatio) * 0.1;
      currentPointerX += (pointerX - currentPointerX) * 0.06;
      currentPointerY += (pointerY - currentPointerY) * 0.06;

      // Update top progress bar directly via GPU transform (zero React re-renders)
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${targetScrollRatio})`;
      }

      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 768;
      const mobileFade = isMobile ? 0.34 : 1;

      const rotY =
        currentScrollRatio * Math.PI * 2.0 + time * 0.65 + currentPointerX;
      const rotX =
        0.42 +
        currentScrollRatio * Math.PI * 1.1 +
        Math.sin(time * 0.55) * 0.1 -
        currentPointerY;
      const rotZ = currentScrollRatio * 0.75 + time * 0.18;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosZ = Math.cos(rotZ);
      const sinZ = Math.sin(rotZ);

      const baseScale = isMobile
        ? Math.min(width, height) * 0.26
        : Math.min(width, height) * 0.31;
      const centerX = isMobile
        ? width * 0.5
        : width * (0.76 - currentScrollRatio * 0.5);
      const centerY = height * 0.48;
      const cameraDistance = 4.6;

      const projected = vertices.map((v) => {
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.x * sinY + v.z * cosY;

        const y2 = v.y * cosX - z1 * sinX;
        const z2 = v.y * sinX + z1 * cosX;

        const x3 = x1 * cosZ - y2 * sinZ;
        const y3 = x1 * sinZ + y2 * cosZ;

        const perspective = cameraDistance / (cameraDistance - z2);
        return {
          sx: centerX + x3 * baseScale * perspective,
          sy: centerY + y3 * baseScale * perspective,
          depth: z2,
          scale: perspective,
          hub: v.hub,
        };
      });

      // Soft ambient Brand Blue halo on pure white background
      const halo = ctx.createRadialGradient(
        centerX,
        centerY,
        baseScale * 0.1,
        centerX,
        centerY,
        baseScale * 2.0
      );
      halo.addColorStop(0, `rgba(0, 51, 252, ${(0.06 * (isMobile ? 0.65 : 1)).toFixed(3)})`);
      halo.addColorStop(0.6, `rgba(220, 228, 255, ${(0.07 * (isMobile ? 0.65 : 1)).toFixed(3)})`);
      halo.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(centerX, centerY, baseScale * 2.0, 0, Math.PI * 2);
      ctx.fill();

      const sortedEdges = edges
        .map((edge) => ({
          edge,
          avgDepth: (projected[edge.a].depth + projected[edge.b].depth) * 0.5,
        }))
        .sort((m, n) => m.avgDepth - n.avgDepth);

      for (const { edge, avgDepth } of sortedEdges) {
        const p1 = projected[edge.a];
        const p2 = projected[edge.b];
        const depthFactor = Math.min(Math.max((avgDepth + 1.8) / 3.6, 0.15), 1);

        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);

        if (edge.accent) {
          ctx.strokeStyle = `rgba(0, 51, 252, ${((0.07 + depthFactor * 0.14) * mobileFade).toFixed(3)})`;
          ctx.lineWidth = isMobile ? 1.4 : 0.95 + depthFactor * 0.9;
        } else {
          ctx.strokeStyle = `rgba(55, 95, 240, ${((0.06 + depthFactor * 0.12) * mobileFade).toFixed(3)})`;
          ctx.lineWidth = isMobile ? 1.2 : 0.8 + depthFactor * 0.8;
        }
        ctx.stroke();
      }

      const sortedVerts = [...projected].sort((m, n) => m.depth - n.depth);
      for (const pt of sortedVerts) {
        const depthFactor = Math.min(Math.max((pt.depth + 1.8) / 3.6, 0.15), 1);
        const radius = (pt.hub ? 3.2 : 2.3) * pt.scale;

        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2);
        // Logo-matched: Brand Green (#15A82B) highlights primary hub connectors; Brand Blue (#0033FC) marks secondary nodes
        ctx.fillStyle = pt.hub
          ? `rgba(21, 168, 43, ${((0.18 + depthFactor * 0.30) * mobileFade).toFixed(3)})`
          : `rgba(0, 51, 252, ${((0.12 + depthFactor * 0.22) * mobileFade).toFixed(3)})`;
        ctx.fill();

        if (!isMobile && pt.hub && depthFactor > 0.55) {
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, radius + 2.8, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(21, 168, 43, ${(depthFactor * 0.28).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <>
      {/* Top Scroll Progress Indicator (GPU transform, zero React re-renders) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 h-[2.5px] w-full bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-navy-950 via-navy-900 to-muted-blue-400 will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Dedicated GPU-composited 3D Scroll Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 will-change-transform"
        style={{ transform: "translateZ(0)" }}
      />
    </>
  );
}
