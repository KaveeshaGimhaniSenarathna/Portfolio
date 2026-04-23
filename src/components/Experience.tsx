import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { PortfolioData } from '../types';
import { Calendar, MapPin, Lightbulb, BookOpen, Image as ImageIcon, Award, X } from 'lucide-react';

interface ExperienceProps {
  experiences: PortfolioData['experiences'];
}

export default function Experience({ experiences }: ExperienceProps) {
  const [selectedCredential, setSelectedCredential] = useState<string | null>(null);

  return (
    <section id="experience" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 dark:text-white">Field Visits</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="space-y-16">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.organization}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              <div className="grid lg:grid-cols-5 gap-12 items-start">
                <div className="lg:col-span-2">
                  <div className="rounded-3xl overflow-hidden shadow-lg aspect-video lg:aspect-square">
                    <img 
                      src={exp.image} 
                      alt={exp.organization} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="lg:col-span-3 space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-accent font-bold text-sm uppercase tracking-widest mb-2">
                    <Calendar size={14} /> {exp.date}
                  </div>
                  <h3 className="text-3xl font-bold mb-2 dark:text-white">{exp.organization}</h3>
                  <div className="flex items-center gap-2 text-slate-400 font-medium">
                    <MapPin size={16} /> {exp.purpose}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                      <Lightbulb size={18} className="text-accent" /> Activities
                    </h4>
                    <ul className="space-y-2">
                      {exp.activities.map((act, idx) => (
                        <li key={idx} className="text-slate-600 dark:text-slate-300 text-sm flex gap-2">
                          <span className="text-accent">•</span> {act}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                      <BookOpen size={18} className="text-accent" /> Key Learnings
                    </h4>
                    <ul className="space-y-2">
                       {exp.observations.map((obs, idx) => (
                         <li key={idx} className="text-slate-600 dark:text-slate-300 text-sm flex gap-2">
                           <span className="text-accent">•</span> {obs}
                         </li>
                       ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  {exp.hasGallery && exp.id && (
                    <Link to={`/gallery/${exp.id}`} className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 font-bold text-sm transition-colors bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg">
                      <ImageIcon size={18} /> View Photos
                    </Link>
                  )}
                  {exp.credential && (
                    <button 
                      onClick={() => setSelectedCredential(exp.credential!)}
                      className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 font-bold text-sm transition-colors bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg"
                    >
                      <Award size={18} /> View Credential
                    </button>
                  )}
                </div>
              </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 w-full">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-slate-900 dark:text-white">Personal Reflection</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm italic leading-relaxed">"{exp.reflection}"</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Credential Modal */}
      <AnimatePresence>
        {selectedCredential && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCredential(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-900/95 backdrop-blur-sm"
          >
            <button
              onClick={() => setSelectedCredential(null)}
              className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full z-[101]"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full h-full flex items-center justify-center"
            >
              <img
                src={selectedCredential}
                alt="Credential"
                className="w-full h-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
