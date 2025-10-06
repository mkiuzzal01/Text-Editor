/**
 * Helpers to identify pasted document origins and sanitize HTML to plain text.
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
