import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import CompetitiveProgramming from './components/CompetitiveProgramming';
import GitHubActivity from './components/GitHubActivity';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';

const TRACKED_SECTIONS = ['hero', 'about', 'projects', 'cp', 'contact'];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(TRACKED_SECTIONS);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:font-mono-tech focus:text-xs focus:font-semibold focus:text-[var(--accent-on-fill)]"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <Hero />
        <About />
        <Expertise />
        <TechStack />
        <Projects />
        <CompetitiveProgramming />
        <GitHubActivity />
        <Contact />
      </main>

      <Footer />
      <Analytics />
    </div>
  );
}
