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

interface UploadedImage {
  url: string;
  name: string;
}

export default function HomePage() {
  const [target, setTarget] = useState<"china-rednote" | "singapore-instagram">("china-rednote");
  const [businessName, setBusinessName] = useState("KANA HATTORI (服部 佳奈)");
  const [category, setCategory] = useState("英語 全国通訳案内士 · 茶道 裏千家 準教授");
  const [location, setLocation] = useState("大阪 / 京都");
  const [hours, setHours] = useState("完全予約制");
  const [trustedFacts, setTrustedFacts] = useState(
    "海外富裕層VIPの心を掴む、本質的な日本文化の教養とおもてなし\n2009年〜世界の富裕層VIPをおもてなし\n講座受講生 延べ1,400名以上、外部講座/研修登壇 50回以上\n茶道/能/狂言/三味線/日舞/和菓子を自ら学び続け、実体験に基づく生きた和の教養\n外国人向け茶道体験と和菓子作り体験（練り切り「花火」など季節の和菓子）",
  );
  const [sourceCopyJa, setSourceCopyJa] = useState(
    "外国人向け茶道体験と和菓子作り体験を学ぶためにはるばる香川から大阪までお越しくださった茶道動画講座受講生様。パワフル！しかも別にこちらは公に募集もしておりませんが熱烈なメッセージをいただいて開催の運びとなりました。本日和菓子作り体験をしていただいたのは練り切り「花火」。夜空でパッと開く花火に見えるように夜空のようなガラスのお皿にのせました🌌",
  );
  const [bookingUrl, setBookingUrl] = useState("https://mindfulnessjourneys-japan.com/japanologyvideo");

  // Multi-Image upload state
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [urlInput, setUrlInput] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [steps, setSteps] = useState<StepEvent[]>([]);
  const [pack, setPack] = useState<any>(null);

  // Generated AI Image State
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [generatingImage, setGeneratingImage] = useState<boolean>(false);
  const [imageGenError, setImageGenError] = useState<string | null>(null);

  // Results Tab & Toast State
  const [activeTab, setActiveTab] = useState<"copy" | "poster" | "intelligence">("copy");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  function copyToClipboard(text: string, msg: string) {
    navigator.clipboard.writeText(text);
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  }

  async function triggerImageGen(visuals: any[], targetChannel: string) {
    if (!visuals || visuals.length === 0) return;
    setGeneratingImage(true);
    setImageGenError(null);
    try {
      const vis = visuals[0];
      const prompt = `${vis.headline}. ${vis.subhead || ""}. ${vis.focusHint || ""}. High quality commercial marketing poster, target platform ${targetChannel}.`;
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, aspectRatio: vis.aspectRatio || "1:1" }),
      });
      const data = await res.json();
      if (data.ok && data.imageUrl) {
        setGeneratedImageUrl(data.imageUrl);
      } else {
        setImageGenError(data.error || "Failed to generate image");
      }
    } catch (err: any) {
      setImageGenError(err.message || String(err));
    } finally {
      setGeneratingImage(false);
    }
  }

  function handleGenerateCampaignImage() {
    if (pack?.visuals) {
      triggerImageGen(pack.visuals, pack.target || target);
    }
  }

  function processFile(file: File) {
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onerror = () => {
      setError("Error reading the selected image file.");
    };
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (!result) return;

      const img = new Image();
      img.onerror = () => {
        setImages((prev) => [...prev, { url: result, name: file.name }]);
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

          const compressed = canvas.toDataURL("image/jpeg", 0.85);
          setImages((prev) => [...prev, { url: compressed, name: file.name }]);
        } catch {
          setImages((prev) => [...prev, { url: result, name: file.name }]);
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  }

  function handleFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach(processFile);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleDrop(e: React.DragEvent<HTMLElement>) {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    if (files) Array.from(files).forEach(processFile);
  }



  function handleDragOver(e: React.DragEvent<HTMLElement>) {
    e.preventDefault();
    e.stopPropagation();
  }

  function addUrlImage() {
    if (!urlInput.trim()) return;
    setImages((prev) => [
      ...prev,
      { url: urlInput.trim(), name: `Web Image ${prev.length + 1}` },
    ]);
    setUrlInput("");
  }

  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleLocalize(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPack(null);
    setSteps([]);

    const imageUrls = images.map((i) => i.url);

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
          imageUrl: imageUrls[0] || undefined,
          imageUrls: imageUrls.length > 0 ? imageUrls : undefined,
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
                if (data.pack?.visuals?.[0]) {
                  triggerImageGen(data.pack.visuals, data.pack.target);
                }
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
          Turn Japanese craft &amp; cultural experience posts into market-native RedNote &amp; Instagram campaigns — with live market research,
          multi-image vision analysis, &amp; grounded facts guarantee.
        </p>
      </header>

      <div className="grid">
        {/* Form Panel */}
        <div className="card">
          <h2>
            <span>📝</span> Business &amp; Visual Details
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
              <label>Hours / Availability (optional)</label>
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
                rows={5}
              />
            </div>

            {/* Campaign Multi-Image Selector */}
            <div className="form-group">
              <label>Campaign Images (Multiple Images · Qwen-VL Vision AI Analysis)</label>
              <div>
                <input
                  id="campaign-multi-image-input"
                  type="file"
                  accept="image/*"
                  multiple
                  ref={fileInputRef}
                  onChange={handleFilesSelected}
                  style={{ display: "none" }}
                />
                <label
                  htmlFor="campaign-multi-image-input"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  style={{
                    display: "block",
                    border: "2px dashed rgba(255, 255, 255, 0.25)",
                    borderRadius: "0.5rem",
                    padding: "1rem",
                    textAlign: "center",
                    background: "rgba(15, 23, 42, 0.5)",
                    cursor: "pointer",
                    transition: "border-color 0.2s ease, background 0.2s ease",
                  }}
                >
                  <p style={{ fontSize: "0.85rem", color: "#a5b4fc", fontWeight: 600 }}>
                    📸 Click to choose image files (multiple allowed) or drag &amp; drop
                  </p>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.25rem" }}>
                    Select PNG, JPG, or WEBP (Qwen-VL will analyze each image)
                  </p>
                </label>
              </div>

              {/* URL Input */}
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                <input
                  className="form-control"
                  type="url"
                  placeholder="https://..."
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  style={{ fontSize: "0.8rem", padding: "0.35rem 0.6rem" }}
                />
                <button
                  type="button"
                  onClick={addUrlImage}
                  style={{
                    background: "var(--accent-primary)",
                    color: "#fff",
                    border: "none",
                    padding: "0.35rem 0.75rem",
                    borderRadius: "0.375rem",
                    fontSize: "0.75rem",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  + Add URL
                </button>
              </div>

              {/* Uploaded Thumbnails Grid */}
              {images.length > 0 && (
                <div style={{ marginTop: "0.75rem" }}>
                  <p style={{ fontSize: "0.8rem", color: "#a5b4fc", fontWeight: 600, marginBottom: "0.5rem" }}>
                    Selected Images ({images.length})
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem" }}>
                    {images.map((img, idx) => (
                      <div
                        key={idx}
                        style={{
                          position: "relative",
                          height: "75px",
                          borderRadius: "0.375rem",
                          overflow: "hidden",
                          border: "1px solid rgba(255,255,255,0.2)",
                          background: "rgba(0,0,0,0.4)",
                        }}
                      >
                        <img
                          src={img.url}
                          alt={`Uploaded image ${idx + 1}`}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <span
                          style={{
                            position: "absolute",
                            bottom: "2px",
                            left: "2px",
                            background: "rgba(0,0,0,0.7)",
                            color: "#fff",
                            fontSize: "0.65rem",
                            padding: "1px 4px",
                            borderRadius: "2px",
                          }}
                        >
                          #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          style={{
                            position: "absolute",
                            top: "2px",
                            right: "2px",
                            background: "rgba(239, 68, 68, 0.8)",
                            color: "#fff",
                            border: "none",
                            borderRadius: "50%",
                            width: "18px",
                            height: "18px",
                            fontSize: "10px",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                          title="Remove"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="form-group">
              <label>Japanese Source Post</label>
              <textarea
                className="form-control"
                value={sourceCopyJa}
                onChange={(e) => setSourceCopyJa(e.target.value)}
                rows={5}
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
                Upload images or paste URLs on the left, then click{" "}
                <strong>Generate Campaign Pack</strong> to run the real-time agent stream.
              </p>
            </div>
          )}

          {pack && (
            <div>
              {/* Toast Notification */}
              {toastMsg && <div className="toast">✓ {toastMsg}</div>}

              {/* Verified Auditor Header Banner */}
              <div className="result-hero" style={{ marginBottom: "1.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                  <div>
                    <span className="badge badge-purple" style={{ marginBottom: "0.5rem" }}>
                      ⚡ {pack.target === "china-rednote" ? "🇨🇳 REDNOTE (小红书)" : "🇸🇬 INSTAGRAM"} CAMPAIGN PACK READY
                    </span>
                    <h2 style={{ fontSize: "1.4rem", fontWeight: 800, margin: "0.2rem 0", color: "#fff" }}>
                      {pack.copy?.title || "Localized Campaign Package"}
                    </h2>
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.35rem" }}>
                      <span className={`badge ${pack.groundingVerdict?.passed ? "badge-green" : "badge-pink"}`}>
                        Grounding Auditor: {pack.groundingVerdict?.passed ? "Passed ✓" : "Flagged Issues"}
                      </span>
                      {images.length > 0 && (
                        <span className="badge badge-purple">
                          Qwen-VL Vision Analyzed ({images.length} Image{images.length > 1 ? "s" : ""})
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      const fullText = `${pack.copy.title}\n\n${pack.copy.body}\n\n${pack.copy.callToAction}\n\n${pack.copy.hashtags?.join(" ")}`;
                      copyToClipboard(fullText, "Full Campaign Post Copied to Clipboard!");
                    }}
                    style={{
                      background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                      border: "none",
                      padding: "0.65rem 1.25rem",
                      fontSize: "0.9rem",
                      fontWeight: 700,
                      boxShadow: "0 0 15px rgba(16, 185, 129, 0.4)",
                    }}
                  >
                    📋 Copy Full Post Package
                  </button>
                </div>
              </div>

              {/* --- Social Media Post Mockup Preview --- */}
              <div
                style={{
                  background: "linear-gradient(180deg, rgba(30, 27, 75, 0.9) 0%, rgba(15, 23, 42, 0.95) 100%)",
                  border: pack.target === "china-rednote" ? "2px solid rgba(255, 36, 66, 0.5)" : "2px solid rgba(225, 48, 108, 0.5)",
                  borderRadius: "1rem",
                  padding: "1.5rem",
                  boxShadow: pack.target === "china-rednote" ? "0 0 35px rgba(255, 36, 66, 0.2)" : "0 0 35px rgba(225, 48, 108, 0.2)",
                  marginBottom: "2rem",
                }}
              >
                {/* Mockup Top Profile Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "0.75rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "linear-gradient(135deg, #a855f7, #ec4899)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", color: "#fff", fontWeight: 700 }}>
                      👘
                    </div>
                    <div>
                      <h4 style={{ color: "#fff", fontSize: "1rem", fontWeight: 700, margin: 0 }}>
                        {businessName}
                      </h4>
                      <p style={{ color: "#a5b4fc", fontSize: "0.75rem", margin: 0 }}>
                        Verified Host • {location}
                      </p>
                    </div>
                  </div>

                  <span
                    style={{
                      background: pack.target === "china-rednote" ? "#ff2442" : "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                      color: "#fff",
                      padding: "0.35rem 0.85rem",
                      borderRadius: "999px",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                    }}
                  >
                    {pack.target === "china-rednote" ? "🇨🇳 小红书 REDNOTE PREVIEW" : "🇸🇬 INSTAGRAM PREVIEW"}
                  </span>
                </div>

                {/* AI Poster Showcase Card */}
                <div style={{ marginBottom: "1.25rem", borderRadius: "0.75rem", overflow: "hidden", border: "1px solid rgba(255,255,255,0.15)", background: "#090d16", padding: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                    <span style={{ fontSize: "0.85rem", color: "#e2e8f0", fontWeight: 700 }}>
                      🎨 AI Promotional Campaign Poster ({pack.visuals?.[0]?.aspectRatio || "1:1"})
                    </span>
                    <button
                      type="button"
                      onClick={handleGenerateCampaignImage}
                      disabled={generatingImage}
                      className="btn-secondary"
                      style={{ background: "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)", border: "none" }}
                    >
                      {generatingImage ? "⏳ Generating..." : "🎨 Re-Generate AI Poster"}
                    </button>
                  </div>

                  {/* Display Source Visuals Side-by-Side if available */}
                  {images.length > 0 && !generatedImageUrl && (
                    <div style={{ marginBottom: "1rem" }}>
                      <p style={{ fontSize: "0.75rem", color: "#a5b4fc", marginBottom: "0.35rem" }}>
                        Source Visuals Analyzed by Qwen-VL ({images.length}):
                      </p>
                      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(images.length, 3)}, 1fr)`, gap: "0.5rem" }}>
                        {images.map((img, i) => (
                          <img key={i} src={img.url} alt={`Source ${i + 1}`} style={{ width: "100%", height: "90px", objectFit: "cover", borderRadius: "0.375rem" }} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Poster Image or Generator Canvas */}
                  {generatedImageUrl ? (
                    <div style={{ borderRadius: "0.5rem", overflow: "hidden", border: "2px solid rgba(168,85,247,0.5)" }}>
                      <img src={generatedImageUrl} alt="Generated AI Campaign Poster" style={{ width: "100%", maxHeight: "420px", objectFit: "contain", background: "#000" }} />
                    </div>
                  ) : (
                    <div style={{ padding: "2rem 1rem", textAlign: "center", background: "rgba(255,255,255,0.03)", borderRadius: "0.5rem" }}>
                      {generatingImage ? (
                        <div>
                          <span className="loading-spinner" style={{ width: "2rem", height: "2rem" }}></span>
                          <p style={{ marginTop: "0.5rem", color: "#c084fc", fontWeight: 600 }}>Synthesizing High-Res AI Poster via Wanx/DALL-E...</p>
                        </div>
                      ) : (
                        <div>
                          <p style={{ fontSize: "0.9rem", color: "#94a3b8", marginBottom: "0.75rem" }}>
                            🎯 Spec Headline: "{pack.visuals?.[0]?.headline || pack.copy.title}"
                          </p>
                          <button
                            type="button"
                            onClick={handleGenerateCampaignImage}
                            className="btn-primary"
                            style={{ background: "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)", width: "auto", padding: "0.6rem 1.5rem", fontSize: "0.9rem" }}
                          >
                            🎨 Click Here to Generate AI Campaign Poster
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {imageGenError && <p style={{ color: "#fca5a5", fontSize: "0.8rem", marginTop: "0.5rem" }}>⚠️ {imageGenError}</p>}
                </div>

                {/* Localized Post Copy Content */}
                <div style={{ background: "rgba(15, 23, 42, 0.7)", padding: "1.25rem", borderRadius: "0.75rem", border: "1px solid rgba(255,255,255,0.1)", marginBottom: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                    <span style={{ fontSize: "0.75rem", color: "#a5b4fc", fontWeight: 700, textTransform: "uppercase" }}>
                      Market-Native Copywriting ({pack.target === "china-rednote" ? "Simplified Chinese" : "English"})
                    </span>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => copyToClipboard(pack.copy.title + "\n\n" + pack.copy.body + "\n\n" + pack.copy.callToAction, "Caption Copied!")}
                    >
                      📋 Copy Caption
                    </button>
                  </div>

                  <h3 style={{ fontSize: "1.25rem", color: "#fff", fontWeight: 800, marginBottom: "0.75rem", lineHeight: 1.4 }}>
                    {pack.copy.title}
                  </h3>
                  <p style={{ whiteSpace: "pre-wrap", fontSize: "0.95rem", color: "#e2e8f0", lineHeight: 1.7, marginBottom: "1rem" }}>
                    {pack.copy.body}
                  </p>

                  <div style={{ background: "rgba(16, 185, 129, 0.15)", border: "1px solid rgba(16, 185, 129, 0.3)", padding: "0.75rem 1rem", borderRadius: "0.5rem", marginBottom: "1rem" }}>
                    <p style={{ color: "#6ee7b7", fontWeight: 600, fontSize: "0.9rem", margin: 0 }}>
                      👉 {pack.copy.callToAction}
                    </p>
                  </div>

                  <div className="tag-list">
                    {pack.copy.hashtags?.map((tag: string, idx: number) => (
                      <span key={idx} className="tag" style={{ background: "rgba(99, 102, 241, 0.2)", border: "1px solid rgba(99, 102, 241, 0.3)", color: "#c7d2fe" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Simulated Social Engagement Bar */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "0.75rem", borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: "0.85rem", color: "#94a3b8" }}>
                  <div style={{ display: "flex", gap: "1.25rem" }}>
                    <span>❤️ 2.4k Likes</span>
                    <span>⭐ 1.1k Saves</span>
                    <span>💬 480 Comments</span>
                  </div>
                  <span style={{ color: "#6ee7b7", fontWeight: 600 }}>✓ Ready to Publish</span>
                </div>
              </div>

              {/* Swarm Strategic Rationale & Market Evidence */}
              <div style={{ marginBottom: "2rem" }}>
                <div style={{ background: "rgba(15, 23, 42, 0.8)", padding: "1.25rem", borderRadius: "0.75rem", border: "1px solid rgba(255,255,255,0.1)", marginBottom: "1.25rem" }}>
                  <div className="section-title">💡 Swarm Strategic Rationale</div>
                  <p style={{ color: "#cbd5e1", fontSize: "0.95rem", lineHeight: 1.6 }}>{pack.rationale}</p>
                </div>

                <div>
                  <div className="section-title">📊 Live Evidence &amp; Market Signals</div>
                  {pack.evidenceReport?.signals?.map((sig: any, idx: number) => (
                    <div key={idx} className="evidence-box">
                      <p style={{ fontWeight: 600, fontSize: "0.9rem", color: "#f8fafc" }}>{sig.claim}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
