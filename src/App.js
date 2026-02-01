import { useState } from "react";

function App() {
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function createPaste() {
    setError("");
    setResultUrl("");

    if (!content.trim()) {
      setError("Content is required");
      return;
    }

    const body = { content };

    if (ttl) body.ttl_seconds = parseInt(ttl);
    if (maxViews) body.max_views = parseInt(maxViews);

    try {
      setLoading(true);

      const res = await fetch("https://pastebin-backend-2gjv.onrender.com/api/pastes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to create paste");
        return;
      }

      setResultUrl(data.url);
      setContent("");
      setTtl("");
      setMaxViews("");
    } catch (e) {
      setError("Cannot reach backend server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Pastebin Lite</h2>

        <label style={styles.label}>Paste Content</label>
        <textarea
          style={styles.textarea}
          placeholder="Enter your text here..."
          value={content}
          onChange={e => setContent(e.target.value)}
        />

        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>TTL (seconds)</label>
            <input
              style={styles.input}
              type="number"
              placeholder="Optional"
              value={ttl}
              onChange={e => setTtl(e.target.value)}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Max Views</label>
            <input
              style={styles.input}
              type="number"
              placeholder="Optional"
              value={maxViews}
              onChange={e => setMaxViews(e.target.value)}
            />
          </div>
        </div>

        <button style={styles.button} onClick={createPaste} disabled={loading}>
          {loading ? "Creating..." : "Create Paste"}
        </button>

        {error && <div style={styles.error}>{error}</div>}

        {resultUrl && (
          <div style={styles.result}>
            <div>Shareable Link:</div>
            <a href={resultUrl} target="_blank" rel="noreferrer">
              {resultUrl}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f7fb",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif"
  },
  card: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    width: "600px",
    maxWidth: "95%"
  },
  title: {
    marginBottom: "20px",
    textAlign: "center"
  },
  label: {
    fontSize: "14px",
    marginBottom: "6px",
    display: "block",
    color: "#333"
  },
  textarea: {
    width: "100%",
    height: "180px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    resize: "vertical",
    marginBottom: "16px",
    fontSize: "14px"
  },
  row: {
    display: "flex",
    gap: "16px",
    marginBottom: "16px"
  },
  field: {
    flex: 1,
    display: "flex",
    flexDirection: "column"
  },
  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    background: "#4f46e5",
    color: "#fff",
    fontSize: "15px",
    cursor: "pointer"
  },
  error: {
    marginTop: "12px",
    color: "#d32f2f",
    fontSize: "14px"
  },
  result: {
    marginTop: "16px",
    padding: "12px",
    background: "#f1f5ff",
    borderRadius: "6px",
    fontSize: "14px",
    wordBreak: "break-all"
  }
};

export default App;