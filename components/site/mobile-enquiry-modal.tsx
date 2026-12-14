"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Pencil, X } from "lucide-react";
import { theme } from "@/lib/theme";

/**
 * Shares one open/closed boolean across a floating pencil button, a bottom
 * CTA button and the modal overlay itself, so there's only ever ONE copy of
 * the enquiry form in the DOM (the same `formCardInner` JSX the desktop
 * floating card already uses, passed in as children) no matter how many
 * buttons can open it — see product-hero-landing.tsx's `optionThreeMobile`
 * branch, the only place this is currently used.
 */
const ModalContext = createContext<{ open: boolean; setOpen: (v: boolean) => void } | null>(null);

function useEnquiryModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("Must be used inside <MobileEnquiryModalProvider>");
  return ctx;
}

export function MobileEnquiryModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <ModalContext.Provider value={{ open, setOpen }}>{children}</ModalContext.Provider>;
}

export function MobileEnquiryPencilButton() {
  const { setOpen } = useEnquiryModal();
  return (
    <button
      type="button"
      aria-label="Start your project"
      onClick={() => setOpen(true)}
      style={{
        width: 52,
        height: 52,
        borderRadius: "50%",
        border: "none",
        background: theme.color.ink,
        color: theme.color.onDark,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        boxShadow: "0 10px 28px rgba(18,17,16,0.3)",
      }}
    >
      <Pencil size={19} strokeWidth={1.75} />
    </button>
  );
}

export function MobileEnquiryCtaButton() {
  const { setOpen } = useEnquiryModal();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      style={{
        width: "100%",
        border: "none",
        background: theme.color.ink,
        color: theme.color.onDark,
        padding: "16px 20px",
        fontSize: 12,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        cursor: "pointer",
        fontFamily: "inherit",
      }}
    >
      Enquire Now →
    </button>
  );
}

export function MobileEnquiryModalOverlay({ children }: { children: React.ReactNode }) {
  const { open, setOpen } = useEnquiryModal();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={() => setOpen(false)}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(18,17,16,0.55)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        padding: 0,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 480,
          maxHeight: "88vh",
          overflowY: "auto",
          background: theme.color.bg,
          padding: "clamp(24px, 6vw, 36px)",
          boxShadow: "0 -8px 40px rgba(18,17,16,0.25)",
        }}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => setOpen(false)}
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            width: 32,
            height: 32,
            border: `1px solid ${theme.color.border}`,
            background: theme.color.bg,
            color: theme.color.ink,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <X size={16} strokeWidth={1.75} />
        </button>

        {children}
      </div>
    </div>
  );
}
