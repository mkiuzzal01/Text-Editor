/**
 * Helpers to identify pasted document origins, clean markup, and compute editor stats.
 */
export function stripFormatting(htmlContent) {
  if (!htmlContent) return "";
  const container = document.createElement("div");
  container.innerHTML = htmlContent;
  return (container.innerText || container.textContent || "").trim();
}

export function identifyPasteOrigin(htmlContent) {
  if (!htmlContent) return null;
  if (htmlContent.includes("mso-cellspacing") || htmlContent.includes("<table")) {
    return "Excel";
  }
  if (htmlContent.includes("docs-internal-guid")) {
    return "Google Docs";
  }
  if (htmlContent.includes("mso-") || htmlContent.includes("MsoNormal")) {
    return "MS Office";
  }
  return null;
}

export function getDocumentMetrics(htmlContent) {
  const text = stripFormatting(htmlContent);
  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  return {
    words,
    characters: text.length,
    plainText: text,
  };
}
