import React, { useState, useRef } from "react";
import withAnimation from "../hoc/withAnimation";
import styles from "./Contact.module.css";

function Contact() {
  // Controlled form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Form validation errors
  const [errors, setErrors] = useState({});
  // Submission status
  const [submitted, setSubmitted] = useState(false);

  // useRef - reference to the form element
  const formRef = useRef(null);

  // Event Handler - handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  // Validation function
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  // Event Handler - form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      // Reset after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  // Event Handler - reset form using useRef
  const handleReset = () => {
    formRef.current.reset();
    setFormData({ name: "", email: "", subject: "", message: "" });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className={styles.contact}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>Contact Me</h1>
        <p className={styles.subtitle}>
          Have a question or want to work together? Drop me a message! 💬
        </p>

        <div className={styles.contactGrid}>
          {/* Contact Info */}
          <div className={styles.contactInfo}>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>📧</span>
              <h3>Email</h3>
              <p>alex@email.com</p>
            </div>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>📍</span>
              <h3>Location</h3>
              <p>Bangalore, India</p>
            </div>
            <div className={styles.infoCard}>
              <span className={styles.infoIcon}>📱</span>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          {/* Contact Form */}
          <form ref={formRef} className={styles.form} onSubmit={handleSubmit}>
            {/* Conditional Rendering - show success message */}
            {submitted && (
              <div className={styles.successMsg}>
                ✅ Message sent successfully! I'll get back to you soon.
              </div>
            )}

            <div className={styles.formGroup}>
              <label>Name</label>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? styles.inputError : ""}
              />
              {errors.name && (
                <span className={styles.error}>{errors.name}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? styles.inputError : ""}
              />
              {errors.email && (
                <span className={styles.error}>{errors.email}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className={errors.subject ? styles.inputError : ""}
              />
              {errors.subject && (
                <span className={styles.error}>{errors.subject}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label>Message</label>
              <textarea
                name="message"
                placeholder="Your message..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className={errors.message ? styles.inputError : ""}
              ></textarea>
              {errors.message && (
                <span className={styles.error}>{errors.message}</span>
              )}
            </div>

            <div className={styles.formButtons}>
              <button type="submit" className={styles.submitBtn}>
                Send Message 🚀
              </button>
              <button
                type="button"
                className={styles.resetBtn}
                onClick={handleReset}
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default withAnimation(Contact);
