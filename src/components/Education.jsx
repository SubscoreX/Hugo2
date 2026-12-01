import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { education } from "@/data/portfolio";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="formacao" className="relative border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            label="Formação académica"
            title="Engenharia Informática e Telecomunicações."
            description="Base sólida em redes e infraestruturas, sistemas operativos, programação, telecomunicações e tecnologias de comunicação."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 80}>
              <article className="panel brackets relative h-full overflow-hidden rounded-2xl p-6">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00FF41]/60 to-transparent" />

                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#00FF41]/30 bg-[#00FF41]/10 text-[#00FF41]">
                    <GraduationCap className="h-4.5 w-4.5" />
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00FF41]/80">
                      {item.level}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">
                      {item.period}
                    </p>
                  </div>
                </div>

                <h3 className="mt-5 font-heading text-base leading-snug text-white/90">{item.degree}</h3>
                <p className="mt-2 text-[13px] text-white/55">{item.school}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/30">
                  {item.institution}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[10.5px] leading-tight text-white/45"
                    >
                      {t}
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