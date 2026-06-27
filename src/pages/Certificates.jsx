import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import SpotlightCard from '../components/SpotlightCard';
import { portfolioData } from '../data/portfolioData';

const FadeUp = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.2, 1] }}
  >
    {children}
  </motion.div>
);

const Certificates = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24 pb-20">
      
      {/* Page Header */}
      <section className="pt-12 text-center max-w-3xl mx-auto">
        <FadeUp>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Verified <span className="text-neon-primary">Credentials</span>
          </h1>
          <p className="text-lg text-slate-400 font-light">
            Professional certifications and technical achievements.
          </p>
        </FadeUp>
      </section>

      {/* Certificates Grid */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.certificates.map((cert, index) => (
            <FadeUp key={cert.id} delay={index * 0.1}>
              <SpotlightCard className="h-full flex flex-col group">
                <div className="relative aspect-[16/10] overflow-hidden bg-black/50 p-2">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-overlay" />
                </div>
                
                <div className="p-6 md:p-8 flex flex-col flex-1 bg-transparent relative z-20">
                  <div className="mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 rounded-full">
                      {cert.duration}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-glow transition-colors">{cert.title}</h3>
                  <p className="text-slate-400 font-light mb-6">{cert.institution}</p>
                  
                  <div className="mt-auto pt-6 border-t border-white/5">
                    <a
                      href={cert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Verify Credential <FaExternalLinkAlt className="text-xs" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </FadeUp>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Certificates;
