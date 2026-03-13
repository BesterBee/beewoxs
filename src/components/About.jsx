export default function About() {
  return (
    <section id="about" className="section-wrap">
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <div className="section-label reveal">About Me</div>
            <h2 className="section-title reveal">
              Building systems
              <br />
              <span className="g">that matter</span>
            </h2>
            <div className="divider reveal" />
            <p className="reveal">
              I am a Computer Science professional and software developer based in Bulawayo, with hands-on
              experience across software development, digital systems administration, and technology solutions
              for businesses.
            </p>
            <p className="reveal">
              My technical focus is on building <strong>scalable backend systems</strong>, web applications, and
              secure digital platforms using modern technologies — primarily <strong>Golang, React,</strong> and
              relational databases.
            </p>
            <p className="reveal">
              My final year project applied blockchain to insurance claims processing, exploring how distributed
              systems improve audit integrity, transparency, and fraud detection. I'm extending this into a{' '}
              <strong>blockchain voting system</strong> and a <strong>bus booking &amp; conference management platform</strong>.
            </p>
            <p className="reveal">
              Alongside development, I am self-studying toward the <strong>CISA certification</strong> through ISACA.
              Outside tech, I help manage several family businesses — giving me grounded insight into real-world
              operational systems.
            </p>
          </div>
          <div className="info-cards">
            <div className="info-card reveal">
              <h4>Education</h4>
              <p>
                <strong style={{ color: 'var(--white)' }}>
                  BSc (Hons) Computer Science — First Class
                </strong>
                <br />
                National University of Science &amp; Technology<br />
                Graduated May 2023
              </p>
            </div>
            <div className="info-card reveal">
              <h4>Professional Membership</h4>
              <p>
                Graduate Member, <strong style={{ color: 'var(--white)' }}>ISACA Harare Chapter</strong>
                <br />
                Pursuing CISA Certification
              </p>
            </div>
            <div className="info-card reveal">
              <h4>Location &amp; Availability</h4>
              <p>
                Based in Bulawayo, Zimbabwe. Available locally and internationally for software development, IT
                systems, and digital solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
