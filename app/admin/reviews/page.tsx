import Link from "next/link";
import { ReviewRepository } from "@/lib/repositories/review.repository";
import { DataTable, type Column } from "@/components/admin/data-table";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteReviewAction } from "@/app/actions/review.actions";

export const metadata = {
  robots: { index: false, follow: false },
};

type ReviewRow = Awaited<ReturnType<typeof ReviewRepository.findAll>>[number];

export default async function AdminReviewsPage() {
  const reviews = await ReviewRepository.findAll();

  const columns: Column<ReviewRow>[] = [
    {
      header: "Customer",
      cell: (r) => (
        <Link href={`/admin/reviews/${r.id}`} style={{ color: "#121110" }}>
          {r.customerName}
        </Link>
      ),
    },
    { header: "Review", cell: (r) => <span style={{ color: "#6B6862" }}>{r.text.length > 70 ? `${r.text.slice(0, 70)}…` : r.text}</span> },
    { header: "Rating", cell: (r) => "★".repeat(r.rating), align: "center", width: "80px" },
    { header: "Source", cell: (r) => SOURCE_LABEL[r.source], width: "140px" },
    {
      header: "Shown on",
      cell: (r) => {
        const spots = [r.showOnHomepage ? "Homepage" : null, ...r.materials.map((m) => m.name)].filter(Boolean);
        return spots.length > 0 ? spots.join(", ") : <span style={{ color: "#B5B1AA" }}>Not shown anywhere</span>;
      },
    },
    {
      header: "Status",
      width: "90px",
      cell: (r) => (
        <span style={{ color: r.status === "PUBLISHED" ? "#2E6B4F" : "#B5B1AA" }}>{r.status === "PUBLISHED" ? "Published" : "Hidden"}</span>
      ),
    },
    {
      header: "",
      align: "right",
      cell: (r) => (
        <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
          <Link href={`/admin/reviews/${r.id}`} style={{ fontSize: 12, color: "#8C6A45" }}>Edit</Link>
          <DeleteButton id={r.id} action={deleteReviewAction} confirmMessage={`Delete the review from "${r.customerName}"?`} />
        </div>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32 }}>Reviews Management</h1>
        <div style={{ display: "flex", gap: 12 }}>
          <Link href="/admin/reviews/import" style={{ background: "none", border: "1px solid #121110", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Import CSV
          </Link>
          <Link href="/admin/reviews/new" style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            + New review
          </Link>
        </div>
      </div>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 24, maxWidth: 640 }}>
        A review shows on the homepage and/or on the product pages for its assigned material(s) once marked
        Published. &ldquo;Source&rdquo; is an internal note only — the public site never shows a Google logo or a
        verified badge, since there is no live Google review integration.
      </p>
      <DataTable columns={columns} rows={reviews} rowKey={(r) => r.id} emptyState="No reviews yet." />
    </div>
  );
}

const SOURCE_LABEL: Record<ReviewRow["source"], string> = {
  WEBSITE_TESTIMONIAL: "Website testimonial",
  GOOGLE: "From Google (manual copy)",
  OTHER: "Other",
};
