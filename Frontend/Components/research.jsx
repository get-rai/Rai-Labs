import React from "react";

function Research() {
  // Sample data array mimicking the items in your screenshot
  const cards = [
    {
      meta: "IP-01 · DIGITAL OWNERSHIP",
      title: "Non-Fungible Tokens (NFTs)",
      subtitle: "NFTs and intellectual property rights for digital artists",
      desc: "Exploring how NFTs establish digital ownership, protect intellectual property, and enable artists to securely monetize and license their creative works on blockchain.",
      tag: "DIGITAL OWNERSHIP",
    },

    {
      meta: "HEALTH-02 · HEALTHCARE",
      title: "Hyperledger Fabric",
      subtitle: "Using blockchain to secure Electronic Health Records (EHR)",
      desc: "Researching permissioned blockchain solutions with Hyperledger Fabric to ensure secure, tamper-proof, and privacy-preserving management of Electronic Health Records.",
      tag: "HEALTHCARE",
    },

    {
      meta: "INSURE-03 · AUTOMATION",
      title: "Smart Contracts",
      subtitle: "Smart contracts in automating insurance claim settlements",
      desc: "Investigating blockchain-based smart contracts to automate insurance claim processing, reduce fraud, and improve transparency and efficiency in settlements.",
      tag: "AUTOMATION",
    },

    {
      meta: "ID-07 · IDENTITY",
      title: "Decentralized Identity",
      subtitle: "Self-Sovereign Credentials",
      desc: "Building secure self-sovereign identity systems using verifiable credentials and decentralized identifiers.",
      tag: "DRAFT STANDARD",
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
          --- RESEARCH ---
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
          Research<span style={{ color: "#ff4500" }}>.</span> Innovation
          <span style={{ color: "#ff4500" }}>.</span> Development
          <span style={{ color: "#ff4500" }}>.</span>
        </h2>
        <p style={{ color: "#666", lineHeight: "1.6", fontSize: "1.1rem" }}>
          Rai Lab is an independent blockchain research initiative focused on
          investigating emerging technologies such as smart contracts,
          decentralized identity, healthcare on blockchain, NFT ownership, and
          cryptographic security. We aim to contribute high-quality research,
          open-source projects, and innovative solutions to the Web3 ecosystem.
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
            {/* currently removing  */}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Research;
