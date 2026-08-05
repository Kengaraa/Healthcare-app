import React from "react";
import { Link } from "react-router-dom";
import {
  Video,
  HeartPulse,
  TestTube,
  Users,
  UserCheck,
  Award,
  Clock,
} from "lucide-react";

const Home = () => {
  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Modern Healthcare at Your Fingertips</h1>
        <p style={styles.heroSubtitle}>
          Connect with world-class specialists, manage your health records, and
          access 24/7 online telemedicine consultations instantly.
        </p>
        <div style={styles.btnGroup}>
          <Link to="/appointments" style={styles.primaryBtn}>
            Book Appointment
          </Link>
          <Link to="/services" style={styles.secondaryBtn}>
            Explore Services
          </Link>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section style={styles.statsSection}>
        <div style={styles.statCard}>
          <Users size={28} color="#10b981" style={{ marginBottom: "0.4rem" }} />
          <h2 style={styles.statNumber}>15,000+</h2>
          <p style={styles.statLabel}>Active Patients</p>
        </div>
        <div style={styles.statCard}>
          <UserCheck
            size={28}
            color="#38bdf8"
            style={{ marginBottom: "0.4rem" }}
          />
          <h2 style={styles.statNumber}>250+</h2>
          <p style={styles.statLabel}>Certified Doctors</p>
        </div>
        <div style={styles.statCard}>
          <Award size={28} color="#f59e0b" style={{ marginBottom: "0.4rem" }} />
          <h2 style={styles.statNumber}>99.4%</h2>
          <p style={styles.statLabel}>Satisfaction Rate</p>
        </div>
        <div style={styles.statCard}>
          <Clock size={28} color="#ec4899" style={{ marginBottom: "0.4rem" }} />
          <h2 style={styles.statNumber}>24/7</h2>
          <p style={styles.statLabel}>Emergency Support</p>
        </div>
      </section>

      {/* Featured Services Grid */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Featured Medical Services</h2>
        <div style={styles.grid}>
          <div style={styles.card}>
            <div style={styles.iconWrapper}>
              <Video size={32} color="#0284c7" />
            </div>
            <h3 style={styles.cardTitle}>Telemedicine Consultations</h3>
            <p style={styles.cardText}>
              Instant virtual appointments with experienced doctors from the
              comfort of your home.
            </p>
          </div>
          <div style={styles.card}>
            <div style={styles.iconWrapper}>
              <HeartPulse size={32} color="#ef4444" />
            </div>
            <h3 style={styles.cardTitle}>Specialist Care</h3>
            <p style={styles.cardText}>
              Direct access to top cardiologists, neurologists, pediatricians,
              and more.
            </p>
          </div>
          <div style={styles.card}>
            <div style={styles.iconWrapper}>
              <TestTube size={32} color="#10b981" />
            </div>
            <h3 style={styles.cardTitle}>Diagnostic & Labs</h3>
            <p style={styles.cardText}>
              Fast home lab sample collection and comprehensive digital
              diagnostic reporting.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  container: {
    color: "#fff",
    padding: "1.5rem 1rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  hero: {
    textAlign: "center",
    padding: "3rem 1.5rem",
    backgroundColor: "#0f172a",
    borderRadius: "16px",
    border: "1px solid #1e293b",
    marginBottom: "2rem",
  },
  heroTitle: {
    fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
    lineHeight: "1.2",
    color: "#38bdf8",
    marginBottom: "1rem",
    fontWeight: "700",
  },
  heroSubtitle: {
    fontSize: "0.95rem",
    lineHeight: "1.5",
    color: "#94a3b8",
    maxWidth: "650px",
    margin: "0 auto 1.5rem",
  },
  btnGroup: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  primaryBtn: {
    backgroundColor: "#0284c7",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: "8px",
    fontWeight: "bold",
    textDecoration: "none",
    fontSize: "0.9rem",
  },
  secondaryBtn: {
    backgroundColor: "#1e293b",
    color: "#cbd5e1",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "1px solid #334155",
    textDecoration: "none",
    fontSize: "0.9rem",
  },
  statsSection: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "1rem",
    marginBottom: "2.5rem",
  },
  statCard: {
    backgroundColor: "#0f172a",
    padding: "1.2rem",
    borderRadius: "12px",
    textAlign: "center",
    border: "1px solid #1e293b",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  statNumber: {
    fontSize: "1.6rem",
    color: "#f8fafc",
    margin: 0,
    fontWeight: "bold",
  },
  statLabel: { color: "#94a3b8", fontSize: "0.8rem", marginTop: "2px" },
  section: { marginBottom: "2.5rem" },
  sectionTitle: {
    fontSize: "1.6rem",
    color: "#38bdf8",
    marginBottom: "1.5rem",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.2rem",
  },
  card: {
    backgroundColor: "#0f172a",
    padding: "1.5rem",
    borderRadius: "12px",
    border: "1px solid #1e293b",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  iconWrapper: {
    backgroundColor: "#1e293b",
    padding: "12px",
    borderRadius: "50%",
    marginBottom: "1rem",
    display: "inline-flex",
  },
  cardTitle: { color: "#fff", fontSize: "1.1rem", marginBottom: "0.5rem" },
  cardText: { color: "#cbd5e1", fontSize: "0.85rem", lineHeight: "1.5" },
};

export default Home;
