import { useState, useEffect, useRef } from "react";
import logo from "./assets/christ_revival_logo.png";
import landingPic from "./assets/landing-pic.jpeg";
import churchPic from "./assets/chruch-pic.jpeg";
import pastorPic from "./assets/pastor.jpeg";
import sisterPic from "./assets/sister.jpeg";

// ─── Design Tokens ────────────────────────────────────────────────────────────
const COLORS = {
    gold: "#C9A84C",
    goldLight: "#E8D5A3",
    goldDark: "#9A7A2E",
    navy: "#0D1B2A",
    navyMid: "#1A3A5C",
    navyLight: "#2B5F8E",
    cream: "#FAF6EF",
    creamDark: "#F0E8D8",
    white: "#FFFFFF",
    text: "#1A1A2E",
    textMuted: "#5A6475",
    red: "#C0392B",
};

const FONTS = {
    display: "'Playfair Display', Georgia, serif",
    body: "'Lato', sans-serif",
    accent: "'Cormorant Garamond', Georgia, serif",
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,600&family=Lato:wght@300;400;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: ${FONTS.body};
    background: ${COLORS.cream};
    color: ${COLORS.text};
    overflow-x: hidden;
  }

  /* Cross pattern overlay */
  .cross-bg::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    pointer-events: none;
  }

  .nav-link {
    position: relative;
    cursor: pointer;
    color: ${COLORS.white};
    font-family: ${FONTS.body};
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    text-decoration: none;
    padding: 4px 0;
    transition: color 0.2s;
  }
  .nav-link::after {
    content: '';
    position: absolute;
    left: 0; right: 0; bottom: -2px;
    height: 1px;
    background: ${COLORS.gold};
    transform: scaleX(0);
    transition: transform 0.25s;
  }
  .nav-link:hover, .nav-link.active { color: ${COLORS.gold}; }
  .nav-link:hover::after, .nav-link.active::after { transform: scaleX(1); }

  .btn-primary {
    display: inline-block;
    background: ${COLORS.gold};
    color: ${COLORS.navy};
    font-family: ${FONTS.body};
    font-weight: 700;
    font-size: 12px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    padding: 14px 32px;
    border: none;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
    text-decoration: none;
  }
  .btn-primary:hover { background: ${COLORS.goldDark}; transform: translateY(-1px); }

  .btn-outline {
    display: inline-block;
    background: transparent;
    color: ${COLORS.gold};
    font-family: ${FONTS.body};
    font-weight: 700;
    font-size: 12px;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 12px 28px;
    border: 1.5px solid ${COLORS.gold};
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
  }
  .btn-outline:hover { background: ${COLORS.gold}; color: ${COLORS.navy}; }

  .section-tag {
    display: inline-block;
    font-family: ${FONTS.body};
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: ${COLORS.gold};
    margin-bottom: 12px;
  }

  .section-title {
    font-family: ${FONTS.display};
    font-size: clamp(28px, 4vw, 48px);
    font-weight: 600;
    color: ${COLORS.navy};
    line-height: 1.2;
  }

  .divider {
    width: 60px;
    height: 2px;
    background: linear-gradient(90deg, ${COLORS.gold}, transparent);
    margin: 16px 0 24px;
  }

  .divider-center { margin: 16px auto 24px; background: linear-gradient(90deg, transparent, ${COLORS.gold}, transparent); }

  input, textarea, select {
    width: 100%;
    padding: 12px 16px;
    border: 1px solid ${COLORS.creamDark};
    background: ${COLORS.white};
    font-family: ${FONTS.body};
    font-size: 14px;
    color: ${COLORS.text};
    outline: none;
    transition: border-color 0.2s;
  }
  input:focus, textarea:focus, select:focus { border-color: ${COLORS.gold}; }
  label { font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: ${COLORS.textMuted}; display: block; margin-bottom: 6px; }

  .hover-zoom { transition: transform 0.6s cubic-bezier(0.2, 0, 0.2, 1); }
  div:hover > .hover-zoom { transform: scale(1.08); }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    from { background-position: -200% center; }
    to { background-position: 200% center; }
  }
  .fade-up { animation: fadeUp 0.7s ease both; }
  .fade-up-2 { animation: fadeUp 0.7s 0.15s ease both; }
  .fade-up-3 { animation: fadeUp 0.7s 0.3s ease both; }

  .card {
    background: ${COLORS.white};
    border: 1px solid ${COLORS.creamDark};
    padding: 28px;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .card:hover { transform: translateY(-3px); box-shadow: 0 12px 40px rgba(13,27,42,0.08); }

  .notification-dot {
    width: 8px; height: 8px;
    background: ${COLORS.red};
    border-radius: 50%;
    display: inline-block;
  }

  .container-fluid {
    width: 100%;
    max-width: 1440px;
    margin: 0 auto;
    padding: 0 clamp(16px, 5vw, 64px);
  }

  .section-padding {
    padding-top: clamp(60px, 10vw, 120px);
    padding-bottom: clamp(60px, 10vw, 120px);
  }

  @media (max-width: 1024px) {
    .nav-links-desktop { display: none !important; }
    .mobile-menu-btn { display: flex !important; }
  }

  @media (max-width: 768px) {
    .section-title { font-size: 32px; }
    .mobile-stack { flex-direction: column !important; gap: 32px !important; }
    .mobile-grid-1 { grid-template-columns: 1fr !important; }
    .mobile-text-center { text-align: center !important; }
    .mobile-hide { display: none !important; }
    .hero-text { text-align: center; }
    .hero-btns { justify-content: center; }
    .footer-grid { grid-template-columns: 1fr !important; text-align: center; }
    .footer-brand { align-items: center !important; }
    .footer-social { justify-content: center; }
  }

  @keyframes slideDown {
    from { transform: translateY(-100%); }
    to { transform: translateY(0); }
  }

  .mobile-nav-overlay {
    position: fixed;
    inset: 0;
    background: ${COLORS.navy};
    z-index: 2000;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 24px;
    animation: slideDown 0.4s ease-out;
  }

  @keyframes pulse {
    0% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.5); opacity: 0.5; }
    100% { transform: scale(1); opacity: 1; }
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${COLORS.cream}; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.gold}; }
`;

// ─── Mock Data ────────────────────────────────────────────────────────────────
const INITIAL_MEETINGS = [
    { id: 1, title: "Sunday Morning Worship", date: "2025-04-27", time: "9:00 AM", type: "Worship", desc: "Join us for a spirit-filled worship service with praise, prayer, and the Word.", speaker: "Rev. Samuel Daniel", isLive: false },
    { id: 2, title: "Mid-Week Prayer Meeting", date: "2025-04-30", time: "6:30 PM", type: "Prayer", desc: "Come together in intercession for our community, nation, and world.", speaker: "Pastor Thomas Abraham", isLive: false },
    { id: 3, title: "Youth Bible Study", date: "2025-05-03", time: "5:00 PM", type: "Youth", desc: "An engaging deep-dive into Scripture for ages 13–25.", speaker: "Sis. Priya George", isLive: false },
    { id: 4, title: "Revival Night Service", date: "2025-05-04", time: "7:00 PM", type: "Revival", desc: "A special evening of revival, healing prayer, and testimonies.", speaker: "Evang. Joshua Paul", isLive: true },
];

const MEMBERS = [
    { id: 1, name: "Benjamin Thomas", birthday: "04-27", anniversary: null, phone: "+91 98400 12345", role: "Deacon" },
    { id: 2, name: "Mary & John Abraham", birthday: null, anniversary: "04-28", phone: "+91 94440 67890", role: "Member" },
    { id: 3, name: "Grace Samuel", birthday: "05-02", anniversary: null, phone: "+91 89390 11111", role: "Choir Lead" },
    { id: 4, name: "Paul & Ruth Daniel", birthday: null, anniversary: "05-05", phone: "+91 97890 22222", role: "Elder" },
    { id: 5, name: "Joseph Varghese", birthday: "04-30", anniversary: null, phone: "+91 99010 33333", role: "Member" },
    { id: 6, name: "Esther & Matthew Raj", birthday: null, anniversary: "05-08", phone: "+91 90000 44444", role: "Member" },
];

const INITIAL_NEWS = [
    { id: 1, title: "Subscribe to Our YouTube Channel!", date: "2025-04-26", body: "We are excited to announce that all our spirit-filled services, worship sessions, and messages by Mrs. Vanaja Aji and Rev. R. Aji Kumar are now available on our official YouTube channel @ChristRevivalCentre. Subscribe today to stay connected and be blessed!", category: "Announcement" },
    { id: 2, title: "Church Renovation Completed!", date: "2025-04-20", body: "We praise God for the successful completion of our sanctuary renovation. The new baptistry and audio systems are now fully operational.", category: "Announcement" },
    { id: 3, title: "Easter Sunday Celebration Report", date: "2025-04-21", body: "Over 340 souls gathered to celebrate the risen Christ. Three souls gave their lives to Jesus and were prayed for during the altar call.", category: "Testimony" },
];

const SERMONS = [
    { id: 1, title: "உரியாவும் அவன் மனைவி பத்சேபாளும்", series: "Tamil Christian Message", speaker: "Mrs. Vanaja Aji", date: "Recent", duration: "Video", verse: "Christ Revival Centre", url: "https://www.youtube.com/watch?v=plb-5Ogtb8Q", thumbnail: "https://img.youtube.com/vi/plb-5Ogtb8Q/hqdefault.jpg" },
    { id: 2, title: "கொம்பை வெட்டி எறி", series: "Tamil Christian Message", speaker: "Mrs. Vanaja Aji", date: "Recent", duration: "Video", verse: "Christ Revival Centre", url: "https://www.youtube.com/watch?v=IMUJqW6u7jQ", thumbnail: "https://img.youtube.com/vi/IMUJqW6u7jQ/hqdefault.jpg" },
    { id: 3, title: "ரகசிய யோசனை", series: "Tamil Christian Message", speaker: "Mrs. Vanaja Aji", date: "Recent", duration: "Video", verse: "Christ Revival Centre", url: "https://www.youtube.com/watch?v=eYSs5EXsho8", thumbnail: "https://img.youtube.com/vi/eYSs5EXsho8/hqdefault.jpg" },
    { id: 4, title: "Peridhana Magimai | Greater Glory", series: "Worship Music Video", speaker: "Christ Revival Centre", date: "Recent", duration: "Music Video", verse: "Tamil Christian Song", url: "https://www.youtube.com/watch?v=eqma7F1Pufg", thumbnail: "https://img.youtube.com/vi/eqma7F1Pufg/hqdefault.jpg" },
    { id: 5, title: "Vaanathi Vaanangal Kollathavare", series: "Live Worship", speaker: "Christ Revival Centre", date: "Recent", duration: "Live", verse: "Spirit-filled Worship", url: "https://www.youtube.com/watch?v=tFKITGRiIyY", thumbnail: "https://img.youtube.com/vi/tFKITGRiIyY/hqdefault.jpg" },
];

const GALLERY = [
    { label: "Worship Service", color: "#1A3A5C", icon: "✝" },
    { label: "Baptism Service", color: "#0D1B2A", icon: "💧" },
    { label: "Youth Camp", color: "#2B5F8E", icon: "⛺" },
    { label: "Community Outreach", color: "#9A7A2E", icon: "🤝" },
    { label: "Christmas Celebration", color: "#C0392B", icon: "⭐" },
    { label: "Prayer Night", color: "#1A1A2E", icon: "🙏" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function today() {
    const d = new Date();
    return `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getTodayNotifications(members) {
    const t = today();
    const notes = [];
    members.forEach(m => {
        if (m.birthday === t) notes.push({ type: "birthday", name: m.name, role: m.role });
        if (m.anniversary === t) notes.push({ type: "anniversary", name: m.name, role: m.role });
    });
    return notes;
}

