"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { PAGE_BLOCK_TYPES } from "@/lib/validations/page-builder";
import { addBlockAction, updateBlockAction, deleteBlockAction, moveBlockAction } from "@/app/actions/page-builder.actions";

type Block = { id: string; type: string; data: unknown; order: number };

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "8px 12px",
  border: "1px solid #E4E1DC",
  background: "#FFFFFF",
  fontFamily: "monospace",
  fontSize: 12,
  outline: "none",
};

export function PageBlocksEditor({ pageId, blocks }: { pageId: string; blocks: Block[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [newType, setNewType] = useState<string>(PAGE_BLOCK_TYPES[0]);
  const [newData, setNewData] = useState("{}");
  const [error, setError] = useState<string | null>(null);

  function addBlock() {
    setError(null);
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(newData);
    } catch {
      setError("Block data must be valid JSON.");
      return;
    }
    startTransition(async () => {
      const result = await addBlockAction({ pageId, type: newType, data: parsed });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setNewData("{}");
      router.refresh();
    });
  }

  return (
    <div>
      <ul style={{ listStyle: "none", padding: 0, marginBottom: 24 }}>
        {blocks.map((block, i) => (
          <li key={block.id} style={{ border: "1px solid #E4E1DC", padding: 16, marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "#8C6A45" }}>{block.type}</span>
              <div style={{ display: "flex", gap: 12 }}>
                <button type="button" disabled={isPending || i === 0} onClick={() => startTransition(async () => { await moveBlockAction(block.id, "up"); router.refresh(); })} style={ghostBtn}>↑</button>
                <button type="button" disabled={isPending || i === blocks.length - 1} onClick={() => startTransition(async () => { await moveBlockAction(block.id, "down"); router.refresh(); })} style={ghostBtn}>↓</button>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => {
                    if (!window.confirm("Delete this block?")) return;
                    startTransition(async () => { await deleteBlockAction(block.id); router.refresh(); });
                  }}
                  style={{ ...ghostBtn, color: "#B3261E" }}
                >
                  Delete
                </button>
              </div>
            </div>
            <BlockDataEditor blockId={block.id} initialData={block.data} />
          </li>
        ))}
        {blocks.length === 0 && <p style={{ fontSize: 13, color: "#6B6862" }}>No blocks yet — add one below.</p>}
      </ul>

      <div style={{ border: "1px dashed #C9C4BB", padding: 16 }}>
        <div style={{ display: "flex", gap: 12, marginBottom: 8 }}>
          <select value={newType} onChange={(e) => setNewType(e.target.value)} style={{ ...inputStyle, fontFamily: "Archivo, sans-serif", maxWidth: 220 }}>
            {PAGE_BLOCK_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <button type="button" disabled={isPending} onClick={addBlock} style={{ background: "#121110", color: "#fff", border: 0, padding: "0 16px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>
            + Add block
          </button>
        </div>
        <textarea value={newData} onChange={(e) => setNewData(e.target.value)} style={{ ...inputStyle, minHeight: 80, width: "100%", resize: "vertical" }} />
        {error && <p style={{ color: "#B3261E", fontSize: 11, marginTop: 4 }}>{error}</p>}
      </div>
    </div>
  );
}

function BlockDataEditor({ blockId, initialData }: { blockId: string; initialData: unknown }) {
  const router = useRouter();
  const [value, setValue] = useState(JSON.stringify(initialData, null, 2));
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function save() {
    setError(null);
    setSaved(false);
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(value);
    } catch {
      setError("Must be valid JSON.");
      return;
    }
    startTransition(async () => {
      const result = await updateBlockAction({ id: blockId, data: parsed });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setSaved(true);
      router.refresh();
    });
  }

  return (
    <div>
      <textarea value={value} onChange={(e) => setValue(e.target.value)} style={{ ...inputStyle, minHeight: 60, width: "100%", resize: "vertical" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
        <button type="button" disabled={isPending} onClick={save} style={{ ...ghostBtn, color: "#8C6A45" }}>Save</button>
        {error && <span style={{ color: "#B3261E", fontSize: 11 }}>{error}</span>}
        {saved && !error && <span style={{ color: "#3F7A4E", fontSize: 11 }}>Saved</span>}
      </div>
    </div>
  );
}

const ghostBtn: React.CSSProperties = { background: "none", border: 0, padding: 0, cursor: "pointer", fontSize: 12, color: "#121110" };
