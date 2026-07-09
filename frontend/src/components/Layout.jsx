import { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { contactDetails, navItems, apiBaseUrl } from "../content/siteContent";
import { megaMenu, socialLinks } from "../content/enterpriseContent";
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

// ── Search Modal ────────────────────────────────────────────────────
function SearchModal({ open, onClose }) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-modal glass-card" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-wrap">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input ref={inputRef} type="text" placeholder="Search CloudSoft..." className="search-input" />
          <button onClick={onClose} className="search-close">ESC</button>
        </div>
        <div className="search-suggestions">
          <p className="search-suggestions-label">Quick Links</p>
          <div className="search-quick-links">
            {[
              { label: "AI & ML Services", to: "/services" },
              { label: "Cloud Architecture", to: "/services" },
              { label: "Case Studies", to: "/case-studies" },
              { label: "Open Positions", to: "/careers" },
              { label: "Contact Us", to: "/contact" },
              { label: "Insights", to: "/insights" },
            ].map((link) => (
              <NavLink key={link.label} to={link.to} onClick={onClose} className="search-quick-link">{link.label}</NavLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Shell ────────────────────────────────────────────────────────────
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

// ── Header with Mega Menu ───────────────────────────────────────────
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const location = useLocation();
  const megaTimeout = useRef(null);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setActiveMega(null);
    setMobileAccordion(null);
  }, [location.pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleMegaEnter = (label) => {
    clearTimeout(megaTimeout.current);
    setActiveMega(label);
  };

  const handleMegaLeave = () => {
    megaTimeout.current = setTimeout(() => setActiveMega(null), 200);
  };

  return (
    <>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <header className="site-header">
        <div className="container nav-row">
          <NavLink className="brand-mark" to="/">
            <PremiumLogo size={46} />
            <span className="brand-kicker">CloudSoft</span>
            <span className="brand-name">Technology</span>
          </NavLink>

          {/* ── Desktop Mega Menu Nav ── */}
          <nav className="nav-links">
            {megaMenu.map((item) => (
              <div
                key={item.label}
                className="mega-trigger"
                onMouseEnter={() => handleMegaEnter(item.label)}
                onMouseLeave={handleMegaLeave}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-link${isActive ? " nav-link-active" : ""}`
                  }
                >
                  {item.label}
                  <svg className="nav-chevron" width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2.5 4L5 6.5L7.5 4"/></svg>
                </NavLink>

                {/* Mega Dropdown */}
                <div className={`mega-dropdown${activeMega === item.label ? " mega-dropdown-open" : ""}`}>
                  <div className="mega-dropdown-inner">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.label}
                        to={child.to}
                        className={`mega-link${child.accent ? " mega-link-accent" : ""}`}
                        onClick={() => setActiveMega(null)}
                      >
                        {child.icon && <span className="mega-link-icon">{child.icon}</span>}
                        <span>{child.label}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <NavLink to="/contact" className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`}>Contact</NavLink>
          </nav>

          <div className="nav-actions">
            {/* Search button */}
            <button className="nav-icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            </button>
            {/* Social icon — LinkedIn */}
            <a href="https://linkedin.com/company/cloudsoft-technology" target="_blank" rel="noopener noreferrer" className="nav-icon-btn nav-social-icon" aria-label="LinkedIn">
              <span style={{ fontWeight: 700, fontSize: "0.8rem" }}>in</span>
            </a>
            <NavLink className="button button-outline nav-login" to="/candidate-portal">
              Candidate Portal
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

        {/* Mobile nav overlay with accordions */}
        <nav className={`mobile-nav-overlay${menuOpen ? " mobile-nav-open" : ""}`}>
          {megaMenu.map((item) => (
            <div key={item.label} className="mobile-mega-group">
              <button
                className="mobile-mega-trigger"
                onClick={() => setMobileAccordion(mobileAccordion === item.label ? null : item.label)}
              >
                {item.label}
                <svg className={`mobile-chevron${mobileAccordion === item.label ? " mobile-chevron-open" : ""}`} width="12" height="12" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2.5 4L5 6.5L7.5 4"/></svg>
              </button>
              <div className={`mobile-mega-children${mobileAccordion === item.label ? " mobile-mega-open" : ""}`}>
                {item.children.map((child) => (
                  <NavLink
                    key={child.label}
                    to={child.to}
                    className="mobile-mega-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {child.icon && <span>{child.icon}</span>}
                    {child.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
          <NavLink className="nav-link" to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
          <NavLink className="button button-outline" to="/candidate-portal" onClick={() => setMenuOpen(false)}>Candidate Portal</NavLink>
          <NavLink className="button button-outline" to="/dashboard" onClick={() => setMenuOpen(false)}>Company Login</NavLink>
          <NavLink className="button button-solid" to="/contact" onClick={() => setMenuOpen(false)}>Start a project</NavLink>
        </nav>
      </header>
    </>
  );
}

// ── Mega Footer ─────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container mega-footer-grid">
        {/* Column 1: Brand */}
        <div className="footer-brand-col">
          <div className="brand-mark brand-mark-footer">
            <PremiumLogo size={42} />
            <span className="brand-kicker">CloudSoft</span>
            <span className="brand-name">Technology</span>
          </div>
          <p className="footer-copy">
            Premium digital engineering across AI, ML, cloud, web, and app
            platforms for growth-minded businesses.
          </p>
          <div className="footer-social-row">
            {socialLinks.map((social) => (
              <a key={social.platform} href={social.url} target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label={social.platform}>
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Services & Solutions */}
        <div>
          <h4>Services</h4>
          <div className="footer-links">
            <NavLink className="footer-link" to="/services">AI & Machine Learning</NavLink>
            <NavLink className="footer-link" to="/services">Cloud Architecture</NavLink>
            <NavLink className="footer-link" to="/services">Web Experiences</NavLink>
            <NavLink className="footer-link" to="/services">App Development</NavLink>
            <NavLink className="footer-link" to="/platforms">Platforms & Products</NavLink>
          </div>
        </div>

        {/* Column 3: Industries */}
        <div>
          <h4>Industries</h4>
          <div className="footer-links">
            <NavLink className="footer-link" to="/industries">Banking & Fintech</NavLink>
            <NavLink className="footer-link" to="/industries">Healthcare & MedTech</NavLink>
            <NavLink className="footer-link" to="/industries">E-Commerce & Retail</NavLink>
            <NavLink className="footer-link" to="/industries">SaaS & Cloud</NavLink>
            <NavLink className="footer-link" to="/industries">All Industries →</NavLink>
          </div>
        </div>

        {/* Column 4: Company */}
        <div>
          <h4>Company</h4>
          <div className="footer-links">
            <NavLink className="footer-link" to="/about">About Us</NavLink>
            <NavLink className="footer-link" to="/leadership">Leadership</NavLink>
            <NavLink className="footer-link" to="/partners">Partners & Alliances</NavLink>
            <NavLink className="footer-link" to="/sustainability">Sustainability & ESG</NavLink>
            <NavLink className="footer-link" to="/investor-relations">Investor Relations</NavLink>
            <NavLink className="footer-link" to="/newsroom">Newsroom</NavLink>
            <NavLink className="footer-link" to="/impact">Awards</NavLink>
          </div>
        </div>

        {/* Column 5: Resources */}
        <div>
          <h4>Resources</h4>
          <div className="footer-links">
            <NavLink className="footer-link" to="/insights">Insights & Blog</NavLink>
            <NavLink className="footer-link" to="/case-studies">Case Studies</NavLink>
            <NavLink className="footer-link" to="/careers">Careers</NavLink>
            <NavLink className="footer-link" to="/candidate-portal">Candidate Portal</NavLink>
            <NavLink className="footer-link" to="/contact">Contact Us</NavLink>
            <NavLink className="footer-link" to="/dashboard">Member Login</NavLink>
          </div>
        </div>

        {/* Column 6: Stay Updated */}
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
          <div className="footer-contact-mini">
            {contactDetails.slice(0, 2).map((entry) => (
              <p key={entry.label} className="footer-contact-item">
                <span>{entry.icon}</span> {entry.value}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* ── Certifications Bar ── */}
      <div className="container footer-certs-bar">
        {["ISO 27001", "SOC 2 Type II", "AWS Partner", "Google Cloud", "Microsoft Azure", "CMMI Level 3"].map((cert) => (
          <span key={cert} className="footer-cert-badge">{cert}</span>
        ))}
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
