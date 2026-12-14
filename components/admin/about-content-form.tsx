"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { z } from "zod";
import { updateAboutContentSchema } from "@/lib/validations/about";
import { updateAboutContentAction } from "@/app/actions/about.actions";

type FormValues = z.input<typeof updateAboutContentSchema>;

type AboutContentFormProps = {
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

export function AboutContentForm({ defaultValues }: AboutContentFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(updateAboutContentSchema),
    defaultValues,
  });

  const values = useFieldArray({ control, name: "values" });
  const timeline = useFieldArray({ control, name: "timeline" });
  const leaders = useFieldArray({ control, name: "leaders" });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    setIsSubmitting(true);
    const result = await updateAboutContentAction(data);
    setIsSubmitting(false);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Hero intro */}
      <div style={sectionStyle}>
        <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, marginBottom: 14 }}>Hero intro</h3>
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Heading</label>
          <textarea style={{ ...inputStyle, minHeight: 60, resize: "vertical" }} {...register("heading")} />
          {errors.heading && <p style={errorStyle}>{errors.heading.message}</p>}
        </div>
        <div>
          <label style={labelStyle}>Description</label>
          <textarea style={{ ...inputStyle, minHeight: 80, resize: "vertical" }} {...register("description")} />
          {errors.description && <p style={errorStyle}>{errors.description.message}</p>}
        </div>
      </div>

      {/* Values */}
      <div style={sectionStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18 }}>What we stand for</h3>
          <button type="button" style={smallBtn} onClick={() => values.append({ title: "", description: "", order: values.fields.length })}>
            + Add
          </button>
        </div>
        {values.fields.map((field, i) => (
          <div key={field.id} style={{ display: "grid", gridTemplateColumns: "1fr 2fr auto", gap: 10, marginBottom: 10 }}>
            <input style={inputStyle} placeholder="Title" {...register(`values.${i}.title`)} />
            <input style={inputStyle} placeholder="Description" {...register(`values.${i}.description`)} />
            <button type="button" style={removeBtn} onClick={() => values.remove(i)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div style={sectionStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18 }}>Our history</h3>
          <button type="button" style={smallBtn} onClick={() => timeline.append({ year: "", event: "", order: timeline.fields.length })}>
            + Add
          </button>
        </div>
        {timeline.fields.map((field, i) => (
          <div key={field.id} style={{ display: "grid", gridTemplateColumns: "90px 2fr auto", gap: 10, marginBottom: 10 }}>
            <input style={inputStyle} placeholder="Year" {...register(`timeline.${i}.year`)} />
            <input style={inputStyle} placeholder="Event" {...register(`timeline.${i}.event`)} />
            <button type="button" style={removeBtn} onClick={() => timeline.remove(i)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Leadership */}
      <div style={sectionStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18 }}>Leadership</h3>
          <button
            type="button"
            style={smallBtn}
            onClick={() => leaders.append({ name: "", role: "", bio: "", order: leaders.fields.length })}
          >
            + Add
          </button>
        </div>
        {leaders.fields.map((field, i) => (
          <div key={field.id} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 2fr auto", gap: 10, marginBottom: 10, alignItems: "start" }}>
            <input style={inputStyle} placeholder="Name" {...register(`leaders.${i}.name`)} />
            <input style={inputStyle} placeholder="Role" {...register(`leaders.${i}.role`)} />
            <textarea style={{ ...inputStyle, minHeight: 44, resize: "vertical" }} placeholder="Bio" {...register(`leaders.${i}.bio`)} />
            <button type="button" style={removeBtn} onClick={() => leaders.remove(i)}>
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
          {isSubmitting ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
