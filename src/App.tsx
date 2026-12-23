import { FormEvent, useEffect, useState } from "react";

const GOOGLE_SHEET_WEBAPP_URL =
  "https://script.google.com/macros/s/AKfycbzHYa4J6zl7Ns-3609Nz8gFWGI9YI1BbnpER4awqa1pGfNau4moREIkiCajWg7I_Pvh/exec";
const RECAPTCHA_SITE_KEY = "6LeuqE4uAAAAAHjeoXPOmz8td5H5Px-vWm2ltv4I";

const navLinks = [
  ["#why", "Why us"],
  ["#learn", "Curriculum"],
  ["#join", "Who can join"],
  ["#mentor", "Mentor"],
  ["#contact", "Contact"],
] as const;

const curriculum = [
  "Quality Assurance & Quality Control (QA/QC)",
  "Project Management Fundamentals",
  "Construction Methodology",
  "Site Execution & Supervision Techniques",
  "Construction Safety Management Systems",
  "Metro Rail & Infrastructure Projects",
  "Contract & Compliance Management",
  "Construction Estimation and Quantity Surveying",
  "Project Planning, Progress Monitoring and Reporting",
  "Construction Documentation & Reporting",
  "Inspection, Testing & Audit Procedures",
  {
    title: "Specialized Project Exposure",
    children: [
      "Multistorey Buildings",
      "Road & Highway Projects",
      "Pre-Engineered Buildings (PEB)",
    ],
  },
];

const Arrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 10h11M11 6l4 4-4 4" />
  </svg>
);

