import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="w-full flex flex-col z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="hand-heading mb-8">about me</h2>
        
        <div className="max-w-2xl font-sans text-lg text-portfolio-text/80 leading-relaxed space-y-6">
          <p>
            I'm an AI Developer Intern passionate about building smart and useful
            AI solutions. I enjoy working with Python, machine learning, data,
            and modern AI technologies.
          </p>
          <p>
            I love learning new technologies and turning ideas into real-world
            projects.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
