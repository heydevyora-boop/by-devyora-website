import Link from "next/link";
import { PageRepository } from "@/lib/repositories/page-builder.repository";
import { DataTable, type Column } from "@/components/admin/data-table";
import { DeleteButton } from "@/components/admin/delete-button";
import { deletePageAction } from "@/app/actions/page-builder.actions";

type PageRow = Awaited<ReturnType<typeof PageRepository.findAll>>[number];

export default async function AdminPagesPage() {
  const pages = await PageRepository.findAll();

  const columns: Column<PageRow>[] = [
    { header: "Title", cell: (p) => <Link href={`/admin/pages/${p.id}`} style={{ color: "#121110" }}>{p.title}</Link> },
    { header: "Slug", cell: (p) => <span style={{ color: "#6B6862" }}>/{p.slug}</span> },
    { header: "Status", cell: (p) => p.status },
    { header: "Blocks", cell: (p) => p._count.blocks },
    {
      header: "",
      align: "right",
      cell: (p) => (
        <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
          <Link href={`/admin/pages/${p.id}`} style={{ fontSize: 12, color: "#8C6A45" }}>Edit</Link>
          <DeleteButton id={p.id} action={deletePageAction} confirmMessage={`Delete "${p.title}"?`} />
        </div>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32 }}>Website pages & CMS</h1>
        <Link href="/admin/pages/new" style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>+ New page</Link>
      </div>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 24, maxWidth: 680 }}>
        A generic, block-based page editor: build a page from Heading, Rich Text, Image, Gallery, Video, Two-column,
        Image+Text, Product Grid, Project Grid, FAQ, CTA, Feature Section and Spacer blocks, reorder and publish
        them. Block content is edited as raw JSON for now rather than a per-type visual form. <strong>No public
        route renders a Page yet</strong> — publishing one here doesn&apos;t change anything a site visitor sees;
        that would mean adding new public rendering, which is new surface area left for a follow-up, explicitly
        approved change rather than done silently here.
      </p>
      <DataTable columns={columns} rows={pages} rowKey={(p) => p.id} emptyState="No pages yet." />
    </div>
  );
}
