import { motion } from 'motion/react';
import { ArrowRight, UserCircle, GraduationCap, Building2, Library } from 'lucide-react';
import { PortfolioData } from '../types';

interface HeroProps {
  data: PortfolioData['personalInfo'];
}

export default function Hero({ data }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden dark:bg-slate-900">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-slate-200/50 dark:bg-slate-800/50 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-2 gap-12 items-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 dark:text-white">
            Hi, I'm <span className="text-accent">{data.fullName}</span>
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-lg font-medium leading-relaxed">
            {data.tagline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex justify-center items-center"
        >
          <div className="relative z-10 rounded-full overflow-hidden shadow-[0_0_60px_rgba(59,130,246,0.4)] dark:shadow-[0_0_60px_rgba(59,130,246,0.2)] border-8 border-white dark:border-slate-900 aspect-square w-full max-w-[350px]">
            <img 
              src={data.photo} 
              alt={data.fullName} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Card 1: Student ID */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-slate-700 flex items-center justify-center shrink-0">
              <UserCircle className="text-blue-500 dark:text-blue-400" size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Student ID</p>
              <p className="text-slate-900 dark:text-white font-bold leading-tight">{data.studentNumber}</p>
            </div>
          </div>

          {/* Card 2: Degree Program */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-slate-700 flex items-center justify-center shrink-0">
              <GraduationCap className="text-blue-500 dark:text-blue-400" size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Degree Program</p>
              <p className="text-slate-900 dark:text-white font-bold leading-tight text-sm md:text-base">{data.degree}</p>
            </div>
          </div>

          {/* Card 3: Faculty */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-slate-700 flex items-center justify-center shrink-0">
              <Library className="text-blue-500 dark:text-blue-400" size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Faculty</p>
              <p className="text-slate-900 dark:text-white font-bold leading-tight text-sm md:text-base">{data.faculty}</p>
            </div>
          </div>

          {/* Card 4: University */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-slate-700 flex items-center justify-center shrink-0">
              <Building2 className="text-blue-500 dark:text-blue-400" size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">University</p>
              <p className="text-slate-900 dark:text-white font-bold leading-tight text-sm md:text-base">{data.university}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
