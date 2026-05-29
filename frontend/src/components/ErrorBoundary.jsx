import { Component } from "react";
import { NavLink } from "react-router-dom";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "60vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px 24px",
            textAlign: "center",
          }}
        >
          <p
            className="section-badge"
            style={{ marginBottom: 16 }}
          >
            Something went wrong
          </p>
          <h1 style={{ fontSize: "2rem", marginBottom: 12 }}>
            An unexpected error occurred.
          </h1>
          <p
            style={{
              color: "var(--muted)",
              maxWidth: 520,
              marginBottom: 28,
            }}
          >
            We're sorry for the inconvenience. Please try refreshing the page or navigate back to the home page.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              className="button button-solid"
              onClick={() => window.location.reload()}
            >
              Refresh Page
            </button>
            <NavLink className="button button-outline" to="/">
              Back to Home
            </NavLink>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
