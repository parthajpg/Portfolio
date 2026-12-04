import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiSend, FiMapPin, FiMail, FiPhone, FiGithub, FiLinkedin, FiCode } from 'react-icons/fi';
import toast from 'react-hot-toast';
import styles from './ContactSection.module.css';

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please fill in your name, email, and message.');
      return;
    }
    setSending(true);
    const subject = encodeURIComponent(form.subject || `Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:parthasarathye2256@gmail.com?subject=${subject}&body=${body}`;
    await new Promise((r) => setTimeout(r, 400));
    toast.success('Opening your email client to send the message.');
    setForm({ name: '', email: '', subject: '', message: '' });
    setSending(false);
  };

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.headerBlock}>
            <h2 className="text-h2">Get in Touch</h2>
            <p className={styles.subtitle}>
              Open to Full-Stack Developer internships and entry-level software engineering roles.
            </p>
          </div>

          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <div className={`surface-card ${styles.infoCard}`}>
                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}><FiMail size={18} /></div>
                  <div>
                    <p className={styles.infoLabel}>Email</p>
                    <a href="mailto:parthasarathye2256@gmail.com" className={styles.infoValue}>
                      parthasarathye2256@gmail.com
                    </a>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}><FiPhone size={18} /></div>
                  <div>
                    <p className={styles.infoLabel}>Phone</p>
                    <a href="tel:+919943451552" className={`${styles.infoValue} tabular-nums`}>
                      +91 99434 51552
                    </a>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}><FiMapPin size={18} /></div>
                  <div>
                    <p className={styles.infoLabel}>Location</p>
                    <p className={styles.infoValue}>Madurai, Tamil Nadu</p>
                  </div>
                </div>
              </div>

              <div className={styles.socials}>
                {[
                  { icon: FiGithub, href: 'https://github.com/parthajpg', label: 'GitHub' },
                  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/partha-sarathy-189a72295/', label: 'LinkedIn' },
                  { icon: FiCode, href: 'https://leetcode.com/parthap', label: 'LeetCode' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialBtn}
                    aria-label={label}
                  >
                    <Icon size={17} />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>

            <form
              className={`surface-card ${styles.contactForm}`}
              onSubmit={handleSubmit}
              noValidate
            >
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="contact-name">Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label} htmlFor="contact-email">Email *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="you@company.com"
                    required
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="Internship / Software Engineer Role"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className={`${styles.input} ${styles.textarea}`}
                  placeholder="Share role details or project context..."
                  rows={5}
                  required
                />
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={sending}
                id="contact-submit-btn"
              >
                <FiSend size={17} />
                {sending ? 'Preparing...' : 'Send Message'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
