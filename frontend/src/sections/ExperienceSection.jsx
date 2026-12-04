import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBookOpen, FiAward, FiTerminal } from 'react-icons/fi';
import styles from './ExperienceSection.module.css';

const COURSEWORK = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Database Management Systems',
  'Operating Systems',
  'Computer Networks',
  'Software Engineering'
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="section" id="education" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-h2 section-heading">Education &amp; Activities</h2>

          <div className={styles.layout}>
            {/* Education */}
            <article className={`surface-card ${styles.eduCard}`}>
              <div className={styles.cardHeader}>
                <div className={styles.iconBox}>
                  <FiBookOpen size={20} />
                </div>
                <div>
                  <span className={styles.period}>2023 – 2027</span>
                  <h3 className={styles.degree}>B.Tech in Information Technology</h3>
                  <p className={styles.institution}>
                    Sri Shakthi Institute of Engineering and Technology, Coimbatore
                  </p>
                </div>
              </div>

              <div className={styles.courseworkBlock}>
                <p className={styles.subLabel}>Relevant Coursework</p>
                <div className={styles.tagsWrap}>
                  {COURSEWORK.map((course) => (
                    <span key={course} className="tag">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            {/* Hackathons & Additional Engineering */}
            <div className={styles.sideColumn}>
              <article className={`surface-card ${styles.activityCard}`}>
                <div className={styles.activityHeader}>
                  <div className={styles.iconBox}>
                    <FiAward size={18} />
                  </div>
                  <h3 className={styles.activityTitle}>Hackathons</h3>
                </div>
                <p className={styles.activityDesc}>
                  Participated in <strong>Smart India Hackathon</strong> and{' '}
                  <strong>Skillathon</strong> (Erode Sengunthar Engineering College),
                  collaborating on rapid full-stack prototypes under time constraints.
                </p>
              </article>

              <article className={`surface-card ${styles.activityCard}`}>
                <div className={styles.activityHeader}>
                  <div className={styles.iconBox}>
                    <FiTerminal size={18} />
                  </div>
                  <h3 className={styles.activityTitle}>Backend &amp; Problem Solving</h3>
                </div>
                <p className={styles.activityDesc}>
                  Built <strong>Bidding Service</strong> with Java/Spring Boot transactional locking
                  and JUnit 5/MockMvc integration tests, alongside regular DSA practice on{' '}
                  <a
                    href="https://leetcode.com/parthap"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.inlineLink}
                  >
                    LeetCode
                  </a>
                  .
                </p>
              </article>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
