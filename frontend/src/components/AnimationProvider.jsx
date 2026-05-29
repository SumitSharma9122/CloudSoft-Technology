import { useEffect, useState, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════════════════════════════
   Intersection Observer Hook — shared scroll‑trigger primitive
   ═══════════════════════════════════════════════════════════════════ */
export function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ═══════════════════════════════════════════════════════════════════
   Reveal — scroll‑triggered entrance animation
   directions: up | left | right | scale | fade
   ═══════════════════════════════════════════════════════════════════ */
export function Reveal({ children, className = "", delay = 0, direction = "up", threshold }) {
  const [ref, vis] = useReveal(threshold);
  const cls = direction === "left" ? "rv-left"
    : direction === "right" ? "rv-right"
    : direction === "scale" ? "rv-scale"
    : direction === "fade" ? "rv-fade"
    : "rv-up";
  return (
    <div ref={ref} className={`rv ${cls} ${vis ? "rv-show" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Counter — animated number counter
   ═══════════════════════════════════════════════════════════════════ */
export function Counter({ value, label, icon, prefix = "", suffix = "", duration = 2000 }) {
  const [ref, vis] = useReveal();
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!vis) return;
    const m = value.match(/[\d.]+/);
    if (!m) { setDisplay(value); return; }
    const target = parseFloat(m[0]);
    const pre = value.substring(0, value.indexOf(m[0]));
    const suf = value.substring(value.indexOf(m[0]) + m[0].length);
    const start = performance.now();
    const isFloat = m[0].includes(".");
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const e = 1 - Math.pow(1 - p, 4);
      const v = isFloat ? (e * target).toFixed(1) : Math.floor(e * target);
      setDisplay(`${pre}${v}${suf}`);
      if (p < 1) requestAnimationFrame(tick); else setDisplay(value);
    };
    requestAnimationFrame(tick);
  }, [vis, value, duration]);

  return (
    <div ref={ref} className="anim-counter">
      {icon && <span className="anim-counter-icon">{icon}</span>}
      <strong>{prefix}{display}{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   CounterGrid — row of animated counters
   ═══════════════════════════════════════════════════════════════════ */
export function CounterGrid({ items, className = "" }) {
  return (
    <div className={`counter-grid ${className}`}>
      {items.map((item, i) => (
        <Reveal key={item.label} delay={i * 100}>
          <Counter value={item.value} label={item.label} icon={item.icon} />
        </Reveal>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   GlowCard — card with mouse‑tracking gradient glow
   ═══════════════════════════════════════════════════════════════════ */
export function GlowCard({ children, className = "", color = "rgba(0,206,255,0.15)" }) {
  const cardRef = useRef(null);

  const handleMove = useCallback((e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--glow-x", `${x}px`);
    cardRef.current.style.setProperty("--glow-y", `${y}px`);
  }, []);

  return (
    <div
      ref={cardRef}
      className={`glow-card ${className}`}
      onMouseMove={handleMove}
      style={{ "--glow-color": color }}
    >
      {children}
      <div className="glow-card-effect" />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   StaggerGrid — children animate in with stagger delay
   ═══════════════════════════════════════════════════════════════════ */
export function StaggerGrid({ children, className = "", stagger = 80, direction = "up" }) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <div className={className}>
      {items.map((child, i) => (
        <Reveal key={i} delay={i * stagger} direction={direction}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   AccordionItem — expand/collapse with smooth animation
   ═══════════════════════════════════════════════════════════════════ */
export function AccordionItem({ question, answer, isOpen, onToggle, index }) {
  const contentRef = useRef(null);
  return (
    <div className={`accordion-item ${isOpen ? "accordion-open" : ""}`}>
      <button className="accordion-trigger" onClick={onToggle}>
        <span className="accordion-num">{String(index + 1).padStart(2, "0")}</span>
        <span className="accordion-question">{question}</span>
        <span className="accordion-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isOpen ? "rotate(180deg)" : "", transition: "transform .3s ease" }}>
            <polyline points="6,9 12,15 18,9" />
          </svg>
        </span>
      </button>
      <div className="accordion-body" style={{ maxHeight: isOpen ? `${contentRef.current?.scrollHeight || 500}px` : "0" }}>
        <div ref={contentRef} className="accordion-content">
          {answer}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   FloatingElement — subtle float / bob animation
   ═══════════════════════════════════════════════════════════════════ */
export function FloatingElement({ children, className = "", duration = 6, delay = 0 }) {
  return (
    <div
      className={`floating-el ${className}`}
      style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   ParallaxSection — section with depth scroll effect
   ═══════════════════════════════════════════════════════════════════ */
export function ParallaxSection({ children, className = "", speed = 0.3 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight / 2) * speed;
      el.style.setProperty("--parallax-y", `${offset}px`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return (
    <div ref={ref} className={`parallax-section ${className}`}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   ProgressBar — animated width fill
   ═══════════════════════════════════════════════════════════════════ */
export function ProgressBar({ value, label, color = "var(--accent)" }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} className="anim-progress">
      {label && <div className="anim-progress-header"><span>{label}</span><span>{value}%</span></div>}
      <div className="anim-progress-track">
        <div className="anim-progress-fill" style={{ width: vis ? `${value}%` : "0%", background: color }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   TimelineItem — vertical timeline step
   ═══════════════════════════════════════════════════════════════════ */
export function TimelineItem({ year, title, description, index }) {
  return (
    <Reveal delay={index * 120}>
      <div className="timeline-item">
        <div className="timeline-marker">
          <div className="timeline-dot" />
          <div className="timeline-line" />
        </div>
        <div className="timeline-content">
          <span className="timeline-year">{year}</span>
          <h4>{title}</h4>
          <p>{description}</p>
        </div>
      </div>
    </Reveal>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   TechBadge — technology icon/name display
   ═══════════════════════════════════════════════════════════════════ */
export function TechBadge({ name, icon }) {
  return (
    <div className="tech-badge">
      <span className="tech-badge-icon">{icon}</span>
      <span className="tech-badge-name">{name}</span>
    </div>
  );
}
