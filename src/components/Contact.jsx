export default function Contact() {
  return (
    <section id="contact" className="section-wrap">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-intro">
            <div className="section-label reveal">Let's Work Together</div>
            <h2 className="section-title reveal">
              Get in <span className="g">Touch</span>
            </h2>
            <div className="divider reveal" />
            <p className="reveal">
              Open to software development projects, IT systems support, website development, and digital business
              solutions — locally and internationally.
            </p>
            <div className="contact-links reveal">
              <a href="mailto:sibandabestern@gmail.com" className="contact-link">
                <span className="cll">Email</span> sibandabestern@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/bester-sibanda-1696b3184"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <span className="cll">LinkedIn</span> bester-sibanda-1696b3184
              </a>
              <a href="tel:+263782112858" className="contact-link">
                <span className="cll">Phone</span> +263 782 112 858
              </a>
              <a href="Bester_Sibanda_CV.pdf" download className="contact-link">
                <span className="cll">CV</span> Download Full CV (PDF)
              </a>
            </div>
          </div>
          <div className="services-card reveal">
            <h3>Available For</h3>
            <div className="service-item">Software development projects</div>
            <div className="service-item">Backend (Go) &amp; API development</div>
            <div className="service-item">Web &amp; mobile application development</div>
            <div className="service-item">IT systems support &amp; administration</div>
            <div className="service-item">Website development &amp; management</div>
            <div className="service-item">Digital presence &amp; social media management</div>
            <div className="service-item">Blockchain / distributed systems consulting</div>
            <div className="service-item">Technology advisory for businesses</div>
          </div>
        </div>
      </div>
    </section>
  );
}
