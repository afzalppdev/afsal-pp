import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About Me', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({ onProjectClick }) => {
  const [active, setActive] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.querySelector(item.href));
      const scrollPosition = window.scrollY + 200;
      
      sections.forEach(section => {
        if (section && section.offsetTop <= scrollPosition && (section.offsetTop + section.offsetHeight) > scrollPosition) {
          setActive(navItems.find(item => item.href === `#${section.id}`)?.name);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 w-full bg-portfolio-bg/95 backdrop-blur-md z-50 px-6 py-4 flex justify-between items-center border-b border-portfolio-border shadow-sm">
        <div className="font-hand text-2xl font-bold tracking-wider">AFZAL</div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden fixed top-[68px] left-0 w-full bg-portfolio-bg z-40 border-b border-portfolio-border shadow-lg"
        >
          <div className="flex flex-col items-center py-6 gap-6 font-hand text-xl">
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                onClick={() => { setActive(item.name); setMobileMenuOpen(false); if (item.name === 'Projects' && onProjectClick) onProjectClick(); }}
                className={`${active === item.name ? 'hand-circle px-6 py-2' : ''}`}
              >
                {item.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}

      {/* Desktop Sidebar */}
      <motion.nav 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="hidden lg:flex fixed left-4 xl:left-8 top-1/2 -translate-y-1/2 flex-col items-center w-[150px] border-r-[1.5px] border-portfolio-border pr-8 gap-4 py-8 z-40"
      >
        {navItems.map((item, index) => (
          <div key={item.name} className="flex flex-col items-center">
            <a 
              href={item.href}
              onClick={() => { setActive(item.name); if (item.name === 'Projects' && onProjectClick) onProjectClick(); }}
              className={`font-hand text-xl transition-all duration-300 whitespace-nowrap ${active === item.name ? 'hand-circle px-5 py-1 -rotate-2' : 'hover:scale-110 hover:-translate-y-1'}`}
            >
              {item.name}
            </a>
            {index < navItems.length - 1 && (
              <div className="h-8 w-px border-l-[1.5px] border-portfolio-border border-dashed my-2"></div>
            )}
          </div>
        ))}
      </motion.nav>
    </>
  );
};

export default Navbar;
