export async function generateResumePDF() {
  if (typeof window === "undefined") return;

  const element = document.getElementById("cv-pdf");
  if (!element) return;

  const html2pdf = (await import("html2pdf.js")).default;

  html2pdf()
    .set({
      margin: 0,
      filename: "curriculo-ats.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
        logging: false,
      },
      jsPDF: {
        unit: "px",
        format: "a4",
        orientation: "portrait",
      },
    })
    .from(element)
    .save();
}
