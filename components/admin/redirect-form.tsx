"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { z } from "zod";
import { createRedirectSchema } from "@/lib/validations/redirect";
import { createRedirectAction, updateRedirectAction } from "@/app/actions/redirect.actions";

type RedirectFormValues = z.input<typeof createRedirectSchema>;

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

export function RedirectForm({ defaultValues }: { defaultValues?: Partial<RedirectFormValues> & { id?: string } }) {
  const router = useRouter();
  const isEditing = !!defaultValues?.id;
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RedirectFormValues>({
    resolver: zodResolver(createRedirectSchema),
    defaultValues: { type: "PERMANENT", enabled: true, ...defaultValues },
  });

  async function onSubmit(data: RedirectFormValues) {
    setServerError(null);
    setIsSubmitting(true);
    const result = isEditing ? await updateRedirectAction({ ...data, id: defaultValues!.id }) : await createRedirectAction(data);
    setIsSubmitting(false);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    router.push("/admin/redirects");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ border: "1px solid #E4E1DC", padding: 20, maxWidth: 560 }}>
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Source path</label>
        <input style={inputStyle} placeholder="/old-page" {...register("source")} />
        {errors.source && <p style={errorStyle}>{errors.source.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Destination path or URL</label>
        <input style={inputStyle} placeholder="/new-page" {...register("destination")} />
        {errors.destination && <p style={errorStyle}>{errors.destination.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Type</label>
        <select style={inputStyle} {...register("type")}>
          <option value="PERMANENT">301 — Permanent</option>
          <option value="TEMPORARY">302 — Temporary</option>
        </select>
      </div>

      <div style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
        <input type="checkbox" id="enabled" defaultChecked={defaultValues?.enabled ?? true} {...register("enabled")} />
        <label htmlFor="enabled" style={{ fontSize: 13 }}>Enabled</label>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Notes (optional)</label>
        <textarea style={{ ...inputStyle, minHeight: 60, resize: "vertical" }} {...register("notes")} />
      </div>

      {serverError && <p style={{ ...errorStyle, marginBottom: 12 }}>{serverError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", border: 0, cursor: "pointer" }}
      >
        {isSubmitting ? "Saving…" : isEditing ? "Save changes" : "Create redirect"}
      </button>
    </form>
  );
}
