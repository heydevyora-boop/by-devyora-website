import { ProjectForm } from "@/components/admin/project-form";
import { prisma } from "@/lib/prisma";

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function NewProjectPage() {
  const materials = await prisma.material.findMany({ select: { id: true, name: true }, orderBy: { num: "asc" } });
  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>New project</h1>
      <ProjectForm materials={materials} />
    </div>
  );
}