function getUpcomingNotifications(members) {
    const now = new Date();
    const notes = [];
    members.forEach(m => {
        [["birthday", m.birthday], ["anniversary", m.anniversary]].forEach(([type, date]) => {
            if (!date) return;
            const [mm, dd] = date.split("-").map(Number);
            const event = new Date(now.getFullYear(), mm - 1, dd);
            if (event < now) event.setFullYear(now.getFullYear() + 1);
            const diff = Math.ceil((event - now) / 86400000);
            if (diff <= 7) notes.push({ type, name: m.name, role: m.role, days: diff });
        });
    });
    return notes.sort((a, b) => a.days - b.days);
}

// ─── Components ───────────────────────────────────────────────────────────────

// Cross SVG Icon
function CrossIcon({ size = 24, color = COLORS.gold }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <rect x="10" y="2" width="4" height="20" rx="1" fill={color} />
            <rect x="2" y="8" width="20" height="4" rx="1" fill={color} />
        </svg>
    );
}

// Dove SVG
function DoveIcon({ size = 32, color = COLORS.gold }) {
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
            <path d="M8 28c0-8 8-16 20-16 4 0 8 2 10 4l4-8-8 2c-2-4-6-6-10-6C12 4 4 14 4 24c0 6 4 12 10 14l2-4c-4-2-8-6-8-10z" fill={color} opacity="0.3" />
            <path d="M36 14c-2 0-4 2-6 4L22 30c4 0 8-2 10-6 4 2 6 6 6 10 0 2-2 4-4 4-4 0-8-4-10-8l-4 4c4 6 10 10 16 10 4 0 8-4 8-8 0-6-4-12-8-14l2-4-2-4z" fill={color} />
            <circle cx="38" cy="12" r="2" fill={color} />
        </svg>
    );
}

