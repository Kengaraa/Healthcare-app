import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import {
  Activity,
  Heart,
  Calendar as CalendarIcon,
  Pill,
  Microscope,
  Syringe,
  Brain,
  Stethoscope,
  ShieldAlert,
  Dumbbell,
  UserCheck,
  PhoneCall,
  CheckCircle2,
  Star,
} from "lucide-react";

// Reusable Layout for Secondary Pages
const PageLayout = ({ title, description, children }) => (
  <div
    style={{
      padding: "2rem 1rem",
      maxWidth: "1200px",
      margin: "0 auto",
      color: "#fff",
    }}
  >
    <h1
      style={{ color: "#38bdf8", fontSize: "1.8rem", marginBottom: "0.4rem" }}
    >
      {title}
    </h1>
    <p
      style={{ color: "#94a3b8", fontSize: "0.95rem", marginBottom: "1.8rem" }}
    >
      {description}
    </p>
    {children}
  </div>
);

// 1. Services Page with SVG Icons
const Services = () => (
  <PageLayout
    title="Healthcare Services"
    description="Comprehensive medical services tailored to your needs."
  >
    <div style={gridStyle}>
      {[
        {
          name: "Telemedicine",
          icon: <Stethoscope color="#38bdf8" size={32} />,
        },
        { name: "Specialist Care", icon: <Heart color="#ef4444" size={32} /> },
        { name: "Mental Health", icon: <Brain color="#a855f7" size={32} /> },
        { name: "Diagnostics", icon: <Activity color="#10b981" size={32} /> },
        {
          name: "Laboratory Testing",
          icon: <Microscope color="#f59e0b" size={32} />,
        },
        { name: "Pharmacy Services", icon: <Pill color="#ec4899" size={32} /> },
        {
          name: "Preventive Checkups",
          icon: <UserCheck color="#06b6d4" size={32} />,
        },
        {
          name: "Vaccination Programs",
          icon: <Syringe color="#6366f1" size={32} />,
        },
        {
          name: "Chronic Care",
          icon: <ShieldAlert color="#f97316" size={32} />,
        },
      ].map((item, i) => (
        <div key={i} style={cardStyle}>
          <div style={{ marginBottom: "0.8rem" }}>{item.icon}</div>
          <h3
            style={{
              color: "#f8fafc",
              marginBottom: "0.4rem",
              fontSize: "1.05rem",
            }}
          >
            {item.name}
          </h3>
          <p
            style={{ color: "#94a3b8", fontSize: "0.85rem", lineHeight: "1.4" }}
          >
            Professional health solutions provided by certified medical
            specialists.
          </p>
          <Link to={`/services/${i + 1}`} style={btnLinkStyle}>
            View Details →
          </Link>
        </div>
      ))}
    </div>
  </PageLayout>
);

// 2. Service Details Page
const ServiceDetails = () => (
  <PageLayout
    title="Service Overview"
    description="Detailed clinical insights and appointment guidelines."
  >
    <div style={cardStyle}>
      <h2 style={{ color: "#38bdf8", fontSize: "1.3rem" }}>
        Consultation & Diagnostics
      </h2>
      <p
        style={{
          color: "#cbd5e1",
          margin: "1rem 0",
          lineHeight: "1.5",
          fontSize: "0.9rem",
        }}
      >
        High-standard clinical evaluations featuring certified professionals and
        state-of-the-art diagnostic equipment.
      </p>
      <Link to="/appointments" style={primaryBtnStyle}>
        Book This Service
      </Link>
    </div>
  </PageLayout>
);

// 3. Doctors Page with reliable medical avatars
const Doctors = () => (
  <PageLayout
    title="Our Specialists"
    description="Connect with expert doctors across various medical fields."
  >
    <div style={gridStyle}>
      {[
        {
          name: "Dr. Sarah Jenkins",
          spec: "Cardiologist",
          exp: "12 yrs exp",
          rating: "4.9",
          img: "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png",
        },
        {
          name: "Dr. Michael Chen",
          spec: "Neurologist",
          exp: "15 yrs exp",
          rating: "5.0",
          img: "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png",
        },
        {
          name: "Dr. Amina Patel",
          spec: "Pediatrician",
          exp: "8 yrs exp",
          rating: "4.8",
          img: "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png",
        },
        {
          name: "Dr. David Kim",
          spec: "Dermatologist",
          exp: "10 yrs exp",
          rating: "4.9",
          img: "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png",
        },
      ].map((doc, i) => (
        <div
          key={i}
          style={{
            ...cardStyle,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "#1e293b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "0.8rem",
              border: "2px solid #0284c7",
            }}
          >
            <UserCheck size={40} color="#38bdf8" />
          </div>
          <h3 style={{ margin: "0.2rem 0", fontSize: "1.05rem" }}>
            {doc.name}
          </h3>
          <p
            style={{ color: "#38bdf8", fontWeight: "600", fontSize: "0.85rem" }}
          >
            {doc.spec}
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.3rem",
              color: "#94a3b8",
              fontSize: "0.8rem",
              margin: "0.4rem 0 1rem",
            }}
          >
            <span>{doc.exp}</span>
            <span>•</span>
            <Star size={14} color="#f59e0b" fill="#f59e0b" />
            <span>{doc.rating}</span>
          </div>
          <Link
            to="/appointments"
            style={{
              ...primaryBtnStyle,
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            Book Visit
          </Link>
        </div>
      ))}
    </div>
  </PageLayout>
);

