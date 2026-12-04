import styles from './Footer.module.css';
import { FiGithub, FiLinkedin, FiCode, FiMail } from 'react-icons/fi';

const SOCIAL_LINKS = [
  { icon: FiGithub, href: 'https://github.com/parthajpg', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/partha-sarathy-189a72295/', label: 'LinkedIn' },
  { icon: FiCode, href: 'https://leetcode.com/parthap', label: 'LeetCode' },
  { icon: FiMail, href: 'mailto:parthasarathye2256@gmail.com', label: 'Email' },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.footerInner}>
        <div className={styles.topRow}>
          <div className={styles.brandBlock}>
            <span className={styles.logo}>Parthasarathy E</span>
            <p className={styles.tagline}>
              B.Tech Information Technology (2023–2027) · Madurai, Tamil Nadu
            </p>
          </div>
          <div className={styles.socials}>
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className={styles.socialBtn}
                aria-label={label}
                title={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottomRow}>
          <p className={styles.copy}>
            © {year} Parthasarathy E. Built with React, Vite & Express.
          </p>
          <p className={styles.tech}>
            <span className="text-mono">Java · Spring Boot · React · SQL</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