// Navigation
function Navbar({ page, setPage, notifCount }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", fn);
        return () => window.removeEventListener("scroll", fn);
    }, []);

    const links = [
        { key: "home", label: "Home" },
        { key: "about", label: "About" },
        { key: "sermons", label: "Sermons" },
        { key: "events", label: "Events" },
        { key: "gallery", label: "Gallery" },
        { key: "members", label: "Members" },
        { key: "news", label: "News" },
        { key: "contact", label: "Contact" },
        { key: "admin", label: "Admin" },
    ];

    return (
        <>
            <nav style={{
                position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
                background: scrolled ? COLORS.navy : "rgba(13,27,42,0.85)",
                backdropFilter: "blur(8px)",
                borderBottom: scrolled ? `1px solid rgba(201,168,76,0.2)` : "none",
                transition: "all 0.3s",
            }}>
                <div className="container-fluid" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 80 }}>
                    {/* Logo */}
                    <div style={{ display: "flex", alignItems: "center", gap: 16, cursor: "pointer" }} onClick={() => setPage("home")}>
                        <img src={logo} alt="Logo" style={{ height: 48, width: "auto" }} />
                        <div style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 700, color: COLORS.gold, letterSpacing: 0.5 }}>Christ Revival Centre</div>
                    </div>

                    {/* Desktop Links */}
                    <div className="nav-links-desktop" style={{ display: "flex", alignItems: "center", gap: 28 }}>
                        {links.map(l => (
                            <span key={l.key} className={`nav-link${page === l.key ? " active" : ""}`} onClick={() => setPage(l.key)} style={{ position: "relative" }}>
                                {l.label}
                                {l.key === "news" && notifCount > 0 && (
                                    <span style={{ position: "absolute", top: -6, right: -10, background: COLORS.red, color: COLORS.white, fontSize: 9, fontWeight: 700, width: 16, height: 16, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{notifCount}</span>
                                )}
                            </span>
                        ))}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="mobile-menu-btn" style={{ display: "none", flexDirection: "column", gap: 5, cursor: "pointer" }} onClick={() => setMenuOpen(true)}>
                        <div style={{ width: 24, height: 2, background: COLORS.gold }} />
                        <div style={{ width: 18, height: 2, background: COLORS.gold, alignSelf: "flex-end" }} />
                        <div style={{ width: 24, height: 2, background: COLORS.gold }} />
                    </div>
                </div>
            </nav>

            {/* Mobile Nav Overlay */}
            {menuOpen && (
                <div className="mobile-nav-overlay">
                    <div style={{ position: "absolute", top: 24, right: 24, fontSize: 32, color: COLORS.gold, cursor: "pointer" }} onClick={() => setMenuOpen(false)}>✕</div>
                    {links.map(l => (
                        <div key={l.key} style={{
                            fontFamily: FONTS.display, fontSize: 24, fontWeight: 600, color: page === l.key ? COLORS.gold : COLORS.white, cursor: "pointer"
                        }} onClick={() => { setPage(l.key); setMenuOpen(false); }}>
                            {l.label}
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}

// ─── Page: Home ───────────────────────────────────────────────────────────────
function PageHome({ setPage, meetings, news }) {
    const liveEvent = meetings.find(m => m.isLive);

    return (
        <div>
            {/* Hero */}
            <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", background: COLORS.navy, overflow: "hidden" }}>
                {/* Background image with overlay */}
                <div style={{ 
                    position: "absolute", 
                    inset: 0, 
                    backgroundImage: `url(${landingPic})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    opacity: 0.6
                }} />
                <div style={{ 
                    position: "absolute", 
                    inset: 0, 
                    background: `linear-gradient(to bottom, rgba(13,27,42,0.5), rgba(13,27,42,0.7))` 
                }} />
                <div className="cross-bg" style={{ position: "absolute", inset: 0 }} />

                <div className="container-fluid" style={{ position: "relative", padding: "160px 0 100px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div className="hero-text" style={{ maxWidth: 900 }}>
                        {liveEvent && (
                            <div className="fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(192,57,43,0.15)", border: `1px solid ${COLORS.red}`, padding: "8px 20px", marginBottom: 40, borderRadius: 100 }}>
                                <span style={{ width: 8, height: 8, background: COLORS.red, borderRadius: "50%", animation: "pulse 1.5s infinite" }} />
                                <span style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.red }}>Live Now: {liveEvent.title}</span>
                            </div>
                        )}

       

                        <h1 className="fade-up-2" style={{ fontFamily: FONTS.display, fontSize: "clamp(48px, 8vw, 96px)", fontWeight: 700, color: COLORS.white, lineHeight: 1.1, marginBottom: 32 }}>
                            Where Faith<br />
                            <span style={{ color: COLORS.gold, fontStyle: "italic" }}>Comes Alive</span>
                        </h1>

                        <p className="fade-up-3" style={{ fontFamily: FONTS.body, fontSize: "clamp(18px, 2.5vw, 22px)", color: "rgba(255,255,255,0.7)", lineHeight: 1.7, maxWidth: 700, margin: "0 auto 48px" }}>
                            Christ Revival Centre — Azhagiyamandapam.<br />
                            A community built on love, worship, and the living Word of God.
                             <span className="section-tag" style={{ margin: 0 }}>Welcome to Our Church Family</span>
                        </p>

                        <div className="fade-up-3 hero-btns" style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
                            <button className="btn-primary" style={{ padding: "18px 40px", fontSize: 16 }} onClick={() => setPage("events")}>Join Us Sunday</button>
                            <a href="https://www.youtube.com/@ChristRevivalCentre" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: "18px 40px", fontSize: 16 }}>Watch YouTube</a>
                        </div>

                        {/* Service times */}
                        <div style={{ display: "flex", gap: "clamp(32px, 8vw, 80px)", marginTop: 80, flexWrap: "wrap", justifyContent: "center", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 40 }}>
                            {[
                                { label: "SUNDAY", time: "9:00 AM", desc: "Morning Worship" },
                                { label: "WEDNESDAY", time: "6:30 PM", desc: "Prayer Meeting" },
                                { label: "FRIDAY", time: "7:00 PM", desc: "Youth Service" },
                            ].map(s => (
                                <div key={s.label} style={{ textAlign: "center" }}>
                                    <div style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, color: COLORS.gold, letterSpacing: 2, marginBottom: 8 }}>{s.label}</div>
                                    <div style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 600, color: COLORS.white }}>{s.time}</div>
                                    <div style={{ fontFamily: FONTS.body, fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{s.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Scripture Banner */}
            <section style={{ background: COLORS.gold, padding: "40px 24px", textAlign: "center" }}>
                <div className="container-fluid">
                    <p style={{ fontFamily: FONTS.accent, fontSize: "clamp(18px, 3vw, 28px)", fontStyle: "italic", color: COLORS.navy, fontWeight: 500 }}>
                        "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you."
                    </p>
                    <p style={{ fontFamily: FONTS.body, fontSize: 13, fontWeight: 700, letterSpacing: 2, color: COLORS.navyMid, marginTop: 8 }}>— JEREMIAH 29:11</p>
                </div>
            </section>

            {/* Stats Bar */}
            <section style={{ background: COLORS.creamDark, borderTop: `1px solid ${COLORS.gold}22` }}>
                <div className="container-fluid" style={{ padding: "40px 0" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, textAlign: "center" }}>
                        {[
                            { num: "15+", label: "Years of Ministry" },
                            { num: "500+", label: "Church Members" },
                            { num: "200+", label: "Souls Won to Christ" },
                            { num: "12", label: "Ministry Departments" },
                        ].map(s => (
                            <div key={s.label}>
                                <div style={{ fontFamily: FONTS.display, fontSize: 40, fontWeight: 700, color: COLORS.navy }}>{s.num}</div>
                                <div style={{ fontFamily: FONTS.body, fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: COLORS.goldDark, marginTop: 4 }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Preview */}
            <section className="section-padding">
                <div className="container-fluid mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(48px, 10vw, 120px)", alignItems: "center" }}>
                    <div className="mobile-text-center">
                        <span className="section-tag">Our Story</span>
                        <div className="divider mobile-hide" style={{ margin: "16px 0 24px" }} />
                        <h2 className="section-title">A Church Born in<br /><em style={{ fontStyle: "italic", color: COLORS.navyLight }}>Revival Fire</em></h2>
                        <p style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.textMuted, lineHeight: 1.8, margin: "24px 0" }}>
                            Founded with a heart for souls and a passion for God's presence, Christ Revival Centre stands as a beacon of hope in Azhagiyamandapam. We are a Spirit-filled, Word-grounded congregation committed to transforming lives.
                        </p>
                        <p style={{ fontFamily: FONTS.body, fontSize: 18, color: COLORS.textMuted, lineHeight: 1.8, marginBottom: 40 }}>
                            Every Sunday, hundreds gather under one roof — worshipping, praying, and growing together in Christ.
                        </p>
                        <button className="btn-primary" onClick={() => setPage("about")}>Read Our Full Story</button>
                    </div>
                    <div style={{ position: "relative" }}>
                        <div style={{ 
                            width: "100%", 
                            aspectRatio: "4/3", 
                            background: COLORS.navy, 
                            borderRadius: 8, 
                            overflow: "hidden",
                            boxShadow: `0 20px 40px rgba(13,27,42,0.2)`,
                            position: "relative"
                        }}>
                            <img 
                                src={churchPic} 
                                alt="Our Church" 
                                style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                            />
                            <div style={{ 
                                position: "absolute", 
                                inset: 0, 
                                background: "linear-gradient(to top, rgba(13,27,42,0.8), transparent)",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "flex-end",
                                padding: 32
                            }}>
                                <h3 style={{ fontFamily: FONTS.display, fontSize: 24, color: COLORS.white }}>Transforming Lives Since 2010</h3>
                                <p style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.7)", marginTop: 8 }}>A community built on the love of Christ.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Upcoming Events Preview */}
            <section style={{ background: COLORS.creamDark }} className="section-padding">
                <div className="container-fluid">
                    <div style={{ textAlign: "center", marginBottom: 56 }}>
                        <span className="section-tag">What's Happening</span>
                        <div className="divider divider-center" />
                        <h2 className="section-title">Upcoming Events</h2>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
                        {meetings.slice(0, 3).map(m => (
                            <div key={m.id} className="card" style={{ borderTop: `3px solid ${COLORS.gold}` }}>
                                {m.isLive && (
                                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: COLORS.red, color: COLORS.white, fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", padding: "4px 10px", marginBottom: 12 }}>
                                        <span style={{ width: 6, height: 6, background: COLORS.white, borderRadius: "50%" }} />LIVE
                                    </span>
                                )}
                                <div style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.gold, marginBottom: 8 }}>{m.type}</div>
                                <h3 style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 600, color: COLORS.navy, marginBottom: 8 }}>{m.title}</h3>
                                <p style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.textMuted, lineHeight: 1.6, marginBottom: 16 }}>{m.desc}</p>
                                <div style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${COLORS.creamDark}`, paddingTop: 14 }}>
                                    <span style={{ fontSize: 13, color: COLORS.textMuted }}>{m.date}</span>
                                    <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.navy }}>{m.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ textAlign: "center", marginTop: 40 }}>
                        <button className="btn-outline" onClick={() => setPage("events")}>View All Events</button>
                    </div>
                </div>
            </section>

            {/* Ministries */}
            <section className="section-padding">
                <div className="container-fluid">
                    <div style={{ textAlign: "center", marginBottom: 56 }}>
                        <span className="section-tag">Our Ministries</span>
                        <div className="divider divider-center" />
                        <h2 className="section-title">Serving Together in Christ</h2>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
                        {[
                            { icon: "🙏", title: "Prayer Ministry", desc: "Interceding for our community daily" },
                            { icon: "🎵", title: "Worship Team", desc: "Lifting high the name of Jesus" },
                            { icon: "👶", title: "Children's Church", desc: "Nurturing young hearts for God" },
                            { icon: "🔥", title: "Youth Ministry", desc: "Empowering the next generation" },
                            { icon: "❤️", title: "Women's Fellowship", desc: "Growing women of faith" },
                            { icon: "🤝", title: "Men's Ministry", desc: "Raising godly leaders" },
                        ].map(m => (
                            <div key={m.title} style={{ textAlign: "center", padding: "32px 20px", border: `1px solid ${COLORS.creamDark}`, background: COLORS.white, transition: "all 0.2s", cursor: "default" }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.gold; e.currentTarget.style.background = COLORS.navy; e.currentTarget.querySelectorAll("h4,p").forEach(el => { el.style.color = COLORS.white; }); }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.creamDark; e.currentTarget.style.background = COLORS.white; e.currentTarget.querySelectorAll("h4").forEach(el => { el.style.color = COLORS.navy; }); e.currentTarget.querySelectorAll("p").forEach(el => { el.style.color = COLORS.textMuted; }); }}>
                                <div style={{ fontSize: 32, marginBottom: 12 }}>{m.icon}</div>
                                <h4 style={{ fontFamily: FONTS.display, fontSize: 16, fontWeight: 600, color: COLORS.navy, marginBottom: 8, transition: "color 0.2s" }}>{m.title}</h4>
                                <p style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.textMuted, lineHeight: 1.5, transition: "color 0.2s" }}>{m.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Latest News */}
            <section style={{ background: COLORS.navy }} className="section-padding">
                <div className="container-fluid">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 24 }}>
                        <div className="mobile-text-center" style={{ width: "100%", maxWidth: 600 }}>
                            <span className="section-tag">Church News</span>
                            <div className="divider mobile-hide" style={{ background: `linear-gradient(90deg, ${COLORS.gold}, transparent)` }} />
                            <h2 style={{ fontFamily: FONTS.display, fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 600, color: COLORS.white }}>Latest Announcements</h2>
                        </div>
                        <button className="btn-outline mobile-hide" onClick={() => setPage("news")}>View All</button>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }}>
                        {news.slice(0, 3).map(n => (
                            <div key={n.id} style={{ borderLeft: `3px solid ${COLORS.gold}`, paddingLeft: 20, paddingBottom: 16, borderBottom: `1px solid rgba(255,255,255,0.08)` }}>
                                <span style={{ fontFamily: FONTS.body, fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.gold }}>{n.category}</span>
                                <h4 style={{ fontFamily: FONTS.display, fontSize: 18, fontWeight: 600, color: COLORS.white, margin: "8px 0" }}>{n.title}</h4>
                                <p style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.6, marginBottom: 12 }}>{n.body.slice(0, 100)}…</p>
                                <span style={{ fontFamily: FONTS.body, fontSize: 12, color: "rgba(255,255,255,0.3)" }}>{n.date}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ background: COLORS.gold, textAlign: "center" }} className="section-padding">
                <div className="container-fluid">
                    <DoveIcon size={48} color={COLORS.navy} />
                    <h2 style={{ fontFamily: FONTS.display, fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, color: COLORS.navy, marginTop: 16, marginBottom: 16 }}>You Are Welcome Here</h2>
                    <p style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.navyMid, maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.7 }}>No matter where you've been or what you've done — there is a place for you at Christ Revival Centre.</p>
                    <button className="btn-primary" style={{ background: COLORS.navy, color: COLORS.gold }} onClick={() => setPage("contact")}>Plan Your Visit</button>
                </div>
            </section>
        </div>
    );
}

