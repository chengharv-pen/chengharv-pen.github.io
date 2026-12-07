import { useEffect, useRef } from "react";

// An animated scatter plot: points from a few Gaussian clusters wander around
// centroids that drift slowly. Points near the pointer light up and draw a
// line to their centroid, like a k-means assignment step.

const PALETTE = ["61, 220, 151", "255, 180, 84", "167, 139, 250", "90, 176, 255"]; // mint, amber, violet, sky
const GRID = 64;

function gaussian() {
  // Box-Muller transform
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export default function ClusterCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let clusters = [];
    let points = [];
    let frame = 0;
    let running = false;
    let t = 0;
    const pointer = { x: -9999, y: -9999 };

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const wide = width > 900;
      // On wide screens keep the clusters to the right of the text.
      const x0 = wide ? width * 0.55 : width * 0.1;
      const x1 = width * 0.92;
      const spread = Math.min(width, height) * (wide ? 0.075 : 0.09);

      clusters = PALETTE.map((color, i) => ({
        color,
        hx: x0 + ((x1 - x0) * (i % 2 ? 0.75 : 0.25)) + (Math.random() - 0.5) * 40,
        hy: height * (i < 2 ? 0.32 : 0.68) + (Math.random() - 0.5) * 40,
        phase: Math.random() * Math.PI * 2,
        x: 0,
        y: 0,
      }));

      const perCluster = wide ? 70 : 40;
      points = [];
      clusters.forEach((c, ci) => {
        for (let i = 0; i < perCluster; i++) {
          points.push({
            c: ci,
            ox: gaussian() * spread,
            oy: gaussian() * spread,
            speed: 0.3 + Math.random() * 0.7,
            phase: Math.random() * Math.PI * 2,
            r: 1.2 + Math.random() * 1.6,
          });
        }
      });
    }

    function drawGrid() {
      ctx.strokeStyle = "rgba(230, 237, 243, 0.045)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = GRID; x < width; x += GRID) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = GRID; y < height; y += GRID) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      drawGrid();

      for (const c of clusters) {
        c.x = c.hx + Math.cos(t * 0.25 + c.phase) * 28;
        c.y = c.hy + Math.sin(t * 0.18 + c.phase) * 22;
      }

      const reach = 130;
      ctx.lineWidth = 1;
      for (const p of points) {
        const c = clusters[p.c];
        const x = c.x + p.ox + Math.cos(t * p.speed + p.phase) * 6;
        const y = c.y + p.oy + Math.sin(t * p.speed * 0.8 + p.phase) * 6;
        const d = Math.hypot(x - pointer.x, y - pointer.y);
        const near = d < reach;

        if (near) {
          ctx.strokeStyle = `rgba(${c.color}, ${0.5 * (1 - d / reach)})`;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(c.x, c.y);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${c.color}, ${near ? 0.95 : 0.45})`;
        ctx.beginPath();
        ctx.arc(x, y, near ? p.r + 1 : p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Centroids: ring + crosshair.
      for (const c of clusters) {
        ctx.strokeStyle = `rgba(${c.color}, 0.9)`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 7, 0, Math.PI * 2);
        ctx.moveTo(c.x - 12, c.y);
        ctx.lineTo(c.x + 12, c.y);
        ctx.moveTo(c.x, c.y - 12);
        ctx.lineTo(c.x, c.y + 12);
        ctx.stroke();
      }
    }

    function loop() {
      t += 1 / 60;
      draw();
      frame = requestAnimationFrame(loop);
    }

    function start() {
      if (running || reduceMotion) return;
      running = true;
      frame = requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(frame);
    }

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (!running) draw();
    }

    let resizeTimer;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        build();
        draw();
      }, 150);
    }

    build();
    draw();
    start();

    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    visibility.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      clearTimeout(resizeTimer);
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="clusters" aria-hidden="true" />;
}
