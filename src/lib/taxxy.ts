/** Asset-free TAXXY facts, taken from the live app and its public repository. */
export const TAXXY = {
  name: "TAXXY",
  status: "LIVE" as const,
  category: "Financial Documents · Privacy-First Web App",
  problem:
    "Reading figures out of invoices, statements and receipts is slow, and most tools ask people to upload private financial documents to someone else's server first.",
  solution:
    "Built a web app that reads financial documents inside the browser tab, including scans and photos, and links every figure to where it came from. No account, no API key, and files never leave the device.",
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
