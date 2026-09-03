import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative flex items-center justify-center min-h-[85vh] w-full pt-10 pb-10">

      {/* Optional Video Background Support */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-10"
        >
          {/* <source src="/videos/hero-reference.mp4" type="video/mp4" /> */}
        </video>
      </div>

      {/* The modern floating card from Ref 2 */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, type: 'spring', stiffness: 50 }}
        className="relative bg-portfolio-card rounded-[50px] md:rounded-[80px] shadow-[0_20px_60px_rgba(0,0,0,0.3)] w-full max-w-5xl flex flex-col md:flex-row items-center p-8 md:p-12 gap-8 md:gap-16 z-10 mx-auto"
      >

        {/* Left Side: Profile Image with Teal Accents */}
        <div className="relative shrink-0 group">
          {/* Large teal accent arc bottom-left */}
          <svg className="absolute -left-10 -bottom-10 w-[140%] h-[140%] -z-10 transition-transform duration-700 group-hover:rotate-12" viewBox="0 0 200 200" fill="none">
            <path d="M 40 160 A 85 85 0 0 1 20 80" stroke="#0D9488" strokeWidth="18" strokeLinecap="round" />
          </svg>

          {/* Small teal accent arc top-right */}
          <svg className="absolute -right-6 -top-6 w-[120%] h-[120%] -z-10 transition-transform duration-700 group-hover:-rotate-12" viewBox="0 0 200 200" fill="none">
            <path d="M 140 30 A 75 75 0 0 1 180 80" stroke="#0D9488" strokeWidth="12" strokeLinecap="round" />
          </svg>

          {/* Profile Image */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-8 border-portfolio-card shadow-lg bg-gray-100 z-10"
          >
            <img src="/profile2.jpg" alt="Afsal" className="w-full h-full object-cover" />
          </motion.div>
        </div>

        {/* Right Side: Text area */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">

          <div className="flex flex-col md:flex-row items-center md:items-baseline gap-2 md:gap-3 mb-2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-medium text-portfolio-text">
              Hello, I'm
            </h1>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-[#0D9488]">
              AFSAL
            </h1>
          </div>

          <div className="relative mb-6">
            <h2 className="text-base md:text-xl lg:text-2xl font-sans font-bold tracking-[0.15em] text-portfolio-text uppercase">
              AI Developer Intern
            </h2>
            {/* Small diagonal teal pill accent like in Ref 2 */}
            <div className="absolute -bottom-4 right-0 w-10 h-2.5 bg-[#0D9488] rounded-full -rotate-12"></div>
          </div>

          <p className="text-portfolio-text/70 font-sans text-base md:text-lg max-w-md mb-10 leading-relaxed mt-2">
            Building smart and useful AI solutions with Python, machine learning and modern AI technologies.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a href="#projects" className="px-8 py-3.5 bg-[#0D9488] text-white rounded-full font-sans font-semibold hover:bg-teal-600 transition-colors shadow-lg shadow-teal-900/30 hover:-translate-y-1 transform duration-300">
              View Projects
            </a>
            <a href="#contact" className="px-8 py-3.5 bg-transparent text-portfolio-text border-2 border-portfolio-border rounded-full font-sans font-semibold hover:bg-portfolio-text/5 hover:-translate-y-1 transform duration-300">
              Contact Me
            </a>
          </div>

        </div>
      </motion.div>

    </section>
  );
};

export default Hero;
