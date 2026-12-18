let activePdfBlobUrl = null;
let revokeTimerId = null;

function isIOSDevice() {
  const ua = navigator.userAgent || "";
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

function isMobileDevice() {
  const ua = navigator.userAgent || "";
  return isIOSDevice() || /Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua);
}

function showPdfFallback(blobUrl, filename, message) {
  const fallback = document.getElementById("pdfFallback");
  if (!fallback) return;

  fallback.innerHTML = "";

  const text = document.createElement("span");
  text.textContent = message;

  const openLink = document.createElement("a");
  openLink.href = blobUrl;
  openLink.target = "_blank";
  openLink.rel = "noopener noreferrer";
  openLink.textContent = "Open / Save PDF";

  const saveLink = document.createElement("a");
  saveLink.href = blobUrl;
  saveLink.download = filename;
  saveLink.textContent = "Download Again";

  fallback.appendChild(text);
  fallback.appendChild(openLink);
  if (!isIOSDevice()) {
    fallback.appendChild(saveLink);
  }
  fallback.classList.add("visible");
}

function clearPdfFallback() {
  const fallback = document.getElementById("pdfFallback");
  if (fallback) {
    fallback.classList.remove("visible");
    fallback.innerHTML = "";
  }
}

function triggerDirectDownload(blobUrl, filename) {
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = filename;
  link.rel = "noopener noreferrer";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function downloadResume() {
  const element = document.getElementById("resume");
  const downloadBtn = document.getElementById("downloadBtn");
  const filename = "Jitendra_Rajpurohit_Resume.pdf";

  if (!element) return;
  if (typeof html2pdf === "undefined") {
    window.print();
    return;
  }

  const isIOS = isIOSDevice();
  const isMobile = isMobileDevice();

  // Open a tab synchronously on iOS so Safari does not block it after async PDF rendering
  let iosPreviewTab = null;
  if (isIOS) {
    iosPreviewTab = window.open("", "_blank");
    if (iosPreviewTab && iosPreviewTab.document) {
      iosPreviewTab.document.title = "Generating Resume PDF...";
      iosPreviewTab.document.body.innerHTML =
        '<p style="font-family:-apple-system,sans-serif;padding:24px;color:#1f2937;">Generating your resume PDF, please wait...</p>';
    }
  }

  const originalLabel = downloadBtn ? downloadBtn.textContent : "";
  if (downloadBtn) {
    downloadBtn.disabled = true;
    downloadBtn.textContent = "Generating PDF...";
  }

  clearPdfFallback();

  if (revokeTimerId) {
    clearTimeout(revokeTimerId);
    revokeTimerId = null;
  }
  if (activePdfBlobUrl) {
    URL.revokeObjectURL(activePdfBlobUrl);
    activePdfBlobUrl = null;
  }

  const prevScrollX = window.scrollX || window.pageXOffset || 0;
  const prevScrollY = window.scrollY || window.pageYOffset || 0;

  document.body.classList.add("pdf-export");
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

  const a4MaxPx = 1105;
  if (element.scrollHeight > a4MaxPx) {
    document.body.classList.add("pdf-compact");
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }

  window.scrollTo(0, 0);

  try {
    const options = {
      margin: 0,
      filename,
      enableLinks: true,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        scrollX: 0,
        scrollY: 0,
        x: 0,
        y: 0,
        width: element.scrollWidth,
        height: element.scrollHeight,
        windowWidth: 794
      },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
    };

    const pdf = await html2pdf().set(options).from(element).toPdf().get("pdf");

    // Guard against subpixel rounding creating a trailing empty page
    if (pdf.internal.getNumberOfPages() > 1 && element.scrollHeight <= 1122) {
      pdf.deletePage(pdf.internal.getNumberOfPages());
    }

    const rawBlob = pdf.output("blob");
    const pdfBlob = new Blob([rawBlob], { type: "application/pdf" });
    const blobUrl = URL.createObjectURL(pdfBlob);
    activePdfBlobUrl = blobUrl;

    if (isIOS) {
      if (iosPreviewTab && !iosPreviewTab.closed) {
        iosPreviewTab.location.href = blobUrl;
      } else {
        triggerDirectDownload(blobUrl, filename);
        showPdfFallback(
          blobUrl,
          filename,
          "Tap Open / Save PDF, then use Share → Save to Files:"
        );
      }
    } else {
      triggerDirectDownload(blobUrl, filename);
      if (isMobile) {
        showPdfFallback(
          blobUrl,
          filename,
          "Downloading PDF. If it doesn't open automatically:"
        );
      }
    }

    // Keep blob URL alive long enough for mobile DownloadManager / iOS PDF viewer
    revokeTimerId = setTimeout(() => {
      if (activePdfBlobUrl === blobUrl) {
        URL.revokeObjectURL(blobUrl);
        activePdfBlobUrl = null;
      }
    }, 120000);
  } catch (err) {
    console.error("Failed to generate resume PDF:", err);
    if (iosPreviewTab && !iosPreviewTab.closed) {
      iosPreviewTab.close();
    }
    window.print();
  } finally {
    document.body.classList.remove("pdf-compact");
    document.body.classList.remove("pdf-export");
    const fallback = document.getElementById("pdfFallback");
    if (fallback && fallback.classList.contains("visible")) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo(prevScrollX, prevScrollY);
    }
    if (downloadBtn) {
      downloadBtn.disabled = false;
      downloadBtn.textContent = originalLabel;
    }
  }
}
