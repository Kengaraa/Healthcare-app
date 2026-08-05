import React from "react";
import { Link } from "react-router-dom";
import { Stethoscope, Calendar } from "lucide-react";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        <Stethoscope size={26} color="#38bdf8" />
        <span>HealthCare Plus</span>
      </Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        <Link to="/services" style={styles.link}>
          Services
        </Link>
        <Link to="/doctors" style={styles.link}>
          Doctors
        </Link>
        <Link to="/specialties" style={styles.link}>
          Specialties
        </Link>
        <Link to="/wellness" style={styles.link}>
          Wellness
        </Link>
        <Link to="/dashboard" style={styles.link}>
          Dashboard
        </Link>
        <Link to="/appointments" style={styles.cta}>
          <Calendar size={16} />
          <span>Book Visit</span>
        </Link>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.8rem 1.5rem",
    backgroundColor: "#0f172a",
    borderBottom: "1px solid #1e293b",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    color: "#38bdf8",
    fontSize: "1.2rem",
    fontWeight: "bold",
    textDecoration: "none",
  },
  links: {
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
    alignItems: "center",
  },
  link: {
    color: "#cbd5e1",
    textDecoration: "none",
    fontSize: "0.85rem",
    fontWeight: "500",
  },
  cta: {
    backgroundColor: "#0284c7",
    color: "#fff",
    padding: "6px 14px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "0.85rem",
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
  },
};

export default Navbar;
