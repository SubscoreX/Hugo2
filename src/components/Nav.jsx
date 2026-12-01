import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Terminal, LogOut, User } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { useAuth } from "@/lib/AuthContext";
import MotionToggle from "@/components/MotionToggle";
import { cn } from "@/lib/utils";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, isLoadingAuth, logout, navigateToLogin } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-white/10 bg-[#050505]/85 backdrop-blur-xl" : "border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-2 font-mono text-xs text-white/70">
          <span className="text-[#00FF41]">hugo</span>
          <span className="text-white/30">@</span>
          <span className="text-white/60">esperanco</span>
          <span className="text-[#00FF41]/60">:~$</span>
          <span className="ml-1 hidden h-4 w-[7px] bg-[#00FF41]/80 cursor-blink sm:block" />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.slice(0, 8).map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="rounded px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 transition-colors duration-300 hover:text-[#00FF41]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/cv"
            className="hidden items-center gap-2 rounded-full border border-[#00FF41]/40 bg-[#00FF41]/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#00FF41] transition-all duration-300 hover:bg-[#00FF41]/20 hover:shadow-[0_0_25px_-5px_rgba(0,255,65,0.6)] sm:flex"
          >
            <Terminal className="h-3.5 w-3.5" />
            Currículo
          </Link>

          {!isLoadingAuth && !isAuthenticated && (
            <button
              type="button"
              onClick={() => navigateToLogin()}
              className="hidden rounded-full border border-white/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/65 transition-colors hover:border-white/40 hover:text-white sm:block"
            >
              Entrar
            </button>
          )}

          {!isLoadingAuth && isAuthenticated && (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-white/50">
                <User className="h-3 w-3 text-[#00FF41]" />
                {user?.full_name?.split(" ")[0] || "sessão"}
              </span>
              <button
                type="button"
                onClick={() => logout()}
                aria-label="Terminar sessão"
                className="rounded-full border border-white/10 p-2 text-white/45 transition-colors hover:text-[#00FF41]"
              >
              <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <MotionToggle />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="rounded-full border border-white/15 p-2 text-white/70 transition-colors hover:border-[#00FF41]/50 hover:text-[#00FF41] lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#050505]/97 px-5 pb-8 pt-4 backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-3 font-mono text-xs uppercase tracking-[0.15em] text-white/60 transition-colors hover:bg-[#00FF41]/10 hover:text-[#00FF41]"
              >
                <Terminal className="h-3 w-3 opacity-50" />
                {link.label}
              </a>
            ))}
          </div>
          {!isLoadingAuth && !isAuthenticated && (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigateToLogin();
              }}
              className="mt-4 w-full rounded-full border border-[#00FF41]/40 bg-[#00FF41]/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#00FF41]"
            >
              Entrar para ver o CV
            </button>
          )}
        </div>
      )}
    </header>
  );
}