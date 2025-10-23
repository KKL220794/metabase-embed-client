import React, { useEffect, useState, useRef } from "react";
import { getDashboardEmbed } from "../api";

function MetabaseEmbed() {
  const [iframeUrl, setIframeUrl] = useState("");
  const [dashboardId, setDashboardId] = useState("25");
  const iframeRef = useRef(null);

  useEffect(() => {
    loadDashboard(dashboardId);
  }, []);

  const loadDashboard = async (id) => {
    try {
      const res = await getDashboardEmbed(id);
      setIframeUrl(res.iframeUrl);
    } catch (err) {
      console.error(err);
    }
  };

  const hideEmptyColumns = (iframeDoc) => {
    const tables = iframeDoc.querySelectorAll("table");
    tables.forEach((table) => {
      const rows = Array.from(table.querySelectorAll("tr"));
      if (rows.length < 2) return; // skip if no data rows

      const headers = Array.from(rows[0].querySelectorAll("th"));
      const colCount = headers.length;

      for (let c = 0; c < colCount; c++) {
        let allEmpty = true;
        for (let r = 1; r < rows.length; r++) {
          const cell = rows[r].querySelectorAll("td")[c];
          if (!cell) continue;
          const val = (cell.innerText || "").trim();
          if (val && val !== "-" && val.toLowerCase() !== "null" && val !== "0") {
            allEmpty = false;
            break;
          }
        }
        if (allEmpty) {
          // hide column header
          if (headers[c]) headers[c].style.display = "none";
          // hide each cell in that column
          rows.forEach((row, i) => {
            const cells = row.querySelectorAll("td");
            if (cells[c]) cells[c].style.display = "none";
          });
        }
      }
    });
  };

  const handleIframeLoad = () => {
    try {
      const iframeDoc = iframeRef.current?.contentWindow?.document;
      if (!iframeDoc) return;

      // Wait a bit for Metabase table to render
      const observer = new MutationObserver(() => {
        const tables = iframeDoc.querySelectorAll("table");
        if (tables.length > 0) {
          hideEmptyColumns(iframeDoc);
          observer.disconnect();
        }
      });

      observer.observe(iframeDoc.body, { childList: true, subtree: true });
    } catch (err) {
      console.warn("Cross-origin access blocked. Ensure same domain embedding.", err);
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.controls}>
        <input
          type="text"
          placeholder="Dashboard ID"
          value={dashboardId}
          onChange={(e) => setDashboardId(e.target.value)}
          style={styles.input}
        />
        <button onClick={() => loadDashboard(dashboardId)} style={styles.button}>
          Load Dashboard
        </button>
      </div>

      <div style={styles.iframeContainer}>
        {iframeUrl ? (
          <iframe
            ref={iframeRef}
            src={iframeUrl}
            title="Metabase Dashboard"
            frameBorder="0"
            allowTransparency
            style={styles.iframe}
            onLoad={handleIframeLoad}
          />
        ) : (
          <p style={styles.loading}>Loading dashboard...</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: "20px",
  },
  controls: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "15px",
    gap: "10px",
  },
  input: {
    padding: "0.6rem 1rem",
    borderRadius: "8px",
    border: "1px solid #444",
    background: "#1b1b1b",
    color: "#f5f5f5",
    fontSize: "1rem",
    width: "120px",
    textAlign: "center",
  },
  button: {
    padding: "0.6rem 1rem",
    borderRadius: "8px",
    border: "none",
    background: "#e74c3c",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "500",
  },
  iframeContainer: {
    width: "100%",
    maxWidth: "1400px",
    height: "calc(100vh - 180px)",
    display: "flex",
    justifyContent: "center",
  },
  iframe: {
    width: "95%",
    height: "100%",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(255,255,255,0.1)",
    background: "#111",
  },
  loading: {
    color: "#aaa",
  },
};

export default MetabaseEmbed;