// ─── Page: About ──────────────────────────────────────────────────────────────
function PageAbout() {
    return (
        <div style={{ paddingTop: 70 }}>
            {/* Header */}
            <section style={{ position: "relative", background: COLORS.navy, padding: "120px 24px 80px", textAlign: "center", overflow: "hidden" }}>
                <div style={{ 
                    position: "absolute", 
                    inset: 0, 
                    backgroundImage: `url(${churchPic})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    opacity: 0.3
                }} />
                <div style={{ 
                    position: "absolute", 
                    inset: 0, 
                    background: `linear-gradient(to bottom, rgba(13,27,42,0.8), rgba(13,27,42,0.9))` 
                }} />
                <div className="cross-bg" style={{ position: "absolute", inset: 0 }} />
                <div className="container-fluid" style={{ position: "relative" }}>
                    <span className="section-tag">Who We Are</span>
                    <h1 style={{ fontFamily: FONTS.display, fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: COLORS.white, marginTop: 8 }}>
                        About Our Church
                    </h1>
                </div>
            </section>
            {/* Mission & Vision */}
            <section className="section-padding">
                <div className="container-fluid">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 32 }}>
                        {[
                            { icon: "✝", title: "Our Mission", text: "To preach the Gospel of Jesus Christ with boldness and power, making disciples of all nations, baptizing them in the name of the Father, Son, and Holy Spirit." },
                            { icon: "👁", title: "Our Vision", text: "To see every person in our community transformed by the love of God — healed, restored, and walking in their God-given purpose and destiny." },
                            { icon: "📖", title: "Our Values", text: "We are Spirit-led, Word-based, and people-centered. We believe in prayer, worship, community, generous giving, and authentic discipleship." },
                        ].map(v => (
                            <div key={v.title} style={{ textAlign: "center", padding: "40px 24px", border: `1px solid ${COLORS.creamDark}` }}>
                                <div style={{ fontSize: 28, marginBottom: 16, color: COLORS.gold }}>{v.icon}</div>
                                <h3 style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: COLORS.navy, marginBottom: 12 }}>{v.title}</h3>
                                <p style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.textMuted, lineHeight: 1.8 }}>{v.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* Leadership */}
            <section style={{ background: COLORS.creamDark }} className="section-padding">
                <div className="container-fluid">
                    <div style={{ textAlign: "center", marginBottom: 56 }}>
                        <span className="section-tag">Leadership</span>
                        <div className="divider divider-center" />
                        <h2 className="section-title">Meet Our Pastors</h2>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "center", margin: "0 auto" }}>
                        {[
                            { name: "Rev. R. Aji Kumar", role: "Senior Pastor", image: pastorPic, bio: "A visionary leader dedicated to spiritual revival and community transformation." },
                            { name: "Sis. D.K. Vanaja", role: "Associate Pastor", image: sisterPic, bio: "Compassionate leader focusing on family ministry and spiritual growth." },
                        ].map(p => (
                            <div key={p.name} className="card" style={{ 
                                flex: "1 1 280px",
                                maxWidth: "380px",
                                padding: 0, 
                                border: "none", 
                                background: COLORS.white,
                                boxShadow: "0 15px 35px rgba(0,0,0,0.05)",
                                transition: "all 0.3s ease",
                                borderRadius: 12,
                                overflow: "hidden"
                            }}>
                                <div style={{ 
                                    width: "100%", 
                                    aspectRatio: "1/1", 
                                    overflow: "hidden",
                                    position: "relative",
                                    background: COLORS.creamDark
                                }}>
                                    <img 
                                        src={p.image} 
                                        alt={p.name} 
                                        style={{ 
                                            width: "100%", 
                                            height: "100%", 
                                            objectFit: "cover",
                                            objectPosition: "top", // Reduce from below (keeps top)
                                            transition: "transform 0.5s ease"
                                        }} 
                                    />
                                    <div style={{
                                        position: "absolute",
                                        bottom: 0, left: 0, right: 0,
                                        height: "40%",
                                        background: "linear-gradient(to top, rgba(13,27,42,0.3), transparent)",
                                        pointerEvents: "none"
                                    }} />
                                </div>
                                <div style={{ padding: "24px 20px", textAlign: "center" }}>
                                    <div style={{ 
                                        fontFamily: FONTS.body, 
                                        fontSize: 10, 
                                        fontWeight: 700, 
                                        letterSpacing: 2, 
                                        textTransform: "uppercase", 
                                        color: COLORS.gold,
                                        marginBottom: 8
                                    }}>{p.role}</div>
                                    <h4 style={{ 
                                        fontFamily: FONTS.display, 
                                        fontSize: 22, 
                                        fontWeight: 600, 
                                        color: COLORS.navy,
                                        lineHeight: 1.2
                                    }}>{p.name}</h4>
                                    <div className="divider-center" style={{ width: 30, margin: "12px auto" }} />
                                    <p style={{ 
                                        fontFamily: FONTS.body, 
                                        fontSize: 13, 
                                        color: COLORS.textMuted, 
                                        lineHeight: 1.5,
                                        maxWidth: "220px",
                                        margin: "0 auto"
                                    }}>{p.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* History Timeline */}
            <section className="section-padding">
                <div className="container-fluid">
                    <div style={{ textAlign: "center", marginBottom: 56 }}>
                        <span className="section-tag">Our Journey</span>
                        <div className="divider divider-center" />
                        <h2 className="section-title">Church History</h2>
                    </div>
                    <div style={{ position: "relative", paddingLeft: 32 }}>
                        <div style={{ position: "absolute", left: 8, top: 0, bottom: 0, width: 2, background: `linear-gradient(${COLORS.gold}, ${COLORS.creamDark})` }} />
                        {[
                            { year: "2008", event: "Church founded with 12 founding members in a small prayer house" },
                            { year: "2011", event: "First building dedicated — seating 120 people. Baptism of 40 new believers" },
                            { year: "2014", event: "Launched Women's Fellowship and Children's Ministry departments" },
                            { year: "2017", event: "Sunday attendance surpassed 300. Youth Ministry established" },
                            { year: "2020", event: "Navigated pandemic with online services; soul-winning campaign reached 500 homes" },
                            { year: "2023", event: "Sanctuary expanded to seat 600. New audio-visual and live streaming facility inaugurated" },
                            { year: "2025", event: "Celebrating 17 years of God's faithfulness with ongoing revival meetings" },
                        ].map(h => (
                            <div key={h.year} style={{ display: "flex", gap: 20, marginBottom: 32, position: "relative" }}>
                                <div style={{ position: "absolute", left: -32, top: 4, width: 16, height: 16, background: COLORS.gold, borderRadius: "50%", border: `3px solid ${COLORS.cream}` }} />
                                <div style={{ minWidth: 60, fontFamily: FONTS.display, fontSize: 18, fontWeight: 700, color: COLORS.gold }}>{h.year}</div>
                                <p style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.textMuted, lineHeight: 1.7 }}>{h.event}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* Statement of Faith */}
            <section style={{ background: COLORS.navy }} className="section-padding">
                <div className="container-fluid" style={{ textAlign: "center" }}>
                    <span className="section-tag">What We Believe</span>
                    <div className="divider divider-center" />
                    <h2 style={{ fontFamily: FONTS.display, fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 600, color: COLORS.white, marginBottom: 40 }}>Statement of Faith</h2>
                    <div className="mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, textAlign: "left" }}>
                        {[
                            "The Bible as the inspired, infallible Word of God",
                            "The Trinity — Father, Son, and Holy Spirit",
                            "Salvation through faith in Jesus Christ alone",
                            "Baptism by immersion as a public declaration of faith",
                            "The gifts and power of the Holy Spirit for today",
                            "The Second Coming of Jesus Christ in glory",
                            "Resurrection of the dead and eternal life",
                            "The Great Commission — to go and make disciples",
                        ].map((b, i) => (
                            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 0", borderBottom: `1px solid rgba(255,255,255,0.06)` }}>
                                <CrossIcon size={14} color={COLORS.gold} />
                                <span style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.75)", lineHeight: 1.5 }}>{b}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

// ─── Page: Sermons ────────────────────────────────────────────────────────────
function PageSermons() {
    const [filter, setFilter] = useState("All");
    const speakers = ["All", ...new Set(SERMONS.map(s => s.speaker))];

    const filtered = filter === "All" ? SERMONS : SERMONS.filter(s => s.speaker === filter);

    return (
        <div style={{ paddingTop: 70 }}>
            <section style={{ background: COLORS.navy, padding: "80px 24px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div className="cross-bg" style={{ position: "absolute", inset: 0 }} />
                <div className="container-fluid" style={{ position: "relative" }}>
                    <span className="section-tag">God's Word</span>
                    <h1 style={{ fontFamily: FONTS.display, fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: COLORS.white, marginTop: 8 }}>Sermons & Messages</h1>
                </div>
            </section>
            <section className="section-padding">
                <div className="container-fluid">
                    {/* Filter */}
                    <div style={{ display: "flex", gap: 12, marginBottom: 40, flexWrap: "wrap" }}>
                        {speakers.map(s => (
                            <button key={s} onClick={() => setFilter(s)} style={{
                                padding: "8px 20px", border: `1px solid ${filter === s ? COLORS.gold : COLORS.creamDark}`,
                                background: filter === s ? COLORS.gold : "transparent", color: filter === s ? COLORS.navy : COLORS.textMuted,
                                fontFamily: FONTS.body, fontSize: 12, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer"
                            }}>{s}</button>
                        ))}
                    </div>
                    {/* Featured Sermon Redesign */}
                    <div style={{ 
                        background: COLORS.navyMid, 
                        marginBottom: 48, 
                        display: "grid", 
                        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
                        borderRadius: 16, 
                        overflow: "hidden",
                        border: `1px solid rgba(255,255,255,0.05)`,
                        boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                    }}>
                        {/* Text Content */}
                        <div style={{ padding: "clamp(32px, 5vw, 60px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                                <span style={{ width: 8, height: 8, background: COLORS.red, borderRadius: "50%", boxShadow: `0 0 10px ${COLORS.red}` }} />
                                <span style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.gold }}>Latest Message</span>
                            </div>
                            <h2 style={{ fontFamily: FONTS.display, fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 700, color: COLORS.white, margin: "0 0 16px", lineHeight: 1.1 }}>{SERMONS[0].title}</h2>
                            <p style={{ fontFamily: FONTS.accent, fontSize: 18, fontStyle: "italic", color: COLORS.gold, marginBottom: 20 }}>{SERMONS[0].verse}</p>
                            <p style={{ fontFamily: FONTS.body, fontSize: 16, color: "rgba(255,255,255,0.7)", lineHeight: 1.7, marginBottom: 32, maxWidth: 500 }}>
                                Experience the power of the Word. Join us for this transformative message: "{SERMONS[0].title}".
                            </p>
                            <div>
                                <a href={SERMONS[0].url} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 32px" }}>
                                    <span style={{ fontSize: 18 }}>▶</span> WATCH FULL SERMON
                                </a>
                            </div>
                        </div>
                        
                        {/* Video Preview */}
                        <div style={{ position: "relative", minHeight: 350, cursor: "pointer", overflow: "hidden" }} onClick={() => window.open(SERMONS[0].url, "_blank")}>
                            <img src={SERMONS[0].thumbnail} alt="Thumbnail" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }} className="hover-zoom" />
                            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,27,42,0.4), transparent, rgba(13,27,42,0.4))" }} />
                            
                            {/* Modern Play Button */}
                            <div style={{ 
                                position: "absolute", 
                                top: "50%", 
                                left: "50%", 
                                transform: "translate(-50%, -50%)",
                                width: 80,
                                height: 80,
                                background: "rgba(201,168,76,0.9)",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                zIndex: 2,
                                boxShadow: "0 0 30px rgba(0,0,0,0.5)",
                                transition: "all 0.3s ease"
                            }}>
                                <div style={{ 
                                    width: 0, 
                                    height: 0, 
                                    borderTop: "12px solid transparent",
                                    borderBottom: "12px solid transparent",
                                    borderLeft: `20px solid ${COLORS.navy}`,
                                    marginLeft: 6
                                }} />
                            </div>
                            
                            {/* Platform Badge */}
                            <div style={{ position: "absolute", bottom: 20, right: 20, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", padding: "8px 16px", borderRadius: 30, display: "flex", alignItems: "center", gap: 8, zIndex: 2 }}>
                                <span style={{ color: COLORS.red, fontSize: 16 }}>▶</span>
                                <span style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, color: COLORS.white, letterSpacing: 1 }}>YOUTUBE</span>
                            </div>
                        </div>
                    </div>
                    {/* Sermon Grid */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
                        {filtered.map(s => (
                            <div key={s.id} className="card" style={{ 
                                cursor: "pointer", 
                                padding: 0, 
                                overflow: "hidden", 
                                display: "flex", 
                                flexDirection: "column",
                                height: "100%"
                            }} onClick={() => window.open(s.url, "_blank")}>
                                <div style={{ width: "100%", aspectRatio: "16/9", position: "relative", overflow: "hidden", flexShrink: 0 }}>
                                    <img src={s.thumbnail} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                    <div style={{ position: "absolute", inset: 0, background: "rgba(13,27,42,0.1)" }} />
                                    <div style={{ position: "absolute", bottom: 8, right: 8, background: "rgba(0,0,0,0.7)", color: "#fff", padding: "2px 6px", fontSize: 10, borderRadius: 2 }}>
                                        {s.duration}
                                    </div>
                                </div>
                                <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column" }}>
                                    <div style={{ marginBottom: 8 }}>
                                        <span style={{ fontFamily: FONTS.body, fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.gold }}>{s.series}</span>
                                    </div>
                                    <h3 style={{ 
                                        fontFamily: FONTS.display, 
                                        fontSize: 18, 
                                        fontWeight: 600, 
                                        color: COLORS.navy, 
                                        marginBottom: 8,
                                        minHeight: "2.4em", // Ensure 2 lines of space for title alignment
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden"
                                    }}>{s.title}</h3>
                                    <p style={{ fontFamily: FONTS.accent, fontSize: 14, fontStyle: "italic", color: COLORS.navyLight, marginBottom: 16, flex: 1 }}>{s.verse}</p>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${COLORS.creamDark}`, paddingTop: 14, marginTop: "auto" }}>
                                        <span style={{ fontSize: 13, color: COLORS.textMuted }}>{s.speaker}</span>
                                        <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.gold }}>WATCH ▶</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

