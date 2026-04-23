import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PortfolioData } from '../types';
import { Users, Award, Zap, Image as ImageIcon } from 'lucide-react';

interface LeadershipProps {
  activities: PortfolioData['clubActivities'];
}

export default function Leadership({ activities }: LeadershipProps) {
  return (
    <section id="leadership" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 dark:text-white">Club Activities</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {activities.map((club, i) => (
            <motion.div
              key={club.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-1 dark:text-white">{club.name}</h3>
                  <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-bold rounded-full uppercase tracking-wider">
                    {club.role}
                  </span>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-700 flex items-center justify-center">
                  <Users className="text-slate-400 dark:text-slate-300" />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                    <Zap size={18} className="text-accent" /> Projects Organized
                  </h4>
                  <ul className="space-y-2">
                    {club.activities.map((act, idx) => (
                      <li key={idx} className="text-slate-600 dark:text-slate-300 text-sm flex gap-2">
                        <span className="text-accent">•</span> {act}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                    <Award size={18} className="text-accent" /> Skills Developed
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {club.skillsDeveloped.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {club.gallery && club.gallery.length > 0 && (
                  <div className="pt-4">
                    <Link to={`/gallery/${club.id}`} className="flex items-center gap-2 text-accent font-bold text-sm hover:gap-3 transition-all inline-flex">
                      <ImageIcon size={18} /> View Photos
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
