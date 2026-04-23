import { motion } from 'motion/react';
import { PortfolioData } from '../types';
import { Target, Heart, GraduationCap, Star } from 'lucide-react';

interface AboutProps {
  data: PortfolioData['about'];
}

export default function About({ data }: AboutProps) {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 dark:text-white">Personal Profile</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-50 dark:bg-slate-800 p-8 md:p-10 rounded-3xl border border-slate-100 dark:border-slate-700 flex flex-col lg:flex-row gap-10 items-center mb-12"
        >
          {data.image && (
            <div className="w-full lg:w-1/3 shrink-0">
              <div className="aspect-square md:aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden shadow-lg relative">
                <img 
                  src={data.image} 
                  alt="About Me" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <GraduationCap className="text-accent" />
              </div>
              <h3 className="text-2xl font-bold dark:text-white">Educational Background</h3>
            </div>
            <div className="space-y-4">
              {data.background.map((paragraph, index) => (
                <p key={index} className="text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Career Goals Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 flex flex-col h-full"
          >
            <div className="flex items-center gap-3 mb-6">
              <Target className="text-accent shrink-0" />
              <h3 className="text-2xl font-bold dark:text-white">Career Goals</h3>
            </div>
            
            <ul className="space-y-4 flex-grow">
              {data.careerGoals.map((goal, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-400 text-sm text-justify">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  {goal}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Personal Values Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 flex flex-col h-full"
          >
            <div className="flex items-center gap-3 mb-6">
              <Heart className="text-accent shrink-0" />
              <h3 className="text-2xl font-bold dark:text-white">Personal Values</h3>
            </div>
            
            <ul className="space-y-4 flex-grow">
              {data.personalValues.map((value, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-400 text-sm text-justify">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0" />
                  {value}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Interests Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 flex flex-col h-full"
          >
            <div className="flex items-center gap-3 mb-6">
              <Star className="text-accent shrink-0" />
              <h3 className="text-2xl font-bold dark:text-white">Interests</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {data.interests.map(interest => (
                <span key={interest} className="px-3 py-2 bg-white dark:bg-slate-700 border border-slate-100 dark:border-slate-600 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300">
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
