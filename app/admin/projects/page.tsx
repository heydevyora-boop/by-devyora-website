import Link from "next/link";
import { ProjectRepository } from "@/lib/repositories/project.repository";
import { DataTable, type Column } from "@/components/admin/data-table";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteProjectAction } from "@/app/actions/project.actions";

export const metadata = {
  robots: { index: false, follow: false },
};

type ProjectRow = Awaited<ReturnType<typeof ProjectRepository.findAll>>[number];

export default async function AdminProjectsPage() {
  const projects = await ProjectRepository.findAll();

  const columns: Column<ProjectRow>[] = [
    {
      header: "Project",
      cell: (p) => (
        <Link href={`/admin/projects/${p.id}`} style={{ color: "#121110" }}>
          {p.name}
          {p.featured && <span style={{ color: "#8C6A45" }}> — Featured</span>}
        </Link>
      ),
    },
    { header: "Location", cell: (p) => <span style={{ color: "#6B6862" }}>{p.location}</span> },
    { header: "Type", cell: (p) => TYPE_LABEL[p.type], width: "120px" },
    { header: "Year", cell: (p) => p.year, align: "center", width: "70px" },
    {
      header: "Status",
      width: "90px",
      cell: (p) => <span style={{ color: p.published ? "#2E6B4F" : "#B5B1AA" }}>{p.published ? "Published" : "Draft"}</span>,
    },
    {
      header: "",
      align: "right",
      cell: (p) => (
        <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
          <Link href={`/admin/projects/${p.id}`} style={{ fontSize: 12, color: "#8C6A45" }}>Edit</Link>
          <DeleteButton id={p.id} action={deleteProjectAction} confirmMessage={`Delete "${p.name}"?`} />
        </div>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32 }}>Projects</h1>
        <Link href="/admin/projects/new" style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>+ New project</Link>
      </div>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 24, maxWidth: 600 }}>
        Published projects appear on the public <code>/projects</code> page; featured ones also show in the homepage
        projects strip.
      </p>
      <DataTable columns={columns} rows={projects} rowKey={(p) => p.id} emptyState="No projects yet." />
    </div>
  );
}

const TYPE_LABEL: Record<ProjectRow["type"], string> = {
  RESIDENTIAL: "Residential",
  COMMERCIAL: "Commercial",
  HOSPITALITY: "Hospitality",
  LANDSCAPE: "Landscape",
};
