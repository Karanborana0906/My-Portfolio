import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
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

const Projects = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24 pb-20">
      
      {/* Page Header */}
      <section className="pt-12 text-center max-w-3xl mx-auto">
        <FadeUp>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Project <span className="text-neon-primary">Repository</span>
          </h1>
          <p className="text-lg text-slate-400 font-light">
            A comprehensive log of my engineering projects, showcasing full-stack capabilities.
          </p>
        </FadeUp>
      </section>

      {/* Projects Grid */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {portfolioData.projects.map((project, index) => (
            <FadeUp key={project.id} delay={index * 0.1} className="h-full">
              <ProjectCard project={project} index={index} compact />
            </FadeUp>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
