import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skills } from "@/data/portfolio";

function SkillBar({ name, value, delay }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setWidth(value), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay]);

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[12.5px] text-white/65">{name}</span>
        <span className="font-mono text-[10px] text-[#00FF41]/70">{value}%</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#00FF41]/60 to-[#00FF41] shadow-[0_0_12px_rgba(0,255,65,0.55)] transition-[width] duration-[1200ms] ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="competencias" className="relative border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="09"
            label="Competências tecnológicas"
            title="Indicadores editáveis, sem números inventados."
            description="Cada nível é uma estimativa configurável no ficheiro de conteúdo do site — ajusta os valores para refletires a tua avaliação real."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={(i % 4) * 70}>
              <div className="panel h-full rounded-xl p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00FF41]/80">
                  {group.category}
                </p>
                <div className="mt-4 space-y-4">
                  {group.items.map((item, idx) => (
                    <SkillBar key={item.name} name={item.name} value={item.value} delay={120 + idx * 120} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}