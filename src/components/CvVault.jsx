import { Link } from "@tanstack/react-router";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CvDocument from "@/components/cv/CvDocument";
import { cvMeta } from "@/data/portfolio";
import { useAuth } from "@/lib/AuthContext";
import { Eye, FileText, Lock, ShieldCheck } from "lucide-react";

export default function CvVault() {
  const { isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();

  return (
    <section id="cv" className="relative border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="08"
            label="Currículo · acesso protegido"
            title="O CV completo abre depois do registo."
            description="Os recrutadores registam-se em segundos e desbloqueiam a leitura integral e o download em PDF. Sem sessão iniciada, só existe uma pré-visualização desfocada."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <Reveal className="panel relative overflow-hidden rounded-2xl p-3">
            <div className="pointer-events-none relative max-h-[430px] overflow-hidden rounded-xl">
              <div className="cv-blur">
                <CvDocument preview />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
            </div>

            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 p-6 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#00FF41]/40 bg-[#050505]/90 text-[#00FF41]">
                <Lock className="h-4.5 w-4.5" />
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#00FF41]/80">
                conteúdo encriptado
              </p>
              <p className="max-w-xs text-[12px] text-white/45">
                {isAuthenticated
                  ? "Sessão ativa — o documento está desbloqueado."
                  : "Inicia sessão para veres o documento completo, página a página."}
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="flex flex-col justify-center gap-5">
            <div className="panel rounded-2xl p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                <FileText className="h-3.5 w-3.5 text-[#00FF41]/70" />
                cv_hugo_esperanco.pdf
              </div>
              <dl className="mt-4 space-y-2 font-mono text-[11px]">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <dt className="text-white/35">versão</dt>
                  <dd className="text-white/70">{cvMeta.version}</dd>
                </div>
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <dt className="text-white/35">atualizado</dt>
                  <dd className="text-white/70">{cvMeta.updatedLabel}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-white/35">formato</dt>
                  <dd className="text-white/70">PDF · A4</dd>
                </div>
              </dl>
              <p className="mt-4 flex items-start gap-2 text-[11.5px] leading-relaxed text-white/40">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00FF41]/60" />
                {cvMeta.note}
              </p>
            </div>

            {!isLoadingAuth && !isAuthenticated && (
              <div className="flex flex-col gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00FF41] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#04120a] transition-all duration-300 hover:shadow-[0_0_35px_-6px_rgba(0,255,65,0.85)]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Criar conta para desbloquear
                </Link>
                <button
                  type="button"
                  onClick={() => navigateToLogin()}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/60 transition-colors hover:border-[#00FF41]/50 hover:text-[#00FF41]"
                >
                  Já tenho conta · Entrar
                </button>
              </div>
            )}

            {!isLoadingAuth && isAuthenticated && (
              <Link
                to="/cv"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00FF41] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#04120a] transition-all duration-300 hover:shadow-[0_0_35px_-6px_rgba(0,255,65,0.85)]"
              >
                <FileText className="h-3.5 w-3.5" />
                Abrir CV completo
              </Link>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}