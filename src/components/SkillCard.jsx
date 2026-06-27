import SpotlightCard from './SpotlightCard';

const SkillCard = ({ skill }) => {
  const Icon = skill.icon;
  
  return (
    <SpotlightCard className="flex flex-col items-center justify-center p-6 h-full group cursor-default">
      <div className="text-3xl text-slate-500 group-hover:text-cyan-400 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-all duration-300 mb-4 z-20">
        <Icon />
      </div>
      <div className="text-center w-full z-20">
        <h4 className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors mb-3">{skill.name}</h4>
        <div className="w-full bg-white/5 rounded-full h-1 overflow-hidden border border-white/5">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full w-0 group-hover:w-full transition-all duration-1000 ease-out"
            style={{ width: `${skill.level}%` }}
          />
        </div>
      </div>
    </SpotlightCard>
  );
};

export default SkillCard;
