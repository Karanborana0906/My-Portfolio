import { motion } from 'framer-motion';
import SkillCard from '../components/SkillCard';
import SpotlightCard from '../components/SpotlightCard';
import { portfolioData } from '../data/portfolioData';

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

const Skills = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24 pb-20">
      
      {/* Page Header */}
      <section className="pt-12 text-center max-w-3xl mx-auto">
        <FadeUp>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Technology <span className="text-neon-primary">Stack</span>
          </h1>
          <p className="text-lg text-slate-400 font-light">
            The programming languages, frameworks, and tools I use to architect modern web applications.
          </p>
        </FadeUp>
      </section>

      {/* Skills Grid */}
      <section>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {portfolioData.skills.map((skill, index) => (
            <FadeUp key={skill.name} delay={index * 0.05}>
              <SkillCard skill={skill} />
            </FadeUp>
          ))}
        </div>
      </section>

      {/* What I Do Section */}
      <section>
        <SpotlightCard className="p-8 md:p-16 text-center">
          <FadeUp className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">System Capabilities</h2>
          </FadeUp>

          <div className="space-y-4 md:space-y-6 text-left max-w-4xl mx-auto">
            {[
              { num: '01', title: 'Client-Side', desc: 'React.js, state management, animations, responsive UIs' },
              { num: '02', title: 'Server-Side', desc: 'Node.js, Express, REST APIs, authentication, data processing' },
              { num: '03', title: 'Database', desc: 'MongoDB, Mongoose, NoSQL schemas, fast queries, data integrity' },
            ].map((item, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="bg-[#0f0f0f] rounded-2xl p-4 md:p-6 border border-white/10 group hover:border-cyan-500/30 transition-colors">
                  <div className="flex items-start gap-4">
                    <span className="text-cyan-400 font-bold text-lg md:text-xl shrink-0">{item.num}</span>
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-slate-400 text-sm md:text-base">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </SpotlightCard>
      </section>
    </div>
  );
};

export default Skills;
