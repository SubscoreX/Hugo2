import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/portfolio";
import { Briefcase, MapPin } from "lucide-react";

export default function Experience() {
  return (
    <section id="experiencia" className="relative border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            label="Experiência profissional"
            title="Percurso técnico, em ambiente real."
            description="Experiência em suporte de TI, manutenção de infraestruturas, redes e formação — em contextos tão diferentes como uma autarquia, um centro de formação e o Exército Português."
          />
        </Reveal>

        <div className="relative mt-14 pl-6 sm:pl-9">
          <div className="absolute bottom-3 left-0 top-3 w-px bg-gradient-to-b from-[#00FF41]/70 via-[#00FF41]/25 to-transparent" />

          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${i}`} delay={i * 70} className="relative pb-10 last:pb-0">
              <span className="absolute -left-6 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#00FF41] shadow-[0_0_14px_rgba(0,255,65,0.9)] sm:-left-9" />

              <article className="panel brackets rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-[#00FF41]/30 bg-[#00FF41]/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#00FF41]">
                    {job.period}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                    <MapPin className="h-3 w-3" />
                    {job.location}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-base text-white/90 sm:text-lg">{job.role}</h3>
                <p className="mt-1 flex items-center gap-2 font-mono text-xs text-[#00FF41]/80">
                  <Briefcase className="h-3.5 w-3.5" />
                  {job.company}
                </p>

                <p className="mt-4 text-[13px] leading-relaxed text-white/55">{job.summary}</p>

                <ul className="mt-4 space-y-1.5">
                  {job.responsibilities.map((r) => (
                    <li key={r.slice(0, 24)} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-white/50">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#00FF41]/60" />
                      {r}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white/45"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {job.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-[#00FF41]/20 bg-[#00FF41]/5 px-2 py-1 font-mono text-[10px] tracking-[0.06em] text-[#00FF41]/70"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}