"use client";

import { useState } from "react";
import { deleteAssetAction, checkAssetUsageAction, searchAssetsAction, replaceAssetEverywhereAction } from "@/app/actions/media.actions";

interface GalleryAsset {
  id: string;
  publicId: string;
  url: string;
  folder: string;
  resourceType: string; // "IMAGE" | "VIDEO" | "DOCUMENT" | ... (AssetResourceType enum)
  format?: string | null;
  width?: number | null;
  height?: number | null;
  bytes: number;
  name: string;
  alt?: string | null;
}

interface GalleryProps {
  assets: GalleryAsset[];
  onChanged: () => void;
}

type UsageRow = { label: string; link?: string };

export function Gallery({ assets, onChanged }: GalleryProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [usageFor, setUsageFor] = useState<{ id: string; rows: UsageRow[] } | null>(null);
  const [replacingId, setReplacingId] = useState<string | null>(null);
  const [checkingId, setCheckingId] = useState<string | null>(null);

  const handleDelete = async (assetId: string) => {
    if (!confirm("Are you sure you want to delete this asset?")) {
      return;
    }
    setDeletingId(assetId);
    try {
      const result = await deleteAssetAction(assetId);
      if (result.ok) {
        onChanged();
      } else {
        alert(result.error);
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleCheckUsage = async (assetId: string) => {
    setCheckingId(assetId);
    try {
      const result = await checkAssetUsageAction(assetId);
      if (result.ok) {
        setUsageFor({ id: assetId, rows: result.data });
      } else {
        alert(result.error);
      }
    } finally {
      setCheckingId(null);
    }
  };

  if (assets.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: 32, color: "#999" }}>
        <p>No media files uploaded yet</p>
      </div>
    );
  }

  return (
    <div>
      <h3 style={{ margin: "0 0 16px 0", fontSize: 16, fontWeight: 500 }}>
        Uploaded Media ({assets.length})
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: 16,
        }}
      >
        {assets.map((asset) => (
          <div
            key={asset.id}
            style={{
              border: "1px solid #e0e0e0",
              borderRadius: 8,
              overflow: "hidden",
              backgroundColor: "#f9f9f9",
            }}
          >
            {/* Thumbnail Preview */}
            <div
              style={{
                width: "100%",
                height: 120,
                backgroundColor: "#f0f0f0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                color: "#999",
                wordBreak: "break-word",
                padding: 8,
              }}
            >
              {asset.resourceType?.startsWith("IMAGE") ? (
                <img
                  src={asset.url}
                  alt={asset.alt ?? asset.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <span>📄 {(asset.format ?? asset.resourceType ?? "FILE").toUpperCase()}</span>
              )}
            </div>

            {/* File Info */}
            <div style={{ padding: 12 }}>
              <p
                style={{
                  margin: "0 0 4px 0",
                  fontSize: 12,
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
                title={asset.name}
              >
                {asset.name}
              </p>

              {!asset.alt && asset.resourceType === "IMAGE" && (
                <p
                  style={{
                    margin: "0 0 4px 0",
                    fontSize: 10,
                    color: "#c9820a",
                  }}
                >
                  ⚠ Missing alt text
                </p>
              )}

              <p
                style={{
                  margin: "0 0 12px 0",
                  fontSize: 11,
                  color: "#999",
                }}
              >
                {(asset.bytes / 1024).toFixed(2)} KB
                {asset.width && asset.height ? ` · ${asset.width}×${asset.height}` : ""}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <button
                  onClick={() => handleCheckUsage(asset.id)}
                  disabled={checkingId === asset.id}
                  style={{ width: "100%", padding: "6px", background: "#FFFFFF", border: "1px solid #ccc", borderRadius: 4, cursor: "pointer", fontSize: 11 }}
                >
                  {checkingId === asset.id ? "Checking…" : "Where is this used?"}
                </button>
                <button
                  onClick={() => setReplacingId(asset.id)}
                  style={{ width: "100%", padding: "6px", background: "#FFFFFF", border: "1px solid #ccc", borderRadius: 4, cursor: "pointer", fontSize: 11 }}
                >
                  Replace everywhere…
                </button>
                <button
                  onClick={() => handleDelete(asset.id)}
                  disabled={deletingId === asset.id}
                  style={{
                    width: "100%",
                    padding: "6px",
                    backgroundColor: "#ff4444",
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                    cursor: deletingId === asset.id ? "not-allowed" : "pointer",
                    fontSize: 12,
                    opacity: deletingId === asset.id ? 0.6 : 1,
                    fontWeight: 500,
                  }}
                >
                  {deletingId === asset.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {usageFor && (
        <UsageDialog
          rows={usageFor.rows}
          onClose={() => setUsageFor(null)}
        />
      )}

      {replacingId && (
        <ReplaceDialog
          asset={assets.find((a) => a.id === replacingId)!}
          onClose={() => setReplacingId(null)}
          onDone={() => {
            setReplacingId(null);
            onChanged();
          }}
        />
      )}
    </div>
  );
}

function Overlay({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(18,17,16,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}
    >
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#FFFFFF", border: "1px solid #E4E1DC", padding: 24, maxWidth: 520, width: "100%", maxHeight: "80vh", overflowY: "auto" }}>
        {children}
      </div>
    </div>
  );
}

function UsageDialog({ rows, onClose }: { rows: UsageRow[]; onClose: () => void }) {
  return (
    <Overlay onClose={onClose}>
      <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, marginBottom: 14 }}>Where this image is used</h3>
      {rows.length === 0 ? (
        <p style={{ fontSize: 13, color: "#2E6B4F" }}>Not used anywhere — safe to delete.</p>
      ) : (
        <ul style={{ fontSize: 13, paddingLeft: 18, margin: "0 0 16px" }}>
          {rows.map((r, i) => (
            <li key={i} style={{ marginBottom: 6 }}>
              {r.link ? <a href={r.link} style={{ color: "#8C6A45" }}>{r.label}</a> : r.label}
            </li>
          ))}
        </ul>
      )}
      <button onClick={onClose} style={{ background: "#121110", color: "#FFFFFF", border: 0, padding: "10px 20px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>
        Close
      </button>
    </Overlay>
  );
}

function ReplaceDialog({ asset, onClose, onDone }: { asset: GalleryAsset; onClose: () => void; onDone: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GalleryAsset[] | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [selected, setSelected] = useState<GalleryAsset | null>(null);
  const [preview, setPreview] = useState<{ updated: number } | null>(null);
  const [isReplacing, setIsReplacing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch() {
    setIsSearching(true);
    setError(null);
    const result = await searchAssetsAction(query);
    setIsSearching(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setResults(result.data.filter((a) => a.id !== asset.id));
  }

  async function handleConfirm() {
    if (!selected) return;
    setIsReplacing(true);
    setError(null);
    const result = await replaceAssetEverywhereAction(asset.id, selected.id);
    setIsReplacing(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setPreview(result.data);
  }

  return (
    <Overlay onClose={onClose}>
      <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, marginBottom: 14 }}>Replace this image everywhere</h3>

      {preview ? (
        <div>
          <p style={{ fontSize: 13, color: "#2E6B4F", marginBottom: 16 }}>
            Updated {preview.updated} reference(s). The original asset wasn&apos;t deleted — remove it separately if you
            no longer need it.
          </p>
          <button onClick={onDone} style={{ background: "#121110", color: "#FFFFFF", border: 0, padding: "10px 20px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>
            Done
          </button>
        </div>
      ) : selected ? (
        <div>
          <div style={{ display: "flex", gap: 16, marginBottom: 16, alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <img src={asset.url} alt="" style={{ width: 100, height: 100, objectFit: "cover", border: "1px solid #E4E1DC" }} />
              <p style={{ fontSize: 11, marginTop: 6 }}>Current</p>
            </div>
            <span style={{ fontSize: 20 }}>→</span>
            <div style={{ textAlign: "center" }}>
              <img src={selected.url} alt="" style={{ width: 100, height: 100, objectFit: "cover", border: "1px solid #E4E1DC" }} />
              <p style={{ fontSize: 11, marginTop: 6 }}>{selected.name}</p>
            </div>
          </div>
          {error && <p style={{ color: "#B3261E", fontSize: 12, marginBottom: 12 }}>{error}</p>}
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={handleConfirm}
              disabled={isReplacing}
              style={{ background: "#121110", color: "#FFFFFF", border: 0, padding: "10px 20px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: isReplacing ? "default" : "pointer", opacity: isReplacing ? 0.6 : 1 }}
            >
              {isReplacing ? "Replacing…" : "Confirm replace"}
            </button>
            <button onClick={() => setSelected(null)} style={{ background: "none", border: "1px solid #E4E1DC", padding: "10px 20px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>
              Back
            </button>
          </div>
        </div>
      ) : (
        <div>
          <p style={{ fontSize: 12, color: "#6B6862", marginBottom: 12 }}>
            Search the library for the replacement image, then pick it below.
          </p>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search by filename…"
              style={{ flex: 1, padding: "9px 12px", border: "1px solid #E4E1DC", fontSize: 13 }}
            />
            <button onClick={handleSearch} disabled={isSearching} style={{ background: "#121110", color: "#FFFFFF", border: 0, padding: "9px 16px", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>
              {isSearching ? "…" : "Search"}
            </button>
          </div>
          {results && results.length === 0 && <p style={{ fontSize: 12, color: "#6B6862" }}>No matches.</p>}
          {results && results.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {results.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelected(r)}
                  style={{ border: "1px solid #E4E1DC", padding: 0, cursor: "pointer", background: "none" }}
                  title={r.name}
                >
                  <img src={r.url} alt="" style={{ width: "100%", height: 70, objectFit: "cover", display: "block" }} />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </Overlay>
  );
}
