import { notFound } from "next/navigation";
import { ReviewForm } from "@/components/admin/review-form";
import { ReviewRepository } from "@/lib/repositories/review.repository";
import { prisma } from "@/lib/prisma";

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function EditReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [review, materials] = await Promise.all([
    ReviewRepository.findById(id),
    prisma.material.findMany({ select: { id: true, name: true }, orderBy: { num: "asc" } }),
  ]);
  if (!review) notFound();

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>Edit review</h1>
      <ReviewForm
        materials={materials}
        defaultValues={{
          id: review.id,
          customerName: review.customerName,
          text: review.text,
          rating: review.rating,
          reviewDate: review.reviewDate.toISOString().slice(0, 10),
          source: review.source,
          status: review.status,
          showOnHomepage: review.showOnHomepage,
          materialIds: review.materials.map((m) => m.id),
        }}
      />
    </div>
  );
}
