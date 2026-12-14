// Plain-text CSV parsing for bulk review import. Deliberately dependency-free
// (no xlsx/papaparse): the admin exports their spreadsheet as CSV (every
// spreadsheet tool — Excel, Google Sheets, Numbers — can do this natively),
// which keeps this module usable from both the browser (FileReader text)
// and a Server Action, with one shared, testable parser.
//
// Expected header row (order doesn't matter, matching is case-insensitive):
//   customerName, text, rating, reviewDate, source, showOnHomepage, materials
// `materials` is a semicolon-separated list of material slugs, e.g. "grc;frp".
// `source` is one of WEBSITE_TESTIMONIAL | GOOGLE | OTHER (defaults to
// WEBSITE_TESTIMONIAL if blank/unrecognised).

export type RawReviewCsvRow = {
  customerName: string;
  text: string;
  rating: string;
  reviewDate: string;
  source: string;
  showOnHomepage: string;
  materials: string;
};

const EXPECTED_COLUMNS = ["customerName", "text", "rating", "reviewDate", "source", "showOnHomepage", "materials"] as const;

/** Splits one CSV line into fields, honouring double-quoted fields that may contain commas or escaped `""`. */
function splitCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (inQuotes) {
      if (char === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        current += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      fields.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  fields.push(current);
  return fields.map((f) => f.trim());
}

export type ParsedCsvResult = { ok: true; rows: RawReviewCsvRow[] } | { ok: false; error: string };

export function parseReviewCsv(text: string): ParsedCsvResult {
  const lines = text.split(/\r\n|\n|\r/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return { ok: false, error: "The file is empty." };

  const header = splitCsvLine(lines[0]).map((h) => h.trim());
  const headerLower = header.map((h) => h.toLowerCase());
  const missing = EXPECTED_COLUMNS.filter((col) => !headerLower.includes(col.toLowerCase()));
  if (missing.length > 0) {
    return { ok: false, error: `Missing required column(s): ${missing.join(", ")}. Expected header: ${EXPECTED_COLUMNS.join(", ")}` };
  }

  const colIndex = (name: string) => headerLower.indexOf(name.toLowerCase());
  const rows: RawReviewCsvRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const fields = splitCsvLine(lines[i]);
    rows.push({
      customerName: fields[colIndex("customerName")] ?? "",
      text: fields[colIndex("text")] ?? "",
      rating: fields[colIndex("rating")] ?? "",
      reviewDate: fields[colIndex("reviewDate")] ?? "",
      source: fields[colIndex("source")] ?? "",
      showOnHomepage: fields[colIndex("showOnHomepage")] ?? "",
      materials: fields[colIndex("materials")] ?? "",
    });
  }
  return { ok: true, rows };
}

export function rawRowToImportInput(raw: RawReviewCsvRow) {
  const sourceUpper = raw.source.trim().toUpperCase();
  return {
    customerName: raw.customerName,
    text: raw.text,
    rating: raw.rating,
    reviewDate: raw.reviewDate,
    source: sourceUpper === "GOOGLE" || sourceUpper === "OTHER" || sourceUpper === "WEBSITE_TESTIMONIAL" ? sourceUpper : "WEBSITE_TESTIMONIAL",
    showOnHomepage: ["true", "1", "yes", "y"].includes(raw.showOnHomepage.trim().toLowerCase()),
    materialSlugs: raw.materials
      .split(";")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean),
  };
}

export const REVIEW_CSV_TEMPLATE = `customerName,text,rating,reviewDate,source,showOnHomepage,materials
Ravi Mehta,"Excellent quality and on-time delivery for our GRC facade panels.",5,2026-03-14,WEBSITE_TESTIMONIAL,true,grc
`;
