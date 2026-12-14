"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { z } from "zod";
import { createNavigationItemSchema } from "@/lib/validations/navigation";
import { createNavigationItemAction, updateNavigationItemAction } from "@/app/actions/navigation.actions";

type FormValues = z.input<typeof createNavigationItemSchema>;

type Props = {
  defaultValues?: Partial<FormValues> & { id?: string };
  lockMenu?: boolean;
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

export function NavigationForm({ defaultValues, lockMenu }: Props) {
  const router = useRouter();
  const isEditing = !!defaultValues?.id;
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(createNavigationItemSchema),
    defaultValues: { menu: "HEADER", order: 0, newTab: false, ...defaultValues },
  });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    setIsSubmitting(true);
    const result = isEditing
      ? await updateNavigationItemAction({ ...data, id: defaultValues!.id })
      : await createNavigationItemAction(data);
    setIsSubmitting(false);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    router.push("/admin/navigation");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ border: "1px solid #E4E1DC", padding: 20, maxWidth: 560 }}>
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Menu</label>
        <select style={inputStyle} disabled={lockMenu} {...register("menu")}>
          <option value="HEADER">Header</option>
          <option value="FOOTER">Footer</option>
        </select>
        {errors.menu && <p style={errorStyle}>{errors.menu.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Label</label>
        <input style={inputStyle} {...register("label")} />
        {errors.label && <p style={errorStyle}>{errors.label.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Link (e.g. /journal, or an existing page's URL)</label>
        <input style={inputStyle} placeholder="/materials/grc or https://..." {...register("href")} />
        {errors.href && <p style={errorStyle}>{errors.href.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Display order (lower shows first)</label>
        <input type="number" style={inputStyle} {...register("order", { valueAsNumber: true })} />
      </div>

      <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
        <input id="newTab" type="checkbox" {...register("newTab")} />
        <label htmlFor="newTab" style={{ fontSize: 13 }}>Open in a new tab</label>
      </div>

      {serverError && <p style={{ ...errorStyle, marginBottom: 16 }}>{serverError}</p>}

      <div style={{ display: "flex", gap: 12 }}>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{ background: "#121110", color: "#FFFFFF", border: 0, padding: "13px 28px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", cursor: isSubmitting ? "default" : "pointer", opacity: isSubmitting ? 0.6 : 1 }}
        >
          {isSubmitting ? "Saving…" : isEditing ? "Save changes" : "Add link"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/navigation")}
          style={{ background: "none", border: "1px solid #E4E1DC", padding: "13px 28px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", cursor: "pointer" }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