function SectionHeading({
  label,
  title,
  lead,
}: {
  label: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow dark">{label}</p>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

function NumberedList({
  items,
}: {
  items: (string | { title: string; children: string[] })[];
}) {
  return (
    <ol className="numbered-list">
      {items.map((item) => {
        const title = typeof item === "string" ? item : item.title;
        return (
          <li key={title}>
            <span>{title}</span>
            {typeof item !== "string" && (
              <ul>
                {item.children.map((child) => (
                  <li key={child}>{child}</li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function sanitizeSheetCell(value: string): string {
  const trimmed = value.trimStart();
  return /^[=+\-@]/.test(trimmed) ? `'${value}` : value;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [formMessage, setFormMessage] = useState("");

  async function handleQuerySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setFormStatus("submitting");
    setFormMessage("");

    const grecaptcha = (
      window as Window & {
        grecaptcha?: {
          ready: (cb: () => void) => void;
          execute: (
            siteKey: string,
            options: { action: string }
          ) => Promise<string>;
        };
      }
    ).grecaptcha;

    if (!grecaptcha) {
      setFormStatus("error");
      setFormMessage("reCAPTCHA is still loading. Please try again.");
      return;
    }

    const data = new FormData(form);
    const payload = new URLSearchParams();
    data.forEach((value, key) => {
      payload.append(key, sanitizeSheetCell(String(value)));
    });
    payload.set("timestamp", new Date().toISOString());

    try {
      const recaptchaToken = await new Promise<string>((resolve, reject) => {
        grecaptcha.ready(() => {
          grecaptcha
            .execute(RECAPTCHA_SITE_KEY, { action: "submit" })
            .then(resolve, reject);
        });
      });
      payload.set("g-recaptcha-response", recaptchaToken);

      await fetch(GOOGLE_SHEET_WEBAPP_URL, {
        method: "POST",
        mode: "no-cors",
        body: payload,
      });
      form.reset();
      setFormStatus("success");
      setFormMessage("Thank you! Your query has been submitted.");
    } catch {
      setFormStatus("error");
      setFormMessage(
        "Unable to submit right now. Please try again or reach out via WhatsApp."
      );
    }
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="CiviCraft Edge home">
          <span>
            CiviCraft <b>Edge</b>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          {navLinks.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="header-cta"
            href="#learn"
            aria-label="Explore program"
          >
            <span>Explore program</span> <Arrow />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {navLinks.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="mobile-nav-cta"
            href="#learn"
            onClick={() => setMenuOpen(false)}
          >
            Explore program <Arrow />
          </a>
        </nav>
      )}

      <main id="top">
        <section className="hero">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow">Civil Engineering Finishing School</p>
            <h1>
              From Classroom Learning to <em>Industry-Ready Professionals</em>
            </h1>
            <p className="hero-copy">
              Civil engineering graduates often have a strong academic
              foundation but lack the practical experience and industry exposure
              needed to succeed in the construction sector. CiviCraft Edge
              bridges this gap through hands-on training, real-world project
              insights, and guidance from experienced industry professionals.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#learn">
                See what you’ll learn <Arrow />
              </a>
              <a className="button secondary" href="#mentor">
                Meet your mentor
              </a>
            </div>
          </div>
        </section>

        <section id="why" className="section why-section">
          <div className="container">
            <div className="intro-grid">
              <SectionHeading
                label="Why CiviCraft Edge"
                title="Turning Potential into Professional Excellence."
              />
              <p className="lead large">
                Combining engineering knowledge with practical industry
                experience, CiviCraft Edge prepares aspiring civil engineers to
                meet real-world challenges and grow into confident,
                industry-ready professionals.
              </p>
            </div>
            <div className="feature-grid">
              {[
                [
                  "01",
                  "Learn from industry experience",
                  "Gain practical knowledge, real-world insights, and proven industry practices from Muhammad Thahir, PMP, a seasoned construction professional with over 30 years of experience delivering complex construction and infrastructure projects across India, UAE, and Qatar.",
                ],
                [
                  "02",
                  "Learn from real-world projects",
                  "Explore practical case studies from landmark projects including Metro Rail systems, Railway infrastructure, Seven-Star Hospitals, Multistorey Buildings, Roads & Bridges, Pre-Engineered Buildings (PEB), and international infrastructure developments. Understand the complete project lifecycle from planning and execution to monitoring, control, and successful delivery.",
                ],
                [
                  "03",
                  "Industry readiness",
                  "Build the skills employers value most, with expert mentoring, modern construction practices, international standards, professional development and career guidance.",
                ],
              ].map(([number, title, copy]) => (
                <article className="feature-card" key={number}>
                  <span className="feature-number">{number}</span>
                  <div className="line-icon" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="learn" className="section navy-section">
          <div className="blueprint-lines" aria-hidden="true" />
          <div className="container two-column">
            <div className="sticky-copy">
              <p className="eyebrow">Curriculum</p>
              <h2>Practical skills beyond the classroom.</h2>
              <p className="lead">
                Hands-on training in the real-world skills expected by site
                teams and employers from day one.
              </p>
              <div className="curriculum-note">
                <span>Learn the skills.</span>
                <span>Understand the process.</span>
                <span>Build the confidence to lead.</span>
              </div>
            </div>
            <NumberedList items={curriculum} />
          </div>
        </section>

        <section className="section skills-section">
          <div className="container split-content">
            <SectionHeading
              label="Career readiness"
              title="The professional skills that make a difference."
              lead="Beyond technical knowledge, build the professional capabilities and workplace skills needed to succeed and progress in the construction industry."
            />
            <div className="skill-stack">
              {[
                "Technical Competence",
                "Professional Communication",
                "Problem-Solving Skills",
                "Leadership & Teamwork",
                "Industry Best Practices",
              ].map((skill, index) => (
                <div key={skill}>
                  <span>0{index + 1}</span>
                  <p>{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="join" className="section join-section">
          <div className="container split-content join-layout">
            <SectionHeading
              label="Who can join"
              title="A pathway for aspiring and transitioning construction professionals."
              lead="This program is designed for individuals with a civil engineering background who aspire to develop practical skills, gain industry exposure, and pursue successful careers in the construction and infrastructure sectors."
            />
            <div className="join-audience">
              <h3 className="join-subtitle">This program is ideal for:</h3>
              <div className="pill-grid">
                {[
                  "Diploma/B.Tech/M.Tech Civil Engineering Students",
                  "Civil Engineering Graduates",
                  "Professionals from non-construction sectors seeking a career transition",
                  "Retired engineers looking to enter or re-enter the construction industry",
                  "Technical professionals interested in infrastructure and project management",
                  "Individuals seeking practical exposure to construction project execution and quality management",
                ].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section formula-section">
          <div className="container">
            <p className="eyebrow dark">What makes us different</p>
            <div className="formula">
              <span>Academic Knowledge</span>
              <i>+</i>
              <span>Practical Experience</span>
              <i>=</i>
              <strong>Career Success</strong>
            </div>
            <div className="benefit-grid">
              {[
                "Expert mentoring",
                "Practical industry exposure",
                "Modern construction practices",
                "International standards",
                "Professional development",
                "Career guidance",
              ].map((benefit, index) => (
                <div key={benefit}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{benefit}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section opportunities-section">
          <div className="container split-content">
            <SectionHeading
              label="Industry interaction"
              title="Career Opportunities."
              lead="Outstanding participants may have opportunities to:"
            />
            <div>
              <NumberedList
                items={[
                  "Interact with industry experts",
                  "Network with construction professionals",
                  "Participate in recruitment drives",
                  "Attend interviews with reputed national and multinational companies",
                ]}
              />
              <p className="footnote">
                Career opportunities are subject to individual competencies,
                performance, and the specific requirements of prospective
                employers.
              </p>
            </div>
          </div>
        </section>

        <section id="mentor" className="section mentor-section">
          <div className="container">
            <p className="eyebrow">Founder and mentor</p>
            <div className="mentor-layout">
              <div className="mentor-intro">
                <img
                  className="mentor-photo"
                  src="/mentor-thahir.jpg"
                  alt="Muhammad Thahir, Founder and Mentor at CiviCraft Edge"
                />
                <h2>Muhammad Thahir</h2>
                <p className="credentials">
                  <b>PMP, PRINCE2 Agile, C.Eng, PE, Lead Auditor</b> <br />
                  (ISO 9001:2015 and ISO 45001:2018)
                </p>
                <p>
                  Leveraging over 30 years of extensive international
                  construction experience across India, the UAE, and Qatar,
                  spanning multi-storey buildings, prestigious seven-star
                  hospital projects, and major infrastructure developments,
                  including metro rail systems, railways, roads, and bridges.
                </p>
              </div>
              <div className="roles">
                {[
                  [
                    "Chief Quality Assurance Expert",
                    "Mumbai Metro (Hill International)",
                  ],
                  ["Director Quality Assurance", "Surat Metro (AECOM)"],
                  ["Additional General Manager", "Kochi Metro Rail Ltd."],
                  ["Deputy General Manager", "Gujarat Metro Rail Corporation"],
                  ["Senior Construction Engineer", "Dubai Metro"],
                  ["Section Manager", "Sidra Project, Qatar"],
                ].map(([role, company]) => (
                  <div key={role}>
                    <span>{company}</span>
                    <h3>{role}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-top">
          <form
            className="query-form"
            name="queryForm"
            method="POST"
            id="google-sheet-form"
            onSubmit={handleQuerySubmit}
          >
            <p className="eyebrow">Send us a query</p>
            <label>
              Name
              <input autoComplete="name" name="Name" required />
            </label>
            <label>
              Phone number
              <input autoComplete="tel" name="Phone" type="tel" required />
            </label>
            <label>
              Email
              <input autoComplete="email" name="Mail" type="email" required />
            </label>
            <label>
              Query
              <textarea name="Query" rows={4} required />
            </label>
            {formMessage && (
              <p
                className={`form-status ${formStatus}`}
                role="status"
                aria-live="polite"
              >
                {formMessage}
              </p>
            )}
            <button
              className="button primary"
              type="submit"
              id="submit-btn"
              disabled={formStatus === "submitting"}
            >
              {formStatus === "submitting" ? "Submitting..." : "Submit"}{" "}
              <Arrow />
            </button>
            <p className="recaptcha-note">
              This site is protected by reCAPTCHA and the Google{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacy Policy
              </a>{" "}
              and{" "}
              <a
                href="https://policies.google.com/terms"
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms of Service
              </a>{" "}
              apply.
            </p>
          </form>
          <div className="contact-card">
            <p className="eyebrow">Contact us</p>
            <a href="mailto:civicraftedge@gmail.com">
              <svg viewBox="0 0 24 24" aria-label="Email" role="img">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              civicraftedge@gmail.com
            </a>
            <a href="tel:+917021989147">
              <svg viewBox="0 0 24 24" aria-label="Phone" role="img">
                <path d="M7 3h3l2 5-2 2a15 15 0 0 0 4 4l2-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 5 5a2 2 0 0 1 2-2Z" />
              </svg>
              +91 7021989147
            </a>
            <a
              href="https://maps.app.goo.gl/5vfHqaHgEq8KAHu36"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-label="Location" role="img">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Trivandrum, Kerala
            </a>
            <a
              className="whatsapp-button"
              href="https://wa.me/917021989147?text=I%20have%20a%20query%20for%20civicraftedge"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.6Z" />
                <path d="M8.5 8.2c.2-.5.4-.5.7-.5h.3c.2 0 .4.1.5.4l.7 1.5c.1.2.1.4-.1.6l-.6.7a6.1 6.1 0 0 0 2.9 2.9l.7-.7c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5v.3c0 .4-.1.6-.5.8-.4.3-1 .4-1.6.2-2.7-.8-5.2-3.3-6-6-.2-.6-.1-1.2.5-1.3Z" />
              </svg>
              Contact on WhatsApp <Arrow />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="brand footer-brand" href="#top">
            <span>
              CiviCraft <b>Edge</b>
            </span>
          </a>
          <p>© 2026 CiviCraft Edge</p>
        </div>
      </footer>
    </div>
  );
}
