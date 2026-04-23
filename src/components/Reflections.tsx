import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PortfolioData } from '../types';
import { Quote, MessageSquare, Image as ImageIcon } from 'lucide-react';

interface ReflectionsProps {
  reflections: PortfolioData['reflections'];
}

export default function Reflections({ reflections }: ReflectionsProps) {
  return (
    <section id="reflections" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 dark:text-white">University Reflections</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {reflections.map((ref, i) => (
            <motion.div
              key={ref.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col gap-4"
            >
              <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 relative h-full flex flex-col">
                <Quote className="absolute top-8 right-8 text-slate-100 dark:text-slate-700" size={48} />
              
                <h3 className="text-xl font-bold mb-6 flex items-start gap-3 dark:text-white relative z-10">
                  <MessageSquare className="text-accent shrink-0 mt-1" size={24} /> 
                  {ref.title}
                </h3>

                <div className="space-y-4 flex-grow relative z-10">
                  {ref.description.map((para, idx) => (
                    <p key={idx} className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed text-justify">
                      {para}
                    </p>
                  ))}
                </div>

                {ref.hasGallery && ref.id && (
                  <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                    <Link to={`/gallery/${ref.id}`} className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 font-bold text-sm transition-colors">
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
