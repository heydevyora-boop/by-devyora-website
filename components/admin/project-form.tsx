"use client";

import { useForm, useFieldArray, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import slugify from "slugify";
import type { z } from "zod";
import { createProjectSchema } from "@/lib/validations/project";
import { createProjectAction, updateProjectAction } from "@/app/actions/project.actions";

type ProjectFormValues = z.input<typeof createProjectSchema>;

type ProjectFormProps = {
  defaultValues?: Partial<ProjectFormValues> & { id?: string };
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
const smallBtn: React.CSSProperties = {
  background: "none",
  border: "1px solid #121110",
  padding: "8px 16px",
  fontSize: 11,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  cursor: "pointer",
};
const removeBtn: React.CSSProperties = { ...smallBtn, borderColor: "#B3261E", color: "#B3261E" };

export function ProjectForm({ defaultValues, materials }: ProjectFormProps) {
  const router = useRouter();
  const isEditing = !!defaultValues?.id;
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      type: "RESIDENTIAL",
      year: new Date().getFullYear(),
      featured: false,
      published: true,
      images: [],
      materialIds: [],
      ...defaultValues,
    },
  });

  const images = useFieldArray({ control, name: "images" });

  async function onSubmit(data: ProjectFormValues) {
    setServerError(null);
    setIsSubmitting(true);
    const result = isEditing ? await updateProjectAction({ ...data, id: defaultValues!.id }) : await createProjectAction(data);
    setIsSubmitting(false);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    router.push("/admin/projects");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div style={sectionStyle}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={labelStyle}>Name</label>
            <input
              style={inputStyle}
              {...register("name")}
              onBlur={(e) => {
                if (!isEditing && !watch("slug")) {
                  setValue("slug", slugify(e.target.value, { lower: true, strict: true }));
                }
              }}
            />
            {errors.name && <p style={errorStyle}>{errors.name.message}</p>}
          </div>
          <div>
            <label style={labelStyle}>Slug</label>
            <input style={inputStyle} {...register("slug")} />
            {errors.slug && <p style={errorStyle}>{errors.slug.message}</p>}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={labelStyle}>Location</label>
            <input style={inputStyle} {...register("location")} placeholder="e.g. Bengaluru" />
            {errors.location && <p style={errorStyle}>{errors.location.message}</p>}
          </div>
          <div>
            <label style={labelStyle}>Type</label>
            <select style={inputStyle} {...register("type")}>
              <option value="RESIDENTIAL">Residential</option>
              <option value="COMMERCIAL">Commercial</option>
              <option value="HOSPITALITY">Hospitality</option>
              <option value="LANDSCAPE">Landscape</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Architect</label>
            <input style={inputStyle} {...register("architect")} />
            {errors.architect && <p style={errorStyle}>{errors.architect.message}</p>}
          </div>
          <div>
            <label style={labelStyle}>Year</label>
            <input style={inputStyle} type="number" {...register("year", { valueAsNumber: true })} />
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Description</label>
          <textarea style={{ ...inputStyle, minHeight: 100, resize: "vertical" }} {...register("description")} />
          {errors.description && <p style={errorStyle}>{errors.description.message}</p>}
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Technical info (optional)</label>
          <textarea style={{ ...inputStyle, minHeight: 70, resize: "vertical" }} {...register("technicalInfo")} />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Hero image URL</label>
          <input style={inputStyle} {...register("heroImage")} />
          {errors.heroImage && <p style={errorStyle}>{errors.heroImage.message}</p>}
        </div>

        <div style={{ display: "flex", gap: 24 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
            <input type="checkbox" {...register("featured")} /> Featured
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
            <input type="checkbox" {...register("published")} /> Published
          </label>
        </div>
      </div>

      {/* Materials used */}
      <div style={sectionStyle}>
        <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, marginBottom: 14 }}>Materials used</h3>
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

      {/* Gallery images */}
      <div style={sectionStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18 }}>Gallery images</h3>
          <button
            type="button"
            style={smallBtn}
            onClick={() => images.append({ url: "", alt: "", isHero: false, order: images.fields.length })}
          >
            + Add
          </button>
        </div>
        {images.fields.map((field, i) => (
          <div key={field.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr auto auto", gap: 10, marginBottom: 10, alignItems: "center" }}>
            <input style={inputStyle} placeholder="Image URL" {...register(`images.${i}.url`)} />
            <input style={inputStyle} placeholder="Alt text" {...register(`images.${i}.alt`)} />
            <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, whiteSpace: "nowrap" }}>
              <input type="checkbox" {...register(`images.${i}.isHero`)} /> Hero
            </label>
            <button type="button" style={removeBtn} onClick={() => images.remove(i)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      {serverError && <p style={{ ...errorStyle, marginBottom: 16 }}>{serverError}</p>}

      <div style={{ display: "flex", gap: 12 }}>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{ background: "#121110", color: "#FFFFFF", border: 0, padding: "13px 28px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", cursor: isSubmitting ? "default" : "pointer", opacity: isSubmitting ? 0.6 : 1 }}
        >
          {isSubmitting ? "Saving…" : isEditing ? "Save changes" : "Create project"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/projects")}
          style={{ background: "none", border: "1px solid #E4E1DC", padding: "13px 28px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", cursor: "pointer" }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
