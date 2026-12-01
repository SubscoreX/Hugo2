import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, Download, Loader2, LogOut, Printer, ShieldCheck } from "lucide-react";
import CvDocument from "@/components/cv/CvDocument";
import CvUploader from "@/components/cv/CvUploader";
import { cvMeta, profile } from "@/data/portfolio";
import { useAuth } from "@/lib/AuthContext";
import { downloadCvPdf } from "@/lib/cvPdf";
import { getCvFile } from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/cv")({
  head: () => ({
    meta: [
      { title: "Currículo — Hugo Esperanço" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: CvPage,
});

function CvPage() {
  const { user, logout } = useAuth();
  const [busy, setBusy] = useState(false);
  const isAdmin = user?.role === "admin";

  const handleDownload = async () => {
    setBusy(true);
    try {
      const file = await getCvFile();
      if (file && file.url) {
        window.open(file.url, "_blank", "noopener,noreferrer");
      } else {
        await downloadCvPdf();
        toast.success("PDF gerado a partir do conteúdo do portfólio.");
      }
    } catch (error) {
      await downloadCvPdf();
      toast.success("PDF gerado a partir do conteúdo do portfólio.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050505]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/55 transition-colors hover:text-[#00FF41]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            portfólio
          </Link>

          <span className="hidden items-center gap-2 rounded-full border border-[#00FF41]/30 bg-[#00FF41]/8 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#00FF41] sm:inline-flex">
            <ShieldCheck className="h-3 w-3" />
            acesso autorizado · {user?.full_name || user?.email}
          </span>

          <button
            type="button"
            onClick={() => logout()}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 transition-colors hover:border-[#00FF41]/50 hover:text-[#00FF41]"
          >
            <LogOut className="h-3 w-3" />
            Sair
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#00FF41]/80">
            documento desbloqueado
          </p>
          <h1 className="font-heading text-2xl font-light text-white sm:text-3xl">
            Currículo · {profile.fullName}
          </h1>
          <p className="text-[13px] text-white/45">
            Versão {cvMeta.version} · atualizado em {cvMeta.updatedLabel}
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="order-2 lg:order-1">
            <CvDocument />
          </div>

          <aside className="order-1 space-y-4 lg:order-2 lg:sticky lg:top-24 lg:self-start">
            <div className="panel rounded-2xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00FF41]/80">
                transferência
              </p>
              <button
                type="button"
                onClick={handleDownload}
                disabled={busy}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00FF41] px-5 py-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#04120a] transition-all duration-300 hover:shadow-[0_0_30px_-6px_rgba(0,255,65,0.85)] disabled:opacity-60"
              >
                {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
                {busy ? "a preparar…" : "Descarregar PDF"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-[#00FF41]/50 hover:text-[#00FF41]"
              >
                <Printer className="h-3.5 w-3.5" />
                Imprimir
              </button>
              <p className="mt-3 text-[11px] leading-relaxed text-white/35">
                O link do PDF é temporário e pessoal. Se expirar, basta gerar novamente.
              </p>
            </div>

            {isAdmin && <CvUploader />}

            <div className="panel rounded-2xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">contacto direto</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 block break-all text-[12.5px] text-[#00FF41]/85 hover:underline"
              >
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="mt-1 block text-[12.5px] text-white/55 hover:text-white"
              >
                {profile.phone}
              </a>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}