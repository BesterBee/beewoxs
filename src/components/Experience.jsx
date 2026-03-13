const workHistory = [
  {
    role: 'Junior Software Developer',
    date: 'Jan 2024 — Present',
    company: 'Mviyo Technologies',
    highlights: [
      'Developing web and mobile applications using JavaScript frameworks (React / React Native) and Golang',
      'Researching industry standards, data integrity, and security best practices relevant to compliance',
      'Designing branding elements aligned with client objectives',
      'Collaborating with cross-functional teams; utilizing GitHub, Jira, and Confluence for project tracking',
      'Performing cross-platform testing and bug resolution',
    ],
  },
  {
    role: 'Tutoring Assistant',
    date: 'Sep – Dec 2023',
    company: 'National University of Science & Technology',
    highlights: [
      'Tutored System Analysis & Design and Fundamentals of Digital Electronics',
      'Created study guides and practice materials aligned with the curriculum',
      'Mentored students on their final year projects',
    ],
  },
  {
    role: 'IT Intern',
    date: 'Nov 2021 – Aug 2022',
    company: 'CyteERP Systems Pvt Ltd',
    highlights: [
      'Provided technical support and maintained software applications',
      'Administered Microsoft 365, managing permissions and user access (internal controls)',
      'Assisted with equipment procurement and documentation during tender processes',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-wrap">
      <div className="container">
        <div className="section-label reveal">Work History</div>
        <h2 className="section-title reveal">
          <span className="g">Experience</span>
        </h2>
        <div className="divider reveal" />
        <div className="exp-timeline">
          {workHistory.map((item) => (
            <div key={item.role} className="exp-item reveal">
              <div className="exp-header">
                <div className="exp-role">{item.role}</div>
                <div className="exp-date">{item.date}</div>
              </div>
              <div className="exp-company">{item.company}</div>
              <ul className="exp-list">
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
