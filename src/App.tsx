const curriculum = [
  "Quality Assurance and Quality Control (QA/QC)",
  "Project Management Fundamentals",
  "Construction Methodology",
  "Site Execution Techniques",
  "Safety Management Systems",
  "Metro Rail and Infrastructure Projects",
  "Contract and Compliance Management",
  "Industry Documentation Practices",
  "Inspection and Audit Procedures",
  "Multistorey buildings, Roads, PEB structures",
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

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="numbered-list">
      {items.map((item) => (
        <li key={item}>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export default function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Civi Craft Edge home">
          <span>
            CIVI CRAFT <b>EDGE</b>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#why">Why us</a>
          <a href="#learn">Curriculum</a>
          <a href="#join">Who can join</a>
          <a href="#mentor">Mentor</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#learn">
          Explore program <Arrow />
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow">Civil engineering finishing school</p>
            <h1>
              From classroom learning to <em>construction leadership.</em>
            </h1>
            <p className="hero-copy">
              Civil engineering graduates often possess theoretical knowledge
              but lack the practical industry exposure required by employers.
              Civi Craft Edge bridges that gap with hands-on training,
              real-world project insights and mentorship from an industry
              veterans.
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
                label="Why Civi Craft Edge"
                title="Ready to stand out in the construction industry?"
              />
              <p className="lead large">
                Academic knowledge plus practical experience equals career
                success. Our structured learning framework turns participants
                into industry-ready professionals.
              </p>
            </div>
            <div className="feature-grid">
              {[
                [
                  "01",
                  "Learn from industry leaders",
                  "Training and mentoring by Muhammad Thahir, PMP, a construction and infrastructure expert with over 30 years of international experience in India, the UAE and Qatar.",
                ],
                [
                  "02",
                  "Real-world construction knowledge",
                  "See how major projects are planned, executed, monitored and delivered, through actual case studies from metro rail, hospital and international infrastructure projects.",
                ],
                [
                  "03",
                  "Career readiness",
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
              <h2>Practical skills rarely taught in academic institutions.</h2>
              <p className="lead">
                Hands-on topics that site teams and employers expect from day
                one.
              </p>
              <div className="curriculum-note">
                <span>Industry focused</span>
                <span>Practice led</span>
              </div>
            </div>
            <NumberedList items={curriculum} />
          </div>
        </section>

        <section className="section skills-section">
          <div className="container split-content">
            <SectionHeading
              label="Career readiness"
              title="Skills employers value most."
              lead="Alongside technical learning, you will develop the professional strengths that carry a career forward."
            />
            <div className="skill-stack">
              {[
                "Technical competence",
                "Professional communication",
                "Problem solving",
                "Leadership skills",
                "Industry best practices",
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
          <div className="container">
            <SectionHeading
              label="Who can join"
              title="Built for people starting or restarting in construction."
              lead="If you have a civil engineering background and want practical exposure, this program is for you."
            />
            <div className="pill-grid">
              {[
                "Civil engineering students",
                "Pre-final year B.Tech",
                "Final year B.Tech",
                "M.Tech students",
                "Civil engineering graduates",
                "Fresh graduates seeking practical exposure",
                "Job seekers preparing for industry careers",
                "Returning professionals",
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <p className="footnote">
              <b>Returning professionals</b> are civil engineering graduates
              working in other sectors who wish to re-enter the construction
              industry.
            </p>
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
              title="Career opportunities."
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
                Opportunities are not guaranteed and depend on performance and
                employer requirements.
              </p>
            </div>
          </div>
        </section>

        <section id="mentor" className="section mentor-section">
          <div className="container">
            <p className="eyebrow">Founder and mentor</p>
            <div className="mentor-layout">
              <div className="mentor-intro">
                <p className="mentor-monogram">MT</p>
                <h2>Muhammad Thahir</h2>
                <p className="credentials">
                  <b>PMP, PRINCE2 Agile, C.Eng, PE, Lead Auditor</b> (ISO
                  9001:2015 and ISO 45001:2018)
                </p>
                <p>
                  Over 30 years in construction of multistorey buildings, Seven
                  star hospitals and infrastructure across India, the UAE and
                  Qatar, including major metro rail programs.
                </p>
              </div>
              <div className="roles">
                {[
                  [
                    "Chief Quality Assurance Expert",
                    "Mumbai Metro (Hill International)",
                  ],
                  ["Director Quality Assurance", "AECOM"],
                  ["Additional General Manager", "Kochi Metro Rail Ltd."],
                  ["Deputy General Manager", "Gujarat Metro Rail Corporation"],
                  ["Senior Construction Manager", "Dubai Metro"],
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
          <div>
            <p className="eyebrow">Build the edge that industry expects</p>
            <h2>From classroom learning to construction leadership.</h2>
          </div>
          <div className="contact-card">
            <p className="contact-label">Contact us</p>
            <a href="mailto:civicraftedge@gmail.com">
              <span>Email</span>
              civicraftedge@gmail.com
            </a>
            <a href="tel:+917021989147">
              <span>Phone</span>
              +91 7021989147
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="brand footer-brand" href="#top">
            <span>
              CIVI CRAFT <b>EDGE</b>
            </span>
          </a>
          <p>© 2026 Civi Craft Edge</p>
        </div>
      </footer>
    </div>
  );
}
