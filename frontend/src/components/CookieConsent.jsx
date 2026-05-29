import { useState, useEffect } from "react";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cs_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  function handleAccept() {
    localStorage.setItem("cs_cookie_consent", "accepted");
    setVisible(false);
  }

  function handleReject() {
    localStorage.setItem("cs_cookie_consent", "rejected");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <div className="cookie-banner-inner">
        <div className="cookie-banner-text">
          <strong>🍪 We value your privacy</strong>
          <p>
            We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic.
            By clicking "Accept All", you consent to our use of cookies.{" "}
            <a href="/privacy-policy" style={{ color: "#7dd3fc", textDecoration: "underline" }}>
              Read our Privacy Policy
            </a>
          </p>
        </div>
        <div className="cookie-banner-actions">
          <button className="button button-solid" onClick={handleAccept}>
            Accept All
          </button>
          <button className="button button-outline" onClick={handleReject}>
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
