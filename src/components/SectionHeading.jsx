import { cn } from "@/lib/utils";

export default function SectionHeading({ index, label, title, description, className }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.35em] text-[#00FF41]/80">
        <span className="text-[#00FF41]/50">{index}</span>
        <span className="h-px w-10 bg-[#00FF41]/40" />
        <span>{label}</span>
      </div>
      <h2 className="mt-4 font-heading text-3xl font-light leading-tight text-[#E0E0E0] sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-white/55 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}