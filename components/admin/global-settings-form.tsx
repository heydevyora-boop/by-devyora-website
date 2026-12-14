"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { z } from "zod";
import { updateGlobalSettingsSchema } from "@/lib/validations/global-settings";
import { updateGlobalSettingsAction } from "@/app/actions/global-settings.actions";

type FormValues = z.input<typeof updateGlobalSettingsSchema>;

type Props = {
  defaultValues: FormValues;
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 14px",
  border: "1px solid #E4E1DC",
  background: "#F6F4F1",
  fontFamily: "Archivo, sans-serif",
  fontSize: 13,
  outline: "none",
};
const labelStyle: React.CSSProperties = {
  fontSize: 11,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#6B6862",
  marginBottom: 6,
  display: "block",
};
const errorStyle: React.CSSProperties = { color: "#B3261E", fontSize: 11, marginTop: 4 };
const sectionLabelStyle: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#121110",
  fontWeight: 600,
  margin: "24px 0 14px",
};

export function GlobalSettingsForm({ defaultValues }: Props) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(updateGlobalSettingsSchema),
    defaultValues,
  });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    setIsSubmitting(true);
    const result = await updateGlobalSettingsAction(data);
    setIsSubmitting(false);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    setSavedAt(Date.now());
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ border: "1px solid #E4E1DC", padding: 24, maxWidth: 560 }}>
      <p style={{ fontSize: 13, color: "#6B6862", marginBottom: 4 }}>
        These details appear in the header, footer, contact page, enquiry emails and search-engine listings
        across the whole site. Saving here updates all of them — no code change needed.
      </p>

      <p style={sectionLabelStyle}>Contact</p>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Primary phone</label>
        <input style={inputStyle} {...register("primaryPhone")} />
        {errors.primaryPhone && <p style={errorStyle}>{errors.primaryPhone.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>WhatsApp number (optional, falls back to primary phone)</label>
        <input style={inputStyle} {...register("whatsappNumber")} />
        {errors.whatsappNumber && <p style={errorStyle}>{errors.whatsappNumber.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Secondary phone (optional)</label>
        <input style={inputStyle} {...register("secondaryPhone")} />
        {errors.secondaryPhone && <p style={errorStyle}>{errors.secondaryPhone.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Email</label>
        <input style={inputStyle} {...register("email")} />
        {errors.email && <p style={errorStyle}>{errors.email.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Business address</label>
        <textarea style={{ ...inputStyle, minHeight: 70, resize: "vertical" }} {...register("address")} />
        {errors.address && <p style={errorStyle}>{errors.address.message}</p>}
      </div>

      <p style={sectionLabelStyle}>Social links (optional)</p>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Facebook URL</label>
        <input style={inputStyle} {...register("facebookUrl")} />
        {errors.facebookUrl && <p style={errorStyle}>{errors.facebookUrl.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Instagram URL</label>
        <input style={inputStyle} {...register("instagramUrl")} />
        {errors.instagramUrl && <p style={errorStyle}>{errors.instagramUrl.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>LinkedIn URL</label>
        <input style={inputStyle} {...register("linkedinUrl")} />
        {errors.linkedinUrl && <p style={errorStyle}>{errors.linkedinUrl.message}</p>}
      </div>

      <div style={{ marginBottom: 24 }}>
        <label style={labelStyle}>YouTube URL</label>
        <input style={inputStyle} {...register("youtubeUrl")} />
        {errors.youtubeUrl && <p style={errorStyle}>{errors.youtubeUrl.message}</p>}
      </div>

      {serverError && <p style={{ ...errorStyle, marginBottom: 16 }}>{serverError}</p>}
      {savedAt && !serverError && (
        <p style={{ fontSize: 12, color: "#3F7A4D", marginBottom: 16 }}>Saved — live across the site now.</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        style={{
          background: "#121110",
          color: "#FFFFFF",
          border: 0,
          padding: "13px 28px",
          fontSize: 11,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          cursor: isSubmitting ? "default" : "pointer",
          opacity: isSubmitting ? 0.6 : 1,
        }}
      >
        {isSubmitting ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}
