/**
 * Helpers to identify pasted document origins and sanitize HTML to plain text.
 */
export function stripFormatting(htmlContent) {
  if (!htmlContent) return "";
  const container = document.createElement("div");
  container.innerHTML = htmlContent;
  return container.innerText || container.textContent || "";
}
