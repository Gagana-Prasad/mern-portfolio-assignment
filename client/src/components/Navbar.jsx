import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#0bb4f0" : "#f5f7fb",
    fontWeight: isActive ? 700 : 500,
  });

  return (
    <nav
      style={{
        width: "100%",
        minHeight: "92px",
        padding: "0 8%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#061c2b",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2
        style={{
          fontSize: "32px",
          color: "#ffffff",
        }}
      >
        Gagana<span style={{ color: "#0bb4f0" }}>.</span>
      </h2>

      <div
        style={{
          display: "flex",
          gap: "34px",
          alignItems: "center",
        }}
      >
        <NavLink to="/" style={linkStyle}>
          Home
        </NavLink>

        <NavLink to="/about" style={linkStyle}>
          About
        </NavLink>

        <NavLink to="/projects" style={linkStyle}>
          Projects
        </NavLink>

        <NavLink to="/admin" style={linkStyle}>
          Admin
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;