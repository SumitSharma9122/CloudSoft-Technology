import { useState } from "react";
import { Link } from "react-router-dom";
import { contactDetails, contactFaqs, apiBaseUrl } from "../content/siteContent";
import { CTASection, PageHero, SectionHeading } from "../components/Layout";
import { Reveal, GlowCard, AccordionItem } from "../components/AnimationProvider";

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", message: "" });
  const [status, setStatus] = useState("");
  const [openFaq, setOpenFaq] = useState(-1);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${apiBaseUrl}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", company: "", service: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        badge="Contact Us"
        title="Let's start a conversation about your next big initiative."
        description="Whether you need AI intelligence, cloud infrastructure, a premium web presence, or a mobile app — our team is ready to architect the right solution for your business."
      />

      {/* ── Contact Methods ── */}
      <section className="content-section">
        <div className="container">
          <div className="card-grid four-up">
            {contactDetails.map((item, i) => (
              <Reveal key={item.label} delay={i * 80}>
                <GlowCard className="glass-card contact-info-card">
                  <div className="contact-info-icon">{item.icon}</div>
                  <h4>{item.label}</h4>
                  <p>{item.value}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Form ── */}
      <section className="content-section premium-section">
        <div className="container split-section">
          <Reveal>
            <div>
              <SectionHeading label="✦ Get In Touch" title="Tell us about your project — we'll respond within 24 hours." />
              <p style={{ color: "var(--muted)", marginTop: 14, lineHeight: 1.7, maxWidth: 400 }}>
                Share your goals, timeline, and any technical requirements. The more context you provide, the faster we can prepare a relevant proposal.
              </p>
              <div className="trust-signals">
                <div className="trust-signal">
                  <span className="trust-signal-icon">⚡</span>
                  <span>&lt; 24 hour response time</span>
                </div>
                <div className="trust-signal">
                  <span className="trust-signal-icon">🎯</span>
                  <span>Free 30-minute strategy consultation</span>
                </div>
                <div className="trust-signal">
                  <span className="trust-signal-icon">✓</span>
                  <span>No obligation — just honest advice</span>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <form className="contact-premium-form" onSubmit={handleSubmit}>
              <div className="contact-form-grid">
                <div className="contact-field">
                  <label>Full Name</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                </div>
                <div className="contact-field">
                  <label>Email Address</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.com" required />
                </div>
              </div>
              <div className="contact-form-grid">
                <div className="contact-field">
                  <label>Company</label>
                  <input name="company" value={form.company} onChange={handleChange} placeholder="Company name" />
                </div>
                <div className="contact-field">
                  <label>Service Needed</label>
                  <select name="service" value={form.service} onChange={handleChange} style={{ borderRadius: 14, padding: "12px 16px", border: "1px solid rgba(146,195,255,.12)", background: "rgba(77,134,255,.04)", color: "var(--text)", fontSize: ".88rem", fontFamily: "inherit", cursor: "pointer", outline: "none" }}>
                    <option value="">Select a service</option>
                    <option value="AI & ML">AI & Machine Learning</option>
                    <option value="Cloud">Cloud Architecture</option>
                    <option value="Web">Web Development</option>
                    <option value="Mobile">Mobile App Development</option>
                    <option value="Other">Other / Multiple</option>
                  </select>
                </div>
              </div>
              <div className="contact-field">
                <label>Project Details</label>
                <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your project goals, timeline, and any technical requirements..." rows={5} required />
              </div>
              <button type="submit" className="button button-solid contact-submit-btn" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send Inquiry →"}
              </button>
              {status === "success" && <p className="form-status" style={{ color: "#6AF7E1" }}>✓ Message sent! We'll get back to you within 24 hours.</p>}
              {status === "error" && <p className="form-status" style={{ color: "#FF6B9D" }}>Something went wrong. Please try again or email us directly.</p>}
            </form>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="content-section alternate-surface premium-section">
        <div className="container split-section">
          <Reveal>
            <div>
              <SectionHeading label="✦ FAQ" title="Answers to common questions." />
              <p style={{ color: "var(--muted)", marginTop: 12, lineHeight: 1.7, maxWidth: 380 }}>
                Still have questions? Email us at <a href="mailto:info@cloudsofttechnology.in" style={{ color: "var(--accent)" }}>info@cloudsofttechnology.in</a>
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div>
              {contactFaqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  question={faq.q}
                  answer={faq.a}
                  index={i}
                  isOpen={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Office Info ── */}
      <section className="content-section premium-section">
        <div className="container">
          <Reveal>
            <SectionHeading label="✦ Visit & Connect" title="Prefer a face-to-face conversation? We're here." />
          </Reveal>
          <div className="card-grid three-up">
            {[
              { icon: "🕐", title: "Business Hours", text: "Monday – Friday, 9 AM – 6 PM IST" },
              { icon: "⚡", title: "Response Time", text: "< 24 hours guaranteed response" },
              { icon: "🎯", title: "Free Consultation", text: "30-minute strategy call, no obligation" },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <GlowCard className="glass-card value-card">
                  <div className="value-card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quick Call CTA ── */}
      <section className="cta-section">
        <div className="container">
          <Reveal>
            <div className="cta-card" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <p className="section-badge">Prefer a quick call?</p>
              <h2>Schedule a 15-minute intro call with our team.</h2>
              <p style={{ color: "var(--muted)", maxWidth: 500, margin: "0 auto 20px" }}>No sales pitch — just an honest conversation about your goals and how we might be able to help.</p>
              <Link className="button button-solid" to="/contact">📞 Schedule a Call</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
