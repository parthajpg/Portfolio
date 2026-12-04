import { motion } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin, FiCode } from 'react-icons/fi';
import HeroScene from '../components/3d/HeroScene';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  return (
    <section className={styles.hero} id="home" aria-label="Introduction">
      <div className={styles.canvasWrapper} aria-hidden="true">
        <HeroScene />
      </div>

      <div className={`container ${styles.heroInner}`}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className={`${styles.name} text-display`}>
            Parthasarathy E
          </h1>

          <p className={styles.role}>
            Full-Stack Developer · Java, Spring Boot, React &amp; SQL
          </p>

          <p className={styles.description}>
            Final-year B.Tech Information Technology student (2027) building database-backed
            web applications, REST APIs, and real-time systems. Seeking a Full-Stack Developer
            internship or entry-level software engineering role.
          </p>

          <div className={styles.actions}>
            <a href="#projects" className={styles.primaryBtn} id="hero-view-work-btn">
              View Projects
              <FiArrowDown size={17} />
            </a>
            <a href="#contact" className={styles.secondaryBtn} id="hero-contact-btn">
              Get in Touch
              <FiArrowUpRight size={17} />
            </a>
          </div>

          <div className={styles.socialRow}>
            <a
              href="https://github.com/parthajpg"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <FiGithub size={16} />
              <span>github.com/parthajpg</span>
            </a>
            <a
              href="https://www.linkedin.com/in/partha-sarathy-189a72295/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <FiLinkedin size={16} />
              <span>linkedin.com/in/partha-sarathy-189a72295</span>
            </a>
            <a
              href="https://leetcode.com/parthap"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <FiCode size={16} />
              <span>leetcode.com/parthap</span>
            </a>
          </div>
        </motion.div>

        <motion.aside
          className={`surface-card ${styles.profileCard}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Profile Summary"
        >
          <div className={styles.profileRow}>
            <span className={styles.profileKey}>Degree</span>
            <span className={styles.profileVal}>B.Tech Information Technology (2023–2027)</span>
          </div>
          <div className={styles.profileRow}>
            <span className={styles.profileKey}>Institution</span>
            <span className={styles.profileVal}>Sri Shakthi Institute of Engineering and Technology, Coimbatore</span>
          </div>
          <div className={styles.profileRow}>
            <span className={styles.profileKey}>Base</span>
            <span className={styles.profileVal}>Madurai, Tamil Nadu</span>
          </div>
          <div className={styles.profileRow}>
            <span className={styles.profileKey}>Core Stack</span>
            <span className={styles.profileVal}>Java 17/21 · Spring Boot · React · SQL</span>
          </div>
          <div className={styles.profileStatus}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>Open to Full-Stack Internships &amp; Entry-Level Roles</span>
          </div>
        </motion.aside>
      </div>
    </section>
  );
};

export default HeroSection;
