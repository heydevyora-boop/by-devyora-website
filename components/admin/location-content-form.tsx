"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { z } from "zod";
import { upsertLocationContentSchema } from "@/lib/validations/location-content";
import { upsertLocationContentAction } from "@/app/actions/location-content.actions";

type FormValues = z.input<typeof upsertLocationContentSchema>;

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

type Props = {
  defaultValues?: Partial<FormValues>;
  materialOptions: { slug: string; name: string }[];
  applicationOptionsByMaterial: Record<string, string[]>;
  locationOptions: string[];
};

export function LocationContentForm({ defaultValues, materialOptions, applicationOptionsByMaterial, locationOptions }: Props) {
  const router = useRouter();
  const isEditing = !!defaultValues?.id;
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [materialSlug, setMaterialSlug] = useState(defaultValues?.materialSlug ?? materialOptions[0]?.slug ?? "");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(upsertLocationContentSchema), defaultValues });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    setIsSubmitting(true);
    const result = await upsertLocationContentAction({ ...data, id: defaultValues?.id });
    setIsSubmitting(false);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    router.push("/admin/location-content");
    router.refresh();
  }

  const applicationOptions = applicationOptionsByMaterial[materialSlug] ?? [];

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ border: "1px solid #E4E1DC", padding: 20, maxWidth: 560 }}>
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Material</label>
        <select
          style={inputStyle}
          {...register("materialSlug")}
          onChange={(e) => setMaterialSlug(e.target.value)}
          disabled={isEditing}
        >
          {materialOptions.map((m) => (
            <option key={m.slug} value={m.slug}>{m.name} ({m.slug})</option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Application (blank = applies to every application of this material)</label>
        <select style={inputStyle} {...register("applicationSlug")} disabled={isEditing}>
          <option value="">— All applications —</option>
          {applicationOptions.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Location (blank = shared default for every city/state/country)</label>
        <select style={inputStyle} {...register("locationSlug")} disabled={isEditing}>
          <option value="">— Shared default —</option>
          {locationOptions.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Title override</label>
        <input style={inputStyle} {...register("title")} />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Description override</label>
        <textarea style={{ ...inputStyle, minHeight: 90, resize: "vertical" }} {...register("description")} />
        {errors.description && <p style={errorStyle}>{errors.description.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>SEO title override</label>
        <input style={inputStyle} {...register("seoTitle")} />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>SEO description override</label>
        <textarea style={{ ...inputStyle, minHeight: 60, resize: "vertical" }} {...register("seoDescription")} />
      </div>

      {serverError && <p style={{ ...errorStyle, marginBottom: 12 }}>{serverError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", border: 0, cursor: "pointer" }}
      >
        {isSubmitting ? "Saving…" : isEditing ? "Save changes" : "Create override"}
      </button>
    </form>
  );
}
