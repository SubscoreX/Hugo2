import { Link } from "@tanstack/react-router";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/portfolio";
import { useAuth } from "@/lib/AuthContext";
import { Eye, Github, Linkedin, Lock, Mail, MapPin, Phone, Send } from "lucide-react";

const MASK_EMAIL = "••••••@••••••.com";
const MASK_PHONE = "+••• ••• •••";

export default function Contact() {
  const { isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const unlocked = isAuthenticated;

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    "Contacto — portfólio de Hugo Esperanço"
  )}`;

  const channels = [
    {
      icon: Mail,
      label: "Email",
      value: unlocked ? profile.email : MASK_EMAIL,
      href: unlocked ? `mailto:${profile.email}` : "",
    },
    {
      icon: Phone,
      label: "Telemóvel",
      value: unlocked ? profile.phone : MASK_PHONE,
      href: unlocked ? `tel:${profile.phone.replace(/\s/g, "")}` : "",
    },
    { icon: MapPin, label: "Localização", value: profile.location, href: "" },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: profile.linkedin || "a adicionar",
      href: profile.linkedin,
    },
    {
      icon: Github,
      label: "GitHub",
      value: profile.github || "a adicionar",
      href: profile.github,
    },
  ];

  return (
    <section id="contacto" className="relative border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="10"
            label="Contacto"
            title="Vamos falar de infraestrutura, redes e segurança."
            description="Aberto a oportunidades em cibersegurança, administração de sistemas, redes e cloud — em Portugal ou remoto."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="grid gap-3 sm:grid-cols-2">
            {channels.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00FF41]/25 bg-[#00FF41]/8 text-[#00FF41]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/30">
                      {label}
                    </span>
                    <span className="mt-1 block truncate text-[13px] text-white/75">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="panel flex items-center gap-3 rounded-xl p-4"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-4"
                >
                  {content}
                </div>
              );
            })}
          </Reveal>

          <Reveal delay={120} className="panel brackets flex flex-col justify-between rounded-2xl p-6 sm:p-7">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#00FF41]/80">
                resposta rápida
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                O caminho mais direto é o email. Se preferires, liga — estou disponível para uma conversa
                técnica sobre o teu ambiente e os desafios da equipa.
              </p>
            </div>

            {!isLoadingAuth && !unlocked && (
              <div className="mt-6 flex flex-col items-center gap-3 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#00FF41]/40 bg-[#050505]/90 text-[#00FF41]">
                  <Lock className="h-4 w-4" />
                </span>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#00FF41]/80">
                  conteúdo encriptado
                </p>
                <p className="max-w-xs text-[12px] text-white/45">
                  Inicia sessão para veres o email e o telemóvel.
                </p>
                <Link
                  to="/register"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00FF41] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#04120a] transition-all duration-300 hover:shadow-[0_0_35px_-6px_rgba(0,255,65,0.85)]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Criar conta para desbloquear
                </Link>
                <button
                  type="button"
                  onClick={() => navigateToLogin()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60 transition-colors hover:border-[#00FF41]/50 hover:text-[#00FF41]"
                >
                  Já tenho conta · Entrar
                </button>
              </div>
            )}

            {!isLoadingAuth && unlocked && (
              <a
                href={mailto}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#00FF41] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#04120a] transition-all duration-300 hover:shadow-[0_0_35px_-6px_rgba(0,255,65,0.85)]"
              >
                <Send className="h-3.5 w-3.5" />
                Enviar email
              </a>
            )}

            <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] leading-relaxed text-[#00FF41]/70">
              “{profile.closing}”
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}