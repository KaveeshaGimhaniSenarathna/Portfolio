import { motion } from 'motion/react';
import { PortfolioData } from '../types';
import { Terminal, Wrench, Cpu } from 'lucide-react';

interface SkillsProps {
  skills: PortfolioData['skills'];
}

export default function Skills({ skills }: SkillsProps) {
  const getIcon = (category: string) => {
    switch (category) {
      case 'Programming Languages': return <Terminal className="text-accent" />;
      case 'Tools & Technologies': return <Wrench className="text-accent" />;
      case 'Networking': return <Cpu className="text-accent" />;
      default: return <Terminal className="text-accent" />;
    }
  };

  return (
    <section id="skills" className="section-padding text-slate-900 dark:text-white relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Technical Skills</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, i) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-8 rounded-3xl shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-700 flex items-center justify-center mb-6">
                {getIcon(skillGroup.category)}
              </div>
              <h3 className="text-xl font-bold mb-6">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map(skill => (
                  <span key={skill} className="px-4 py-2 bg-slate-50 dark:bg-slate-700 rounded-xl text-sm font-medium border border-slate-100 dark:border-slate-600 hover:border-accent/50 dark:hover:border-accent/50 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
