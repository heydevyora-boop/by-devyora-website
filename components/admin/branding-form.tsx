"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { z } from "zod";
import { updateBrandingSchema } from "@/lib/validations/branding";
import { updateBrandingAction } from "@/app/actions/global-settings.actions";

type FormValues = z.input<typeof updateBrandingSchema>;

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

export function BrandingForm({ defaultValues }: { defaultValues: FormValues }) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(updateBrandingSchema), defaultValues });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    setSaved(false);
    setIsSubmitting(true);
    const result = await updateBrandingAction(data);
    setIsSubmitting(false);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    setSaved(true);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ border: "1px solid #E4E1DC", padding: 20, maxWidth: 560 }}>
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Site name</label>
        <input style={inputStyle} placeholder="By Devyora" {...register("siteName")} />
        {errors.siteName && <p style={errorStyle}>{errors.siteName.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Logo URL</label>
        <input style={inputStyle} placeholder="https://…/logo.png" {...register("logoAssetUrl")} />
        {errors.logoAssetUrl && <p style={errorStyle}>{errors.logoAssetUrl.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Favicon URL</label>
        <input style={inputStyle} placeholder="https://…/favicon.ico" {...register("faviconAssetUrl")} />
        {errors.faviconAssetUrl && <p style={errorStyle}>{errors.faviconAssetUrl.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Default Open Graph title</label>
        <input style={inputStyle} {...register("defaultOgTitle")} />
        {errors.defaultOgTitle && <p style={errorStyle}>{errors.defaultOgTitle.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Default Open Graph description</label>
        <textarea style={{ ...inputStyle, minHeight: 70, resize: "vertical" }} {...register("defaultOgDescription")} />
        {errors.defaultOgDescription && <p style={errorStyle}>{errors.defaultOgDescription.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Default Open Graph image URL</label>
        <input style={inputStyle} {...register("defaultOgImageUrl")} />
        {errors.defaultOgImageUrl && <p style={errorStyle}>{errors.defaultOgImageUrl.message}</p>}
      </div>

      {serverError && <p style={{ ...errorStyle, marginBottom: 12 }}>{serverError}</p>}
      {saved && !serverError && <p style={{ color: "#3F7A4E", fontSize: 12, marginBottom: 12 }}>Saved.</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", border: 0, cursor: "pointer" }}
      >
        {isSubmitting ? "Saving…" : "Save branding"}
      </button>
    </form>
  );
}
