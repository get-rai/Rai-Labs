import React from "react";

function About() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center", // Vertically aligns the text and box cleanly
        justifyContent: "space-between",
        padding: "60px 90px",
        backgroundColor: "#090909",
        gap: "60px",
        fontFamily: "sans-serif",
      }}
    >
      {/* LEFT SIDE: Clean, structured text layout */}
      <div style={{ flex: 1, maxWidth: "620px" }}>
        {/* Tiny uppercase category tag for structure */}
        <span
          style={{
            color: "#777777",
            fontSize: "0.8rem",
            letterSpacing: "2px",
            textTransform: "uppercase",
          }}
        >
          FOUNDER & RESEARCHER
        </span>

        <h1
          style={{
            color: "white",
            fontSize: "64px",
            margin: "10px 0 25px 0",
            fontWeight: "bold",
            lineHeight: "1.1",
          }}
        >
          MR. Abhishek
        </h1>

        {/* Clean minimal separator line */}
        <div
          style={{
            width: "40px",
            height: "2px",
            backgroundColor: "#333333",
            marginBottom: "30px",
          }}
        />

        {/* Paragraph 1: The Core Mission */}
        <p
          style={{
            fontSize: "1.05rem",
            color: "#cccccc",
            margin: "0 0 20px 0",
            lineHeight: "1.6",
          }}
        >
          Founded as an independent research initiative, the lab is dedicated to
          exploring the foundations of blockchain technology and decentralized
          systems. The core objective is to publish high-quality research,
          develop open-source implementations, and contribute practical
          innovations that strengthen the blockchain ecosystem.
        </p>

        {/* Paragraph 2: Focus Areas */}
        <p
          style={{
            fontSize: "1.05rem",
            color: "#888888",
            margin: 0,
            lineHeight: "1.6",
          }}
        >
          Current deep-dive research vectors include alternative consensus
          mechanisms, zero-knowledge proofs (ZKP), secure cryptographic
          primitives, smart contract runtime analysis, and distributed computing
          framework optimization.
        </p>
      </div>

      {/* RIGHT SIDE: Perfect, simple Contact Box */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            backgroundColor: "#111111", // Sleek container contrast background
            border: "1px solid #222222", // Minimal, crisp frame border
            borderRadius: "8px",
            padding: "35px",
            width: "100%",
            maxWidth: "380px",
            textAlign: "center",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)", // Clean depth drop shadow
          }}
        >
          <h3
            style={{
              color: "#ffffff",
              fontSize: "1.4rem",
              margin: "0 0 10px 0",
              fontWeight: "bold",
            }}
          >
            Get In Touch
          </h3>

          <p
            style={{
              color: "#777777",
              fontSize: "0.9rem",
              lineHeight: "1.5",
              margin: "0 0 25px 0",
            }}
          >
            For research collaborations, inquiries, or security audit requests,
            reach out directly.
          </p>

          {/* Clean Email Action Anchor */}
          <a
            href="mailto:contact@yourdomain.com"
            style={{
              display: "block",
              color: "#ffffff",
              backgroundColor: "#1a1a1a",
              border: "1px solid #333333",
              padding: "12px",
              borderRadius: "6px",
              fontSize: "0.95rem",
              textDecoration: "none",
              fontWeight: "500",
              letterSpacing: "0.5px",
            }}
          >
            programsbyabhishek@gmail.com

          </a>
        </div>
      </div>
    </div>
  );
}

export default About;
