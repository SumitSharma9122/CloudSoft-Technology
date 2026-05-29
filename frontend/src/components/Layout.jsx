import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { contactDetails, navItems, apiBaseUrl } from "../content/siteContent";
import { CookieConsent } from "./CookieConsent";
import { FloatingContact } from "./FloatingContact";

const publicNavItems = navItems.filter((item) => item.public !== false);

function PremiumLogo({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
      <defs>
        <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00CEFF" />
          <stop offset="100%" stopColor="#6C5CE7" />
        </linearGradient>
        <linearGradient id="g2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C44CFF" />
          <stop offset="100%" stopColor="#00CEFF" />
        </linearGradient>
        <linearGradient id="g3" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6B9D" />
          <stop offset="100%" stopColor="#6AF7E1" />
        </linearGradient>
        <filter id="coreGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="hudBlur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      {/* Ambient AI Aura */}
      <circle cx="60" cy="60" r="35" fill="url(#g1)" opacity="0.25" filter="url(#hudBlur)" />
      <circle cx="50" cy="50" r="25" fill="url(#g3)" opacity="0.2" filter="url(#hudBlur)" />

      {/* HUD Reticle */}
      <circle cx="60" cy="60" r="48" fill="none" stroke="url(#g1)" strokeWidth="1" strokeDasharray="3 5" opacity="0.6" />
      <circle cx="60" cy="60" r="54" fill="none" stroke="url(#g3)" strokeWidth="1" strokeDasharray="12 12" opacity="0.4" />
      <line x1="8" y1="60" x2="15" y2="60" stroke="#fff" opacity="0.8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="105" y1="60" x2="112" y2="60" stroke="#fff" opacity="0.8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="60" y1="8" x2="60" y2="15" stroke="#fff" opacity="0.8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="60" y1="105" x2="60" y2="112" stroke="#fff" opacity="0.8" strokeWidth="1.5" strokeLinecap="round" />

      <g filter="url(#coreGlow)">
        {/* Main thick outer circuit (The 'C') */}
        <path d="M 95,20 L 85,30 L 50,30 L 30,50 L 30,70 L 50,90 L 85,90 L 95,100" 
              fill="none" stroke="url(#g1)" strokeWidth="5.5" strokeLinejoin="round" strokeLinecap="round" />
              
        {/* Main thick inner circuit */}
        <path d="M 75,45 L 55,45 L 45,55 L 45,65 L 55,75 L 75,75" 
              fill="none" stroke="url(#g2)" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />

        {/* Wiring connections (thin) */}
        <g fill="none" stroke="url(#g3)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
          <path d="M 30,50 L 20,50 L 15,45" />
          <path d="M 30,70 L 20,70 L 15,75" />
          <path d="M 50,30 L 65,45 L 55,45" />
          <path d="M 50,90 L 65,75 L 55,75" />
          <path d="M 45,55 L 50,60 L 60,60" />
          <path d="M 45,65 L 50,60" />
          <path d="M 60,60 L 75,60 L 85,50 L 95,50" />
        </g>

        {/* Neural Core (Center) */}
        <circle cx="60" cy="60" r="7" fill="#fff" opacity="0.9" />
        <circle cx="60" cy="60" r="11" stroke="url(#g1)" strokeWidth="2" fill="none" />

        {/* Outer Circuit Nodes */}
        <circle cx="85" cy="30" r="3.5" fill="url(#g2)" />
        <circle cx="50" cy="30" r="3.5" fill="url(#g1)" />
        <circle cx="30" cy="50" r="3.5" fill="url(#g1)" />
        <circle cx="30" cy="70" r="3.5" fill="url(#g3)" />
        <circle cx="50" cy="90" r="3.5" fill="url(#g3)" />
        <circle cx="85" cy="90" r="3.5" fill="url(#g2)" />

        {/* Inner Circuit Nodes */}
        <circle cx="75" cy="45" r="2.5" fill="#fff" />
        <circle cx="55" cy="45" r="2.5" fill="url(#g2)" />
        <circle cx="45" cy="55" r="2.5" fill="url(#g1)" />
        <circle cx="45" cy="65" r="2.5" fill="url(#g3)" />
        <circle cx="55" cy="75" r="2.5" fill="url(#g2)" />
        <circle cx="75" cy="75" r="2.5" fill="#fff" />

        {/* Terminal Nodes */}
        <circle cx="95" cy="20" r="2.5" fill="url(#g1)" />
        <circle cx="95" cy="100" r="2.5" fill="url(#g3)" />
        <circle cx="15" cy="45" r="2.5" fill="url(#g1)" />
        <circle cx="15" cy="75" r="2.5" fill="url(#g3)" />
        <circle cx="95" cy="50" r="2.5" fill="url(#g2)" />

        {/* Branch Intersections */}
        <circle cx="65" cy="45" r="2" fill="#fff" />
        <circle cx="65" cy="75" r="2" fill="#fff" />
        <circle cx="50" cy="60" r="2" fill="#fff" />
        <circle cx="75" cy="60" r="2" fill="url(#g2)" />
        <circle cx="85" cy="50" r="2" fill="url(#g1)" />
      </g>
    </svg>
  );
}

