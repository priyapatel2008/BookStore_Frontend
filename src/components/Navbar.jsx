import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&display=swap"
        rel="stylesheet"
      />

      <nav
        className="navbar navbar-expand-lg"
        style={{
          background: "linear-gradient(90deg, #2c2c2c, #1b1b1b)",
          boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
          fontFamily: "'Playfair Display', serif",
          padding: "0.8rem 1rem",
        }}
      >
        <div className="container">
          <NavLink
            to="/"
            className="navbar-brand fw-bold"
            style={{
              color: "#f1c40f",
              fontSize: "1.7rem",
              textShadow: "0 0 4px rgba(241,196,15,0.5)",
            }}
          >
            BookStore
          </NavLink>

          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#nav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav ms-auto">
              {["Home", "Add Book"].map((name) => (
                <li className="nav-item" key={name}>
                  <NavLink
                    to={name === "Home" ? "/" : "/add"}
                    className={({ isActive }) =>
                      "nav-link px-3 " + (isActive ? "active-link" : "")
                    }
                    style={{
                      color: "#f5f5f5",
                      fontSize: "1.1rem",
                      transition: "0.3s",
                    }}
                  >
                    {name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <style>{`
          .nav-link:hover {
            color: #f1c40f !important;
            transform: scale(1.05);
          }
          .active-link {
            border-bottom: 2px solid #f1c40f;
          }
        `}</style>
      </nav>
    </>
  );
}
