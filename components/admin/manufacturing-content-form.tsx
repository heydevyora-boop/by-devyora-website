"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { z } from "zod";
import { updateManufacturingContentSchema } from "@/lib/validations/manufacturing";
import { updateManufacturingContentAction } from "@/app/actions/manufacturing.actions";

type FormValues = z.input<typeof updateManufacturingContentSchema>;

type ManufacturingContentFormProps = {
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

export function ManufacturingContentForm({ defaultValues }: ManufacturingContentFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(updateManufacturingContentSchema),
    defaultValues,
  });

  const steps = useFieldArray({ control, name: "steps" });
  const stats = useFieldArray({ control, name: "stats" });
  const certifications = useFieldArray({ control, name: "certifications" });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    setIsSubmitting(true);
    const result = await updateManufacturingContentAction(data);
    setIsSubmitting(false);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Process steps */}
      <div style={sectionStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18 }}>Manufacturing process steps</h3>
          <button
            type="button"
            style={smallBtn}
            onClick={() => steps.append({ num: String(steps.fields.length + 1).padStart(2, "0"), title: "", description: "", order: steps.fields.length })}
          >
            + Add
          </button>
        </div>
        {steps.fields.map((field, i) => (
          <div key={field.id} style={{ display: "grid", gridTemplateColumns: "70px 1fr 2fr auto", gap: 10, marginBottom: 10, alignItems: "start" }}>
            <input style={inputStyle} placeholder="01" {...register(`steps.${i}.num`)} />
            <input style={inputStyle} placeholder="Title" {...register(`steps.${i}.title`)} />
            <textarea style={{ ...inputStyle, minHeight: 44, resize: "vertical" }} placeholder="Description" {...register(`steps.${i}.description`)} />
            <button type="button" style={removeBtn} onClick={() => steps.remove(i)}>
              Remove
            </button>
          </div>
        ))}
        {errors.steps && <p style={errorStyle}>Check the process step fields above.</p>}
      </div>

      {/* Facility stats */}
      <div style={sectionStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18 }}>Quality standards & infrastructure stats</h3>
          <button
            type="button"
            style={smallBtn}
            onClick={() => stats.append({ type: "QUALITY_STANDARD", label: "", value: "", order: stats.fields.length })}
          >
            + Add
          </button>
        </div>
        {stats.fields.map((field, i) => (
          <div key={field.id} style={{ display: "grid", gridTemplateColumns: "180px 1fr 1fr auto", gap: 10, marginBottom: 10 }}>
            <select style={inputStyle} {...register(`stats.${i}.type`)}>
              <option value="QUALITY_STANDARD">Quality standard</option>
              <option value="INFRASTRUCTURE">Infrastructure</option>
            </select>
            <input style={inputStyle} placeholder="Label" {...register(`stats.${i}.label`)} />
            <input style={inputStyle} placeholder="Value" {...register(`stats.${i}.value`)} />
            <button type="button" style={removeBtn} onClick={() => stats.remove(i)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div style={sectionStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18 }}>Certifications</h3>
          <button
            type="button"
            style={smallBtn}
            onClick={() => certifications.append({ name: "", body: "", order: certifications.fields.length })}
          >
            + Add
          </button>
        </div>
        {certifications.fields.map((field, i) => (
          <div key={field.id} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 10, marginBottom: 10 }}>
            <input style={inputStyle} placeholder="e.g. ISO 9001:2015" {...register(`certifications.${i}.name`)} />
            <input style={inputStyle} placeholder="e.g. Quality Management" {...register(`certifications.${i}.body`)} />
            <button type="button" style={removeBtn} onClick={() => certifications.remove(i)}>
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
