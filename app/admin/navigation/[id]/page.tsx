import { notFound } from "next/navigation";
import { NavigationRepository } from "@/lib/repositories/navigation.repository";
import { NavigationForm } from "@/components/admin/navigation-form";

export default async function EditNavigationItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await NavigationRepository.findById(id);
  if (!item) notFound();

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>Edit navigation link</h1>
      <NavigationForm
        lockMenu
        defaultValues={{
          id: item.id,
          menu: item.menu,
          label: item.label,
          href: item.href,
          order: item.order,
          newTab: item.newTab,
        }}
      />
    </div>
  );
}
