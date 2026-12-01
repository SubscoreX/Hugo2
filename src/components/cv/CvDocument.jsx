import { about, certifications, education, experience, profile, skills } from "@/data/portfolio";

function Section({ title, children }) {
  return (
    <section className="mt-6">
      <h2 className="border-t border-[#00FF41]/25 pt-3 font-mono text-[10px] uppercase tracking-[0.28em] text-[#00FF41]">
        {title}
      </h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

/** Documento de CV em HTML — usado na pré-visualização bloqueada e na página autenticada. */
export default function CvDocument({ preview = false }) {
  return (
    <article className="rounded-xl border border-white/10 bg-[#08090a] p-6 text-[12px] leading-relaxed sm:p-9">
      <header className="border-b border-white/10 pb-5">
        <h1 className="font-heading text-xl text-white sm:text-2xl">{profile.fullName}</h1>
        <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#00FF41]">{profile.role}</p>
        {preview ? (
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
            pré-visualização · contactos e restantes páginas ocultos
          </p>
        ) : (
          <p className="mt-3 font-mono text-[10.5px] text-white/50">
            {profile.email} · {profile.phone} · {profile.location}
          </p>
        )}
      </header>

      <Section title="Perfil">
        <p className="text-white/65">{about.intro}</p>
      </Section>

      <Section title="Experiência profissional">
        {experience.map((job, i) => (
          <div key={`${job.company}-${i}`} className="border-l border-white/10 pl-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#00FF41]/80">{job.period}</p>
            <p className="mt-0.5 text-[12.5px] font-medium text-white/85">{job.role}</p>
            <p className="text-[11.5px] text-white/45">
              {job.company} · {job.location}
            </p>
            <ul className="mt-1.5 space-y-1">
              {job.responsibilities.map((r) => (
                <li key={r.slice(0, 22)} className="flex gap-2 text-[11.5px] text-white/55">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#00FF41]/50" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Formação académica">
        {education.map((item) => (
          <div key={item.degree}>
            <p className="text-[12.5px] text-white/85">{item.degree}</p>
            <p className="text-[11.5px] text-white/45">
              {item.school} · {item.institution} · {item.level} · {item.period}
            </p>
          </div>
        ))}
      </Section>

      <Section title="Certificações e formação">
        <div className="grid gap-1.5 sm:grid-cols-2">
          {certifications.map((c) => (
            <p key={`${c.name}-${c.date}`} className="text-[11.5px] text-white/55">
              <span className="text-white/80">{c.name}</span> — {c.issuer} ({c.hours}, {c.date})
            </p>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-white/35">
          Adicionalmente, mais de 25 formações complementares em cibersegurança, redes, sistemas e tecnologias
          digitais.
        </p>
      </Section>

      <Section title="Competências técnicas">
        <div className="grid gap-1.5 sm:grid-cols-2">
          {skills.map((group) => (
            <p key={group.category} className="text-[11.5px] text-white/55">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#00FF41]/80">
                {group.category}:
              </span>{" "}
              {group.items.map((i) => i.name).join(", ")}
            </p>
          ))}
        </div>
      </Section>
    </article>
  );
}