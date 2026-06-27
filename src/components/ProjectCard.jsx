import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SpotlightCard from './SpotlightCard';

const ProjectCard = ({ project, index, compact = false }) => {
  return (
    <SpotlightCard className="h-full flex flex-col group">
      {/* Image Container */}
      <div className={`relative w-full overflow-hidden bg-black/50 ${compact ? 'aspect-[4/3]' : 'aspect-video'}`}>
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
        />
        
        {/* Overlay Actions on Hover */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-white/10 border border-white/20 text-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-110"
            aria-label="GitHub Repository"
          >
            <FaGithub className="text-lg" />
          </a>
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 rounded-full flex items-center justify-center hover:bg-cyan-400 hover:text-black transition-all hover:scale-110"
            aria-label="Live Demo"
          >
            <FaExternalLinkAlt className="text-sm" />
          </a>
        </div>
      </div>
      
      {/* Content Container */}
      <div className={`flex flex-col flex-grow relative z-20 bg-transparent ${compact ? 'p-4' : 'p-6 md:p-8'}`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 border border-cyan-400/20 bg-cyan-400/5 px-2 py-0.5 rounded-full">
            {project.techStack?.[0] || 'Web App'}
          </span>
        </div>
        
        <h3 className={`font-bold text-white mb-2 group-hover:text-glow transition-colors ${compact ? 'text-lg' : 'text-2xl'}`}>{project.name}</h3>
        
        <p className={`text-slate-400 leading-relaxed mb-4 flex-grow ${compact ? 'text-xs' : 'text-sm'}`}>
          {compact ? project.description.substring(0, 80) + '...' : project.description}
        </p>
        
        <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-white/5">
          {project.techStack.slice(0, compact ? 3 : 5).map((tech, i) => (
            <span key={i} className="text-[9px] font-medium text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </SpotlightCard>
  );
};

export default ProjectCard;