// ─── Page: Events ─────────────────────────────────────────────────────────────
function PageEvents({ meetings }) {
    const liveEvents = meetings.filter(m => m.isLive);
    const upcoming = meetings.filter(m => !m.isLive);
    const typeColors = { Worship: COLORS.navyLight, Prayer: COLORS.gold, Youth: "#27AE60", Revival: COLORS.red };

    return (
        <div style={{ paddingTop: 70 }}>
            <section style={{ background: COLORS.navy, padding: "80px 24px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div className="cross-bg" style={{ position: "absolute", inset: 0 }} />
                <div className="container-fluid" style={{ position: "relative" }}>
                    <span className="section-tag">Church Calendar</span>
                    <h1 style={{ fontFamily: FONTS.display, fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: COLORS.white, marginTop: 8 }}>Meetings & Events</h1>
                </div>
            </section>
            {/* Live Now */}
            {liveEvents.length > 0 && (
                <section style={{ background: COLORS.red, padding: "32px 0" }}>
                    <div className="container-fluid">
                        <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <span style={{ width: 10, height: 10, background: COLORS.white, borderRadius: "50%" }} />
                                <span style={{ fontFamily: FONTS.body, fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: COLORS.white }}>Live Right Now</span>
                            </div>
                            {liveEvents.map(e => (
                                <div key={e.id} style={{ fontFamily: FONTS.display, fontSize: 20, color: COLORS.white, fontWeight: 600 }}>{e.title} — {e.time}</div>
                            ))}
                            <button style={{ marginLeft: "auto", background: COLORS.white, color: COLORS.red, border: "none", padding: "10px 24px", fontFamily: FONTS.body, fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer" }}>
                                ▶ Join Live Stream
                            </button>
                        </div>
                    </div>
                </section>
            )}
            {/* Events List */}
            <section className="section-padding">
                <div className="container-fluid">
                    <h2 style={{ fontFamily: FONTS.display, fontSize: 32, fontWeight: 600, color: COLORS.navy, marginBottom: 32 }}>Upcoming Meetings</h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                        {meetings.map(m => {
                            const c = typeColors[m.type] || COLORS.navy;
                            return (
                                <div key={m.id} className="mobile-stack" style={{ display: "grid", gridTemplateColumns: "80px 1fr auto", gap: 24, alignItems: "center", background: COLORS.white, border: `1px solid ${COLORS.creamDark}`, borderLeft: `4px solid ${c}`, padding: "24px 28px" }}>
                                    <div style={{ textAlign: "center" }}>
                                        <div style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 700, color: c }}>{m.date.split("-")[2]}</div>
                                        <div style={{ fontFamily: FONTS.body, fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.textMuted }}>{new Date(m.date).toLocaleString("default", { month: "short" })}</div>
                                    </div>
                                    <div>
                                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, justifyContent: "inherit" }}>
                                            <span style={{ fontFamily: FONTS.body, fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", background: c, color: COLORS.white, padding: "2px 8px" }}>{m.type}</span>
                                            {m.isLive && <span style={{ fontFamily: FONTS.body, fontSize: 10, fontWeight: 700, background: COLORS.red, color: COLORS.white, padding: "2px 8px" }}>LIVE</span>}
                                        </div>
                                        <h3 style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 600, color: COLORS.navy }}>{m.title}</h3>
                                        <p style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.textMuted, margin: "4px 0 8px" }}>{m.desc}</p>
                                        <span style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.navyLight, fontWeight: 700 }}>Speaker: {m.speaker}</span>
                                    </div>
                                    <div className="mobile-text-center">
                                        <div style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: COLORS.navy }}>{m.time}</div>
                                        <button className="btn-primary" style={{ marginTop: 12, padding: "10px 20px", fontSize: 11 }}>Add to Calendar</button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
            {/* Weekly Schedule */}
            <section style={{ background: COLORS.creamDark }} className="section-padding">
                <div className="container-fluid">
                    <div style={{ textAlign: "center", marginBottom: 40 }}>
                        <span className="section-tag">Regular Schedule</span>
                        <h2 className="section-title">Weekly Services</h2>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
                        {[
                            { day: "Sunday", services: [{ name: "Morning Worship", time: "9:00 AM" }, { name: "Sunday School", time: "11:00 AM" }] },
                            { day: "Monday", services: [{ name: "Men's Prayer", time: "6:00 AM" }] },
                            { day: "Wednesday", services: [{ name: "Prayer Meeting", time: "6:30 PM" }, { name: "Bible Study", time: "7:30 PM" }] },
                            { day: "Friday", services: [{ name: "Youth Service", time: "5:00 PM" }, { name: "Women's Fellowship", time: "7:00 PM" }] },
                            { day: "Saturday", services: [{ name: "Evangelism Outreach", time: "10:00 AM" }] },
                        ].map(d => (
                            <div key={d.day} style={{ background: COLORS.white, padding: "24px", border: `1px solid ${COLORS.creamDark}` }}>
                                <div style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 700, color: COLORS.navy, borderBottom: `2px solid ${COLORS.gold}`, paddingBottom: 8, marginBottom: 12 }}>{d.day}</div>
                                {d.services.map(s => (
                                    <div key={s.name} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${COLORS.creamDark}` }}>
                                        <span style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.text }}>{s.name}</span>
                                        <span style={{ fontFamily: FONTS.body, fontSize: 13, fontWeight: 700, color: COLORS.navyLight }}>{s.time}</span>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

// ─── Page: Gallery ────────────────────────────────────────────────────────────
function PageGallery() {
    return (
        <div style={{ paddingTop: 70 }}>
            <section style={{ background: COLORS.navy, padding: "80px 24px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div className="cross-bg" style={{ position: "absolute", inset: 0 }} />
                <div className="container-fluid" style={{ position: "relative" }}>
                    <span className="section-tag">Moments of Grace</span>
                    <h1 style={{ fontFamily: FONTS.display, fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: COLORS.white, marginTop: 8 }}>Photo Gallery</h1>
                </div>
            </section>
            <section className="section-padding">
                <div className="container-fluid">
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
                        {GALLERY.map((g, i) => (
                            <div key={g.label} style={{ aspectRatio: i % 3 === 0 ? "16/12" : "4/3", background: g.color, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative", overflow: "hidden", gridColumn: i % 5 === 0 ? "span 2" : "span 1" }}
                                onMouseEnter={e => e.currentTarget.querySelector(".overlay").style.opacity = "1"}
                                onMouseLeave={e => e.currentTarget.querySelector(".overlay").style.opacity = "0"}>
                                <div style={{ fontSize: 48, opacity: 0.3 }}>{g.icon}</div>
                                <div style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 600, color: COLORS.white, opacity: 0.5, marginTop: 8 }}>{g.label}</div>
                                <div className="overlay" style={{ position: "absolute", inset: 0, background: `rgba(201,168,76,0.85)`, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.3s" }}>
                                    <div style={{ textAlign: "center" }}>
                                        <div style={{ fontSize: 36, marginBottom: 8 }}>{g.icon}</div>
                                        <div style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 700, color: COLORS.navy }}>{g.label}</div>
                                        <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.navyMid, marginTop: 4 }}>Click to view</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ background: COLORS.creamDark, padding: "40px", marginTop: 40, textAlign: "center", border: `2px dashed ${COLORS.gold}` }}>
                        <div style={{ fontSize: 32, marginBottom: 8 }}>📷</div>
                        <p style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.textMuted }}>Photo uploads are managed through the Admin panel. Connect your S3 bucket to enable full gallery management.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

// ─── Page: Members & Notifications ───────────────────────────────────────────
function PageMembers({ members }) {
    const todayNotes = getTodayNotifications(members);
    const upcoming = getUpcomingNotifications(members);

    return (
        <div style={{ paddingTop: 70 }}>
            <section style={{ background: COLORS.navy, padding: "80px 24px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div className="cross-bg" style={{ position: "absolute", inset: 0 }} />
                <div className="container-fluid" style={{ position: "relative" }}>
                    <span className="section-tag">Our Family</span>
                    <h1 style={{ fontFamily: FONTS.display, fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: COLORS.white, marginTop: 8 }}>Church Members</h1>
                </div>
            </section>
            <section className="section-padding">
                <div className="container-fluid">
                    {/* Today's Celebrations */}
                    {todayNotes.length > 0 && (
                        <div style={{ background: COLORS.gold, padding: "28px 32px", marginBottom: 32, display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
                            <div style={{ fontSize: 36 }}>🎉</div>
                            <div>
                                <div style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.navyMid }}>Celebrating Today</div>
                                {todayNotes.map((n, i) => (
                                    <div key={i} style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 600, color: COLORS.navy }}>
                                        {n.type === "birthday" ? "🎂" : "💍"} {n.name} — Happy {n.type === "birthday" ? "Birthday" : "Wedding Anniversary"}!
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    <div className="mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 40, alignItems: "start" }}>
                        {/* Member List */}
                        <div>
                            <h2 className="mobile-text-center" style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 600, color: COLORS.navy, marginBottom: 24 }}>Member Directory</h2>
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                {members.map(m => (
                                    <div key={m.id} className="mobile-stack" style={{ display: "flex", alignItems: "center", gap: 20, background: COLORS.white, border: `1px solid ${COLORS.creamDark}`, padding: "20px 24px" }}>
                                        <div style={{ width: 48, height: 48, background: COLORS.navy, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                            <span style={{ fontFamily: FONTS.display, fontSize: 16, fontWeight: 700, color: COLORS.gold }}>{m.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</span>
                                        </div>
                                        <div style={{ flex: 1 }} className="mobile-text-center">
                                            <div style={{ fontFamily: FONTS.display, fontSize: 17, fontWeight: 600, color: COLORS.navy }}>{m.name}</div>
                                            <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.textMuted }}>{m.role} · {m.phone}</div>
                                        </div>
                                        <div style={{ textAlign: "right" }} className="mobile-text-center">
                                            {m.birthday && <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.textMuted }}>🎂 {m.birthday}</div>}
                                            {m.anniversary && <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.textMuted }}>💍 {m.anniversary}</div>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Notifications Panel */}
                        <div>
                            <h2 className="mobile-text-center" style={{ fontFamily: FONTS.display, fontSize: 24, fontWeight: 600, color: COLORS.navy, marginBottom: 20 }}>Upcoming Celebrations</h2>
                            <div style={{ background: COLORS.navy, padding: "24px" }}>
                                {upcoming.length === 0 ? (
                                    <p style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.5)", textAlign: "center", padding: "20px 0" }}>No upcoming celebrations in the next 7 days.</p>
                                ) : upcoming.map((n, i) => (
                                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderBottom: `1px solid rgba(255,255,255,0.08)` }}>
                                        <div style={{ fontSize: 24 }}>{n.type === "birthday" ? "🎂" : "💍"}</div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontFamily: FONTS.body, fontSize: 14, fontWeight: 700, color: COLORS.white }}>{n.name}</div>
                                            <div style={{ fontFamily: FONTS.body, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{n.type === "birthday" ? "Birthday" : "Anniversary"} · {n.role}</div>
                                        </div>
                                        <div style={{ background: n.days <= 2 ? COLORS.red : COLORS.gold, color: n.days <= 2 ? COLORS.white : COLORS.navy, fontFamily: FONTS.body, fontSize: 12, fontWeight: 700, padding: "4px 10px" }}>
                                            {n.days === 0 ? "Today!" : `${n.days}d`}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {/* Notification Settings Info */}
                            <div style={{ background: COLORS.creamDark, padding: "20px", marginTop: 20, border: `1px solid ${COLORS.creamDark}` }}>
                                <div style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.gold, marginBottom: 8 }}>Auto Notifications</div>
                                <p style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.textMuted, lineHeight: 1.6 }}>
                                    Birthday & anniversary notifications are automatically displayed here. Admins can configure SMS/WhatsApp alerts via the Admin panel.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

// ─── Page: News ───────────────────────────────────────────────────────────────
function PageNews({ news }) {
    const [selected, setSelected] = useState(null);
    const cats = ["All", ...new Set(news.map(n => n.category))];
    const [filter, setFilter] = useState("All");
    const filtered = filter === "All" ? news : news.filter(n => n.category === filter);
    const catColors = { Announcement: COLORS.navyLight, Testimony: "#27AE60", Community: COLORS.gold };

    return (
        <div style={{ paddingTop: 70 }}>
            <section style={{ background: COLORS.navy, padding: "80px 24px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div className="cross-bg" style={{ position: "absolute", inset: 0 }} />
                <div className="container-fluid" style={{ position: "relative" }}>
                    <span className="section-tag">Stay Informed</span>
                    <h1 style={{ fontFamily: FONTS.display, fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: COLORS.white, marginTop: 8 }}>Church News</h1>
                </div>
            </section>
            <section className="section-padding">
                <div className="container-fluid">
                    {/* Category Filter */}
                    <div style={{ display: "flex", gap: 12, marginBottom: 40, flexWrap: "wrap" }}>
                        {cats.map(c => (
                            <button key={c} onClick={() => setFilter(c)} style={{
                                padding: "8px 20px", border: `1px solid ${filter === c ? COLORS.gold : COLORS.creamDark}`,
                                background: filter === c ? COLORS.gold : "transparent", color: filter === c ? COLORS.navy : COLORS.textMuted,
                                fontFamily: FONTS.body, fontSize: 12, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer"
                            }}>{c}</button>
                        ))}
                    </div>
                    {selected ? (
                        <div>
                            <button onClick={() => setSelected(null)} style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.gold, background: "none", border: "none", cursor: "pointer", marginBottom: 24 }}>← Back to News</button>
                            <div style={{ background: COLORS.white, padding: "clamp(24px, 5vw, 40px)", border: `1px solid ${COLORS.creamDark}`, borderTop: `4px solid ${catColors[selected.category] || COLORS.gold}` }}>
                                <span style={{ fontFamily: FONTS.body, fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: catColors[selected.category] || COLORS.gold }}>{selected.category}</span>
                                <h2 style={{ fontFamily: FONTS.display, fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 600, color: COLORS.navy, margin: "12px 0" }}>{selected.title}</h2>
                                <div style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.textMuted, marginBottom: 24 }}>{selected.date}</div>
                                <p style={{ fontFamily: FONTS.body, fontSize: 16, color: COLORS.text, lineHeight: 1.8 }}>{selected.body}</p>
                            </div>
                        </div>
                    ) : (
                        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                            {filtered.map(n => (
                                <div key={n.id} className="card" style={{ borderLeft: `4px solid ${catColors[n.category] || COLORS.gold}`, cursor: "pointer" }} onClick={() => setSelected(n)}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                                        <div style={{ flex: 1 }}>
                                            <span style={{ fontFamily: FONTS.body, fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: catColors[n.category] || COLORS.gold }}>{n.category}</span>
                                            <h3 style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: COLORS.navy, margin: "8px 0" }}>{n.title}</h3>
                                            <p style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.textMuted, lineHeight: 1.6 }}>{n.body.slice(0, 150)}…</p>
                                        </div>
                                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                                            <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.textMuted }}>{n.date}</div>
                                            <div style={{ fontFamily: FONTS.body, fontSize: 12, fontWeight: 700, color: COLORS.navyLight, marginTop: 8 }}>Read More →</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}

// ─── Page: Contact ────────────────────────────────────────────────────────────
function PageContact() {
    const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
    const [sent, setSent] = useState(false);

    function submit() {
        if (form.name && form.email && form.message) { setSent(true); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }
    }

    return (
        <div style={{ paddingTop: 70 }}>
            <section style={{ background: COLORS.navy, padding: "80px 24px 64px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                <div className="cross-bg" style={{ position: "absolute", inset: 0 }} />
                <div className="container-fluid" style={{ position: "relative" }}>
                    <span className="section-tag">Get in Touch</span>
                    <h1 style={{ fontFamily: FONTS.display, fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: COLORS.white, marginTop: 8 }}>Contact Us</h1>
                </div>
            </section>
            <section className="section-padding">
                <div className="container-fluid mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
                    {/* Info */}
                    <div>
                        <span className="section-tag">Visit Us</span>
                        <div className="divider" />
                        <h2 className="section-title" style={{ marginBottom: 32 }}>We'd Love to<br />Meet You</h2>
                        {[
                            { icon: "📍", title: "Address", info: "Trivandrum-Nagercoil Hwy,\nAzhagiyamandapam, Vaikundapuram,\nTamil Nadu - 629167" },
                            { icon: "🕐", title: "Sunday Service", info: "9:00 AM — Morning Worship\n11:00 AM — Sunday School" },
                            { icon: "📞", title: "Phone", info: "+91 94440 12345\n+91 98765 67890" },
                            { icon: "✉️", title: "Email", info: "info@christrevival.church\npastor@christrevival.church" },
                        ].map(c => (
                            <div key={c.title} style={{ display: "flex", gap: 20, marginBottom: 28, paddingBottom: 28, borderBottom: `1px solid ${COLORS.creamDark}` }}>
                                <div style={{ fontSize: 22, flexShrink: 0 }}>{c.icon}</div>
                                <div>
                                    <div style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.gold, marginBottom: 4 }}>{c.title}</div>
                                    <div style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.text, lineHeight: 1.7, whiteSpace: "pre-line" }}>{c.info}</div>
                                </div>
                            </div>
                        ))}
                        {/* Map placeholder */}
                        <div style={{ background: COLORS.creamDark, height: 200, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${COLORS.creamDark}` }}>
                            <div style={{ textAlign: "center" }}>
                                <div style={{ fontSize: 32 }}>🗺️</div>
                                <p style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.textMuted, marginTop: 8 }}>Google Maps Integration<br />Azhagiyamandapam, TN</p>
                            </div>
                        </div>
                    </div>
                    {/* Form */}
                    <div>
                        <h3 style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 600, color: COLORS.navy, marginBottom: 32 }}>Send Us a Message</h3>
                        {sent ? (
                            <div style={{ background: COLORS.gold, padding: "32px", textAlign: "center" }}>
                                <div style={{ fontSize: 40, marginBottom: 16 }}>✝️</div>
                                <h4 style={{ fontFamily: FONTS.display, fontSize: 24, fontWeight: 600, color: COLORS.navy, marginBottom: 8 }}>Message Received!</h4>
                                <p style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.navyMid }}>Thank you for reaching out. Our team will respond within 24 hours.</p>
                                <button className="btn-primary" style={{ marginTop: 20 }} onClick={() => setSent(false)}>Send Another</button>
                            </div>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                                <div className="mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                                    <div><label>Full Name *</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></div>
                                    <div><label>Email *</label><input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" /></div>
                                </div>
                                <div className="mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                                    <div><label>Phone</label><input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" /></div>
                                    <div><label>Subject</label>
                                        <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}>
                                            <option value="">Select a topic</option>
                                            <option>General Enquiry</option>
                                            <option>Plan My Visit</option>
                                            <option>Prayer Request</option>
                                            <option>Membership</option>
                                            <option>Baptism</option>
                                            <option>Marriage Counseling</option>
                                        </select>
                                    </div>
                                </div>
                                <div><label>Message *</label><textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Write your message here…" rows={5} /></div>
                                <button className="btn-primary" onClick={submit}>Send Message →</button>
                            </div>
                        )}
                        {/* Prayer Request Box */}
                        <div style={{ background: COLORS.navy, padding: "28px", marginTop: 28 }}>
                            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                                <CrossIcon size={24} />
                                <div>
                                    <div style={{ fontFamily: FONTS.display, fontSize: 18, fontWeight: 600, color: COLORS.white, marginBottom: 6 }}>Submit a Prayer Request</div>
                                    <p style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>Our prayer team intercedes daily. Submit your prayer request and trust that we will stand with you in faith.</p>
                                    <button className="btn-outline" style={{ marginTop: 16, fontSize: 11 }}>Submit Prayer Request</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

