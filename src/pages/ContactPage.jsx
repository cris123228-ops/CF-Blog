import { useState } from "react";

function ContactPage() {
  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      message: "",
    });

  const [success, setSuccess] =
    useState("");

  function handleChange(event) {
    const { name, value } =
      event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    setSuccess("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    setSuccess(
      `Thank you, ${formData.name}! Your message has been received.`
    );

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <main className="contact-page">
      <section className="contact-introduction">
        <p className="section-label">
          CONTACT
        </p>

        <h1>Let&apos;s connect.</h1>

        <p>
          This practice form demonstrates
          React form state. It does not send
          data to a backend.
        </p>
      </section>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >
        <h2>Send a Message</h2>

        {success && (
          <p className="success-message">
            {success}
          </p>
        )}

        <div className="form-group">
          <label htmlFor="contact-name">
            Name
          </label>

          <input
            id="contact-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact-email">
            Email
          </label>

          <input
            id="contact-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact-message">
            Message
          </label>

          <textarea
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Enter your message"
            rows="7"
            required
          />
        </div>

        <button
          className="primary-button"
          type="submit"
        >
          Send Message
        </button>
      </form>
    </main>
  );
}

export default ContactPage;