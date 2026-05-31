import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Education", "Contact"];

const SKILLS = [
  { cat: "Languages", items: ["Java", "Python", "JavaScript", "PHP", "HTML", "CSS"] },
  { cat: "Frameworks", items: ["React JS", "Node JS", "Tailwind CSS", "Bootstrap"] },
  { cat: "Database", items: ["MySQL", "SSMS"] },
  { cat: "Tools & Other", items: ["Figma", "Photoshop", "SPSS", "Machine Learning", "Agile", "OOP"] },
];

const PROJECTS = [
  {
    id: "P-001",
    title: "Skin Cancer Prediction",
    type: "Machine Learning",
    stack: ["Python", "Jupyter Notebook", "HTML", "Bootstrap", "MySQL", "PHP"],
    desc: "ML model to predict skin cancer from uploaded images using image classification algorithms.",
    status: "Completed",
  },
  {
    id: "P-002",
    title: "Bookshop Website",
    type: "Full Stack Web",
    stack: ["HTML", "PHP", "JavaScript", "MySQL"],
    desc: "Dynamic bookshop platform with user authentication, book listings, and an order management system.",
    status: "Completed",
  },
  {
    id: "P-003",
    title: "Hotel Customer Satisfaction Research",
    type: "Data Analysis",
    stack: ["Google Forms", "SPSS", "Python"],
    desc: "Statistical research study evaluating factors influencing customer satisfaction using data analysis and ML methods.",
    status: "Completed",
  },
];

const EDUCATION = [
  { year: "Present", title: "Full Stack Developer Certificate", org: "University of Moratuwa" },
  { year: "2024", title: "HND in Software Engineering", org: "AIBS — Pearson" },
  { year: "2017", title: "G.C.E Advanced Level (Commerce)", org: "St. Thomas College, Mount Lavinia" },
  { year: "2017", title: "G.C.E Ordinary Level", org: "St. Thomas Prep" },
];

