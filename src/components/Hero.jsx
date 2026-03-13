export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" />
      <div className="hero-glow2" />
      <div className="hero-inner">
        <div>
          <div className="hero-eyebrow reveal">Bulawayo, Zimbabwe · Software Developer</div>
          <h1 className="hero-name reveal" style={{ transitionDelay: '0.1s' }}>
            <span className="g">Bester</span>
            <br />
            <span className="honey-txt">Nokuthaba</span>
            <br />
            <span className="g">Sibanda</span>
          </h1>
          <p className="hero-sub reveal" style={{ transitionDelay: '0.2s' }}>
            Building scalable systems, secure digital platforms, and exploring how blockchain transforms
            governance and finance. 1st Class CS graduate · ISACA member · CISA candidate.
          </p>
          <div className="hero-cta reveal" style={{ transitionDelay: '0.3s' }}>
            <a href="#contact" className="btn btn-primary">
              Get in Touch
            </a>
            <a href="Bester_Sibanda_CV.pdf" download className="btn btn-outline">
              Download CV
            </a>
          </div>
        </div>
        <div className="hero-card reveal" style={{ transitionDelay: '0.35s' }}>
          <div className="hero-card-tag">Beewoxs · Profile</div>
          <div className="stat-row">
            <div>
              <div className="stat-num">1st</div>
              <div className="stat-label">Class Honours, BSc CS — NUST 2023</div>
            </div>
            <div>
              <div className="stat-num">2+</div>
              <div className="stat-label">Years professional development</div>
            </div>
            <div>
              <div className="stat-num">4+</div>
              <div className="stat-label">Clients across ZW &amp; SA</div>
            </div>
            <div>
              <div className="stat-num">3</div>
              <div className="stat-label">Active blockchain projects</div>
            </div>
          </div>
          <div className="bee-badges">
            <span className="bee-badge active">CISA In Progress</span>
            <span className="bee-badge active">ISACA Member</span>
            <span className="bee-badge">Golang</span>
            <span className="bee-badge">React</span>
            <span className="bee-badge">TypeScript</span>
            <span className="bee-badge">Solidity</span>
            <span className="bee-badge">MySQL</span>
          </div>
        </div>
      </div>
    </section>
  );
}
