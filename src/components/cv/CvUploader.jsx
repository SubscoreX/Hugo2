import { useState } from "react";
import { base44 } from "@/api/base44Client";
import { toast } from "sonner";
import { Loader2, Upload } from "lucide-react";

/** Apenas administradores: substitui o PDF do currículo sem alterar o design do site. */
export default function CvUploader({ onUploaded }) {
  const [loading, setLoading] = useState(false);

  const handleFile = async (event) => {
    const input = event.target;
    const file = input.files && input.files[0];
    if (!file) return;
    setLoading(true);
    try {
      const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
      const page = await base44.entities.CvDocument.list({ sort: "-created_date", limit: 1 });
      const existing = page && page.items ? page.items[0] : null;
      if (existing) {
        await base44.entities.CvDocument.update(existing.id, { file_name: file.name, file_uri });
      } else {
        await base44.entities.CvDocument.create({ file_name: file.name, file_uri });
      }
      toast.success("Currículo atualizado.");
      if (onUploaded) onUploaded();
    } catch (error) {
      toast.error("Não foi possível atualizar o currículo.");
    } finally {
      setLoading(false);
      input.value = "";
    }
  };

  return (
    <div className="panel rounded-2xl p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00FF41]/80">
        administração · substituir PDF
      </p>
      <p className="mt-2 text-[12px] leading-relaxed text-white/45">
        O ficheiro é guardado em armazenamento privado e só é entregue a visitantes com sessão iniciada,
        através de um link temporário.
      </p>

      <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#00FF41]/40 bg-[#00FF41]/10 px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#00FF41] transition-colors hover:bg-[#00FF41]/20">
        {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
        {loading ? "a carregar…" : "Escolher PDF"}
        <input type="file" accept="application/pdf" className="hidden" onChange={handleFile} />
      </label>
    </div>
  );
}