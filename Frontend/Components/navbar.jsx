import React from "react";
import { Link } from "react-scroll";

function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        background: "#333",
        color: "#fff",
        display: "flex",
        zIndex: 9999,
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        boxSizing: "border-box",
      }}
    >
      <h2>Rai Labs</h2>
      <ul
        style={{
          display: "flex",
          justifyContent: "center",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        <li style={{ margin: "0 15px" }}>
          <Link
            to="home"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
            style={{ cursor: "pointer" }}
          >
            Home
          </Link>
        </li>
        <li style={{ margin: "0 15px" }}>
          <Link
            to="about"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
            style={{ cursor: "pointer" }}
          >
            Research
          </Link>
        </li>
        {/* blog */}
        <li style={{ margin: "0 15px" }}>
          <Link
            to="blog"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
            style={{ cursor: "pointer" }}
          >
            Blogs
          </Link>
        </li>
        <li style={{ margin: "0 15px" }}>
          <Link
            to="services"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
            style={{ cursor: "pointer" }}
          >
            Product
          </Link>
        </li>
        <li style={{ margin: "0 15px" }}>
          <Link
            to="contact"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
            style={{ cursor: "pointer" }}
          >
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
