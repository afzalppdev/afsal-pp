import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [projectAnimKey, setProjectAnimKey] = useState(0);

  // Smooth scroll behavior for internal links
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }, []);

  return (
    <div className="flex min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 gap-8 relative overflow-hidden">
      <Navbar onProjectClick={() => setProjectAnimKey(prev => prev + 1)} />
      <main className="flex-1 flex flex-col gap-32 lg:ml-[200px] w-full pt-20 lg:pt-0">
        <Hero onProjectClick={() => setProjectAnimKey(prev => prev + 1)} />
        <About />
        <Projects animKey={projectAnimKey} />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;
