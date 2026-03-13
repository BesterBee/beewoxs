const projects = [
  {
    num: '01',
    tag: 'Blockchain · Research · Completed',
    title: 'Insurance Claims Processing System',
    description:
      'A decentralized insurance claims processing system using blockchain and smart contracts. Automates claim submission, verification, assessment and settlement — reducing fraud, enhancing transparency. Policyholder dashboard for real-time claim tracking.',
    tech: [
      { label: 'React · JavaScript', highlight: true },
      { label: 'Solidity' },
      { label: 'CSS' },
      { label: 'HTML' },
    ],
  },
  {
    num: '02',
    tag: 'Blockchain · TypeScript · Go',
    title: 'Blockchain Voting System',
    description:
      'A decentralized voting platform designed to provide secure, transparent, and verifiable digital elections. Exploring how distributed ledger technology can strengthen democratic governance and public trust in digital systems.',
    tech: [
      { label: 'TypeScript', highlight: true },
      { label: 'Go' },
      { label: 'JavaScript' },
    ],
    status: 'Ongoing',
  },
  {
    num: '03',
    tag: 'Go · React · Full-Stack',
    title: 'Bus Booking & Conference Management System',
    description:
      'A full-featured booking management platform for bus reservations, conference scheduling, event coordination, and seat management. Go powers a robust backend API while React delivers a seamless booking experience.',
    tech: [
      { label: 'Go', highlight: true },
      { label: 'React', highlight: true },
      { label: 'REST API' },
      { label: 'MySQL' },
    ],
    status: 'Ongoing',
  },
  {
    num: '04',
    tag: 'ISACA · Self-Study · Certification',
    title: 'CISA Certification Track',
    description:
      'Self-studying toward the Certified Information Systems Auditor (CISA) certification — covering IT governance, information systems auditing, risk management, IT controls, and security & compliance. Bridging development expertise with IT audit practice.',
    tech: [
      { label: 'IT Governance' },
      { label: 'IS Auditing' },
      { label: 'Risk Mgmt' },
      { label: 'IT Controls' },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-wrap projects-section">
      <div className="container">
        <div className="section-label reveal">Work</div>
        <h2 className="section-title reveal">
          Key <span className="g">Projects</span>
        </h2>
        <div className="divider reveal" />
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.num} className="project-card reveal">
              <div className="project-num">{project.num}</div>
              {project.status ? (
                <div className="status-badge">
                  <div className="status-dot" />
                  {project.status}
                </div>
              ) : null}
              <div className="project-tag">{project.tag}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((tech) => (
                  <span
                    key={tech.label}
                    className={`tech-pill${tech.highlight ? ' h' : ''}`}
                  >
                    {tech.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
