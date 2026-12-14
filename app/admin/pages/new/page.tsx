import { PageMetaForm } from "@/components/admin/page-meta-form";

export default function NewPagePage() {
  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>New page</h1>
      <PageMetaForm />
    </div>
  );
}