// ─── Page: Admin ──────────────────────────────────────────────────────────────
function PageAdmin({ meetings, setMeetings, news, setNews, members, setMembers }) {
    const [tab, setTab] = useState("meetings");
    const [loggedIn, setLoggedIn] = useState(false);
    const [pw, setPw] = useState("");
    const [loginErr, setLoginErr] = useState(false);

    // New event form
    const [evForm, setEvForm] = useState({ title: "", date: "", time: "", type: "Worship", desc: "", speaker: "", isLive: false });
    // New news form
    const [newsForm, setNewsForm] = useState({ title: "", body: "", category: "Announcement" });
    // New member form
    const [memForm, setMemForm] = useState({ name: "", role: "", phone: "", birthday: "", anniversary: "" });

    function login() {
        if (pw === "admin123") { setLoggedIn(true); setLoginErr(false); }
        else setLoginErr(true);
    }

    function addMeeting() {
        if (evForm.title && evForm.date) {
            setMeetings(prev => [{ ...evForm, id: Date.now() }, ...prev]);
            setEvForm({ title: "", date: "", time: "", type: "Worship", desc: "", speaker: "", isLive: false });
        }
    }

    function addNews() {
        if (newsForm.title && newsForm.body) {
            setNews(prev => [{ ...newsForm, id: Date.now(), date: new Date().toISOString().split("T")[0] }, ...prev]);
            setNewsForm({ title: "", body: "", category: "Announcement" });
        }
    }

    function addMember() {
        if (memForm.name) {
            setMembers(prev => [...prev, { ...memForm, id: Date.now(), birthday: memForm.birthday || null, anniversary: memForm.anniversary || null }]);
            setMemForm({ name: "", role: "", phone: "", birthday: "", anniversary: "" });
        }
    }

    function toggleLive(id) {
        setMeetings(prev => prev.map(m => m.id === id ? { ...m, isLive: !m.isLive } : m));
    }

    function deleteEvent(id) { setMeetings(prev => prev.filter(m => m.id !== id)); }
    function deleteNews(id) { setNews(prev => prev.filter(n => n.id !== id)); }

    if (!loggedIn) {
        return (
            <div style={{ paddingTop: 70, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: COLORS.navy }}>
                <div style={{ background: COLORS.cream, padding: "48px", width: "clamp(300px, 90%, 400px)", textAlign: "center" }}>
                    <CrossIcon size={40} color={COLORS.navy} />
                    <h2 style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 700, color: COLORS.navy, margin: "16px 0 8px" }}>Admin Login</h2>
                    <p style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.textMuted, marginBottom: 28 }}>Christ Revival Centre Dashboard</p>
                    <div style={{ marginBottom: 16 }}>
                        <label>Password</label>
                        <input type="password" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === "Enter" && login()} placeholder="Enter admin password" />
                    </div>
                    {loginErr && <p style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.red, marginBottom: 12 }}>Incorrect password. Try "admin123"</p>}
                    <button className="btn-primary" style={{ width: "100%" }} onClick={login}>Sign In</button>
                    <p style={{ fontFamily: FONTS.body, fontSize: 11, color: COLORS.textMuted, marginTop: 16 }}>Demo password: admin123</p>
                </div>
            </div>
        );
    }

    const tabs = [
        { key: "meetings", label: "📅 Meetings" },
        { key: "news", label: "📰 News & Posts" },
        { key: "members", label: "👥 Members" },
        { key: "live", label: "🔴 Live Stream" },
    ];

    return (
        <div style={{ paddingTop: 70, minHeight: "100vh", background: COLORS.creamDark }}>
            {/* Admin Header */}
            <div style={{ background: COLORS.navy, padding: "24px 0" }}>
                <div className="container-fluid" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
                    <div>
                        <div style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 700, color: COLORS.white }}>Admin Dashboard</div>
                        <div style={{ fontFamily: FONTS.body, fontSize: 12, color: "rgba(255,255,255,0.5)", letterSpacing: 1 }}>Christ Revival Centre</div>
                    </div>
                    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                        <div className="mobile-hide" style={{ fontFamily: FONTS.body, fontSize: 13, color: "rgba(255,255,255,0.6)" }}>Logged in as Admin</div>
                        <button className="btn-outline" style={{ padding: "8px 20px", fontSize: 11 }} onClick={() => setLoggedIn(false)}>Logout</button>
                    </div>
                </div>
            </div>
            {/* Tabs */}
            <div style={{ background: COLORS.white, borderBottom: `1px solid ${COLORS.creamDark}`, display: "flex", gap: 0, overflowX: "auto" }}>
                <div className="container-fluid" style={{ display: "flex", gap: 0, padding: 0 }}>
                    {tabs.map(t => (
                        <button key={t.key} onClick={() => setTab(t.key)} style={{
                            padding: "16px 28px", fontFamily: FONTS.body, fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer",
                            background: tab === t.key ? COLORS.cream : COLORS.white,
                            color: tab === t.key ? COLORS.navy : COLORS.textMuted,
                            borderBottom: tab === t.key ? `3px solid ${COLORS.gold}` : "3px solid transparent",
                            whiteSpace: "nowrap"
                        }}>{t.label}</button>
                    ))}
                </div>
            </div>
            <div className="container-fluid" style={{ padding: "40px 0" }}>
                {/* ── Meetings Tab ── */}
                {tab === "meetings" && (
                    <div className="mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                        {/* Add */}
                        <div style={{ background: COLORS.white, padding: "32px", border: `1px solid ${COLORS.creamDark}` }}>
                            <h3 style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: COLORS.navy, marginBottom: 24 }}>Post New Meeting</h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                                <div><label>Meeting Title *</label><input value={evForm.title} onChange={e => setEvForm({ ...evForm, title: e.target.value })} placeholder="e.g. Sunday Morning Worship" /></div>
                                <div className="mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                                    <div><label>Date *</label><input type="date" value={evForm.date} onChange={e => setEvForm({ ...evForm, date: e.target.value })} /></div>
                                    <div><label>Time</label><input value={evForm.time} onChange={e => setEvForm({ ...evForm, time: e.target.value })} placeholder="9:00 AM" /></div>
                                </div>
                                <div><label>Type</label>
                                    <select value={evForm.type} onChange={e => setEvForm({ ...evForm, type: e.target.value })}>
                                        {["Worship", "Prayer", "Youth", "Revival", "Special", "Conference"].map(t => <option key={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div><label>Speaker / Leader</label><input value={evForm.speaker} onChange={e => setEvForm({ ...evForm, speaker: e.target.value })} placeholder="Name" /></div>
                                <div><label>Description</label><textarea value={evForm.desc} onChange={e => setEvForm({ ...evForm, desc: e.target.value })} rows={3} placeholder="Short description..." /></div>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <input type="checkbox" id="live" checked={evForm.isLive} onChange={e => setEvForm({ ...evForm, isLive: e.target.checked })} style={{ width: "auto" }} />
                                    <label htmlFor="live" style={{ margin: 0, fontFamily: FONTS.body, fontSize: 13, color: COLORS.text, textTransform: "none", letterSpacing: 0 }}>Mark as Live / Streaming Now</label>
                                </div>
                                <button className="btn-primary" onClick={addMeeting}>Post Meeting →</button>
                            </div>
                        </div>
                        {/* List */}
                        <div>
                            <h3 style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: COLORS.navy, marginBottom: 24 }}>All Meetings ({meetings.length})</h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                {meetings.map(m => (
                                    <div key={m.id} style={{ background: COLORS.white, padding: "16px 20px", border: `1px solid ${COLORS.creamDark}`, display: "flex", alignItems: "center", gap: 12 }}>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                                                {m.isLive && <span style={{ background: COLORS.red, color: COLORS.white, fontSize: 9, fontWeight: 700, letterSpacing: 1, padding: "2px 6px" }}>LIVE</span>}
                                                <span style={{ fontFamily: FONTS.body, fontSize: 14, fontWeight: 700, color: COLORS.navy }}>{m.title}</span>
                                            </div>
                                            <span style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.textMuted }}>{m.date} · {m.time}</span>
                                        </div>
                                        <button onClick={() => toggleLive(m.id)} style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, background: m.isLive ? COLORS.red : COLORS.creamDark, color: m.isLive ? COLORS.white : COLORS.text, border: "none", padding: "6px 12px", cursor: "pointer" }}>
                                            {m.isLive ? "Stop Live" : "Go Live"}
                                        </button>
                                        <button onClick={() => deleteEvent(m.id)} style={{ fontFamily: FONTS.body, fontSize: 11, background: "none", border: `1px solid ${COLORS.creamDark}`, color: COLORS.textMuted, padding: "6px 10px", cursor: "pointer" }}>✕</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
                {/* ── News Tab ── */}
                {tab === "news" && (
                    <div className="mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                        <div style={{ background: COLORS.white, padding: "32px", border: `1px solid ${COLORS.creamDark}` }}>
                            <h3 style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: COLORS.navy, marginBottom: 24 }}>Post News / Announcement</h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                                <div><label>Headline *</label><input value={newsForm.title} onChange={e => setNewsForm({ ...newsForm, title: e.target.value })} placeholder="Post headline..." /></div>
                                <div><label>Category</label>
                                    <select value={newsForm.category} onChange={e => setNewsForm({ ...newsForm, category: e.target.value })}>
                                        {["Announcement", "Testimony", "Community", "Ministry Update", "Event Report"].map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div><label>Content *</label><textarea value={newsForm.body} onChange={e => setNewsForm({ ...newsForm, body: e.target.value })} rows={6} placeholder="Write your post content here..." /></div>
                                <button className="btn-primary" onClick={addNews}>Publish Post →</button>
                            </div>
                        </div>
                        <div>
                            <h3 style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: COLORS.navy, marginBottom: 24 }}>Published Posts ({news.length})</h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                {news.map(n => (
                                    <div key={n.id} style={{ background: COLORS.white, padding: "16px 20px", border: `1px solid ${COLORS.creamDark}`, display: "flex", alignItems: "flex-start", gap: 12 }}>
                                        <div style={{ flex: 1 }}>
                                            <span style={{ fontFamily: FONTS.body, fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: COLORS.gold }}>{n.category}</span>
                                            <div style={{ fontFamily: FONTS.body, fontSize: 14, fontWeight: 700, color: COLORS.navy, margin: "4px 0 2px" }}>{n.title}</div>
                                            <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.textMuted }}>{n.date}</div>
                                        </div>
                                        <button onClick={() => deleteNews(n.id)} style={{ fontFamily: FONTS.body, fontSize: 11, background: "none", border: `1px solid ${COLORS.creamDark}`, color: COLORS.textMuted, padding: "6px 10px", cursor: "pointer", flexShrink: 0 }}>✕</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
                {/* ── Members Tab ── */}
                {tab === "members" && (
                    <div className="mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                        <div style={{ background: COLORS.white, padding: "32px", border: `1px solid ${COLORS.creamDark}` }}>
                            <h3 style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: COLORS.navy, marginBottom: 24 }}>Add New Member</h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                                <div><label>Full Name *</label><input value={memForm.name} onChange={e => setMemForm({ ...memForm, name: e.target.value })} placeholder="Member name" /></div>
                                <div className="mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                                    <div><label>Role</label>
                                        <select value={memForm.role} onChange={e => setMemForm({ ...memForm, role: e.target.value })}>
                                            {["Member", "Deacon", "Elder", "Choir", "Choir Lead", "Youth Leader", "Pastor"].map(r => <option key={r}>{r}</option>)}
                                        </select>
                                    </div>
                                    <div><label>Phone</label><input value={memForm.phone} onChange={e => setMemForm({ ...memForm, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" /></div>
                                </div>
                                <div className="mobile-grid-1" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                                    <div><label>Birthday (MM-DD)</label><input value={memForm.birthday} onChange={e => setMemForm({ ...memForm, birthday: e.target.value })} placeholder="e.g. 04-27" /></div>
                                    <div><label>Anniversary (MM-DD)</label><input value={memForm.anniversary} onChange={e => setMemForm({ ...memForm, anniversary: e.target.value })} placeholder="e.g. 06-15" /></div>
                                </div>
                                <button className="btn-primary" onClick={addMember}>Add Member →</button>
                            </div>
                        </div>
                        <div>
                            <h3 style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: COLORS.navy, marginBottom: 24 }}>Members ({members.length})</h3>
                            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                {members.map(m => (
                                    <div key={m.id} style={{ background: COLORS.white, padding: "14px 20px", border: `1px solid ${COLORS.creamDark}`, display: "flex", alignItems: "center", gap: 12 }}>
                                        <div style={{ width: 36, height: 36, background: COLORS.navy, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                            <span style={{ fontFamily: FONTS.display, fontSize: 12, fontWeight: 700, color: COLORS.gold }}>{m.name.slice(0, 2).toUpperCase()}</span>
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontFamily: FONTS.body, fontSize: 14, fontWeight: 700, color: COLORS.navy }}>{m.name}</div>
                                            <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.textMuted }}>{m.role} {m.birthday ? `· 🎂 ${m.birthday}` : ""} {m.anniversary ? `· 💍 ${m.anniversary}` : ""}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
                {/* ── Live Stream Tab ── */}
                {tab === "live" && (
                    <div style={{ margin: "0 auto" }}>
                        <div style={{ background: COLORS.white, padding: "40px", border: `1px solid ${COLORS.creamDark}` }}>
                            <h3 style={{ fontFamily: FONTS.display, fontSize: 26, fontWeight: 600, color: COLORS.navy, marginBottom: 8 }}>Live Stream Control</h3>
                            <p style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.textMuted, marginBottom: 32 }}>Control your live stream and embed your YouTube / Facebook Live link here.</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                                <div><label>Live Stream URL (YouTube / Facebook)</label><input placeholder="https://youtube.com/live/..." /></div>
                                <div><label>Stream Title</label><input placeholder="Live: Sunday Worship Service" /></div>
                                <div><label>Stream Description</label><textarea rows={3} placeholder="Join us live for..." /></div>
                                <div style={{ background: COLORS.creamDark, padding: "20px", display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
                                    <div>
                                        <div style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.textMuted }}>Currently Live Events</div>
                                        {meetings.filter(m => m.isLive).length === 0
                                            ? <div style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.textMuted, marginTop: 4 }}>No events are currently live</div>
                                            : meetings.filter(m => m.isLive).map(m => (
                                                <div key={m.id} style={{ fontFamily: FONTS.body, fontSize: 14, fontWeight: 700, color: COLORS.red, marginTop: 4 }}>🔴 {m.title}</div>
                                            ))
                                        }
                                    </div>
                                </div>
                                <button className="btn-primary" style={{ background: COLORS.red, padding: "16px" }}>🔴 Start Live Stream</button>
                                <button className="btn-outline">⬛ End Live Stream</button>
                            </div>
                            <div style={{ marginTop: 32, padding: "20px", background: COLORS.navy }}>
                                <div style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.gold, marginBottom: 8 }}>Tech Stack Note</div>
                                <p style={{ fontFamily: FONTS.body, fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.6 }}>
                                    This dashboard connects to: <strong style={{ color: COLORS.gold }}>Node.js + Express</strong> backend, <strong style={{ color: COLORS.gold }}>MongoDB</strong> for data, <strong style={{ color: COLORS.gold }}>AWS S3</strong> for media uploads, and <strong style={{ color: COLORS.gold }}>Firebase Cloud Messaging</strong> for push notifications (birthdays, anniversaries, events).
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
    return (
        <footer style={{ background: "#080F17", color: COLORS.white, padding: "64px 0 32px" }}>
            <div className="container-fluid">
                <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
                    {/* Brand */}
                    <div className="footer-brand" style={{ display: "flex", flexDirection: "column" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20, justifyContent: "inherit" }}>
                            <img src={logo} alt="Logo" style={{ height: 40, width: "auto" }} />
                            <div style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 700, color: COLORS.gold }}>Christ Revival Centre</div>
                        </div>
                        <p style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.8, marginBottom: 20 }}>
                            Trivandrum-Nagercoil Hwy,<br />
                            Azhagiyamandapam, Vaikundapuram,<br />
                            Tamil Nadu - 629167
                        </p>
                        <div className="footer-social" style={{ display: "flex", gap: 12 }}>
                            <a href="https://www.facebook.com/ChristRevivalCentre" target="_blank" rel="noopener noreferrer" style={{ width: 36, height: 36, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: "1px solid rgba(255,255,255,0.1)", fontSize: 14, color: "inherit", textDecoration: "none" }}>f</a>
                            <a href="https://www.youtube.com/@ChristRevivalCentre" target="_blank" rel="noopener noreferrer" style={{ width: 36, height: 36, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: "1px solid rgba(255,255,255,0.1)", fontSize: 14, color: "inherit", textDecoration: "none" }}>▶</a>
                            <div style={{ width: 36, height: 36, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: "1px solid rgba(255,255,255,0.1)", fontSize: 14 }}>💬</div>
                            <div style={{ width: 36, height: 36, background: "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", border: "1px solid rgba(255,255,255,0.1)", fontSize: 14 }}>◆</div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <div style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: COLORS.gold, marginBottom: 16 }}>Quick Links</div>
                        {["home", "about", "sermons", "events", "gallery", "contact"].map(l => (
                            <div key={l} onClick={() => setPage(l)} style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 10, cursor: "pointer", textTransform: "capitalize", transition: "color 0.2s" }}
                                onMouseEnter={e => e.target.style.color = COLORS.gold}
                                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.5)"}>
                                {l.charAt(0).toUpperCase() + l.slice(1)}
                            </div>
                        ))}
                    </div>

                    {/* Services */}
                    <div>
                        <div style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: COLORS.gold, marginBottom: 16 }}>Services</div>
                        {["Sunday 9:00 AM", "Wednesday 6:30 PM", "Friday 5:00 PM", "Prayer: Mon 6 AM"].map(s => (
                            <div key={s} style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 10 }}>{s}</div>
                        ))}
                    </div>

                    {/* Contact */}
                    <div>
                        <div style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: COLORS.gold, marginBottom: 16 }}>Contact</div>
                        <div style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 10 }}>+91 94440 12345</div>
                        <div style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.5)", marginBottom: 10 }}>info@christrevival.church</div>
                        <div style={{ fontFamily: FONTS.body, fontSize: 14, color: "rgba(255,255,255,0.5)" }}>Azhagiyamandapam, TN</div>
                    </div>
                </div>

                <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                    <p style={{ fontFamily: FONTS.body, fontSize: 12, color: "rgba(255,255,255,0.3)" }}>© 2025 Christ Revival Centre. All rights reserved.</p>
                    <p className="mobile-hide" style={{ fontFamily: FONTS.accent, fontSize: 14, fontStyle: "italic", color: "rgba(255,255,255,0.3)" }}>"Jesus Christ is the same yesterday and today and forever." — Heb 13:8</p>
                </div>
            </div>
        </footer>
    );
}

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
    const [page, setPage] = useState("home");
    const [meetings, setMeetings] = useState(INITIAL_MEETINGS);
    const [news, setNews] = useState(INITIAL_NEWS);
    const [members, setMembers] = useState(MEMBERS);

    const upcoming = getUpcomingNotifications(members);
    const notifCount = upcoming.filter(n => n.days <= 3).length;

    // Scroll to top on page change
    useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [page]);

    const renderPage = () => {
        switch (page) {
            case "home": return <PageHome setPage={setPage} meetings={meetings} news={news} />;
            case "about": return <PageAbout />;
            case "sermons": return <PageSermons />;
            case "events": return <PageEvents meetings={meetings} />;
            case "gallery": return <PageGallery />;
            case "members": return <PageMembers members={members} />;
            case "news": return <PageNews news={news} />;
            case "contact": return <PageContact />;
            case "admin": return <PageAdmin meetings={meetings} setMeetings={setMeetings} news={news} setNews={setNews} members={members} setMembers={setMembers} />;
            default: return <PageHome setPage={setPage} meetings={meetings} news={news} />;
        }
    };

    return (
        <>
            <style>{globalStyle}</style>
            <Navbar page={page} setPage={setPage} notifCount={notifCount} />
            <main style={{ minHeight: "80vh" }}>{renderPage()}</main>
            {page !== "admin" && <Footer setPage={setPage} />}
        </>
    );
}