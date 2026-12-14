/**
 * Shared placeholder for an admin nav section whose CMS module hasn't been
 * built yet (Phase 1 is foundation/security only — see the admin panel
 * task). Keeps every "coming soon" page visually identical instead of each
 * one improvising its own empty state.
 */
export function AdminComingSoon({ title, description }: { title: string; description?: string }) {
  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 600, margin: "0 0 8px" }}>{title}</h1>
      <p style={{ fontSize: 13, color: "#6B6862", maxWidth: 480, lineHeight: 1.6 }}>
        {description ?? "This module is a placeholder for a future development phase — the layout, navigation and access control for it already exist, but its management screens haven't been built yet."}
      </p>
      <div
        style={{
          marginTop: 24,
          padding: "10px 14px",
          fontSize: 11,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#8C6A45",
          border: "1px solid #E4E1DC",
          display: "inline-block",
        }}
      >
        Coming soon
      </div>
    </div>
  );
}
