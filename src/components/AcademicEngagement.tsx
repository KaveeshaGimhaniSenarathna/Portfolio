import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { PortfolioData } from '../types';
import { Microscope, Award, BookCheck, Image as ImageIcon, X } from 'lucide-react';

interface AcademicEngagementProps {
  research: PortfolioData['research'];
  certifications: PortfolioData['certifications'];
}

export default function AcademicEngagement({ research, certifications }: AcademicEngagementProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="academic-engagement" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-12">
          {/* Research */}
          {research.length > 0 && (
            <motion.div
              id="research"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8 scroll-mt-24"
            >
              <div className="flex items-center gap-3">
                <Microscope className="text-accent" />
                <h3 className="text-2xl font-bold dark:text-white">Research and Academic Engagement</h3>
              </div>
              <div className="space-y-4">
                {research.map((res, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                    <p className="text-xs font-bold text-accent uppercase tracking-widest mb-1">{res.type}</p>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2">{res.title}</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">{res.organizer} • {res.date}</p>
                    <p className="text-slate-600 dark:text-slate-300 text-sm italic whitespace-pre-line">"{res.learnings}"</p>
                    {res.hasGallery && res.id && (
                      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                        <Link 
                          to={`/gallery/${res.id}`}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 rounded-xl font-bold text-xs transition-colors"
                        >
                          <ImageIcon size={14} /> View Photos
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <motion.div
              id="certifications"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-8 scroll-mt-24"
            >
              <div className="flex items-center gap-3">
                <BookCheck className="text-accent" />
                <h3 className="text-2xl font-bold dark:text-white">Certifications</h3>
              </div>
              <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {certifications.map((cert, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all flex flex-col h-full"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-700 flex items-center justify-center shrink-0">
                      <Award className="text-accent" size={20} />
                    </div>
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{cert.provider}</span>
                  </div>
                  
                  <h4 className="font-bold text-slate-900 dark:text-white text-base mb-4 flex-grow">{cert.title}</h4>
                  
                  <div className="mt-auto space-y-4">
                    <p className="text-slate-400 dark:text-slate-500 text-[10px] font-medium">Issued: {cert.date}</p>
                    {cert.image && (
                      <button 
                        onClick={() => setSelectedImage(cert.image!)}
                        className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 font-bold text-sm transition-colors bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg"
                      >
                        <ImageIcon size={18} /> View Credential
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-900/95 backdrop-blur-sm"
          >
            <button
              onClick={() => setSelectedImage(null)}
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
                src={selectedImage}
                alt="Certificate Credential"
                className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
