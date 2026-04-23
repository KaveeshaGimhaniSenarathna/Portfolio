import { motion } from 'motion/react';
import { PortfolioData } from '../types';
import { Rocket, Flag, Layers } from 'lucide-react';

interface FutureDevelopmentProps {
  data: PortfolioData['futureDevelopment'];
}

export default function FutureDevelopment({ data }: FutureDevelopmentProps) {
  const icons = [Flag, Rocket, Layers];

  return (
    <section id="future" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 dark:text-white">Career Goals & Future Development</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {data.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 dark:bg-slate-800 p-8 flex flex-col rounded-3xl border border-slate-100 dark:border-slate-700 relative overflow-hidden"
              >
                <div className="absolute -right-6 -top-6 text-accent/10">
                  <Icon size={120} />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3 dark:text-white relative z-10">
                  <Icon className="text-accent" /> {item.title}
                </h3>
                
                {item.description && (
                  <p className="text-slate-600 dark:text-slate-300 font-medium mb-6 relative z-10">
                    {item.description}
                  </p>
                )}
                
                <ul className="space-y-4 relative z-10 flex-grow">
                  {item.items.map((line, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-400 text-sm leading-relaxed text-justify">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
