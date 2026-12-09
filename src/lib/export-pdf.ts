import { jsPDF } from "jspdf";
import { domToJpeg } from "modern-screenshot";

export async function downloadSheetPdf(node: HTMLElement): Promise<void> {
  await document.fonts.ready;
  const host = document.createElement("div");
  host.className = "pdf-host";
  const clone = node.cloneNode(true) as HTMLElement;
  clone.removeAttribute("id");
  clone.style.boxShadow = "none";
  clone.style.transform = "none";
  host.appendChild(clone);
  document.body.appendChild(host);
  try {
    const dataUrl = await domToJpeg(clone, {
      scale: 2.5,
      quality: 0.93,
      backgroundColor: "#ffffff",
      width: node.offsetWidth,
      height: node.offsetHeight,
      filter: (el) => !(el instanceof HTMLElement && el.classList.contains("screen-only")),
    });
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    });
    pdf.addImage(dataUrl, "JPEG", 0, 0, 210, 297);
    pdf.save("reang-phap-a4.pdf");
  } finally {
    host.remove();
  }
}
