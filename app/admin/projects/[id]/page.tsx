import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/project-form";
import { ProjectRepository } from "@/lib/repositories/project.repository";
import { prisma } from "@/lib/prisma";

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [project, materials] = await Promise.all([
    ProjectRepository.findById(id),
    prisma.material.findMany({ select: { id: true, name: true }, orderBy: { num: "asc" } }),
  ]);
  if (!project) notFound();

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>Edit project</h1>
      <ProjectForm
        materials={materials}
        defaultValues={{
          id: project.id,
          slug: project.slug,
          name: project.name,
          location: project.location,
          type: project.type,
          architect: project.architect,
          year: project.year,
          description: project.description,
          technicalInfo: project.technicalInfo ?? undefined,
          heroImage: project.heroImage ?? undefined,
          featured: project.featured,
          published: project.published,
          images: project.images.map((img) => ({ url: img.url, alt: img.alt ?? undefined, isHero: img.isHero, order: img.order })),
          materialIds: project.materials.map((m) => m.materialId),
        }}
      />
    </div>
  );
}
