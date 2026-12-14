"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { z } from "zod";
import { createUserSchema, editUserFormSchema, ROLE_VALUES } from "@/lib/validations/user";
import { createUserAction, updateUserAction } from "@/app/actions/user.actions";

type UserFormValues = z.input<typeof createUserSchema>;

type UserFormProps = {
  defaultValues?: Partial<UserFormValues> & { id?: string; disabled?: boolean };
  isSelf?: boolean;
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

export function UserForm({ defaultValues, isSelf }: UserFormProps) {
  const router = useRouter();
  const isEditing = !!defaultValues?.id;
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [disabled, setDisabled] = useState(defaultValues?.disabled ?? false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(isEditing ? editUserFormSchema : createUserSchema) as never,
    defaultValues: { role: "EDITOR", ...defaultValues },
  });

  async function onSubmit(data: UserFormValues) {
    setServerError(null);
    setIsSubmitting(true);
    const result = isEditing
      ? await updateUserAction({ ...data, id: defaultValues!.id, disabled, password: data.password || undefined })
      : await createUserAction(data);
    setIsSubmitting(false);
    if (!result.ok) {
      setServerError(result.error);
      return;
    }
    router.push("/admin/users");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ border: "1px solid #E4E1DC", padding: 20, maxWidth: 480 }}>
      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Name</label>
        <input style={inputStyle} {...register("name")} />
        {errors.name && <p style={errorStyle}>{errors.name.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Email</label>
        <input type="email" style={inputStyle} {...register("email")} />
        {errors.email && <p style={errorStyle}>{errors.email.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>{isEditing ? "New password (leave blank to keep current)" : "Password"}</label>
        <input type="password" autoComplete="new-password" style={inputStyle} {...register("password")} />
        {errors.password && <p style={errorStyle}>{errors.password.message}</p>}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>Role</label>
        <select style={inputStyle} disabled={isSelf} {...register("role")}>
          {ROLE_VALUES.map((r) => (
            <option key={r} value={r}>{r.replaceAll("_", " ")}</option>
          ))}
        </select>
        {isSelf && <p style={{ fontSize: 11, color: "#6B6862", marginTop: 4 }}>You can&apos;t change your own role.</p>}
      </div>

      {isEditing && !isSelf && (
        <div style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
          <input type="checkbox" id="disabled" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />
          <label htmlFor="disabled" style={{ fontSize: 13 }}>Account disabled (blocks sign-in)</label>
        </div>
      )}

      {serverError && <p style={{ ...errorStyle, marginBottom: 12 }}>{serverError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        style={{ background: "#121110", color: "#FFFFFF", padding: "11px 22px", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", border: 0, cursor: "pointer" }}
      >
        {isSubmitting ? "Saving…" : isEditing ? "Save changes" : "Create account"}
      </button>
    </form>
  );
}
