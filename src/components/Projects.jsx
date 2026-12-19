import { motion, useAnimation } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect } from 'react';

const projects = [
  {
    title: 'EMS – Catering Boys Management System',
    description: 'Catering staff management system.',
  },
  {
    title: 'Wireframe Website',
    description: 'Interactive wireframing and website layout prototyping platform.',
    link: 'http://localhost:5173',
  },
  {
    title: 'Watermark Remover',
    description: 'Web-based watermark removal tool.',
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const Projects = ({ animKey }) => {
  const controls = useAnimation();

  useEffect(() => {
    if (animKey > 0) {
      controls.set("hidden");
      controls.start("visible");
    }
  }, [animKey, controls]);

  return (
    <motion.section 
      id="projects" 
      className="w-full flex flex-col z-10"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <motion.h2 
          className="hand-heading"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, type: 'spring', bounce: 0.4 }}
        >
          Projects
        </motion.h2>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        onViewportEnter={() => controls.start("visible")}
        viewport={{ once: true, margin: "-50px" }}
      >
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            variants={cardVariants}
            whileHover="hover"
            className="hand-border p-6 flex flex-col bg-portfolio-bg group transition-colors duration-300 hover:bg-portfolio-card"
          >
            <h3 className="text-xl font-medium mb-3 font-sans">{project.title}</h3>
            <p className="text-portfolio-text/70 mb-6 flex-1 font-sans text-sm">{project.description}</p>
            
            {project.link ? (
              <a 
                href={project.link}
                target={project.link.startsWith('http') ? '_blank' : undefined}
                rel={project.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-2 self-start border border-portfolio-border rounded-full px-4 py-1.5 font-hand text-[1.05rem] group-hover:bg-portfolio-text group-hover:text-portfolio-bg transition-all duration-300"
              >
                View Project 
                <motion.span variants={{ hover: { x: 5 } }}>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </motion.span>
              </a>
            ) : (
              <button className="flex items-center gap-2 self-start border border-portfolio-border rounded-full px-4 py-1.5 font-hand text-[1.05rem] group-hover:bg-portfolio-text group-hover:text-portfolio-bg transition-all duration-300">
                View Project 
                <motion.span variants={{ hover: { x: 5 } }}>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </motion.span>
              </button>
            )}
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Projects;
