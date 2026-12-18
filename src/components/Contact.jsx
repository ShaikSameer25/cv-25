import { useState } from "react";
import { CONTACT_INFO, SOCIAL_LINKS } from "../data/portfolioData";
import { ContactInfoIcon, SendIcon, SocialIcon } from "./Icons";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      setStatus({
        type: "error",
        message: "Please fill in all fields before sending.",
      });
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setStatus({
      type: "success",
      message: `Thanks, ${name}! Your message has been received.`,
    });
    setFormData(INITIAL_FORM);
  };

  const statusClassName = status.type
    ? `form-status is-${status.type}`
    : "form-status";

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">
            LET&rsquo;S <span className="accent">CONNECT</span>
          </h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <p className="contact-intro">
              Have a project idea or just want to chat about cloud technologies?
              Feel free to reach out. I&rsquo;m always excited to collaborate
              and build together!
            </p>

            <div className="info-cards">
              {CONTACT_INFO.map((item) => (
                <div key={item.id} className="info-pill">
                  <span className="info-label">
                    <ContactInfoIcon id={item.id} />
                    {item.label}
                  </span>
                  <span className="info-value">: {item.value}</span>
                </div>
              ))}
            </div>

            <div className="social-row">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label={link.label}
                >
                  <SocialIcon id={link.id} />
                </a>
              ))}
            </div>
          </div>

          <form
            id="contact-form"
            className="contact-form reveal"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-row">
              <label htmlFor="contact-name" className="sr-only">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
              />
              <label htmlFor="contact-email" className="sr-only">
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject" className="sr-only">
                Enter Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Enter Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="sr-only">
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                placeholder="Your Message..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-footer">
              <button type="submit" className="btn-submit">
                <span>Send Message</span>
                <SendIcon />
              </button>
              <p
                id="form-status"
                className={statusClassName}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
