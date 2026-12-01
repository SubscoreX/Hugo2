import { useEffect, useRef } from "react";

/** Halo suave que segue o cursor — só em dispositivos com ponteiro fino. */
export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    let frame = 0;
    let x = 0;
    let y = 0;

    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        node.style.transform = `translate3d(${x - 220}px, ${y - 220}px, 0)`;
        node.style.opacity = "1";
      });
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[-8] hidden h-[440px] w-[440px] rounded-full opacity-0 transition-opacity duration-700 md:block"
      style={{
        background:
          "radial-gradient(circle, rgba(0,255,65,0.10), rgba(0,255,65,0.03) 45%, transparent 70%)",
      }}
    />
  );
}