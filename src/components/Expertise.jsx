import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { expertiseAreas } from "@/data/portfolio";
import { Lock, Network, Server, ShieldCheck } from "lucide-react";

const ICONS = { server: Server, network: Network, shield: ShieldCheck, lock: Lock };

export default function Expertise() {
  return (
    <section id="especialidades" className="relative border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            label="Áreas de especialização"
            title="Quatro domínios, uma mesma disciplina."
            description="Sistemas, redes, cibersegurança e proteção de infraestruturas — competências que se cruzam no dia a dia de quem garante que tudo continua a funcionar."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {expertiseAreas.map((area, i) => {
            const Icon = ICONS[area.icon] || Server;
            return (
              <Reveal key={area.id} delay={i * 90}>
                <article className="panel brackets group h-full rounded-2xl p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00FF41]/30 bg-[#00FF41]/10 text-[#00FF41] transition-all duration-500 group-hover:bg-[#00FF41]/20 group-hover:shadow-[0_0_25px_-6px_rgba(0,255,65,0.9)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/25">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg text-white/90">{area.title}</h3>

                  <ul className="mt-4 space-y-2">
                    {area.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13px] text-white/55">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#00FF41]/70" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}