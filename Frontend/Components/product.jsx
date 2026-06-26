import React from "react";

function EcosystemSection() {
  const tags = [
    "BLOCK EXPLORER",
    "STAKING DASHBOARD",
    "MCP TOOLKIT",
    "VALIDATOR MONITORING",
    "SECURITY RESEARCH",
  ];

  return (
    <section
      style={{
        backgroundColor: "#090909",
        color: "#fff",
        padding: "100px 40px",
        fontFamily: "sans-serif",
        display: "grid",
        // Splits into 2 equal columns on desktop, collapses to 1 column on mobile
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "60px",
        maxWidth: "1200px",
        margin: "0 auto",
        alignItems: "start",
      }}
    >
      {/* LEFT COLUMN: Header and Tag Cloud */}
      <div style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
        <div>
          <span
            style={{
              color: "#888",
              letterSpacing: "2px",
              fontSize: "0.8rem",
              textTransform: "uppercase",
            }}
          >
            — ASTER ECOSYSTEM —
          </span>
          <h2
            style={{
              fontSize: "4rem",
              fontWeight: "bold",
              margin: "20px 0 10px 0",
              lineHeight: "1.1",
              letterSpacing: "-1px",
            }}
          >
            Deep expertise in the Aster chain
            <span style={{ color: "#d45d1e" }}>.</span>
          </h2>
          <p
            style={{
              color: "#555",
              lineHeight: "1.6",
              fontSize: "1.05rem",
              maxWidth: "480px",
            }}
          >
            Kairos Lab is one of the most active independent contributors to the
            Aster ecosystem — from building its first block explorer and
            validator dashboards to shipping open-source developer tooling and
            continuous security research.
          </p>
        </div>

        {/* Tag Cloud using Flexbox Wrapper */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginTop: "10px",
          }}
        >
          {tags.map((tag, idx) => (
            <span
              key={idx}
              style={{
                border: "1px solid #222",
                color: "#888",
                fontSize: "0.75rem",
                padding: "8px 16px",
                borderRadius: "20px",
                letterSpacing: "1px",
                fontWeight: "500",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* RIGHT COLUMN: Stacked Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {/* Card 1 - Cyan Accent */}
        <div
          style={{
            backgroundColor: "#050505",
            border: "1px solid #151515",
            borderLeft: "2px solid #00bcff", // Cyan line accent
            padding: "30px",
            borderRadius: "4px",
          }}
        >
          {/* Hexagon icon replacement (using simple unicode/CSS shape placeholder) */}
          <div
            style={{
              color: "#00bcff",
              marginBottom: "15px",
              fontSize: "1.2rem",
            }}
          >
            ⬡
          </div>
          <h3
            style={{
              fontSize: "1.5rem",
              margin: "0 0 12px 0",
              fontWeight: "bold",
            }}
          >
            AsterScan
          </h3>
          <p
            style={{
              color: "#777",
              fontSize: "0.95rem",
              lineHeight: "1.6",
              marginBottom: "20px",
            }}
          >
            First independent block explorer for Aster Chain. Live transaction
            lookup, validator health grid, and a full staking dashboard — built
            from scratch by Kairos Lab.
          </p>
          <span
            style={{
              color: "#00bcff",
              fontSize: "0.75rem",
              letterSpacing: "1.5px",
              fontWeight: "bold",
            }}
          >
            PRODUCTION · LIVE
          </span>
        </div>

        {/* Card 2 - Purple Accent */}
        <div
          style={{
            backgroundColor: "#050505",
            border: "1px solid #151515",
            borderLeft: "2px solid #8a2be2", // Purple line accent
            padding: "30px",
            borderRadius: "4px",
          }}
        >
          {/* Command symbol placeholder */}
          <div
            style={{
              color: "#8a2be2",
              marginBottom: "15px",
              fontSize: "1.2rem",
            }}
          >
            ⌘
          </div>
          <h3
            style={{
              fontSize: "1.5rem",
              margin: "0 0 12px 0",
              fontWeight: "bold",
            }}
          >
            Open Source Toolkit
          </h3>
          <p
            style={{
              color: "#777",
              fontSize: "0.95rem",
              lineHeight: "1.6",
              marginBottom: "20px",
            }}
          >
            Public tooling shipped for the Aster ecosystem — connectors, MCP
            servers, validator dashboards, and developer skills hubs. Every line
            of infrastructure built in the open, fully auditable.
          </p>
          <span
            style={{
              color: "#8a2be2",
              fontSize: "0.75rem",
              letterSpacing: "1.5px",
              fontWeight: "bold",
            }}
          >
            OPEN SOURCE · MAINTAINED
          </span>
        </div>
      </div>
    </section>
  );
}

export default EcosystemSection;
