import { RedirectForm } from "@/components/admin/redirect-form";

export default function NewRedirectPage() {
  return (
    <div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 32, marginBottom: 24 }}>New redirect</h1>
      <RedirectForm />
    </div>
  );
}
