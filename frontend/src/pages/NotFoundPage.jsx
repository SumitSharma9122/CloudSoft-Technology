import { PageHero } from "../components/Layout";
import { NavLink } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="page-section">
      <div className="container">
        <PageHero
          badge="Page Not Found"
          title="404 — This page doesn't exist."
          description="The page you're looking for may have been moved, renamed, or doesn't exist. Let's get you back on track."
          actions={
            <>
              <NavLink className="button button-solid" to="/">
                Back to Home
              </NavLink>
              <NavLink className="button button-outline" to="/contact">
                Contact Us
              </NavLink>
            </>
          }
        />
      </div>
    </section>
  );
}
