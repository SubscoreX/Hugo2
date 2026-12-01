import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/portfolio";
import { Github, Layers, Target, ExternalLink } from "lucide-react";

export default function Projects() {
  return (
    <section id="projetos" className="relative border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="06"
            label="Projetos | Labs | Experiência tecnológica"
            title="Laboratórios prontos a documentar."
            description="Estrutura preparada para receber os teus projetos reais: nome, descrição, tecnologias, objetivo, imagens, GitHub e demonstração. Os cartões abaixo são pontos de partida — nada aqui foi inventado." />
          
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) =>
          <Reveal key={project.title} delay={i % 3 * 80}>
              <article className="panel brackets group flex h-full flex-col rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00FF41]/25 bg-[#00FF41]/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#00FF41]/80">
                    <Layers className="h-2.5 w-2.5" />
                    {project.category}
                  </span>
                  <span className="rounded-full border border-[#FFB300]/30 bg-[#FFB300]/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#FFB300] hidden">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-base leading-snug text-white/90">{project.title}</h3>
                <p className="mt-3 flex-1 text-[12.5px] leading-relaxed text-white/50">{project.description}</p>

                <p className="mt-3 flex items-start gap-2 border-t border-white/10 pt-3 text-[11.5px] text-white/40">
                  <Target className="mt-0.5 h-3 w-3 shrink-0 text-[#00FF41]/60" />
                  {project.goal}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((t) =>
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-white/45">
                  
                      {t}
                    </span>
                )}
                </div>

                <div className="mt-4 flex items-center gap-4 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.12em]">
                  {project.github ?
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#00FF41] hover:underline">
                  
                      <Github className="h-3 w-3" /> GitHub
                    </a> :

                <span className="inline-flex items-center gap-1.5 text-white/25">
                      <Github className="h-3 w-3" /> a adicionar
                    </span>
                }
                  {project.demo ?
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#00FF41] hover:underline">
                  
                      <ExternalLink className="h-3 w-3" /> Demo
                    </a> :

                <span className="inline-flex items-center gap-1.5 text-white/25">
                      <ExternalLink className="h-3 w-3" /> a adicionar
                    </span>
                }
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}