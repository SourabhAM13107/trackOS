
import { Link, useLocation } from "react-router-dom";
import "./brand-footer.css";

const PAGE_FOOTERS = {
  "/dashboard": {
    eyebrow: "YOUR PLACEMENT JOURNEY",
    title: "Your next opportunity starts with staying prepared.",
    description:
      "Keep track of your progress, discover new opportunities and make every placement milestone count.",
    action: "Explore opportunities",
    path: "/drives",
  },

  "/drives": {
    eyebrow: "DISCOVER WHAT'S NEXT",
    title: "Find the opportunity that moves you forward.",
    description:
      "Explore placement drives, discover exciting roles and find opportunities that match your academic profile.",
    action: "View your applications",
    path: "/my-applications",
  },

  "/my-applications": {
    eyebrow: "YOUR APPLICATION JOURNEY",
    title: "Every application brings you one step closer.",
    description:
      "Stay organised, monitor your recruitment progress and keep track of every opportunity you've applied for.",
    action: "Discover more drives",
    path: "/drives",
  },

  "/deadlines": {
    eyebrow: "MAKE EVERY DAY COUNT",
    title: "Stay ahead. Never miss an opportunity.",
    description:
      "Keep an eye on important placement dates and stay prepared for the next step in your recruitment journey.",
    action: "Explore opportunities",
    path: "/drives",
  },

  "/account": {
    eyebrow: "YOUR ACCOUNT",
    title: "Your profile. Your information. Your control.",
    description:
      "Keep your academic details and account preferences updated to make the most of ApplyTrack.",
    action: "Back to dashboard",
    path: "/dashboard",
  },

  "/about": {
    eyebrow: "ABOUT APPLYTRACK",
    title: "A better organised placement experience.",
    description:
      "Built to bring opportunities, applications and placement progress together for the NIT Warangal community.",
    action: "Explore the platform",
    path: "/dashboard",
  },

  "/admin": {
    eyebrow: "PLACEMENT MANAGEMENT",
    title: "Better visibility. Smarter placement decisions.",
    description:
      "Manage recruitment activities, monitor placement progress and keep campus opportunities organised.",
    action: "Post a new drive",
    path: "/post-drive",
  },

  "/admin/students": {
    eyebrow: "STUDENT MANAGEMENT",
    title: "Supporting the next generation of professionals.",
    description:
      "Manage student records and maintain a clear view of the academic community.",
    action: "Review applications",
    path: "/admin/applications",
  },

  "/admin/applications": {
    eyebrow: "APPLICATION MANAGEMENT",
    title: "Every application deserves attention.",
    description:
      "Keep recruitment activity organised and follow student applications throughout the placement process.",
    action: "View placement analytics",
    path: "/admin/analytics",
  },

  "/admin/analytics": {
    eyebrow: "PLACEMENT INSIGHTS",
    title: "Turn recruitment data into meaningful insights.",
    description:
      "Understand placement trends, monitor outcomes and use data to make informed decisions.",
    action: "Return to overview",
    path: "/admin",
  },

  "/post-drive": {
    eyebrow: "CREATE OPPORTUNITIES",
    title: "Bring the next opportunity to campus.",
    description:
      "Publish placement drives and connect eligible students with exciting career opportunities.",
    action: "Manage placement drives",
    path: "/admin",
  },
};

function BrandFooter() {
  const location = useLocation();

  const pageInfo =
    PAGE_FOOTERS[location.pathname] || {
      eyebrow: "THE APPLYTRACK EXPERIENCE",
      title: "Your career journey, organised.",
      description:
        "Discover opportunities, manage applications and stay ahead of every placement milestone.",
      action: "Explore ApplyTrack",
      path: "/dashboard",
    };

  return (
    <footer className="brand-footer">

      {/* PAGE-SPECIFIC CONTEXTUAL SECTION */}
      <section className="brand-footer-context">
        <div className="brand-footer-context-copy">
          <span className="brand-footer-context-eyebrow">
            {pageInfo.eyebrow}
          </span>

          <h2>{pageInfo.title}</h2>

          <p>{pageInfo.description}</p>
        </div>

        <Link
          to={pageInfo.path}
          className="brand-footer-context-action"
        >
          {pageInfo.action}
          <span aria-hidden="true">↗</span>
        </Link>
      </section>

      {/* MAIN BRAND FOOTER */}
      <div className="brand-footer-main">

        {/* Brand introduction */}
        <div className="brand-footer-about">
          <div className="brand-footer-logo">
            <span>Apply</span>
            <span>Track</span>
            <span className="brand-footer-dot">.</span>
          </div>

          <h2>Your career journey, organised.</h2>

          <p>
            Discover opportunities, manage applications, and stay ahead
            of every placement milestone — all in one workspace.
          </p>
        </div>

        {/* Platform links */}
        <div className="brand-footer-links">
          <h3>Explore ApplyTrack</h3>

          <Link to="/about">About the platform</Link>
          <Link to="/dashboard">Student workspace</Link>
          <Link to="/drives">Explore opportunities</Link>
        </div>

        {/* Social media */}
        <div className="brand-footer-social">
          <h3>Connect with us</h3>

          <div className="brand-social-icons">

            {/* Instagram */}
            <a
              href="#"
              aria-label="Instagram"
              title="Instagram coming soon"
              className="brand-social-placeholder"
            >
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="#"
              aria-label="LinkedIn"
              title="LinkedIn coming soon"
              className="brand-social-placeholder"
            >
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="currentColor"
              >
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.38V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.37 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.15 20.45H3.59V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/SourabhAM13107/applytrack"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="View ApplyTrack on GitHub"
            >
              <svg
                viewBox="0 0 24 24"
                width="21"
                height="21"
                fill="currentColor"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.5 0-1.21.43-2.2 1.15-2.98-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.98 0 4.27-2.61 5.21-5.1 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.76.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            </a>

          </div>

          <p>Built for the NIT Warangal community.</p>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="brand-footer-bottom">
        <span>
          © {new Date().getFullYear()} ApplyTrack
        </span>

        <span>
          Discover. Apply. Track. Achieve.
        </span>
      </div>
    </footer>
  );
}

export default BrandFooter;