// 4. Appointments Page
const Appointments = () => (
  <PageLayout
    title="Book an Appointment"
    description="Select consultation type and schedule your visit."
  >
    <div style={{ ...cardStyle, maxWidth: "500px", margin: "0 auto" }}>
      <form
        onSubmit={(e) => e.preventDefault()}
        style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}
      >
        <input type="text" placeholder="Full Name" style={inputStyle} />
        <input type="email" placeholder="Email Address" style={inputStyle} />
        <select style={inputStyle}>
          <option>Virtual Telemedicine Consultation</option>
          <option>In-Person Clinic Visit</option>
        </select>
        <input type="date" style={inputStyle} />
        <button style={primaryBtnStyle}>Confirm Appointment</button>
      </form>
    </div>
  </PageLayout>
);

// 5. Patient Dashboard Page with SVG Status Indicators
const Dashboard = () => (
  <PageLayout
    title="Patient Health Dashboard"
    description="Overview of your vitals, records, and upcoming visits."
  >
    <div style={gridStyle}>
      <div style={cardStyle}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3
            style={{
              color: "#94a3b8",
              fontSize: "0.9rem",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Heart Rate
          </h3>
          <Activity color="#10b981" size={22} />
        </div>
        <p style={{ fontSize: "2rem", fontWeight: "bold", margin: "0.4rem 0" }}>
          72{" "}
          <span
            style={{
              fontSize: "0.9rem",
              color: "#94a3b8",
              fontWeight: "normal",
            }}
          >
            BPM
          </span>
        </p>
        <span
          style={{
            backgroundColor: "#065f46",
            color: "#a7f3d0",
            padding: "3px 8px",
            borderRadius: "4px",
            fontSize: "0.75rem",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.3rem",
          }}
        >
          <CheckCircle2 size={12} /> Normal
        </span>
      </div>

      <div style={cardStyle}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3
            style={{
              color: "#94a3b8",
              fontSize: "0.9rem",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Blood Pressure
          </h3>
          <Heart color="#38bdf8" size={22} />
        </div>
        <p style={{ fontSize: "2rem", fontWeight: "bold", margin: "0.4rem 0" }}>
          120/80{" "}
          <span
            style={{
              fontSize: "0.9rem",
              color: "#94a3b8",
              fontWeight: "normal",
            }}
          >
            mmHg
          </span>
        </p>
        <span
          style={{
            backgroundColor: "#075985",
            color: "#bae6fd",
            padding: "3px 8px",
            borderRadius: "4px",
            fontSize: "0.75rem",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.3rem",
          }}
        >
          <CheckCircle2 size={12} /> Optimal
        </span>
      </div>

      <div style={cardStyle}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3
            style={{
              color: "#94a3b8",
              fontSize: "0.9rem",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Next Visit
          </h3>
          <CalendarIcon color="#f59e0b" size={22} />
        </div>
        <p
          style={{
            fontSize: "1.05rem",
            fontWeight: "bold",
            margin: "0.6rem 0 0.2rem",
          }}
        >
          Tomorrow @ 10:00 AM
        </p>
        <p style={{ color: "#cbd5e1", fontSize: "0.8rem" }}>
          Dr. Sarah Jenkins (Cardiology)
        </p>
      </div>
    </div>
  </PageLayout>
);

// 6. Specialties Page
const Specialties = () => (
  <PageLayout
    title="Medical Departments"
    description="Specialized care units equipped for comprehensive diagnosis."
  >
    <div style={gridStyle}>
      {[
        "Cardiology",
        "Dermatology",
        "Pediatrics",
        "Gynecology",
        "Orthopedics",
        "Neurology",
        "Psychiatry",
        "Ophthalmology",
      ].map((dept, i) => (
        <div key={i} style={cardStyle}>
          <h3
            style={{
              color: "#38bdf8",
              marginBottom: "0.4rem",
              fontSize: "1rem",
            }}
          >
            {dept}
          </h3>
          <p style={{ color: "#94a3b8", fontSize: "0.85rem" }}>
            Dedicated medical experts delivering top-tier care in {dept}.
          </p>
        </div>
      ))}
    </div>
  </PageLayout>
);

// 7. Wellness Programs Page
const Wellness = () => (
  <PageLayout
    title="Wellness & Fitness Programs"
    description="Preventive health initiatives designed for long-term health."
  >
    <div style={gridStyle}>
      {[
        "Nutrition & Diet",
        "Mental Health Care",
        "Weight Management",
        "Smoking Cessation",
        "Stress Reduction",
        "Fitness Plans",
      ].map((prog, i) => (
        <div key={i} style={cardStyle}>
          <div style={{ marginBottom: "0.5rem" }}>
            <Dumbbell color="#10b981" size={24} />
          </div>
          <h3
            style={{
              color: "#10b981",
              marginBottom: "0.4rem",
              fontSize: "1rem",
            }}
          >
            {prog}
          </h3>
          <p style={{ color: "#94a3b8", fontSize: "0.85rem" }}>
            Customized programs guided by certified health coaches.
          </p>
        </div>
      ))}
    </div>
  </PageLayout>
);

// 8. About Page
const About = () => (
  <PageLayout
    title="About HealthCare Plus"
    description="Leading the digital transformation in healthcare delivery."
  >
    <div style={cardStyle}>
      <p style={{ color: "#cbd5e1", lineHeight: "1.6", fontSize: "0.9rem" }}>
        Our mission is to provide accessible, high-quality healthcare using
        cutting-edge telemedicine tools. We bridge the gap between patients and
        top-tier medical specialists through instant digital booking, health
        monitoring, and virtual consultations.
      </p>
    </div>
  </PageLayout>
);

// 9. Contact Page
const Contact = () => (
  <PageLayout
    title="Contact & Support"
    description="Reach out to our 24/7 medical desk."
  >
    <div style={{ ...cardStyle, maxWidth: "500px", margin: "0 auto" }}>
      <form
        onSubmit={(e) => e.preventDefault()}
        style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}
      >
        <input type="text" placeholder="Your Name" style={inputStyle} />
        <input type="email" placeholder="Your Email" style={inputStyle} />
        <textarea
          placeholder="Your Message"
          rows="4"
          style={{ ...inputStyle, resize: "vertical" }}
        ></textarea>
        <button style={primaryBtnStyle}>
          <PhoneCall size={16} inline /> Send Message
        </button>
      </form>
    </div>
  </PageLayout>
);

// 10 & 11. Auth Pages
const AuthForm = ({ type }) => (
  <PageLayout
    title={type === "login" ? "Patient Login" : "Register Account"}
    description="Access your patient health portal."
  >
    <div style={{ ...cardStyle, maxWidth: "380px", margin: "0 auto" }}>
      <form
        onSubmit={(e) => e.preventDefault()}
        style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}
      >
        <input type="email" placeholder="Email Address" style={inputStyle} />
        <input type="password" placeholder="Password" style={inputStyle} />
        <button style={primaryBtnStyle}>
          {type === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>
    </div>
  </PageLayout>
);

// Common CSS Styles
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "1.2rem",
};
const cardStyle = {
  backgroundColor: "#0f172a",
  padding: "1.4rem",
  borderRadius: "12px",
  border: "1px solid #1e293b",
};
const inputStyle = {
  padding: "10px 12px",
  borderRadius: "8px",
  border: "1px solid #334155",
  backgroundColor: "#1e293b",
  color: "#fff",
  outline: "none",
  fontSize: "0.85rem",
};
const primaryBtnStyle = {
  backgroundColor: "#0284c7",
  color: "#fff",
  padding: "10px 18px",
  borderRadius: "8px",
  border: "none",
  fontWeight: "bold",
  cursor: "pointer",
  textDecoration: "none",
  textAlign: "center",
  fontSize: "0.85rem",
};
const btnLinkStyle = {
  color: "#38bdf8",
  textDecoration: "none",
  display: "inline-block",
  marginTop: "0.8rem",
  fontWeight: "600",
  fontSize: "0.8rem",
};

// Footer with John Kengara attribution
const Footer = () => (
  <footer
    style={{
      backgroundColor: "#0f172a",
      borderTop: "1px solid #1e293b",
      padding: "1.5rem 1rem",
      textAlign: "center",
      color: "#94a3b8",
      marginTop: "3rem",
      fontSize: "0.85rem",
    }}
  >
    <p>© 2026 HealthCare Plus Platform. All rights reserved.</p>
    <p style={{ marginTop: "0.4rem", color: "#38bdf8", fontWeight: "500" }}>
      Created by John Kengara
    </p>
  </footer>
);

function App() {
  return (
    <div
      style={{
        backgroundColor: "#0b0f19",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar />
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetails />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/specialties" element={<Specialties />} />
          <Route path="/wellness" element={<Wellness />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<AuthForm type="login" />} />
          <Route path="/register" element={<AuthForm type="register" />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
