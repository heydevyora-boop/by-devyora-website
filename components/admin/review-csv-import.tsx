"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { previewReviewImportAction, confirmReviewImportAction } from "@/app/actions/review.actions";
import { REVIEW_CSV_TEMPLATE } from "@/lib/reviews/csv";

type PreviewResult = Awaited<ReturnType<typeof previewReviewImportAction>>;
type PreviewData = Extract<PreviewResult, { ok: true }>["data"];

const smallBtn: React.CSSProperties = {
  background: "none",
  border: "1px solid #121110",
  padding: "10px 20px",
  fontSize: 11,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  cursor: "pointer",
};

export function ReviewCsvImport() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [preview, setPreview] = useState<PreviewData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importedCount, setImportedCount] = useState<number | null>(null);

  function downloadTemplate() {
    const blob = new Blob([REVIEW_CSV_TEMPLATE], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "review-import-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setPreview(null);
    setImportedCount(null);
    setFileName(file.name);
    setIsLoading(true);
    const text = await file.text();
    const result = await previewReviewImportAction(text);
    setIsLoading(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setPreview(result.data);
  }

  async function handleConfirm() {
    if (!preview) return;
    setIsImporting(true);
    setError(null);
    const validRows = preview.rows.filter((r) => r.status === "valid").map((r) => r.data);
    const result = await confirmReviewImportAction(validRows);
    setIsImporting(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setImportedCount(result.data.created);
    setPreview(null);
    router.refresh();
  }

  return (
    <div>
      <div style={{ border: "1px solid #E4E1DC", padding: 20, marginBottom: 20 }}>
        <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 16 }}>
          Upload a CSV file with columns <code>customerName, text, rating, reviewDate, source, showOnHomepage, materials</code>.
          Export your spreadsheet as CSV first if it's in Excel/Google Sheets format.{" "}
          <code>materials</code> is a semicolon-separated list of material slugs (e.g. <code>grc;frp</code>), and{" "}
          <code>source</code> is one of <code>WEBSITE_TESTIMONIAL</code>, <code>GOOGLE</code> or <code>OTHER</code> — an
          internal note only, never shown as a verified badge on the site.
        </p>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <button type="button" style={smallBtn} onClick={downloadTemplate}>
            Download template
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFile}
            style={{ fontSize: 13 }}
          />
          {fileName && <span style={{ fontSize: 12, color: "#6B6862" }}>{fileName}</span>}
        </div>
      </div>

      {isLoading && <p style={{ fontSize: 13 }}>Reading file…</p>}
      {error && <p style={{ color: "#B3261E", fontSize: 13, marginBottom: 16 }}>{error}</p>}
      {importedCount !== null && (
        <p style={{ color: "#2E6B4F", fontSize: 13, marginBottom: 16 }}>Imported {importedCount} review(s) successfully.</p>
      )}

      {preview && (
        <div>
          <div style={{ display: "flex", gap: 24, marginBottom: 16, fontSize: 13 }}>
            <span>Total rows: {preview.summary.total}</span>
            <span style={{ color: "#2E6B4F" }}>Valid: {preview.summary.valid}</span>
            <span style={{ color: "#8C6A45" }}>Duplicates (skipped): {preview.summary.duplicate}</span>
            <span style={{ color: "#B3261E" }}>Invalid (skipped): {preview.summary.invalid}</span>
          </div>

          <div style={{ border: "1px solid #E4E1DC", overflowX: "auto", marginBottom: 20 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ background: "#F6F4F1", borderBottom: "1px solid #E4E1DC" }}>
                  <th style={{ padding: "10px 12px", textAlign: "left" }}>Row</th>
                  <th style={{ padding: "10px 12px", textAlign: "left" }}>Status</th>
                  <th style={{ padding: "10px 12px", textAlign: "left" }}>Customer</th>
                  <th style={{ padding: "10px 12px", textAlign: "left" }}>Notes</th>
                </tr>
              </thead>
              <tbody>
                {preview.rows.map((r) => (
                  <tr key={r.rowNumber} style={{ borderBottom: "1px solid #E4E1DC" }}>
                    <td style={{ padding: "8px 12px" }}>{r.rowNumber}</td>
                    <td style={{ padding: "8px 12px", color: r.status === "valid" ? "#2E6B4F" : r.status === "duplicate" ? "#8C6A45" : "#B3261E" }}>
                      {r.status}
                    </td>
                    <td style={{ padding: "8px 12px" }}>{r.raw.customerName || "—"}</td>
                    <td style={{ padding: "8px 12px", color: "#6B6862" }}>
                      {r.errors.join("; ")}
                      {r.unmatchedSlugs.length > 0 && ` Unmatched material slug(s): ${r.unmatchedSlugs.join(", ")} — row still imports without them.`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            disabled={preview.summary.valid === 0 || isImporting}
            onClick={handleConfirm}
            style={{
              background: "#121110",
              color: "#FFFFFF",
              border: 0,
              padding: "13px 28px",
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              cursor: preview.summary.valid === 0 || isImporting ? "default" : "pointer",
              opacity: preview.summary.valid === 0 || isImporting ? 0.5 : 1,
            }}
          >
            {isImporting ? "Importing…" : `Import ${preview.summary.valid} review(s)`}
          </button>
        </div>
      )}
    </div>
  );
}
