import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { useProjects } from '../context/ProjectContext';
import styles from './ProjectsSection.module.css';

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'backend', label: 'Backend' },
  { id: 'realtime', label: 'Real-Time' },
  { id: 'ai', label: 'AI' },
];

const ProjectCard = ({ project }) => {
  return (
    <article className={`surface-card ${styles.projectCard}`}>
      <div className={styles.cardTop}>
        <div className={styles.metaRow}>
          <span className={styles.categoryBadge}>{project.category}</span>
          {project.featured && <span className={styles.featuredBadge}>Featured</span>}
        </div>

        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.description || project.shortDescription}</p>
      </div>

      <div className={styles.cardBottom}>
        <div className={styles.cardTags}>
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <div className={styles.cardActions}>
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardBtn}
              aria-label={`View ${project.title} on GitHub`}
            >
              <FiGithub size={16} />
              GitHub
            </a>
          )}
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.cardBtn} ${styles.cardBtnPrimary}`}
              aria-label={`View live demo of ${project.title}`}
            >
              <FiExternalLink size={16} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const ProjectCardSkeleton = () => (
  <div className={`surface-card ${styles.projectCard}`}>
    <div className="skeleton" style={{ height: 22, width: 96, marginBottom: 16 }} />
    <div className="skeleton" style={{ height: 28, width: '70%', marginBottom: 12 }} />
    <div className="skeleton" style={{ height: 76, marginBottom: 20 }} />
    <div style={{ display: 'flex', gap: 8 }}>
      <div className="skeleton" style={{ height: 26, width: 72, borderRadius: 999 }} />
      <div className="skeleton" style={{ height: 26, width: 84, borderRadius: 999 }} />
      <div className="skeleton" style={{ height: 26, width: 68, borderRadius: 999 }} />
    </div>
  </div>
);

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { projects, isLoading, error, activeCategory, setActiveCategory, fetchProjects } = useProjects();

  useEffect(() => {
    const params = activeCategory !== 'all' ? { category: activeCategory } : {};
    fetchProjects(params);
  }, [activeCategory, fetchProjects]);

  return (
    <section className={`section ${styles.projectsSection}`} id="projects" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.headerRow}>
            <div>
              <h2 className="text-h2">Selected Projects</h2>
              <p className={styles.headerSubtitle}>
                Full-stack, real-time, and backend systems managed via the portfolio CMS.
              </p>
            </div>

            <div className={styles.filterTabs} role="tablist" aria-label="Project category filter">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  className={`${styles.filterTab} ${activeCategory === cat.id ? styles.filterTabActive : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  id={`project-filter-${cat.id}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className={styles.errorState}>
              <p>{error}</p>
              <button onClick={() => fetchProjects()} className={styles.retryBtn} id="projects-retry-btn">
                Retry
              </button>
            </div>
          )}

          {isLoading ? (
            <div className={styles.projectsGrid}>
              {[1, 2, 3, 4].map((i) => (
                <ProjectCardSkeleton key={i} />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No projects found in this category.</p>
            </div>
          ) : (
            <div className={styles.projectsGrid}>
              {projects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
