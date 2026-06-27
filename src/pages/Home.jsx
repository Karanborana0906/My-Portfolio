import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaArrowRight, FaGithub, FaEnvelope, FaLinkedin, FaDownload, 
  FaCode, FaServer, FaPaintBrush
} from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';
import SkillCard from '../components/SkillCard';
import ProjectCard from '../components/ProjectCard';
import MagneticButton from '../components/MagneticButton';
import SpotlightCard from '../components/SpotlightCard';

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

const StaggeredText = ({ text }) => {
  const words = text.split(" ");
  return (
    <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25, 0.4, 0.2, 1] }}
          className={word.includes('experiences') ? 'text-neon-primary' : ''}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

const Home = () => {
  return (
    <div className="w-full relative px-4 md:px-8 max-w-7xl mx-auto space-y-32 md:space-y-48">
      
      {/* ── 1. HERO SECTION ── */}
      <section className="min-h-[90vh] flex flex-col justify-center items-center text-center pt-20 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 w-full max-w-7xl mx-auto px-4">
          {/* Left: Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <FadeUp delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full dark-glass text-xs font-medium text-slate-300 mb-8 border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                System Online: Available for work
              </div>
            </FadeUp>

            <div className="max-w-4xl text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6">
              <StaggeredText text="Turning Ideas into Full-Stack Web Applications" />
            </div>

            <FadeUp delay={0.8} className="max-w-2xl">
              <p className="text-base sm:text-lg md:text-xl text-slate-400 leading-relaxed mb-10 font-light">
                I'm Karan, a MERN Stack developer and AI & Data Science student who loves building scalable, real-world projects from scratch.
              </p>
            </FadeUp>

            <FadeUp delay={0.9} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 w-full sm:w-auto z-10">
              <MagneticButton href="#projects" className="w-full sm:w-auto px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-slate-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                Explore My Work
              </MagneticButton>
              <MagneticButton href="/resume.pdf" target="_blank" className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-medium hover:bg-white/5 transition-colors">
                Download CV <FaDownload className="text-sm text-slate-400" />
              </MagneticButton>
            </FadeUp>
          </div>

          {/* Right: Profile Photo */}
          <FadeUp delay={0.3} className="flex-1 flex justify-center lg:justify-end">
            <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 to-purple-500/30 rounded-full blur-3xl animate-pulse" />
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.6)] bg-[#150a20]">
                <img
                  src="/WhatsApp Image 2026-06-26 at 14.10.16.jpeg"
                  alt="Karan Borana"
                  className="w-full h-full object-contain opacity-95 hover:opacity-100 transition-all duration-500"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent pointer-events-none" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-2 -right-2 bg-[#150a20] border border-white/10 rounded-2xl px-4 py-2.5 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-xs font-bold text-white">Open to Work</span>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── 2. FEATURED PROJECTS ── */}
      <section id="projects" className="scroll-mt-32">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">Selected Works</h2>
              <p className="text-slate-400 font-light">A showcase of my recent full-stack builds.</p>
            </div>
            <Link to="/projects" className="group flex items-center gap-2 text-cyan-400 font-medium hover:text-cyan-300 transition-colors">
              View All Projects 
              <FaArrowRight className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {portfolioData.projects.slice(0, 3).map((project, index) => (
            <FadeUp key={project.id} delay={index * 0.1}>
              <ProjectCard project={project} index={index} compact />
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── 3. ABOUT / EXPERTISE ── */}
      <section>
        <SpotlightCard className="p-8 md:p-12 lg:p-16">
          <FadeUp>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Core Architecture</h2>
            <p className="text-slate-400 max-w-2xl mb-12 text-lg font-light">
              Specializing in the MERN ecosystem to deliver high-performance, scalable, and visually precise web applications.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: FaCode, title: 'Frontend', desc: 'React.js, Tailwind, and Framer Motion for pixel-perfect, 60fps UIs.' },
              { icon: FaServer, title: 'Backend', desc: 'Node.js and Express REST APIs with robust MongoDB data structures.' },
              { icon: FaPaintBrush, title: 'Design Sys', desc: 'Translating Figma designs into accessible, scalable component libraries.' },
            ].map((feature, i) => (
              <FadeUp key={i} delay={0.1 * i} className="bg-[#0f0f0f] p-6 rounded-2xl border border-white/[0.05] relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <feature.icon className="text-6xl text-cyan-400" />
                </div>
                <div className="w-12 h-12 bg-white/5 border border-white/10 text-cyan-400 rounded-xl flex items-center justify-center text-xl mb-6 shadow-sm relative z-10">
                  <feature.icon />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 relative z-10">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed relative z-10 font-light">{feature.desc}</p>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.4} className="mt-12 text-center md:text-left">
            <MagneticButton href="/about" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 text-white rounded-full font-medium hover:bg-white/20 transition-colors">
              Initialize Profile <FaArrowRight />
            </MagneticButton>
          </FadeUp>
        </SpotlightCard>
      </section>

      {/* ── 4. SKILLS ── */}
      <section>
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">Tech Stack</h2>
              <p className="text-slate-400 font-light">The runtime environments and tools powering my builds.</p>
            </div>
            <Link to="/skills" className="group flex items-center gap-2 text-cyan-400 font-medium hover:text-cyan-300 transition-colors">
              Explore All Skills 
              <FaArrowRight className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeUp>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {portfolioData.skills.slice(0, 6).map((skill, index) => (
            <FadeUp key={skill.name} delay={index * 0.05}>
              <SkillCard skill={skill} index={index} />
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── 5. CONTACT CTA ── */}
      <section className="pb-32">
        <FadeUp>
          <SpotlightCard className="p-10 md:p-16 text-center">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">Initiate Connection</h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 font-light">
                Seeking a developer to architect your next digital experience? My inbox is always open for new opportunities.
              </p>
              
              <MagneticButton 
                href="/contact" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-bold shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:bg-slate-200 transition-colors"
              >
                Get In Touch <FaArrowRight />
              </MagneticButton>
              
              <div className="mt-12 flex items-center justify-center gap-6">
                <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors text-2xl p-3 bg-white/5 rounded-full border border-white/10 hover:border-white/30">
                  <FaGithub />
                </a>
                <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors text-2xl p-3 bg-white/5 rounded-full border border-white/10 hover:border-white/30">
                  <FaLinkedin />
                </a>
                <a href={`mailto:${portfolioData.personal.email}`} className="text-slate-500 hover:text-white transition-colors text-2xl p-3 bg-white/5 rounded-full border border-white/10 hover:border-white/30">
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </SpotlightCard>
        </FadeUp>
      </section>

    </div>
  );
};

export default Home;
