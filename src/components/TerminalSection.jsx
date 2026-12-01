import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { about, certifications, experience, profile, projects, skills } from "@/data/portfolio";
import { useAuth } from "@/lib/AuthContext";
import { cn } from "@/lib/utils";

const HELP = [
  "comandos disponíveis:",
  "  about           perfil profissional resumido",
  "  experience      percurso profissional",
  "  skills          competências por categoria",
  "  certifications  certificações e carga horária",
  "  projects        projetos e laboratórios",
  "  cv              como aceder ao currículo completo",
  "  contact         contactos diretos",
  "  whoami          identifica este sistema",
  "  clear           limpa o terminal",
  "  hack            ...tenta a tua sorte",
];

function execute(raw, unlocked) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return { lines: [] };

  switch (cmd) {
    case "help":
      return { lines: HELP };
    case "about":
      return { lines: [about.intro, "", `Foco: ${profile.availability}.`] };
    case "experience":
      return {
        lines: experience.map((e) => `• ${e.period} — ${e.role} @ ${e.company}`),
      };
    case "skills":
      return {
        lines: skills.map((g) => `${g.category.padEnd(18, " ")} ${g.items.map((i) => i.name).join(", ")}`),
      };
    case "certifications":
      return {
        lines: [
          ...certifications.slice(0, 10).map((c) => `• ${c.name} — ${c.issuer} (${c.hours}, ${c.date})`),
          `… e mais ${certifications.length - 10} formações. Vê a secção de certificações.`,
        ],
      };
    case "projects":
      return { lines: projects.map((p) => `• [${p.category}] ${p.title}`) };
    case "cv":
      return {
        lines: [
          "O currículo completo está protegido.",
          "Inicia sessão em /cv para desbloquear a leitura e o download em PDF.",
        ],
      };
    case "contact":
      return unlocked
        ? {
            lines: [`email    ${profile.email}`, `telefone ${profile.phone}`, `local    ${profile.location}`],
          }
        : {
            lines: [
              "email    ••••••@••••••.com",
              "telefone +••• ••• •••",
              `local    ${profile.location}`,
              "",
              "conteúdo encriptado — inicia sessão para veres os contactos diretos.",
            ],
          };
    case "whoami":
      return { lines: [`${profile.fullName} — ${profile.role}`] };
    case "sudo":
      return { lines: ["sudo: permissões de root não necessárias para um recrutador. 🙂"] };
    case "hack":
      return {
        glitch: true,
        lines: [
          "> a iniciar sequência de intrusão...",
          "> [████████████████████] 100%",
          "Acesso concedido — brincadeira. Hacking ético só com autorização escrita.",
        ],
      };
    case "ls":
      return { lines: ["sobre  especialidades  experiencia  formacao  certificacoes  projetos  cv  contacto"] };
    case "date":
      return { lines: [new Date().toLocaleString("pt-PT", { timeZone: "Europe/Lisbon" })] };
    default:
      return {
        lines: [`comando não reconhecido: ${cmd}`, "escreve 'help' para veres os comandos disponíveis."],
      };
  }
}

export default function TerminalSection() {
  const { isAuthenticated } = useAuth();
  const [lines, setLines] = useState([
    { id: 0, kind: "out", text: "hugo-portfolio shell · v2026.12 — sessão de leitura" },
    { id: 1, kind: "out", text: "escreve 'help' para listar os comandos." },
  ]);
  const [value, setValue] = useState("");
  const [glitch, setGlitch] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const nextId = useRef(2);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const push = (kind, text) => {
    nextId.current += 1;
    setLines((prev) => [...prev, { id: nextId.current, kind, text }]);
  };

  const submit = (event) => {
    event.preventDefault();
    const raw = value;
    setValue("");
    if (raw.trim().toLowerCase() === "clear") {
      setLines([]);
      return;
    }
    push("cmd", raw);
    const result = execute(raw, isAuthenticated);
    if (result.glitch) {
      setGlitch(true);
      window.setTimeout(() => setGlitch(false), 900);
    }
    result.lines.forEach((line) => push("out", line));
  };

  const quick = ["help", "about", "skills", "projects", "contact"];

  return (
    <section id="terminal" className="relative border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="07"
            label="Terminal interativo"
            title="Não acredites no portfólio. Testa-o."
            description="Um terminal a sério, a correr no teu browser. Escreve um comando e ele responde com informação real do percurso."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
          <Reveal>
            <div
              className={cn(
                "panel overflow-hidden rounded-2xl font-mono transition-all duration-200",
                glitch && "translate-x-[2px] border-[#00FF41] shadow-[0_0_60px_-10px_rgba(0,255,65,0.8)]"
              )}
              onClick={() => inputRef.current?.focus()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">recruiter@hugo: ~</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#00FF41]/70">bash</span>
              </div>

              <div
                ref={scrollRef}
                className="h-[320px] overflow-y-auto px-4 py-4 text-[12px] leading-relaxed sm:h-[360px] sm:text-[12.5px]"
              >
                {lines.map((line) =>
                  line.kind === "cmd" ? (
                    <p key={line.id} className="mt-2 text-[#00FF41]">
                      <span className="text-white/30">recruiter@hugo:~$</span> {line.text}
                    </p>
                  ) : (
                    <p key={line.id} className="whitespace-pre-wrap text-white/55">
                      {line.text}
                    </p>
                  )
                )}
                <span className="mt-2 inline-block h-3.5 w-2 bg-[#00FF41] cursor-blink" />
              </div>

              <form onSubmit={submit} className="flex items-center gap-2 border-t border-white/10 px-4 py-3">
                <span className="shrink-0 text-[11px] text-[#00FF41]">recruiter@hugo:~$</span>
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  spellCheck={false}
                  autoComplete="off"
                  aria-label="Comando do terminal"
                  placeholder="escreve 'help'"
                  className="w-full bg-transparent text-[12.5px] text-white/85 placeholder:text-white/25 focus:outline-none"
                />
              </form>
            </div>
          </Reveal>

          <Reveal delay={120} className="panel rounded-2xl p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#00FF41]/80">atalhos</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {quick.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    push("cmd", cmd);
                    execute(cmd).lines.forEach((line) => push("out", line));
                  }}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-white/55 transition-colors hover:border-[#00FF41]/50 hover:text-[#00FF41]"
                >
                  {cmd}
                </button>
              ))}
            </div>
            <p className="mt-6 border-t border-white/10 pt-4 text-[12px] leading-relaxed text-white/40">
              Dica: o terminal aceita também <span className="text-[#00FF41]/80">ls</span>,{" "}
              <span className="text-[#00FF41]/80">date</span>, <span className="text-[#00FF41]/80">whoami</span> e{" "}
              <span className="text-[#00FF41]/80">sudo</span>. Há um comando escondido — vale a pena procurar.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}