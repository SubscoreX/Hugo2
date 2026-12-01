import { useEffect, useRef } from "react";

const LINK_DISTANCE = 150;

/**
 * Rede de linhas de dados animada: nós que se movem, ligações por proximidade
 * e pulsos luminosos a percorrer cada ligação. O cursor atrai as linhas.
 */
export default function DataLines() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let nodes = [];
    let raf = 0;
    let resizeTimer;
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 768 ? 15 : Math.min(44, Math.round(width / 34));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: 0.7 + Math.random() * 1.3,
      }));
    };

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      if (!reduced) {
        nodes.forEach((n) => {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        });
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > LINK_DISTANCE) continue;
          const strength = 1 - dist / LINK_DISTANCE;

          ctx.strokeStyle = `rgba(0, 255, 65, ${strength * 0.20})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          if (!reduced) {
            const phase = ((time / 2600 + i * 0.17 + j * 0.11) % 1 + 1) % 1;
            ctx.fillStyle = `rgba(198, 255, 206, ${strength * 0.55})`;
            ctx.beginPath();
            ctx.arc(a.x + (b.x - a.x) * phase, a.y + (b.y - a.y) * phase, 1.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        const pdist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pdist < 200) {
          ctx.strokeStyle = `rgba(0, 255, 65, ${(1 - pdist / 200) * 0.42})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      nodes.forEach((n) => {
        ctx.fillStyle = "rgba(0, 255, 65, 0.48)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduced) raf = window.requestAnimationFrame(render);
    };

    const onPointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (reduced) render(0);
      }, 220);
    };

    resize();
    render(0);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[-9] overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full opacity-70" />
    </div>
  );
}