import { useEffect, useState } from "react";

/** Linha fina no topo que mostra a posição da leitura na página. */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div
        className="h-full bg-gradient-to-r from-[#00FF41]/25 via-[#00FF41] to-[#b7ffc7] shadow-[0_0_14px_rgba(0,255,65,0.7)]"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}