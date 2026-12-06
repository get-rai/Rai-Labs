import React from "react";
import video from "/blockchain.mp4";
// const video = "/blockchain.mp4";
function Home() {
  // handle scroll
  const handleScroll = () => {
    const element = document.getElementById("about");
    if (element) {
      // Modern browser native smooth scrolling
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: "absolute",
          width: "100%",
          height: "100vh",
          objectFit: "cover",
        }}
      >
        <source src={video} type="video/mp4" />
      </video>
      

      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "4rem", marginBottom: "20px" }}>
          Blockchain Innovation
        </h1>

        <p style={{ fontSize: "1.3rem", maxWidth: "700px" }}>
          Building secure, scalable, and decentralized technologies through
          cutting-edge blockchain research.
        </p>

        <button
          onClick={handleScroll}
          style={{
            marginTop: "30px",
            padding: "15px 35px",
            fontSize: "18px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Explore Research
        </button>
      </div>
    </div>
  );
}

export default Home;
