import { about, certifications, education, experience, profile, skills } from "@/data/portfolio";

const GREEN = [0, 140, 55];
const DARK = [28, 28, 28];
const MUTED = [105, 105, 105];

/**
 * Gera o currículo em PDF a partir do conteúdo do portfólio e inicia o download.
 * Usa apenas tipos de letra base do PDF (sem dependências externas).
 */
export async function downloadCvPdf() {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const M = 16;
  const W = 210 - M * 2;
  let y = 18;

  const ensure = (h) => {
    if (y + h > 282) {
      doc.addPage();
      y = 18;
    }
  };

  const text = (str, opts = {}) => {
    const { size = 9, style = "normal", color = DARK, indent = 0, gap = 1.4 } = opts;
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(String(str), W - indent);
    lines.forEach((line) => {
      ensure(6);
      doc.text(line, M + indent, y);
      y += size * 0.42;
    });
    y += gap;
  };

  const heading = (title) => {
    ensure(14);
    y += 3;
    doc.setDrawColor(GREEN[0], GREEN[1], GREEN[2]);
    doc.setLineWidth(0.4);
    doc.line(M, y, M + W, y);
    y += 5;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(GREEN[0], GREEN[1], GREEN[2]);
    doc.text(title.toUpperCase(), M, y);
    y += 5;
  };

  const bullet = (str) => {
    ensure(6);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.6);
    doc.setTextColor(DARK[0], DARK[1], DARK[2]);
    const lines = doc.splitTextToSize(String(str), W - 6);
    lines.forEach((line, i) => {
      ensure(6);
      if (i === 0) doc.text("•", M, y);
      doc.text(line, M + 4, y);
      y += 3.6;
    });
    y += 0.6;
  };

  // Cabeçalho
  doc.setFillColor(8, 12, 9);
  doc.rect(0, 0, 210, 34, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(19);
  doc.setTextColor(255, 255, 255);
  doc.text(profile.fullName, M, 16);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(0, 230, 80);
  doc.text(profile.role, M, 23);
  doc.setFontSize(7.8);
  doc.setTextColor(200, 200, 200);
  doc.text(`${profile.email}  |  ${profile.phone}  |  ${profile.location}`, M, 29);
  y = 44;

  heading("Perfil");
  text(about.intro, { size: 8.8, gap: 2 });

  heading("Experiência profissional");
  experience.forEach((job) => {
    ensure(16);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(DARK[0], DARK[1], DARK[2]);
    doc.text(`${job.role} — ${job.company}`, M, y);
    y += 4;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
    doc.text(`${job.period} · ${job.location}`, M, y);
    y += 4;
    job.responsibilities.forEach((r) => bullet(r));
    y += 1.5;
  });

  heading("Formação académica");
  education.forEach((item) => {
    ensure(12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.8);
    doc.setTextColor(DARK[0], DARK[1], DARK[2]);
    doc.text(item.degree, M, y);
    y += 3.6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
    const line = `${item.school} · ${item.institution} · ${item.level} · ${item.period}`;
    doc.splitTextToSize(line, W).forEach((l) => {
      ensure(6);
      doc.text(l, M, y);
      y += 3.4;
    });
    y += 1.6;
  });

  heading("Certificações e formação");
  certifications.forEach((c) => {
    bullet(`${c.name} — ${c.issuer} (${c.hours}, ${c.date})`);
  });

  heading("Competências técnicas");
  skills.forEach((group) => {
    bullet(`${group.category}: ${group.items.map((i) => i.name).join(", ")}`);
  });

  ensure(12);
  y += 3;
  doc.setDrawColor(210, 210, 210);
  doc.line(M, y, M + W, y);
  y += 4;
  doc.setFont("helvetica", "italic");
  doc.setFontSize(7.6);
  doc.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
  doc.text(`${profile.closing} · ${profile.email}`, M, y);

  doc.save("CV_Hugo_Esperanco.pdf");
}