import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './SkillsSection.module.css';

const SKILL_GROUPS = [
  {
    title: 'Languages',
    items: ['Java (17/21)', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'HTML5', 'CSS3']
  },
  {
    title: 'Frontend',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'React Router', 'Responsive UI']
  },
  {
    title: 'Backend',
    items: [
      'Spring Boot',
      'Spring MVC',
      'Spring Security',
      'Spring Data JPA',
      'Express.js',
      'REST APIs',
      'JWT',
      'WebSocket / Socket.IO'
    ]
  },
  {
    title: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Hibernate / JPA']
  },
  {
    title: 'Testing & Tools',
    items: ['Git', 'GitHub', 'Docker Compose', 'Maven', 'Postman', 'JUnit 5', 'Spring Boot Test', 'MockMvc']
  },
  {
    title: 'Fundamentals',
    items: ['Object-Oriented Programming', 'Data Structures & Algorithms', 'DBMS', 'API Integration', 'Debugging']
  }
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className={`section ${styles.skillsSection}`} id="skills" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.headerRow}>
            <h2 className="text-h2">Technical Skills</h2>
            <p className={styles.headerNote}>
              Core languages, frameworks, databases, and testing tools used across full-stack projects.
            </p>
          </div>

          <div className={styles.groupsGrid}>
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className={`surface-card ${styles.groupCard}`}>
                <h3 className={styles.groupTitle}>{group.title}</h3>
                <div className={styles.tagsWrap}>
                  {group.items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
