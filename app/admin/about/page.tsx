import { AboutContentForm } from "@/components/admin/about-content-form";
import { AboutRepository } from "@/lib/repositories/about.repository";

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminAboutPage() {
  const { intro, values, timeline, leaders } = await AboutRepository.findAllForEditing();

  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 8 }}>About Us</h1>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 28, maxWidth: "60ch" }}>
        This content powers the public <code>/about</code> page — the hero intro, values, history timeline and
        leadership team shown there. Changes here go live immediately on save. (The &ldquo;Where we work&rdquo;
        region list on that page is managed separately — it always mirrors the canonical city list used across
        product pages.)
      </p>
      <AboutContentForm
        defaultValues={{
          heading: intro.heading,
          description: intro.description,
          values: values.map((v) => ({ title: v.title, description: v.description, order: v.order })),
          timeline: timeline.map((t) => ({ year: t.year, event: t.event, order: t.order })),
          leaders: leaders.map((l) => ({ name: l.name, role: l.role, bio: l.bio, order: l.order })),
        }}
      />
    </div>
  );
}
