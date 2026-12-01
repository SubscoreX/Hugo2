import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Voltar ao topo"
      className="fixed bottom-6 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#00FF41]/40 bg-[#050505]/90 text-[#00FF41] backdrop-blur-md transition-all duration-300 hover:bg-[#00FF41]/15 hover:shadow-[0_0_25px_-6px_rgba(0,255,65,0.9)] sm:bottom-8 sm:right-8"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}