import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'ChatAI',
    description: 'AI chatbot using LLM and Python.',
  },
  {
    title: 'Image Classifier',
    description: 'CNN-based image classification system.',
  },
  {
    title: 'Resume Screener',
    description: 'AI-powered resume screening tool using NLP.',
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

const Projects = () => {
  return (
    <section id="projects" className="w-full flex flex-col z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="hand-heading">Projects</h2>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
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
            
            <button className="flex items-center gap-2 self-start border border-portfolio-border rounded-full px-4 py-1.5 font-hand text-[1.05rem] group-hover:bg-portfolio-text group-hover:text-portfolio-bg transition-all duration-300">
              View Project 
              <motion.span
                variants={{
                  hover: { x: 5 }
                }}
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </motion.span>
            </button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
