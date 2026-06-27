import { motion } from 'framer-motion';
import { FaGraduationCap, FaLaptopCode, FaDownload } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';
import MagneticButton from '../components/MagneticButton';

const FadeUp = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.2, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24 pb-20">
      
      {/* Page Header */}
      <section className="pt-12 text-center max-w-3xl mx-auto">
        <FadeUp>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            System <span className="text-neon-primary">Administrator</span>
          </h1>
          <p className="text-lg text-slate-400 font-light">
            I am a B.Tech student obsessed with web architecture, clean code, and pushing the boundaries of digital interfaces.
          </p>
        </FadeUp>
      </section>

      {/* Bio Section */}
      <section>
        <SpotlightCard className="p-6 md:p-12">
          <div className="flex flex-col lg:flex-row gap-12 items-center relative z-10">
            <FadeUp className="w-full lg:w-5/12">
              <div className="aspect-[4/5] bg-[#0f0f0f] rounded-3xl overflow-hidden border border-white/10 p-2 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                <img
                  src="/WhatsApp Image 2026-06-26 at 14.10.16.jpeg"
                  alt={portfolioData.personal.name}
                  className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </FadeUp>

            <FadeUp delay={0.2} className="w-full lg:w-7/12">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Operating Philosophy</h2>
              <p className="text-slate-400 font-light leading-relaxed mb-6 text-base md:text-lg">
                Great software should feel invisible. My goal is to build interfaces that bridge the gap between complex backend architectures and seamless user interactions.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-10">
                {[
                  { value: '5+', label: 'Deployments' },
                  { value: '6', label: 'Months Tr.' },
                  { value: '10+', label: 'Tech Stack' },
                  { value: '99%', label: 'Uptime' }
                ].map((stat, i) => (
                  <div key={i} className="bg-white/5 rounded-2xl p-3 md:p-4 border border-white/10 text-center">
                    <h4 className="text-xl md:text-2xl font-bold text-white mb-1">{stat.value}</h4>
                    <p className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
                  </div>
                ))}
              </div>

              <MagneticButton
                href="/resume.pdf"
                target="_blank"
                className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-white text-black rounded-full font-bold hover:bg-slate-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)] text-sm md:text-base"
              >
                Download CV <FaDownload />
              </MagneticButton>
            </FadeUp>
          </div>
        </SpotlightCard>
      </section>

      {/* Education Timeline */}
      <section className="max-w-4xl mx-auto">
        <FadeUp>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4 inline-flex items-center gap-3">
              <FaGraduationCap className="text-cyan-400" /> Academic Log
            </h2>
          </div>
        </FadeUp>

        <div className="relative border-l border-white/20 ml-4 md:ml-0 space-y-12">
          {portfolioData.education.map((item, index) => (
            <FadeUp key={item.id} delay={0.1}>
              <div className="relative pl-8 md:pl-0">
                {/* Timeline Dot */}
                <div className="absolute left-[-5px] md:left-1/2 md:-ml-[4px] top-0 w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                
                <div className="md:w-[calc(50%-2rem)] md:ml-auto md:even:ml-0 md:even:mr-auto">
                  <SpotlightCard className="p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex flex-col mb-4">
                      <span className="text-[10px] font-bold text-cyan-400 border border-cyan-400/20 bg-cyan-400/5 w-fit px-3 py-1 rounded-full mb-3 uppercase tracking-widest">
                        {item.duration}
                      </span>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    </div>
                    <div className="text-slate-500 text-sm mb-4 flex items-center gap-2">
                      <FaLaptopCode /> {item.institution}
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed font-light">{item.description}</p>
                  </SpotlightCard>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
