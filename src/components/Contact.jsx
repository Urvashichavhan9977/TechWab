import "../styles/contact.css";

function Contact() {
  return (
    <section id="contact" className="contact-section">

      <div className="contact-top">
        <h2 className="contact-main-title">
          Get in Touch
        </h2>

        <p className="contact-main-desc">
          We'd love to hear from you! Fill in your details, and our team will connect with you soon.
        </p>
      </div>

      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-info">

          <div className="contact-logo">
            TechAI
          </div>

          <p>
            Let's start a conversation about how{" "}
            <span>TechAI</span> can help your business grow.
          </p>

          <div className="contact-item">
            <div className="icon">✉️</div>

            <div>
              <h4>Email</h4>

              <a href="mailto:info@tecai.in">
                info@tecai.in
              </a>

              <a href="mailto:support@tecai.in">
                support@tecai.in
              </a>

              <a href="mailto:hr@tecai.in">
                hr@tecai.in
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="icon">📞</div>

            <div>
              <h4>Phone</h4>

              <a href="tel:+916202830462">
                +91 6202830462
              </a>

              <a href="tel:+919589043876">
                +91 9589043876
              </a>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="contact-form">

          <div className="form-header">
            <h3 className="contact-box-title">
              Reach out to us
            </h3>
          </div>

          <form>
            <div className="row">
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
            </div>

            <input type="email" placeholder="Email" />

            <textarea placeholder="Message"></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;