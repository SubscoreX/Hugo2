import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { about, profile } from "@/data/portfolio";
import { CheckCircle2, Quote } from "lucide-react";

export default function About() {
  return (
    <section id="sobre" className="relative border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            label="Sobre mim"
            title="Do hardware à rede. Da rede à segurança."
            description={about.intro}
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="space-y-5">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 28)} className="text-sm leading-relaxed text-white/60 sm:text-[15px]">
                {p}
              </p>
            ))}

            <figure className="panel brackets mt-8 rounded-xl p-5">
              <Quote className="h-4 w-4 text-[#00FF41]/70" />
              <blockquote className="mt-3 font-mono text-sm leading-relaxed text-[#E0E0E0]/85 sm:text-base">
                “{profile.tagline}”
              </blockquote>
              <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                {profile.fullName}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={120} className="panel brackets rounded-2xl p-6 sm:p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#00FF41]/80">
              perfil.técnico
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-1">
              {about.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/65">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00FF41]/80" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}