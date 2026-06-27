import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-white/[0.08] bg-black relative z-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-2 group flex items-center gap-1 justify-center md:justify-start">
              Karan<span className="text-cyan-500 group-hover:text-glow transition-colors">.dev</span>
            </h3>
            <p className="text-slate-200 text-sm">
              Engineering the web with precision and performance.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:border-white/30 transition-all">
              <FaGithub />
            </a>
            <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:border-white/30 transition-all">
              <FaLinkedin />
            </a>
            <a href={`mailto:${portfolioData.personal.email}`}
              className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:border-white/30 transition-all">
              <FaEnvelope />
            </a>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-white/[0.08] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-300 font-medium">
          <p>&copy; {currentYear} {portfolioData.personal.name}. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> All systems normal
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
