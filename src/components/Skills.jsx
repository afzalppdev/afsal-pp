import { motion } from 'framer-motion';

const skills = [
  'Python', 'Machine Learning', 'Deep Learning', 'NLP', 
  'Computer Vision', 'Pandas', 'NumPy', 'Scikit-learn', 
  'TensorFlow', 'Streamlit', 'SQL', 'Power BI'
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const pillVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100 }
  }
};

const Skills = () => {
  return (
    <section id="skills" className="w-full flex flex-col z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="hand-heading">Skills</h2>
      </motion.div>

      <motion.div 
        className="flex flex-wrap gap-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {skills.map((skill, index) => (
          <motion.span 
            key={index}
            variants={pillVariants}
            whileHover={{ scale: 1.05, y: -2 }}
            className="border-[1px] border-portfolio-border px-4 py-1.5 font-sans text-[0.95rem] rounded-[15px_12px_14px_16px/14px_16px_12px_15px] bg-portfolio-bg hover:bg-portfolio-card shadow-sm cursor-default"
          >
            {skill}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
