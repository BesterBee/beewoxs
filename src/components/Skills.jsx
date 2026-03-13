const skillCategories = [
  {
    icon: '⚙️',
    title: 'Software Development',
    items: [
      'Golang — backend & APIs',
      'React / React Native',
      'TypeScript & JavaScript',
      'REST API design',
      'MySQL / MariaDB',
      'System architecture',
    ],
  },
  {
    icon: '⛓️',
    title: 'Blockchain & Web3',
    items: [
      'Solidity smart contracts',
      'Decentralized systems',
      'Blockchain-based voting',
      'Insurance on-chain',
      'Distributed trust systems',
    ],
  },
  {
    icon: '🔐',
    title: 'IT Systems & Governance',
    items: [
      'Microsoft 365 Admin',
      'System analysis & design',
      'IT risk awareness',
      'ISACA / CISA frameworks',
      'GitHub / Jira / Confluence',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-wrap skills-section">
      <div className="container">
        <div className="section-label reveal">Expertise</div>
        <h2 className="section-title reveal">
          Technical <span className="g">Skills</span>
        </h2>
        <div className="divider reveal" />
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div key={category.title} className="skill-card reveal">
              <div className="skill-icon">{category.icon}</div>
              <h3>{category.title}</h3>
              {category.items.map((item) => (
                <div key={item} className="skill-item">
                  <div className="skill-dot" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
