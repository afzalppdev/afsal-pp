import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2 } from 'lucide-react';

const skills = [
  'Python', 'Machine Learning', 'Deep Learning', 'NLP', 
  'Computer Vision', 'Pandas', 'NumPy', 'Scikit-learn', 
  'TensorFlow', 'Streamlit', 'SQL', 'Power BI'
];

const skillDetails = {
  'Python': {
    category: 'Core Language',
    level: 'Advanced',
    description: 'Primary programming language for developing machine learning pipelines, deep neural architectures, automation scripts, and scalable AI backend services.',
    tags: ['OOP & Functional', 'Data Structures', 'AsyncIO', 'REST APIs']
  },
  'Machine Learning': {
    category: 'AI & Data Science',
    level: 'Advanced',
    description: 'Designing predictive models, supervised & unsupervised algorithms, feature engineering, and statistical model evaluation.',
    tags: ['Classification', 'Regression', 'Clustering', 'Model Tuning']
  },
  'Deep Learning': {
    category: 'Neural Networks',
    level: 'Intermediate',
    description: 'Building multi-layer neural architectures for complex pattern recognition, computer vision, and predictive intelligence.',
    tags: ['CNN', 'RNN', 'Backpropagation', 'Optimizers']
  },
  'NLP': {
    category: 'Natural Language Processing',
    level: 'Intermediate',
    description: 'Text preprocessing, sentiment analysis, tokenization, semantic embeddings, and natural language understanding systems.',
    tags: ['Tokenization', 'Transformers', 'Sentiment Analysis', 'Text Parsing']
  },
  'Computer Vision': {
    category: 'Vision Systems',
    level: 'Intermediate',
    description: 'Image processing, object detection, spatial filtering, feature extraction, and real-time computer vision algorithms.',
    tags: ['OpenCV', 'Image Filtering', 'Object Detection', 'Image Transforms']
  },
  'Pandas': {
    category: 'Data Manipulation',
    level: 'Advanced',
    description: 'High-performance tabular data manipulation, data cleansing, aggregations, time-series operations, and dataset preparation.',
    tags: ['DataFrames', 'Data Cleansing', 'Aggregation', 'ETL Pipelines']
  },
  'NumPy': {
    category: 'Numerical Computing',
    level: 'Advanced',
    description: 'Multi-dimensional array processing, matrix vectorization, linear algebra, and mathematical operations for AI pipelines.',
    tags: ['Ndarrays', 'Broadcasting', 'Linear Algebra', 'Vectorization']
  },
  'Scikit-learn': {
    category: 'ML Toolkit',
    level: 'Advanced',
    description: 'Building, training, cross-validating, and tuning standard ML models including Random Forests, SVMs, and Gradient Boosting.',
    tags: ['Pipelines', 'GridSearchCV', 'Preprocessing', 'Evaluation Metrics']
  },
  'TensorFlow': {
    category: 'Deep Learning Framework',
    level: 'Intermediate',
    description: 'Designing, training, and deploying deep learning models using Keras and TensorFlow computational graph engines.',
    tags: ['Keras', 'Model Training', 'SavedModel', 'Tensors']
  },
  'Streamlit': {
    category: 'AI Web Apps',
    level: 'Advanced',
    description: 'Rapid prototyping and deployment of interactive data dashboards and AI-powered web applications in pure Python.',
    tags: ['Rapid Prototyping', 'Interactive UI', 'Dashboards', 'AI Demos']
  },
  'SQL': {
    category: 'Database Management',
    level: 'Advanced',
    description: 'Writing complex queries, relational joins, window functions, and managing databases for high-speed data analytics.',
    tags: ['PostgreSQL', 'MySQL', 'Relational Joins', 'Aggregations']
  },
  'Power BI': {
    category: 'Business Intelligence',
    level: 'Intermediate',
    description: 'Creating interactive data visualizations, business reports, KPIs, and executive dashboards for data-driven insights.',
    tags: ['DAX', 'Visual Reports', 'Dashboards', 'Data Modeling']
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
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
  const [selectedSkill, setSelectedSkill] = useState(null);

  const activeDetails = selectedSkill ? skillDetails[selectedSkill] : null;

  return (
    <motion.section 
      id="skills" 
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
          Skills
        </motion.h2>
      </motion.div>

      <motion.div 
        className="flex flex-wrap gap-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {skills.map((skill, index) => {
          const isSelected = selectedSkill === skill;
          return (
            <motion.button 
              key={index}
              type="button"
              variants={pillVariants}
              whileHover={{ scale: 1.12, y: -3 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedSkill(skill)}
              className={`border px-4 py-2 font-sans text-[0.95rem] rounded-[15px_12px_14px_16px/14px_16px_12px_15px] shadow-sm cursor-pointer transition-all duration-200 select-none ${
                isSelected
                  ? 'border-[#5080C0] bg-gradient-to-r from-[#4172B5] to-[#5080C0] text-white shadow-md shadow-[#5080C0]/35 scale-105'
                  : 'border-portfolio-border bg-portfolio-bg hover:bg-portfolio-card hover:border-[#5080C0] hover:text-[#5080C0]'
              }`}
            >
              {skill}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Scale Up Modal */}
      <AnimatePresence>
        {selectedSkill && activeDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Blur */}
            <motion.div 
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSkill(null)}
            />

            {/* Scale-Up Modal Window */}
            <motion.div
              initial={{ scale: 0.65, opacity: 0, y: 25 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.7, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="relative bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-[#CFE4F9] z-10 overflow-hidden"
            >
              {/* Top Accent Gradient Bar */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#4172B5] via-[#5080C0] to-[#76A1D7]" />

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              {/* Modal Content */}
              <div className="mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5080C0]">
                  {activeDetails.category}
                </span>
                <h3 className="text-2xl font-bold font-sans text-gray-900">
                  {selectedSkill}
                </h3>
              </div>

              <p className="text-gray-600 font-sans text-base leading-relaxed mb-6">
                {activeDetails.description}
              </p>

              {/* Competencies / Tags */}
              <div className="mb-6">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
                  Key Concepts & Tools
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeDetails.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 bg-blue-50 text-[#3A6EAF] text-xs font-medium rounded-full border border-blue-100 flex items-center gap-1.5"
                    >
                      <CheckCircle2 size={12} className="text-[#5080C0]" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="px-6 py-2.5 bg-gradient-to-r from-[#4172B5] to-[#5080C0] hover:from-[#35629F] hover:to-[#5080C0] text-white text-sm font-semibold rounded-full shadow-md shadow-[#5080C0]/25 transition-all hover:-translate-y-0.5"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default Skills;
