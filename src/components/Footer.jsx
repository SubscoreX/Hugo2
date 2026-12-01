import { Link } from "@tanstack/react-router";
import { navLinks, profile } from "@/data/portfolio";
import { useAuth } from "@/lib/AuthContext";

export default function Footer() {
  const { isAuthenticated, navigateToLogin } = useAuth();

  return (
    <footer className="border-t border-white/8 bg-[#040404]/80">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-mono text-xs text-white/70">
              <span className="text-[#00FF41]">hugo</span>
              <span className="text-white/30">@</span>
              <span className="text-white/55">esperanco</span>
              <span className="text-[#00FF41]/60">:~$</span>
            </p>
            <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-white/40">
              {profile.fullName} — {profile.shortRole}. Portfólio profissional com CV digital de acesso
              protegido.
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-white/30">secções</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-[12px] text-white/45 transition-colors hover:text-[#00FF41]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-white/30">contacto</p>
            <ul className="mt-3 space-y-1.5 text-[12px]">
              <li>
                {isAuthenticated ? (
                  <a href={`mailto:${profile.email}`} className="text-white/45 transition-colors hover:text-[#00FF41]">
                    {profile.email}
                  </a>
                ) : (
                  <span className="text-white/25">••••••@••••••.com</span>
                )}
              </li>
              <li>
                {isAuthenticated ? (
                  <a
                    href={`tel:${profile.phone.replace(/\s/g, "")}`}
                    className="text-white/45 transition-colors hover:text-[#00FF41]"
                  >
                    {profile.phone}
                  </a>
                ) : (
                  <span className="text-white/25">+••• ••• •••</span>
                )}
              </li>
              {!isAuthenticated && (
                <li>
                  <button
                    type="button"
                    onClick={() => navigateToLogin()}
                    className="text-[#00FF41]/80 transition-colors hover:text-[#00FF41]"
                  >
                    Entrar para ver contactos
                  </button>
                </li>
              )}
              <li className="text-white/35">{profile.location}</li>
              <li>
                <Link to="/cv" className="text-[#00FF41]/80 transition-colors hover:text-[#00FF41]">
                  Currículo protegido
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/8 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-white/25 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.fullName}</p>
          <p>built with intent · secured by design</p>
        </div>
      </div>
    </footer>
  );
}