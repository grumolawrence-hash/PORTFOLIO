import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectShowcase from './components/ProjectShowcase';
import EducationSection from './components/EducationSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import AdminDashboard from './components/AdminDashboard';

function isAdminRoute(): boolean {
  return window.location.hash === '#/admin' || window.location.pathname === '/admin';
}

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [adminView, setAdminView] = useState<boolean>(isAdminRoute);

  useEffect(() => {
    const handleRouteChange = () => {
      setAdminView(isAdminRoute());
    };
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const handleOpenAdmin = () => {
    window.location.hash = '#/admin';
    setAdminView(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToPortfolio = () => {
    if (window.location.pathname === '/admin') {
      window.history.pushState({}, '', '/');
    } else {
      window.location.hash = '#home';
    }
    setAdminView(false);
  };

  if (adminView) {
    return <AdminDashboard onBackToPortfolio={handleBackToPortfolio} />;
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#09090B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectShowcase />
        <EducationSection />
        <ResumeSection onOpenResume={() => setResumeOpen(true)} />
        <ContactSection />
      </main>

      <Footer onOpenAdmin={handleOpenAdmin} />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
