import React from "react";
import Navbar from "../Components/navbar";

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
          background: "#23e851",
          padding: "100px 20px",
        }}
      >
        <h1>Home </h1>
      </section>

      <section
        id="about"
        style={{
          height: "100vh",
          background: "#da1313",
          padding: "100px 20px",
        }}
      >
        <h1>About Section</h1>
      </section>

      <section
        id="services"
        style={{ height: "100vh", background: "#ccc", padding: "100px 20px" }}
      >
        <h1>Services Section</h1>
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
