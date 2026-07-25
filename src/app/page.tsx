"use client";

import { useState, useRef } from "react";

interface StepEvent {
  agent: string;
  phase: string;
  status: string;
  message: string;
  detail?: any;
  passed?: boolean;
}

export default function HomePage() {
  const [target, setTarget] = useState<"china-rednote" | "singapore-instagram">("china-rednote");
  const [businessName, setBusinessName] = useState("Kotani Kiln");
  const [category, setCategory] = useState("Kiyomizu-yaki pottery workshop");
  const [location, setLocation] = useState("Higashiyama, Kyoto");
  const [hours, setHours] = useState("10:00-17:00, closed Wednesdays");
  const [trustedFacts, setTrustedFacts] = useState(
    "90-minute hand-building experience, no wheel required\nFee 4,500 yen per person, includes firing and domestic shipping\nEnglish-speaking instructor available on weekends",
  );
  const [sourceCopyJa, setSourceCopyJa] = useState(
    "清水焼の窯元で、手びねり陶芸体験。初心者歓迎、90分で湯のみやお茶碗を作れます。焼き上がりは後日発送します。",
  );
  const [bookingUrl, setBookingUrl] = useState("https://example.com/book/kotani");

  // Image upload state
  const [imageMode, setImageMode] = useState<"file" | "url">("file");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [steps, setSteps] = useState<StepEvent[]>([]);
  const [pack, setPack] = useState<any>(null);

  // Convert uploaded image file into Base64 data URL
  function handleFileSelect(file: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file (PNG, JPG, WEBP).");
      return;
    }
    setError(null);
    setFileName(file.name);

    const reader = new FileReader();
    reader.onerror = () => {
      setError("Error reading the selected image file.");
    };
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (!result) {
        setError("Selected image file is empty.");
        return;
      }

      // Resize/compress canvas image for fast transmission to Qwen-VL
      const img = new Image();
      img.onerror = () => {
        // Fallback: use raw data URL if canvas fails
        setImageUrl(result);
      };
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;
          const MAX_DIM = 1024;

          if (width > MAX_DIM || height > MAX_DIM) {
            if (width > height) {
              height = Math.round((height * MAX_DIM) / width);
              width = MAX_DIM;
            } else {
              width = Math.round((width * MAX_DIM) / height);
              height = MAX_DIM;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0, width, height);

          const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
          setImageUrl(dataUrl);
        } catch {
          setImageUrl(result);
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  }

  function handleDrop(e: React.DragEvent<HTMLElement>) {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  }

  function handleDragOver(e: React.DragEvent<HTMLElement>) {
    e.preventDefault();
    e.stopPropagation();
  }

  function clearImage() {
    setImageUrl("");
    setFileName("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleLocalize(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPack(null);
    setSteps([]);

    try {
      const response = await fetch("/api/localize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "text/event-stream",
        },
        body: JSON.stringify({
          target,
          business: {
            name: businessName,
            category,
            location,
            hours,
            trustedFacts: trustedFacts
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean),
          },
          sourceCopyJa,
          bookingUrl,
          imageUrl: imageUrl.trim() || undefined,
        }),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || `HTTP error! status: ${response.status}`);
      }

      if (!response.body) {
        throw new Error("Response body is not readable");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith("data: ")) {
            const jsonStr = trimmed.slice(6);
            try {
              const data = JSON.parse(jsonStr);
              if (data.type === "step") {
                setSteps((prev) => [...prev, data]);
              } else if (data.type === "result" && data.ok) {
                setPack(data.pack);
              } else if (data.type === "error") {
                throw new Error(data.error || "Generation error");
              }
            } catch (err: any) {
              if (err.message && err.message !== "Unexpected end of JSON input") {
                console.error("SSE parse error:", err);
              }
            }
          }
        }
      }
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <header className="header">
        <span className="badge badge-purple" style={{ marginBottom: "0.5rem" }}>
          Multi-Agent Swarm (Qwen-VL + Qwen + GMI)
        </span>
        <h1>Visitor Campaign Localization</h1>
        <p>
          Turn Kyoto craft business posts into market-native RedNote & Instagram campaigns — with live market research,
          image vision analysis, & grounded facts guarantee.
        </p>
      </header>

      <div className="grid">
        {/* Form Panel */}
        <div className="card">
          <h2>
            <span>📝</span> Business & Visual Details
          </h2>
          <form onSubmit={handleLocalize}>
            <div className="form-group">
              <label>Campaign Target</label>
              <select
                className="form-control"
                value={target}
                onChange={(e) => setTarget(e.target.value as any)}
              >
                <option value="china-rednote">RedNote / 小红书 (China)</option>
                <option value="singapore-instagram">Instagram (Singapore)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Business Name</label>
              <input
                className="form-control"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <input
                className="form-control"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                className="form-control"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Hours (optional)</label>
              <input
                className="form-control"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Trusted Facts (one per line)</label>
              <textarea
                className="form-control"
                value={trustedFacts}
                onChange={(e) => setTrustedFacts(e.target.value)}
                rows={3}
              />
            </div>

            {/* Campaign Image Selector */}
            <div className="form-group">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.35rem" }}>
                <label style={{ marginBottom: 0 }}>Campaign Image (Vision AI Analysis)</label>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button
                    type="button"
                    onClick={() => setImageMode("file")}
                    style={{
                      background: imageMode === "file" ? "var(--accent-primary)" : "rgba(255,255,255,0.1)",
                      color: "#fff",
                      border: "none",
                      padding: "0.2rem 0.6rem",
                      borderRadius: "0.25rem",
                      fontSize: "0.75rem",
                      cursor: "pointer",
                    }}
                  >
                    📁 Upload File
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageMode("url")}
                    style={{
                      background: imageMode === "url" ? "var(--accent-primary)" : "rgba(255,255,255,0.1)",
                      color: "#fff",
                      border: "none",
                      padding: "0.2rem 0.6rem",
                      borderRadius: "0.25rem",
                      fontSize: "0.75rem",
                      cursor: "pointer",
                    }}
                  >
                    🔗 Image URL
                  </button>
                </div>
              </div>

              {imageMode === "file" ? (
                <div>
                  {/* Standard file input with label for guaranteed cross-browser click support */}
                  <input
                    id="campaign-image-input"
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                  <label
                    htmlFor="campaign-image-input"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    style={{
                      display: "block",
                      border: "2px dashed rgba(255, 255, 255, 0.25)",
                      borderRadius: "0.5rem",
                      padding: "1.25rem",
                      textAlign: "center",
                      background: "rgba(15, 23, 42, 0.5)",
                      cursor: "pointer",
                      transition: "border-color 0.2s ease, background 0.2s ease",
                    }}
                  >
                    <p style={{ fontSize: "0.9rem", color: "#a5b4fc", fontWeight: 600 }}>
                      📸 Click here to choose an image file or drag & drop
                    </p>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                      Select PNG, JPG, or WEBP from your computer
                    </p>
                  </label>
                </div>
              ) : (
                <input
                  className="form-control"
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={imageUrl}
                  onChange={(e) => {
                    setImageUrl(e.target.value);
                    setFileName("");
                  }}
                />
              )}

              {/* Preview Thumbnail */}
              {imageUrl && (
                <div
                  style={{
                    marginTop: "0.75rem",
                    padding: "0.5rem 0.75rem",
                    background: "rgba(0,0,0,0.4)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "0.5rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <img
                    src={imageUrl}
                    alt="Uploaded campaign image"
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      borderRadius: "0.375rem",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {fileName || "Image Ready for Qwen-VL Vision"}
                    </p>
                    <span className="badge badge-purple" style={{ fontSize: "0.65rem" }}>
                      Vision AI Enabled
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={clearImage}
                    style={{
                      background: "rgba(239, 68, 68, 0.2)",
                      border: "1px solid rgba(239, 68, 68, 0.4)",
                      color: "#fca5a5",
                      borderRadius: "0.25rem",
                      padding: "0.25rem 0.5rem",
                      fontSize: "0.75rem",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            <div className="form-group">
              <label>Japanese Source Post</label>
              <textarea
                className="form-control"
                value={sourceCopyJa}
                onChange={(e) => setSourceCopyJa(e.target.value)}
                rows={3}
                required
              />
            </div>

            <div className="form-group">
              <label>Booking URL</label>
              <input
                className="form-control"
                value={bookingUrl}
                onChange={(e) => setBookingUrl(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Agent Swarm Streaming...
                </>
              ) : (
                "🚀 Generate Campaign Pack"
              )}
            </button>
          </form>
        </div>

        {/* Results Panel */}
        <div className="card">
          <h2>
            <span>✨</span> Campaign Deliverables
          </h2>

          {error && (
            <div
              style={{
                background: "rgba(239, 68, 68, 0.2)",
                border: "1px solid rgba(239, 68, 68, 0.4)",
                padding: "1rem",
                borderRadius: "0.5rem",
                color: "#fca5a5",
                marginBottom: "1.5rem",
              }}
            >
              ⚠️ Error: {error}
            </div>
          )}

          {/* Live Agent Swarm SSE Feed */}
          {steps.length > 0 && (
            <div
              style={{
                background: "rgba(15, 23, 42, 0.8)",
                border: "1px solid rgba(99, 102, 241, 0.3)",
                borderRadius: "0.75rem",
                padding: "1.25rem",
                marginBottom: "1.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "0.75rem",
                }}
              >
                <div className="section-title" style={{ fontSize: "1rem", marginBottom: 0 }}>
                  ⚡ Live Agent Swarm Stream (SSE)
                </div>
                {loading && <span className="loading-spinner" style={{ width: "1rem", height: "1rem" }}></span>}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {steps.map((step, idx) => (
                  <div
                    key={idx}
                    style={{
                      fontSize: "0.875rem",
                      padding: "0.5rem 0.75rem",
                      borderRadius: "0.375rem",
                      background: "rgba(255, 255, 255, 0.05)",
                      borderLeft: "3px solid var(--accent-primary)",
                    }}
                  >
                    <span style={{ fontWeight: 600, color: "#a5b4fc", marginRight: "0.5rem" }}>
                      [{step.agent}]
                    </span>
                    <span style={{ color: "#f8fafc" }}>{step.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && !pack && !error && steps.length === 0 && (
            <div style={{ textAlign: "center", padding: "4rem 1rem", color: "var(--text-muted)" }}>
              <p style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>No Campaign Pack generated yet.</p>
              <p style={{ fontSize: "0.9rem" }}>
                Upload an image or paste a URL on the left, then click{" "}
                <strong>Generate Campaign Pack</strong> to run the real-time agent stream.
              </p>
            </div>
          )}

          {pack && (
            <div>
              {/* Grounding Verdict */}
              <div style={{ marginBottom: "1.5rem" }}>
                <span className={`badge ${pack.groundingVerdict?.passed ? "badge-green" : "badge-pink"}`}>
                  Grounding Auditor: {pack.groundingVerdict?.passed ? "Passed ✓" : "Flagged Issues"}
                </span>
                {pack.groundingVerdict?.issues?.length > 0 && (
                  <ul style={{ marginTop: "0.5rem", paddingLeft: "1.2rem", color: "#fca5a5", fontSize: "0.875rem" }}>
                    {pack.groundingVerdict.issues.map((issue: string, idx: number) => (
                      <li key={idx}>{issue}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Rationale */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div className="section-title">💡 Strategic Rationale</div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>{pack.rationale}</p>
              </div>

              {/* Localized Copy */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div className="section-title">📱 Localized Copy</div>
                <div
                  style={{
                    background: "rgba(15, 23, 42, 0.7)",
                    padding: "1rem",
                    borderRadius: "0.5rem",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>{pack.copy.title}</h3>
                  <p style={{ whiteSpace: "pre-wrap", fontSize: "0.95rem", marginBottom: "0.75rem" }}>
                    {pack.copy.body}
                  </p>
                  <p style={{ color: "var(--accent-emerald)", fontWeight: 600, fontSize: "0.9rem" }}>
                    👉 {pack.copy.callToAction}
                  </p>
                  <div className="tag-list">
                    {pack.copy.hashtags?.map((tag: string, idx: number) => (
                      <span key={idx} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Visual Spec & Image Preview */}
              {pack.visuals?.[0] && (
                <div style={{ marginBottom: "1.5rem" }}>
                  <div className="section-title">🖼️ Campaign Visual Spec</div>
                  <div className="visual-preview">
                    {imageUrl && (
                      <div style={{ marginBottom: "1rem", borderRadius: "0.5rem", overflow: "hidden" }}>
                        <img
                          src={imageUrl}
                          alt="Analyzed campaign visual"
                          style={{ width: "100%", maxHeight: "250px", objectFit: "cover" }}
                        />
                      </div>
                    )}
                    <span className="badge badge-purple" style={{ marginBottom: "0.5rem" }}>
                      Aspect Ratio: {pack.visuals[0].aspectRatio}
                    </span>
                    <h4 style={{ fontSize: "1.2rem", marginTop: "0.25rem" }}>{pack.visuals[0].headline}</h4>
                    {pack.visuals[0].subhead && (
                      <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>{pack.visuals[0].subhead}</p>
                    )}
                    <p style={{ marginTop: "0.5rem", fontSize: "0.85rem", color: "#a5b4fc" }}>
                      🎯 <strong>Focus Hint:</strong> {pack.visuals[0].focusHint}
                    </p>
                  </div>
                </div>
              )}

              {/* Market Signals & Evidence */}
              <div>
                <div className="section-title">📊 Live Evidence & Market Signals</div>
                {pack.evidenceReport?.signals?.map((sig: any, idx: number) => (
                  <div key={idx} className="evidence-box">
                    <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>{sig.claim}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
