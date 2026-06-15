import Achievements from '@/components/Achievements';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';
import Cursor from '@/components/Cursor';
import Exploring from '@/components/Exploring';
import Hero from '@/components/Hero';
import Nav from '@/components/Nav';
import Projects from '@/components/Projects';
import RevealObserver from '@/components/RevealObserver';
import Skills from '@/components/Skills';
import SystemStatus from '@/components/SystemStatus';
import GitHubWrapper from '@/components/GitHubWrapper';
import PageClientLayout from '@/components/PageClientLayout';
import ScrollProgress from '@/components/ScrollProgress';

export default function Page() {
  return (
    <PageClientLayout>
      <ScrollProgress />
      <Cursor />
      <RevealObserver />
      <Nav />
      <main>
        <Hero />
        <GitHubWrapper />
        <Skills />
        <Projects />
        <Achievements />
        <Exploring />
        <SystemStatus />
        <Blog />
        <Contact />
      </main>
      <footer>
        <span>© 2026 Jaspal singh · Built with curiosity</span>
        <span>visitor@portfolio:~ <span className="text-green">█</span></span>
      </footer>
    </PageClientLayout>
  );
}
