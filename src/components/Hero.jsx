import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Download, Mail, ShieldCheck } from "lucide-react";
import { profile, stats } from "@/data/portfolio";

const BOOT_LINES = [
  "init portfolio.sys --profile=hugo",
  "load modules: networking / systems / cybersecurity",
  "integrity check ................ OK",
  "access level: RECRUITER",
];

export default function Hero() {
  const [booted, setBooted] = useState(0);
  const [typed, setTyped] = useState("");
  const [clock, setClock] = useState(null);

  useEffect(() => {
    const tick = () => {
      setClock(
        new Date().toLocaleTimeString("pt-PT", {
          timeZone: "Europe/Lisbon",
          hour12: false,
        })
      );
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBooted(BOOT_LINES.length);
      setTyped(profile.tagline);
      return undefined;
    }

    let line = 0;
    const lineTimer = window.setInterval(() => {
      line += 1;
      setBooted(line);
      if (line >= BOOT_LINES.length) window.clearInterval(lineTimer);
    }, 420);

    const startTyping = window.setTimeout(() => {
      let i = 0;
      const typer = window.setInterval(() => {
        i += 1;
        setTyped(profile.tagline.slice(0, i));
        if (i >= profile.tagline.length) window.clearInterval(typer);
      }, 22);
    }, 420 * BOOT_LINES.length + 200);

    return () => {
      window.clearInterval(lineTimer);
      window.clearTimeout(startTyping);
    };
  }, []);

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center pt-24 pb-16">
      <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00FF41]/25 bg-[#00FF41]/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.28em] text-[#00FF41]/90">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00FF41] opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00FF41]" />
            </span>
            Sistema online · {profile.location}
          </div>

          <h1 className="mt-6 font-heading text-[13vw] font-light leading-[0.92] tracking-tight text-white sm:text-6xl lg:text-[5.2rem]">
            <span className="block">HUGO</span>
            <span className="block text-[#00FF41] text-glow">{profile.lastName.toUpperCase()}</span>
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] text-white/55 sm:text-xs">
            <span className="text-[#00FF41]">Engenheiro Informático</span>
            <span className="text-white/20">/</span>
            <span>IT Systems</span>
            <span className="text-white/20">/</span>
            <span>Networking</span>
            <span className="text-white/20">/</span>
            <span>Cybersecurity</span>
          </div>

          <div className="panel brackets mt-8 max-w-xl rounded-xl p-4 sm:p-5">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
              <span className="h-2 w-2 rounded-full bg-[#00FF41]/70" />
              hugo@esperanco:~
            </div>
            <div className="mt-3 space-y-1 font-mono text-[11px] leading-relaxed text-white/45 sm:text-xs">
              {BOOT_LINES.slice(0, booted).map((l) => (
                <p key={l}>
                  <span className="text-[#00FF41]/70">$</span> {l}
                </p>
              ))}
            </div>
            <p className="mt-3 font-mono text-sm leading-relaxed text-[#E0E0E0] sm:text-base">
              <span className="text-[#00FF41]">&gt;</span> {typed}
              <span className="ml-0.5 inline-block h-4 w-[8px] translate-y-0.5 bg-[#00FF41] cursor-blink" />
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#sobre"
              className="group inline-flex items-center gap-2 rounded-full bg-[#00FF41] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#04120a] transition-all duration-300 hover:shadow-[0_0_35px_-6px_rgba(0,255,65,0.85)]"
            >
              Explorar portfólio
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <Link
              to="/cv"
              className="inline-flex items-center gap-2 rounded-full border border-[#00FF41]/40 bg-[#00FF41]/5 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#00FF41] transition-all duration-300 hover:bg-[#00FF41]/15"
            >
              <Download className="h-3.5 w-3.5" />
              Descarregar CV
            </Link>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/65 transition-all duration-300 hover:border-white/40 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              Contactar
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-[#050505]/80 px-4 py-4 transition-colors duration-300 hover:bg-[#00FF41]/5"
              >
                <p className="font-heading text-xl text-[#00FF41]">{s.value}</p>
                <p className="mt-1 font-mono text-[9px] uppercase leading-tight tracking-[0.12em] text-white/40">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="panel brackets relative rounded-2xl p-6">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
              <span>security_status.log</span>
              <span className="text-[#00FF41]">live</span>
            </div>
            <div className="mt-5 space-y-4 font-mono text-xs">
              {[
                { k: "perfil", v: profile.shortRole },
                { k: "localização", v: profile.location },
                { k: "foco", v: "Redes · Sistemas · Cibersegurança" },
                { k: "formação", v: "Cisco NetAcad · Microsoft Learn" },
                { k: "hora local", v: clock ? `${clock} · WET` : "--:--:--" },
                { k: "estado", v: profile.availability },
              ].map((row) => (
                <div key={row.k} className="border-b border-white/5 pb-3 last:border-0">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">{row.k}</p>
                  <p className="mt-1 text-white/75">{row.v}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 rounded-lg border border-[#00FF41]/25 bg-[#00FF41]/5 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#00FF41]/80">
              <ShieldCheck className="h-3.5 w-3.5" />
              {profile.availability}
            </div>
          </div>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Descer para a secção seguinte"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[9px] uppercase tracking-[0.3em] text-white/30 transition-colors hover:text-[#00FF41] sm:flex"
      >
        scroll
        <ArrowDown className="scroll-hint h-4 w-4" />
      </a>
    </section>
  );
}