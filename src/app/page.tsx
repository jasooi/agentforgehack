"use client";

import { useState } from "react";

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

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pack, setPack] = useState<any>(null);

  async function handleLocalize(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPack(null);

    try {
      const res = await fetch("/api/localize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to generate campaign pack");
      }

      setPack(data.pack);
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
          Multi-Agent Swarm (Qwen + GMI + Daytona)
        </span>
        <h1>Visitor Campaign Localization</h1>
        <p>
          Turn Kyoto craft business posts into market-native RedNote & Instagram campaigns — with live market research
          & grounded facts guarantee.
        </p>
      </header>

      <div className="grid">
        {/* Form Panel */}
        <div className="card">
          <h2>
            <span>📝</span> Business & Post Details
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
                rows={4}
              />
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
                  Agent Swarm Working...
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

          {!loading && !pack && !error && (
            <div style={{ textAlign: "center", padding: "4rem 1rem", color: "var(--text-muted)" }}>
              <p style={{ fontSize: "1.2rem", marginBottom: "0.5rem" }}>No Campaign Pack generated yet.</p>
              <p style={{ fontSize: "0.9rem" }}>
                Fill out the business profile on the left and click <strong>Generate Campaign Pack</strong> to run the
                agent swarm.
              </p>
            </div>
          )}

          {loading && (
            <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
              <span className="loading-spinner" style={{ width: "2.5rem", height: "2.5rem" }}></span>
              <p style={{ marginTop: "1rem", color: "var(--text-muted)" }}>
                Agent 1 researching market signals → Agent 2 localizing copy → Agent 3 auditing grounding facts...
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

              {/* Visual Spec */}
              {pack.visuals?.[0] && (
                <div style={{ marginBottom: "1.5rem" }}>
                  <div className="section-title">🖼️ Campaign Visual Spec</div>
                  <div className="visual-preview">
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