export function Shell({ children }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="site-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />
      <div className="ambient ambient-center" />
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 8}s`,
          }} />
        ))}
      </div>
      <Header />
      <main>{children}</main>
      <Footer />
      <CookieConsent />
      <FloatingContact />

      {/* Back to Top */}
      <button
        className={`back-to-top${showTop ? " back-to-top-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 16V4M4 10l6-6 6 6" />
        </svg>
      </button>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container nav-row">
        <NavLink className="brand-mark" to="/">
          <PremiumLogo size={46} />
          <span className="brand-kicker">CloudSoft</span>
          <span className="brand-name">Technology</span>
        </NavLink>
        <nav className="nav-links">
          {publicNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link-active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <NavLink className="button button-outline nav-login" to="/candidate-portal">
            Candidate Portal
          </NavLink>
          <NavLink className="button button-outline nav-login" to="/dashboard">
            Company Login
          </NavLink>
          <NavLink className="button button-solid nav-cta" to="/contact">
            Start a project
          </NavLink>
        </div>

        {/* Hamburger button — visible at ≤1180px */}
        <button
          className={`hamburger-btn${menuOpen ? " hamburger-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
        </button>
      </div>

      {/* Mobile nav overlay */}
      <nav className={`mobile-nav-overlay${menuOpen ? " mobile-nav-open" : ""}`}>
        {publicNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive ? "nav-link nav-link-active" : "nav-link"
            }
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
        <NavLink
          className="button button-outline"
          to="/candidate-portal"
          onClick={() => setMenuOpen(false)}
        >
          Candidate Portal
        </NavLink>
        <NavLink
          className="button button-outline"
          to="/dashboard"
          onClick={() => setMenuOpen(false)}
        >
          Company Login
        </NavLink>
        <NavLink
          className="button button-solid"
          to="/contact"
          onClick={() => setMenuOpen(false)}
        >
          Start a project
        </NavLink>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="brand-mark brand-mark-footer">
            <PremiumLogo size={42} />
            <span className="brand-kicker">CloudSoft</span>
            <span className="brand-name">Technology</span>
          </div>
          <p className="footer-copy">
            Premium digital engineering across AI, ML, cloud, web, and app
            platforms for growth-minded businesses.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <div className="footer-links">
            {publicNavItems.map((item) => (
              <NavLink key={item.to} className="footer-link" to={item.to}>
                {item.label}
              </NavLink>
            ))}
            <NavLink className="footer-link" to="/dashboard">
              Member Login
            </NavLink>
          </div>
        </div>
        <div>
          <h4>Contact</h4>
          <div className="footer-links">
            {contactDetails.map((entry) => (
              <p key={entry.label} className="footer-line">
                <span>{entry.label}</span>
                <strong>{entry.value}</strong>
              </p>
            ))}
          </div>
        </div>
        <div>
          <h4>Stay Updated</h4>
          <p className="footer-copy" style={{ marginBottom: "1rem" }}>
            Get the latest on AI, cloud, and engineering directly to your inbox.
          </p>
          <form
            className="newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks for subscribing!");
              e.target.reset();
            }}
          >
            <input type="email" placeholder="Email address" required />
            <button type="submit">→</button>
          </form>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 CloudSoft Technology. All rights reserved.</p>
        <div className="footer-legal-links">
          <NavLink to="/privacy-policy">Privacy Policy</NavLink>
          <NavLink to="/terms">Terms of Service</NavLink>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({ badge, title, description, actions, aside, children }) {
  return (
    <section className="page-hero">
      <div className="container hero-grid">
        <div>
          <p className="section-badge">{badge}</p>
          <h1>{title}</h1>
          <p className="hero-description">{description}</p>
          {actions ? <div className="hero-actions">{actions}</div> : null}
          {children}
        </div>
        {aside ? <div className="hero-aside">{aside}</div> : null}
      </div>
    </section>
  );
}


export function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <p className="section-badge">{label}</p>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function StatGrid({ items }) {
  return (
    <div className="stat-grid">
      {items.map((item) => (
        <article key={item.label} className="glass-card stat-card">
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </article>
      ))}
    </div>
  );
}

export function CTASection() {
  return (
    <section className="cta-section">
      <div className="container cta-card">
        <div>
          <p className="section-badge">Transformation partner</p>
          <h2>Build the next premium digital experience with CloudSoft.</h2>
          <p>
            We combine strategy, design, engineering, and cloud operations to
            move faster without compromising polish or reliability.
          </p>
        </div>
        <div className="cta-actions">
          <NavLink className="button button-solid" to="/contact">
            Book a consultation
          </NavLink>
          <NavLink className="button button-outline" to="/case-studies">
            View our work
          </NavLink>
        </div>
      </div>
    </section>
  );
}
