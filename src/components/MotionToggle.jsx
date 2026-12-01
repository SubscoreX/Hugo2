import { useEffect, useState } from "react";
import { Zap, ZapOff } from "lucide-react";

const KEY = "portfolio-reduce-motion";

/** Alterna a redução de animações (Matrix, revelações e transições). */
export default function MotionToggle() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(KEY);
    const prefers = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const active = stored === null ? prefers : stored === "1";
    setReduced(active);
    document.documentElement.classList.toggle("reduce-motion", active);
  }, []);

  const toggle = () => {
    const next = !reduced;
    setReduced(next);
    window.localStorage.setItem(KEY, next ? "1" : "0");
    document.documentElement.classList.toggle("reduce-motion", next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={reduced}
      aria-label={reduced ? "Ativar animações" : "Reduzir animações"}
      title={reduced ? "Ativar animações" : "Reduzir animações"}
      className="rounded-full border border-white/15 p-2 text-white/50 transition-colors hover:border-[#00FF41]/50 hover:text-[#00FF41]"
    >
      {reduced ? <ZapOff className="h-4 w-4" /> : <Zap className="h-4 w-4" />}
    </button>
  );
}