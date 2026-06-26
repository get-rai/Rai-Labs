import React from "react";

function Research() {
  // Sample data array mimicking the items in your screenshot
  const cards = [
    {
      meta: "ERC-8227 · STYX L0",
      title: "FORTRESS",
      subtitle: "Post-Quantum Base Layer",
      desc: "ML-KEM-768, ML-DSA-87, SLH-DSA integration at the Ethereum account model level. Quantum-resistant key derivation and signature verification as native opcodes.",
      tag: "OFFICIALLY NUMBERED",
    },
    {
      meta: "ERC-8228 · STYX L1",
      title: "VEIL",
      subtitle: "Zero-Knowledge Proof Layer",
      desc: "Native ZK proof verification in EVM. Circuits run inside the protocol without external verifier contracts — reducing gas cost by 40-60x for typical use cases.",
      tag: "OFFICIALLY NUMBERED",
    },
    {
      meta: "ERC-8229 · STYX L2",
      title: "PRISM",
      subtitle: "Fully Homomorphic Encryption",
      desc: "FHE integration details and confidential smart contract execution capabilities deployed natively to secure off-chain states directly on-chain.",
      tag: "OFFICIALLY NUMBERED",
    },
    {
      meta: "ERC-8231 · STYX L3",
      title: "OBLIVION",
      subtitle: "Cryptographic Amnesia",
      desc: "Enforcing ephemeral state constraints and forward secrecy mechanics inside the state transition function to prevent historical data tracking.",
      tag: "OFFICIALLY NUMBERED",
    },
  ];

  return (
    <section
      style={{
        backgroundColor: "#090909",
        color: "#fff",
        padding: "80px 40px",
        fontFamily: "sans-serif",
      }}
    >
      {/* 1. Header Section */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "60px",
          maxWidth: "800px",
          margin: "0 auto 60px auto",
        }}
      >
        <span
          style={{
            color: "#00ffff",
            letterSpacing: "2px",
            fontSize: "0.8rem",
            borderBottom: "1px solid #111",
            paddingBottom: "5px",
          }}
        >
          RESEARCH
        </span>
        <h2
          style={{
            fontSize: "3rem",
            fontWeight: "bold",
            margin: "20px 0",
            textTransform: "uppercase",
            letterSpacing: "1px",
          }}
        >
          STYX<span style={{ color: "#ff4500" }}>.</span> Four EIPs
          <span style={{ color: "#ff4500" }}>.</span> One standard
          <span style={{ color: "#ff4500" }}>.</span>
        </h2>
        <p style={{ color: "#666", lineHeight: "1.6", fontSize: "1.1rem" }}>
          Kairos Lab authored four official Ethereum Improvement Proposals to
          ship post-quantum cryptography, FHE, and cryptographic amnesia to the
          Ethereum protocol. Rare for a solo researcher.
        </p>
      </div>

      {/* 2. Responsive CSS Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))", // Responsive magic
          gap: "30px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#050505",
              border: "1px solid #151515",
              borderLeft: "2px solid #d45d1e", // The distinct orange left accent border
              padding: "30px",
              borderRadius: "4px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <span
                style={{
                  color: "#d45d1e",
                  fontSize: "0.75rem",
                  letterSpacing: "1.5px",
                  fontWeight: "bold",
                }}
              >
                {card.meta}
              </span>
              <h3
                style={{
                  fontSize: "1.8rem",
                  margin: "15px 0 5px 0",
                  letterSpacing: "1px",
                }}
              >
                {card.title}
              </h3>
              <h4
                style={{
                  color: "#888",
                  fontWeight: "normal",
                  fontSize: "1rem",
                  marginBottom: "15px",
                }}
              >
                {card.subtitle}
              </h4>
              <p
                style={{
                  color: "#555",
                  fontSize: "0.95rem",
                  lineHeight: "1.6",
                  marginBottom: "25px",
                }}
              >
                {card.desc}
              </p>
            </div>

            {/* Tag Button at bottom */}
            <div>
              <span
                style={{
                  border: "1px solid #d45d1e",
                  color: "#d45d1e",
                  fontSize: "0.7rem",
                  padding: "4px 10px",
                  letterSpacing: "1px",
                  borderRadius: "2px",
                  display: "inline-block",
                }}
              >
                {card.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Research;
