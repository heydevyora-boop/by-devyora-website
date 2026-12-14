import { notFound } from "next/navigation";
import { PageRepository } from "@/lib/repositories/page-builder.repository";
import { PageMetaForm } from "@/components/admin/page-meta-form";
import { PageBlocksEditor } from "@/components/admin/page-blocks-editor";

export default async function EditPagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const page = await PageRepository.findById(id);
  if (!page) notFound();

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>Edit page: {page.title}</h1>

      <h2 style={{ fontSize: 16, marginBottom: 12 }}>Page details</h2>
      <PageMetaForm
        defaultValues={{
          id: page.id,
          title: page.title,
          slug: page.slug,
          template: page.template,
          status: page.status,
          seoTitle: page.seoTitle ?? undefined,
          seoDescription: page.seoDescription ?? undefined,
        }}
      />

      <h2 style={{ fontSize: 16, margin: "32px 0 12px" }}>Blocks</h2>
      <PageBlocksEditor pageId={page.id} blocks={page.blocks} />
    </div>
  );
}
