/** Asset-free TAXXY facts, taken from the live app and its public repository. */
export const TAXXY = {
  name: "TAXXY",
  status: "LIVE" as const,
  category: "Financial Document Workflow",
  problem:
    "Reading figures out of invoices, statements and receipts is slow, and most tools ask people to upload private financial documents to someone else's server first.",
  solution:
    "Designed an AI-enabled workflow that turns unstructured financial files into structured fields, iterating on model outputs and the review interface. The live version now reads files entirely in the browser, without AI, and links every figure to its source.",
  features: [
    "PDF, Photo, Excel & CSV Reading",
    "In-Browser OCR",
    "Source Link on Every Figure",
    "Document Search",
    "News Lookup",
    "Excel, CSV, Markdown & JSON Export",
    "Auto-Deleting Sessions",
  ],
  tech: ["React", "TypeScript", "PDF.js", "Tesseract.js", "Tailwind", "GitHub Actions"],
  learning:
    "Learned to run document parsing and OCR fully client-side, and to treat privacy as a product feature rather than a policy page.",
  demo: "https://virenpadarthi.github.io/taxxyfinint/",
  github: "https://github.com/VirenPadarthi/taxxyfinint",
};
