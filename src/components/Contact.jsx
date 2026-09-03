import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Globe, ArrowRight } from 'lucide-react';

const contactInfo = [
  { icon: <Mail size={18} strokeWidth={1.5} />, text: 'afsalpp7487@gmail.com', link: 'mailto:afsalpp7487@gmail.com' },
  { icon: <Phone size={18} strokeWidth={1.5} />, text: '+91 7012509915', link: 'tel:+917012509915' },
  { icon: <span className="font-serif font-bold text-[18px] w-[18px] text-center inline-block leading-none">in</span>, text: 'linkedin.com/in/muhammedafsalpp', link: 'https://www.linkedin.com/in/muhammedafsalpp' },
  { icon: <span className="font-serif font-bold text-[18px] w-[18px] text-center inline-block leading-none">M</span>, text: 'medium.com/@afzalpp', link: 'https://medium.com/@afzalpp' }
];

const Contact = () => {
  return (
    <section id="contact" className="w-full flex flex-col z-10 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="hand-heading">Contact</h2>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-12">
        <motion.div 
          className="flex-1 flex flex-col items-start gap-6"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="font-sans text-lg text-portfolio-text/80 leading-relaxed max-w-sm">
            Feel free to reach out for collaborations,
            AI projects, or just a friendly hello.
          </p>
          <motion.button 
            whileHover="hover"
            className="flex items-center gap-2 border-[1.5px] border-portfolio-border rounded-[20px_25px_20px_25px/25px_20px_25px_20px] px-6 py-2 font-hand text-[1.1rem] hover:bg-portfolio-text hover:text-portfolio-bg transition-colors duration-300"
          >
            Send Mail 
            <motion.span variants={{ hover: { x: 5 } }}>
              <ArrowRight size={18} />
            </motion.span>
          </motion.button>
        </motion.div>

        <motion.div 
          className="flex-1 flex flex-col gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } }
          }}
        >
          {contactInfo.map((info, idx) => (
            <motion.div 
              key={idx}
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 }
              }}
              className="flex items-center gap-3 font-sans text-[0.95rem] text-portfolio-text/90"
            >
              <div className="w-6 flex justify-center text-portfolio-border opacity-70">
                {info.icon}
              </div>
              {info.link ? (
                <a href={info.link} target="_blank" rel="noopener noreferrer" className="hover:text-[#0D9488] transition-colors underline-offset-4 hover:underline">
                  {info.text}
                </a>
              ) : (
                <span>{info.text}</span>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
