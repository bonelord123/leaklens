"use client";

import { useState } from "react";

type Issue = {
  title: string;
  description: string;
};

type Report = {
  score: number;
  issues: Issue[];
};

export default function AuditPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (!url.trim()) {
      setError("Adj meg egy webshop URL-t.");
      return;
    }

    setLoading(true);
    setError("");
    setReport(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          url
        })
      });

      const data = await response.json();

      setReport(data);
    } catch (err) {
      setError("Hiba történt az elemzés során.");
      console.error(err);
    }

    setLoading(false);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f7f7f7",
        padding: "40px"
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "white",
          borderRadius: "24px",
          padding: "50px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            marginBottom: "15px"
          }}
        >
          LeakLens Audit
        </h1>

        <p
          style={{
            color: "#666",
            marginBottom: "30px",
            fontSize: "18px"
          }}
        >
          Illeszd be a webshop URL-jét és nézd meg,
          hol veszíthetsz vásárlókat.
        </p>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px"
          }}
        >
          <input
            type="text"
            placeholder="https://webshop.hu"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            style={{
              flex: 1,
              padding: "18px",
              borderRadius: "14px",
              border: "1px solid #ddd",
              fontSize: "16px"
            }}
          />

          <button
            onClick={handleAnalyze}
            style={{
              background: "black",
              color: "white",
              border: "none",
              borderRadius: "14px",
              padding: "18px 28px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            {loading ? "Elemzés..." : "Elemzés"}
          </button>
        </div>

        {error && (
          <p
            style={{
              color: "red",
              marginBottom: "20px"
            }}
          >
            {error}
          </p>
        )}

        {report && (
          <div
            style={{
              marginTop: "40px"
            }}
          >
            <div
              style={{
                background: "#fafafa",
                borderRadius: "18px",
                padding: "25px",
                marginBottom: "25px",
                border: "1px solid #eee"
              }}
            >
              <h2
                style={{
                  fontSize: "32px",
                  marginBottom: "10px"
                }}
              >
                Leak Score: {report.score}/100
              </h2>

              <p style={{ color: "#666" }}>
                Minél alacsonyabb a pontszám,
                annál több potenciális probléma lehet.
              </p>
            </div>

            <h3
              style={{
                marginBottom: "20px"
              }}
            >
              Talált problémák
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px"
              }}
            >
              {report.issues.map((issue, index) => (
                <div
                  key={index}
                  style={{
                    border: "1px solid #eee",
                    borderRadius: "16px",
                    padding: "20px",
                    background: "#fff"
                  }}
                >
                  <h4
                    style={{
                      marginBottom: "8px"
                    }}
                  >
                    ⚠️ {issue.title}
                  </h4>

                  <p
                    style={{
                      color: "#666"
                    }}
                  >
                    {issue.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            marginTop: "60px",
            borderTop: "1px solid #eee",
            paddingTop: "20px",
            display: "flex",
            gap: "20px"
          }}
        >
          <a href="/aszf">ÁSZF</a>
          <a href="/adatkezeles">Adatkezelés</a>
          <a href="/impresszum">Impresszum</a>
        </div>
      </div>
    </main>
  );
}