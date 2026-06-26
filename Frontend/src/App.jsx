import React from "react";
import Navbar from "../Components/navbar";
import Home from "../Components/home";
import Research from "../Components/research";
import EcosystemSection from "../Components/product";

function App() {
  return (
    <div>
      <Navbar />

      {/* Each section needs a unique ID */}
      <section
        id="home"
        style={{
          height: "100vh",
          width: "100%",
          margin: 0,
          padding: 0,
        }}
      >
        <Home />
      </section>

      <section
        id="about"
        style={{
          height: "130vh",
          background: "black",
          padding: "100px 20px",
        }}
      >
        <Research />
      </section>

      <section
        id="services"
        style={{ height: "100vh", background: "black", padding: "100px 20px" }}
      >
        <EcosystemSection />
      </section>

      <section
        id="contact"
        style={{ height: "100vh", background: "#bbb", padding: "100px 20px" }}
      >
        <h1>Contact Section</h1>
      </section>
    </div>
  );
}

export default App;
