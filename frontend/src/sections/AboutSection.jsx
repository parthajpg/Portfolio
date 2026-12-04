import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiLayers, FiShield, FiDatabase, FiActivity } from 'react-icons/fi';
import styles from './AboutSection.module.css';

const CAPABILITIES = [
  {
    icon: FiLayers,
    title: 'Frontend Engineering',
    desc: 'Responsive, role-oriented interfaces built with React, Next.js, TypeScript, and Tailwind CSS.'
  },
  {
    icon: FiShield,
    title: 'Backend & Security',
    desc: 'RESTful services in Java and Spring Boot with JWT authentication and Spring Security.'
  },
  {
    icon: FiDatabase,
    title: 'Data & Persistence',
    desc: 'Relational and document modeling across PostgreSQL, MySQL, MongoDB, Hibernate/JPA, and Flyway.'
  },
  {
    icon: FiActivity,
    title: 'Real-Time & Testing',
    desc: 'Bidirectional Socket.IO synchronization, transactional locking, and JUnit 5 / MockMvc integration tests.'
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="section" id="about" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-h2 section-heading">
            Engineering full-stack systems from schema to interface.
          </h2>

          <div className={styles.grid}>
            <div className={styles.bio}>
              <p className={styles.bioText}>
                I am a final-year <strong>B.Tech Information Technology</strong> student (2023–2027) at
                Sri Shakthi Institute of Engineering and Technology, Coimbatore, originally from Madurai,
                Tamil Nadu.
              </p>
              <p className={styles.bioText}>
                My work focuses on building complete, database-backed web applications using{' '}
                <strong>React</strong>, <strong>Java / Spring Boot</strong>, and{' '}
                <strong>SQL</strong>—covering multi-tenant administration portals,
                indexed social feeds, real-time multiplayer sessions, and e-commerce checkouts.
              </p>

              <div className={styles.quickFacts}>
                <div className={styles.fact}>
                  <span className={styles.factKey}>Location</span>
                  <span className={styles.factVal}>Madurai, Tamil Nadu</span>
                </div>
                <div className={styles.fact}>
                  <span className={styles.factKey}>Education</span>
                  <span className={styles.factVal}>B.Tech IT · 2023–2027</span>
                </div>
                <div className={styles.fact}>
                  <span className={styles.factKey}>Target Role</span>
                  <span className={styles.factVal}>Full-Stack Developer Intern / Entry-Level</span>
                </div>
              </div>
            </div>

            <div className={styles.capabilitiesGrid}>
              {CAPABILITIES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className={`surface-card ${styles.capabilityCard}`}>
                  <div className={styles.capabilityIcon}>
                    <Icon size={20} />
                  </div>
                  <h3 className={styles.capabilityTitle}>{title}</h3>
                  <p className={styles.capabilityDesc}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
