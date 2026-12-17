async function downloadResume() {
  const element = document.getElementById("resume");
  const downloadBtn = document.getElementById("downloadBtn");

  if (!element) return;
  if (typeof html2pdf === "undefined") {
    window.print();
    return;
  }

  const originalLabel = downloadBtn ? downloadBtn.textContent : "";
  if (downloadBtn) {
    downloadBtn.disabled = true;
    downloadBtn.textContent = "Generating PDF...";
  }

  document.body.classList.add("pdf-export");
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

  const a4MaxPx = 1100;
  const originalZoom = element.style.zoom;
  if (element.scrollHeight > a4MaxPx) {
    element.style.zoom = String(Math.max(0.85, a4MaxPx / element.scrollHeight));
  }

  try {
    await html2pdf()
      .set({
        margin: 0,
        filename: "Jitendra_Rajpurohit_Resume.pdf",
        enableLinks: true,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0, windowWidth: 794 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
      })
      .from(element)
      .save();
  } finally {
    element.style.zoom = originalZoom;
    document.body.classList.remove("pdf-export");
    if (downloadBtn) {
      downloadBtn.disabled = false;
      downloadBtn.textContent = originalLabel;
    }
  }
}
