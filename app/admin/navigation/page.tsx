import Link from "next/link";
import { NavigationRepository } from "@/lib/repositories/navigation.repository";
import { DataTable, type Column } from "@/components/admin/data-table";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteNavigationItemAction } from "@/app/actions/navigation.actions";

type NavRow = Awaited<ReturnType<typeof NavigationRepository.findAll>>[number];

function menuColumns(): Column<NavRow>[] {
  return [
    {
      header: "Label",
      cell: (item) => (
        <Link href={`/admin/navigation/${item.id}`} style={{ color: "#121110" }}>
          {item.label}
        </Link>
      ),
    },
    { header: "Link", cell: (item) => <span style={{ color: "#6B6862" }}>{item.href}</span> },
    { header: "Order", cell: (item) => item.order },
    {
      header: "",
      align: "right",
      cell: (item) => (
        <div style={{ display: "flex", gap: 16, justifyContent: "flex-end" }}>
          <Link href={`/admin/navigation/${item.id}`} style={{ fontSize: 12, color: "#8C6A45" }}>Edit</Link>
          <DeleteButton id={item.id} action={deleteNavigationItemAction} confirmMessage={`Remove "${item.label}" from the menu?`} />
        </div>
      ),
    },
  ];
}

export default async function AdminNavigationPage() {
  const items = await NavigationRepository.findAll();
  const header = items.filter((i) => i.menu === "HEADER");
  const footer = items.filter((i) => i.menu === "FOOTER");

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32 }}>Navigation</h1>
        <Link href="/admin/navigation/new" style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>+ New link</Link>
      </div>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 32, maxWidth: 620 }}>
        Links shown here are live on the site. If a menu below is empty, the site is showing its original
        built-in links instead — add a link here with the same menu to take over that menu.
      </p>

      <h2 style={{ fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Header menu</h2>
      <DataTable columns={menuColumns()} rows={header} rowKey={(i) => i.id} emptyState="No admin-added header links — showing the site's original header links." />

      <h2 style={{ fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", margin: "40px 0 12px" }}>Footer menu</h2>
      <DataTable columns={menuColumns()} rows={footer} rowKey={(i) => i.id} emptyState="No footer links yet." />
    </div>
  );
}
