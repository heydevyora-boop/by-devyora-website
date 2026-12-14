"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { z } from "zod";
import { reviewFormSchema } from "@/lib/validations/review";
import { createReviewAction, updateReviewAction } from "@/app/actions/review.actions";

type FormValues = z.input<typeof reviewFormSchema>;

type ReviewFormProps = {
  defaultValues?: Partial<FormValues> & { id?: string };
  materials: { id: string; name: string }[];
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
const sectionStyle: React.CSSProperties = { border: "1px solid #E4E1DC", padding: 20, marginBottom: 20 };
const errorStyle: React.CSSProperties = { color: "#B3261E", fontSize: 11, marginTop: 4 };

export function ReviewForm({ defaultValues, materials }: ReviewFormProps) {
  const router = useRouter();
  const isEditing = !!defaultValues?.id;
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: {
      rating: 5,
      source: "WEBSITE_TESTIMONIAL",
      status: "PUBLISHED",
      showOnHomepage: false,
      materialIds: [],
      reviewDate: new Date().toISOString().slice(0, 10),
      ...defaultValues,
    },
  });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    setIsSubmitting(true);
    const result = isEditing ? await updateReviewAction({ ...data, id: defaultValues!.id }) : await createReviewAction(data);
    setIsSubmitting(false);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    router.push("/admin/reviews");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div style={sectionStyle}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={labelStyle}>Customer name</label>
            <input style={inputStyle} {...register("customerName")} />
            {errors.customerName && <p style={errorStyle}>{errors.customerName.message}</p>}
          </div>
          <div>
            <label style={labelStyle}>Review date</label>
            <input style={inputStyle} type="date" {...register("reviewDate")} />
            {errors.reviewDate && <p style={errorStyle}>{errors.reviewDate.message}</p>}
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Review text</label>
          <textarea style={{ ...inputStyle, minHeight: 90, resize: "vertical" }} {...register("text")} />
          {errors.text && <p style={errorStyle}>{errors.text.message}</p>}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={labelStyle}>Rating</label>
            <select style={inputStyle} {...register("rating", { valueAsNumber: true })}>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} star{n !== 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Source (internal note)</label>
            <select style={inputStyle} {...register("source")}>
              <option value="WEBSITE_TESTIMONIAL">Website testimonial</option>
              <option value="GOOGLE">From Google (manual copy)</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Status</label>
            <select style={inputStyle} {...register("status")}>
              <option value="PUBLISHED">Published</option>
              <option value="HIDDEN">Hidden</option>
            </select>
          </div>
        </div>

        <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
          <input type="checkbox" {...register("showOnHomepage")} /> Show on homepage
        </label>
      </div>

      <div style={sectionStyle}>
        <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, marginBottom: 14 }}>Show on these product pages</h3>
        <p style={{ fontSize: 12, color: "#6B6862", marginBottom: 14 }}>
          Select the material categories whose pages should show this review. Leave all unchecked to keep it off
          product pages (it can still show on the homepage if checked above).
        </p>
        <Controller
          control={control}
          name="materialIds"
          render={({ field }) => (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 10 }}>
              {materials.map((m) => {
                const checked = field.value?.includes(m.id) ?? false;
                return (
                  <label key={m.id} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => {
                        const current = field.value ?? [];
                        field.onChange(e.target.checked ? [...current, m.id] : current.filter((id: string) => id !== m.id));
                      }}
                    />
                    {m.name}
                  </label>
                );
              })}
            </div>
          )}
        />
      </div>

      {serverError && <p style={{ ...errorStyle, marginBottom: 16 }}>{serverError}</p>}

      <div style={{ display: "flex", gap: 12 }}>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{ background: "#121110", color: "#FFFFFF", border: 0, padding: "13px 28px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", cursor: isSubmitting ? "default" : "pointer", opacity: isSubmitting ? 0.6 : 1 }}
        >
          {isSubmitting ? "Saving…" : isEditing ? "Save changes" : "Create review"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/reviews")}
          style={{ background: "none", border: "1px solid #E4E1DC", padding: "13px 28px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", cursor: "pointer" }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
