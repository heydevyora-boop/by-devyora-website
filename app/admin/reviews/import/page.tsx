import Link from "next/link";
import { ReviewCsvImport } from "@/components/admin/review-csv-import";

export const metadata = {
  robots: { index: false, follow: false },
};

export default function ReviewImportPage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32 }}>Import reviews from CSV</h1>
        <Link href="/admin/reviews" style={{ fontSize: 12, color: "#8C6A45" }}>← Back to reviews</Link>
      </div>
      <ReviewCsvImport />
    </div>
  );
}