function GridBg() {
  return (
    <svg
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", opacity: 0.13 }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#7dd3fc" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

function CoordLabel({ text, style }) {
  return (
    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#38bdf8", opacity: 0.6, letterSpacing: "0.05em", ...style }}>
      {text}
    </span>
  );
}

function Tag({ label }) {
  return (
    <span style={{
      display: "inline-block",
      fontFamily: "'Space Mono', monospace",
      fontSize: "10px",
      padding: "2px 8px",
      border: "1px solid #1e40af",
      color: "#7dd3fc",
      borderRadius: "2px",
      background: "rgba(30,64,175,0.18)",
      marginRight: "6px",
      marginBottom: "6px",
      letterSpacing: "0.04em",
    }}>
      {label}
    </span>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const fullTitle = "Software Engineer";
  const sectionRefs = useRef({});

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Barlow+Condensed:wght@300;400;600;700&family=Barlow:wght@300;400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(fullTitle.slice(0, i + 1));
      i++;
      if (i >= fullTitle.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.dataset.section);
        });
      },
      { threshold: 0.4 }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = sectionRefs.current[id];
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const S = {
    root: {
      background: "#060d1a",
      minHeight: "100vh",
      color: "#e2e8f0",
      fontFamily: "'Barlow', sans-serif",
      position: "relative",
    },
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: "rgba(6,13,26,0.92)",
      borderBottom: "1px solid rgba(125,211,252,0.15)",
      backdropFilter: "blur(8px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 2rem",
      height: "56px",
    },
    navLogo: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "13px",
      color: "#38bdf8",
      letterSpacing: "0.15em",
      textTransform: "uppercase",
    },
    navLinks: {
      display: "flex",
      gap: "2rem",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    navLink: (isActive) => ({
      fontFamily: "'Barlow Condensed', sans-serif",
      fontSize: "13px",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: isActive ? "#38bdf8" : "#94a3b8",
      cursor: "pointer",
      borderBottom: isActive ? "1px solid #38bdf8" : "1px solid transparent",
      paddingBottom: "2px",
      transition: "color 0.2s",
      background: "none",
      border: "none",
    }),
    main: { paddingTop: "56px", position: "relative", zIndex: 1 },
    section: { maxWidth: "980px", margin: "0 auto", padding: "5rem 2rem" },
    sectionLabel: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "10px",
      color: "#38bdf8",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      marginBottom: "0.5rem",
      opacity: 0.7,
    },
    sectionTitle: {
      fontFamily: "'Barlow Condensed', sans-serif",
      fontSize: "clamp(2rem, 5vw, 3.5rem)",
      fontWeight: 700,
      color: "#f1f5f9",
      letterSpacing: "0.04em",
      lineHeight: 1.1,
      marginBottom: "2.5rem",
      textTransform: "uppercase",
    },
    divider: {
      width: "48px",
      height: "2px",
      background: "#1e40af",
      marginBottom: "2.5rem",
    },
    heroSection: {
      maxWidth: "980px",
      margin: "0 auto",
      padding: "8rem 2rem 6rem",
      position: "relative",
    },
    heroCoord: {
      display: "flex",
      gap: "2rem",
      marginBottom: "1.5rem",
    },
    heroName: {
      fontFamily: "'Barlow Condensed', sans-serif",
      fontWeight: 700,
      fontSize: "clamp(3rem, 9vw, 6.5rem)",
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      color: "#f8fafc",
      lineHeight: 1,
      marginBottom: "0.5rem",
    },
    heroTitle: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "clamp(0.85rem, 2vw, 1.05rem)",
      color: "#38bdf8",
      letterSpacing: "0.18em",
      marginBottom: "2rem",
      minHeight: "1.6em",
    },
    heroBio: {
      fontFamily: "'Barlow', sans-serif",
      fontWeight: 300,
      fontSize: "1rem",
      color: "#94a3b8",
      maxWidth: "560px",
      lineHeight: 1.8,
      marginBottom: "2.5rem",
    },
    btnPrimary: {
      display: "inline-block",
      fontFamily: "'Barlow Condensed', sans-serif",
      fontSize: "13px",
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      color: "#38bdf8",
      border: "1px solid #1e40af",
      padding: "10px 28px",
      cursor: "pointer",
      background: "rgba(30,64,175,0.15)",
      marginRight: "12px",
      transition: "all 0.2s",
    },
    corner: (pos) => ({
      position: "absolute",
      width: "16px",
      height: "16px",
      ...pos,
    }),
    card: {
      background: "rgba(15,23,42,0.7)",
      border: "1px solid rgba(125,211,252,0.12)",
      borderRadius: "2px",
      padding: "1.5rem",
      position: "relative",
    },
    specId: {
      fontFamily: "'Space Mono', monospace",
      fontSize: "9px",
      color: "#38bdf8",
      opacity: 0.5,
      letterSpacing: "0.15em",
      position: "absolute",
      top: "10px",
      right: "14px",
    },
    statusBadge: (status) => ({
      display: "inline-block",
      fontFamily: "'Space Mono', monospace",
      fontSize: "9px",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      padding: "2px 8px",
      border: `1px solid ${status === "Completed" ? "#166534" : "#854d0e"}`,
      color: status === "Completed" ? "#4ade80" : "#fbbf24",
      background: status === "Completed" ? "rgba(22,101,52,0.2)" : "rgba(133,77,14,0.2)",
      borderRadius: "2px",
    }),
    contactLink: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      color: "#94a3b8",
      textDecoration: "none",
      fontFamily: "'Barlow', sans-serif",
      fontSize: "0.95rem",
      marginBottom: "1.2rem",
      transition: "color 0.2s",
    },
    contactIcon: {
      width: "32px",
      height: "32px",
      border: "1px solid rgba(125,211,252,0.2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#38bdf8",
      fontSize: "14px",
      flexShrink: 0,
    },
  };

  return (
    <div style={S.root}>
      <GridBg />

      {/* NAV */}
      <nav style={S.nav}>
        <span style={S.navLogo}>YA / Portfolio</span>
        <ul style={S.navLinks} className="nav-desktop">
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <button style={S.navLink(active === l)} onClick={() => scrollTo(l)}>
                {l}
              </button>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", background: "none", border: "none", color: "#38bdf8", fontSize: "20px", cursor: "pointer" }}
          className="nav-burger"
        >
          ☰
        </button>
      </nav>

      {menuOpen && (
        <div style={{ position: "fixed", top: "56px", left: 0, right: 0, background: "#060d1a", zIndex: 99, borderBottom: "1px solid rgba(125,211,252,0.15)", padding: "1rem 2rem" }}>
          {NAV_LINKS.map((l) => (
            <div key={l} style={{ padding: "10px 0", borderBottom: "1px solid rgba(125,211,252,0.08)" }}>
              <button style={{ ...S.navLink(active === l), border: "none", borderBottom: "none" }} onClick={() => scrollTo(l)}>{l}</button>
            </div>
          ))}
        </div>
      )}

      <main style={S.main}>
        {/* HERO */}
        <section ref={(el) => (sectionRefs.current["About"] = el)} data-section="About">
          <div style={S.heroSection}>
            {/* corner markers */}
            <svg style={{ ...S.corner({ top: "6rem", left: "1.5rem" }) }} viewBox="0 0 16 16" fill="none">
              <path d="M0 16 L0 0 L16 0" stroke="#1e40af" strokeWidth="1" />
            </svg>
            <svg style={{ ...S.corner({ top: "6rem", right: "1.5rem" }) }} viewBox="0 0 16 16" fill="none">
              <path d="M16 16 L16 0 L0 0" stroke="#1e40af" strokeWidth="1" />
            </svg>

            <div style={S.heroCoord}>
              <CoordLabel text="X: 06.0535° N" />
              <CoordLabel text="Y: 80.0108° E" />
              <CoordLabel text="v2025.1" />
            </div>

            <h1 style={S.heroName}>Yohan<br />Avishka</h1>
            <p style={S.heroTitle}>
              {typed}
              <span style={{ animation: "blink 1s step-end infinite", opacity: 1 }}>_</span>
            </p>
            <p style={S.heroBio}>
              A passionate and innovative tech professional specialising in web development, UI/UX design,
              machine learning, and application development. Dedicated to delivering impactful, scalable solutions
              aligned with the latest industry trends.
            </p>
            <div>
              <button style={S.btnPrimary} onClick={() => scrollTo("Projects")}>View Projects</button>
              <button style={S.btnPrimary} onClick={() => scrollTo("Contact")}>Get In Touch</button>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section ref={(el) => (sectionRefs.current["Skills"] = el)} data-section="Skills">
          <div style={S.section}>
            <p style={S.sectionLabel}>// Section 02</p>
            <h2 style={S.sectionTitle}>Tech Stack</h2>
            <div style={S.divider} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
              {SKILLS.map((group) => (
                <div key={group.cat} style={S.card}>
                  <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#38bdf8", marginBottom: "1rem", fontWeight: 600 }}>
                    {group.cat}
                  </p>
                  <div>
                    {group.items.map((item) => (
                      <Tag key={item} label={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "3rem" }}>
              <p style={{ ...S.sectionLabel, marginBottom: "1.5rem" }}>// Soft Skills</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {["Problem Solving", "Team Leadership", "Decision Making", "Quick Learner", "Analytical Skills", "Verbal Communication"].map((s) => (
                  <span key={s} style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#94a3b8", border: "1px solid rgba(125,211,252,0.1)", padding: "6px 14px", borderRadius: "2px" }}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section ref={(el) => (sectionRefs.current["Projects"] = el)} data-section="Projects">
          <div style={S.section}>
            <p style={S.sectionLabel}>// Section 03</p>
            <h2 style={S.sectionTitle}>Projects</h2>
            <div style={S.divider} />
            <div style={{ display: "grid", gap: "1.25rem" }}>
              {PROJECTS.map((p) => (
                <div key={p.id} style={S.card}>
                  <span style={S.specId}>{p.id}</span>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "0.75rem" }}>
                    <div>
                      <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#38bdf8", opacity: 0.6, letterSpacing: "0.15em", marginBottom: "4px", textTransform: "uppercase" }}>{p.type}</p>
                      <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.4rem", fontWeight: 700, color: "#f1f5f9", letterSpacing: "0.05em", textTransform: "uppercase" }}>{p.title}</h3>
                    </div>
                    <span style={S.statusBadge(p.status)}>{p.status}</span>
                  </div>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300, fontSize: "0.9rem", color: "#94a3b8", lineHeight: 1.7, marginBottom: "1rem" }}>{p.desc}</p>
                  <div>
                    {p.stack.map((t) => <Tag key={t} label={t} />)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section ref={(el) => (sectionRefs.current["Education"] = el)} data-section="Education">
          <div style={S.section}>
            <p style={S.sectionLabel}>// Section 04</p>
            <h2 style={S.sectionTitle}>Education</h2>
            <div style={S.divider} />
            <div style={{ position: "relative", paddingLeft: "2rem" }}>
              <div style={{ position: "absolute", left: "0", top: "8px", bottom: "8px", width: "1px", background: "rgba(30,64,175,0.5)" }} />
              {EDUCATION.map((e, i) => (
                <div key={i} style={{ position: "relative", marginBottom: "2.5rem" }}>
                  <div style={{ position: "absolute", left: "-2.35rem", top: "4px", width: "8px", height: "8px", border: "1px solid #1e40af", background: "#060d1a", transform: "rotate(45deg)" }} />
                  <CoordLabel text={e.year} style={{ display: "block", marginBottom: "4px" }} />
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.15rem", fontWeight: 600, color: "#f1f5f9", letterSpacing: "0.05em", marginBottom: "2px" }}>{e.title}</h3>
                  <p style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300, fontSize: "0.85rem", color: "#64748b" }}>{e.org}</p>
                </div>
              ))}
            </div>

            {/* Work Experience */}
            <div style={{ marginTop: "3rem" }}>
              <p style={S.sectionLabel}>// Work Experience</p>
              <div style={{ ...S.card, marginTop: "1.5rem" }}>
                <span style={S.specId}>W-001</span>
                <CoordLabel text="Jul 2025 — Present" style={{ display: "block", marginBottom: "6px" }} />
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1.3rem", fontWeight: 700, color: "#f1f5f9", letterSpacing: "0.05em", textTransform: "uppercase" }}>Civil Technical Officer</h3>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", color: "#38bdf8", marginBottom: "1rem" }}>Himaco Construction (Pvt) Ltd</p>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300, fontSize: "0.9rem", color: "#94a3b8", lineHeight: 1.7 }}>
                  Supervised daily construction activities including block work, tiling, plumbing, and drainage.
                  Coordinated with multiple subcontractor teams, maintained site documentation, prepared progress
                  reports, and supported engineers with inspections and planning at Thriposha Factory, Litro Gas,
                  and Keells Mattegoda project sites.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section ref={(el) => (sectionRefs.current["Contact"] = el)} data-section="Contact">
          <div style={S.section}>
            <p style={S.sectionLabel}>// Section 05</p>
            <h2 style={S.sectionTitle}>Contact</h2>
            <div style={S.divider} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2rem" }}>
              <div>
                <p style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 300, color: "#94a3b8", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "2rem" }}>
                  Open to new opportunities and collaborations. Feel free to reach out via any of the channels below.
                </p>
                <a href="mailto:yohanavishka2001@gmail.com" style={S.contactLink}>
                  <div style={S.contactIcon}>✉</div>
                  <span>yohanavishka2001@gmail.com</span>
                </a>
                <a href="tel:0770459845" style={S.contactLink}>
                  <div style={S.contactIcon}>✆</div>
                  <span>0770 459 845</span>
                </a>
                <div style={S.contactLink}>
                  <div style={S.contactIcon}>⌖</div>
                  <span>1068/13/12A Maeliya, Jaela</span>
                </div>
              </div>
              <div style={S.card}>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "9px", color: "#38bdf8", letterSpacing: "0.15em", marginBottom: "1rem", opacity: 0.6 }}>// AVAILABILITY STATUS</p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1.5rem" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 6px #4ade80" }} />
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "1rem", color: "#f1f5f9", letterSpacing: "0.08em", textTransform: "uppercase" }}>Available for Opportunities</span>
                </div>
                <div style={{ borderTop: "1px solid rgba(125,211,252,0.1)", paddingTop: "1rem" }}>
                  {[["Specialisation", "Web Dev / ML / UI-UX"], ["Location", "Jaela, Sri Lanka"], ["DOB", "15 Jan 2002"]].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#475569", letterSpacing: "0.08em" }}>{k}</span>
                      <span style={{ fontFamily: "'Barlow', sans-serif", fontSize: "0.85rem", color: "#94a3b8" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ borderTop: "1px solid rgba(125,211,252,0.1)", padding: "2rem", textAlign: "center", position: "relative", zIndex: 1 }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "10px", color: "#334155", letterSpacing: "0.15em" }}>
            © 2025 YOHAN AVISHKA — PORTFOLIO v1.0
          </p>
        </footer>
      </main>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        button:hover { opacity: 0.85; }
        a:hover { color: #38bdf8 !important; }
        @media (max-width: 640px) {
          .nav-desktop { display: none !important; }
          .nav-burger { display: block !important; }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        p { margin: 0; }
        h1,h2,h3 { margin: 0; }
      `}</style>
    </div>
  );
}
