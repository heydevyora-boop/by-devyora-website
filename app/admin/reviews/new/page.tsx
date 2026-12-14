import { ReviewForm } from "@/components/admin/review-form";
import { prisma } from "@/lib/prisma";

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function NewReviewPage() {
  const materials = await prisma.material.findMany({ select: { id: true, name: true }, orderBy: { num: "asc" } });
  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>New review</h1>
      <ReviewForm materials={materials} />
    </div>
  );
}
