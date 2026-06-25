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

      <form className="contact-form" action="https://formspree.io/f/xwvdloev"
  method="POST">

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
        />

        <textarea
          rows={6}
          name="message"
          placeholder="Your Message"
            required
        />

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>
  );
}