import { useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { certifications, otherTraining } from "@/data/portfolio";
import { BadgeCheck, ChevronDown, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Certifications() {
  const [open, setOpen] = useState(null);

  return (
    <section id="certificacoes" className="relative border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="05"
            label="Certificações e formação"
            title="Aprendizagem contínua, validada."
            description="Percursos da Cisco Networking Academy e da Microsoft Learn, com carga horária e datas de conclusão. Clica em cada certificação para veres os detalhes."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={`${cert.name}-${i}`} delay={(i % 3) * 60}>
                <article
                  className={cn(
                    "panel h-full rounded-xl p-5 transition-all duration-500",
                    isOpen && "border-[#00FF41]/50 bg-[#00FF41]/8"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start gap-3 text-left"
                  >
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00FF41]" />
                    <span className="flex-1">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-[#00FF41]/70">
                        {cert.group}
                      </span>
                      <span className="mt-1.5 block text-[13.5px] font-medium leading-snug text-white/85">
                        {cert.name}
                      </span>
                      <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.1em] text-white/35">
                        {cert.issuer}
                      </span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "mt-1 h-3.5 w-3.5 shrink-0 text-white/35 transition-transform duration-300",
                        isOpen && "rotate-180 text-[#00FF41]"
                      )}
                    />
                  </button>

                  <div className="mt-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">
                    <span className="text-[#00FF41]/80">{cert.hours}</span>
                    <span className="h-2.5 w-px bg-white/15" />
                    <span>{cert.date}</span>
                  </div>

                  <div
                    className={cn(
                      "grid transition-all duration-500",
                      isOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-white/10 pt-3 text-[12px] leading-relaxed text-white/55">
                        {cert.details}
                      </p>
                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#00FF41] hover:underline"
                        >
                          Validar certificado
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={80} className="panel mt-6 rounded-2xl p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#00FF41]/80">
            outras formações complementares
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {otherTraining.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] text-white/50"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}