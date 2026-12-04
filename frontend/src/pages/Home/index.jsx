import Navbar from '../../components/layout/Navbar';
import ScrollProgress from '../../components/layout/ScrollProgress';
import Footer from '../../components/layout/Footer';
import HeroSection from '../../sections/HeroSection';
import AboutSection from '../../sections/AboutSection';
import SkillsSection from '../../sections/SkillsSection';
import ExperienceSection from '../../sections/ExperienceSection';
import ProjectsSection from '../../sections/ProjectsSection';
import ContactSection from '../../sections/ContactSection';

const HomePage = () => {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
