const awards = [
  {
    emoji: '🥇',
    title: "Mviyo Technologies Award — Best Graduating Female Student",
    subtitle: 'NUST · 2023',
  },
  {
    emoji: '🏆',
    title: "Chancellor's Award for Best Innovative Project",
    subtitle: "E.D. Mnangagwa Chancellor's Award · NUST · 2023",
  },
  {
    emoji: '🌟',
    title: 'Moonlight Prize — Best Graduating Student',
    subtitle: 'NUST · 2023',
  },
  {
    emoji: '🎖️',
    title: "Vice Chancellor's Prize",
    subtitle: 'NUST · 2023',
  },
  {
    emoji: '🌍',
    title: 'UNESCO–India–Africa Hackathon 2022 — Gold Medal',
    subtitle: 'Drinking Water & Sanitation Theme · UNESCO · 2022',
  },
  {
    emoji: '🤖',
    title: 'Certificate of Recognition — Girls in STEM Mentor',
    subtitle: 'World Robot Olympiad Zimbabwe · July 2023',
  },
  {
    emoji: '🏅',
    title: 'Presidential Students Awards — Certificate of Excellence',
    subtitle: 'Ministry of Higher & Tertiary Education · April 2023',
  },
];

export default function Awards() {
  return (
    <section id="awards" className="section-wrap awards-section">
      <div className="container">
        <div className="section-label reveal">Recognition</div>
        <h2 className="section-title reveal">
          Honours &amp; <span className="g">Awards</span>
        </h2>
        <div className="divider reveal" />
        <div className="awards-grid">
          {awards.map((award) => (
            <div key={award.title} className="award-card reveal">
              <div className="award-emoji">{award.emoji}</div>
              <div className="award-text">
                <h4>{award.title}</h4>
                <p>{award.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
