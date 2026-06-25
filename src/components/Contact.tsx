export default function Contact() {
  return (
    <section
      id="contact"
      className="section"
    >

      <h2>Let's Work Together</h2>

      <p className="contact-text">
        Open to internships, freelance
        opportunities, collaborations,
        and exciting projects.
      </p>

      <div className="contact-card">

        <h3>Email</h3>

        <a href="mailto:yourmail@gmail.com">
          tanushreebalakumar@gmail.com
        </a>

        <p>
          Usually responds within
          24-48 hours.
        </p>

      </div>

      <form className="contact-form">

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <textarea
          rows={6}
          placeholder="Your Message"
        />

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>
  );
}