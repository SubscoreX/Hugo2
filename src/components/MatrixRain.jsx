import { useEffect, useRef } from "react";

/**
 * Chuva de bits (0 e 1) em canvas, fixa atrás de todo o conteúdo.
 * - menos colunas e menos frames em ecrãs pequenos
 * - respeita prefers-reduced-motion (desenha um frame estático)
 */
export default function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let columns = [];
    let width = 0;
    let height = 0;
    let fontSize = 15;
    let raf = 0;
    let lastDraw = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fontSize = width < 768 ? 18 : 15;
      const count = Math.ceil(width / fontSize);
      columns = Array.from({ length: count }, () => ({
        y: Math.random() * -34,
        speed: 0.55 + Math.random() * 0.85,
      }));
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, width, height);
    };

    const draw = (now) => {
      const isMobile = width < 768;
      const interval = isMobile ? 80 : 50;
      if (now - lastDraw >= interval) {
        lastDraw = now;
        ctx.fillStyle = "rgba(5, 5, 5, 0.10)";
        ctx.fillRect(0, 0, width, height);
        ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;
        for (let i = 0; i < columns.length; i += 1) {
          const col = columns[i];
          const x = i * fontSize;
          const y = col.y * fontSize;
          const head = Math.random() > 0.962;
          ctx.fillStyle = head ? "rgba(214, 255, 220, 0.95)" : "rgba(0, 255, 65, 0.60)";
          ctx.fillText(Math.random() > 0.5 ? "1" : "0", x, y);
          if (y > height + fontSize && Math.random() > 0.976) col.y = -Math.random() * 18;
          col.y += col.speed;
        }
      }
      raf = window.requestAnimationFrame(draw);
    };

    resize();

    if (reduced) {
      ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;
      for (let i = 0; i < columns.length; i += 1) {
        for (let j = 0; j < 12; j += 1) {
          ctx.fillStyle = "rgba(0, 255, 65, 0.20)";
          ctx.fillText(Math.random() > 0.5 ? "1" : "0", i * fontSize, (j + 1) * fontSize * 1.7);
        }
      }
    } else {
      raf = window.requestAnimationFrame(draw);
    }

    let resizeTimer;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 220);
    };

    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full opacity-[0.38]" />
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(0,255,65,0.10),transparent_60%)]" />
      <div className="absolute inset-x-0 top-0 h-px scanline bg-gradient-to-r from-transparent via-[#00FF41]/60 to-transparent" />
    </div>
  );
}