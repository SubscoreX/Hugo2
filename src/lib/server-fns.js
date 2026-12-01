import { createServerFn } from "@tanstack/react-start";
import { requireUser } from "@/lib/auth-middleware";

/**
 * Devolve o link temporário do PDF do currículo carregado pelo administrador.
 * Só responde a visitantes com sessão iniciada — é a fechadura do CV.
 */
export const getCvFile = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    const service = context.getBase44().asServiceRole;
    const page = await service.entities.CvDocument.list({ sort: "-created_date", limit: 1 });
    const record = page && page.items ? page.items[0] : null;

    if (!record || !record.file_uri) return { url: null, fileName: null };

    const signed = await service.integrations.Core.CreateFileSignedUrl({
      file_uri: record.file_uri,
      expires_in: 900,
    });

    return { url: signed.signed_url, fileName: record.file_name || "CV.pdf" };
  });