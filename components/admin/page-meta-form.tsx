"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { z } from "zod";
import { createPageSchema, PAGE_STATUSES } from "@/lib/validations/page-builder";
import { createPageAction, updatePageAction } from "@/app/actions/page-builder.actions";

type FormValues = z.input<typeof createPageSchema>;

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

export function PageMetaForm({ defaultValues }: { defaultValues?: Partial<FormValues> & { id?: string } }) {
  const router = useRouter();
  const isEditing = !!defaultValues?.id;
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(createPageSchema), defaultValues: { template: "standard", status: "DRAFT", ...defaultValues } });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    setIsSubmitting(true);
    const result = isEditing ? await updatePageAction({ ...data, id: defaultValues!.id }) : await createPageAction(data);
    setIsSubmitting(false);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    if (isEditing) {
      router.refresh();
    } else if (result.data) {
      router.push(`/admin/pages/${result.data.id}`);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ border: "1px solid #E4E1DC", padding: 20, maxWidth: 560 }}>
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Title</label>
        <input style={inputStyle} {...register("title")} />
        {errors.title && <p style={errorStyle}>{errors.title.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Slug</label>
        <input style={inputStyle} {...register("slug")} />
        {errors.slug && <p style={errorStyle}>{errors.slug.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Status</label>
        <select style={inputStyle} {...register("status")}>
          {PAGE_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>SEO title</label>
        <input style={inputStyle} {...register("seoTitle")} />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>SEO description</label>
        <textarea style={{ ...inputStyle, minHeight: 60, resize: "vertical" }} {...register("seoDescription")} />
      </div>

      {serverError && <p style={{ ...errorStyle, marginBottom: 12 }}>{serverError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", border: 0, cursor: "pointer" }}
      >
        {isSubmitting ? "Saving…" : isEditing ? "Save changes" : "Create page"}
      </button>
    </form>
  );
}
