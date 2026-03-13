import Cursor from './components/Cursor';
import CanvasBackground from './components/CanvasBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Clients from './components/Clients';
import Awards from './components/Awards';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 50);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealEls.forEach(el => observer.observe(el));
    document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('visible'));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Cursor />
      <CanvasBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Clients />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
