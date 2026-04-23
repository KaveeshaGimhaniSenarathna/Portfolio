import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Image as ImageIcon, X } from 'lucide-react';
import { portfolioData } from '../data';

declare global {
  interface Window {
    __USER_NAVIGATED__?: boolean;
  }
}

export default function Gallery() {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const club = portfolioData.clubActivities.find(c => c.id === id);
  const reflection = portfolioData.reflections.find(r => r.id === id);
  const experience = portfolioData.experiences.find(e => e.id === id);
  const project = portfolioData.projects.find(p => p.id === id);
  const research = portfolioData.research.find(r => r.id === id);

  const galleryItem = club || reflection || experience || project || research;

  if (!galleryItem) {
    return (
      <div className="min-h-screen pt-32 px-6 flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold dark:text-white mb-4">Gallery Not Found</h1>
        <Link to="/" className="text-accent flex items-center gap-2 hover:underline">
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>
    );
  }

  // Use photos from the data, or fallback to an empty array
  const photos = galleryItem.gallery || [];

  const title = club ? club.name : (reflection ? reflection.title : (experience?.organization || project?.title || research?.title));
  const backLink = club ? "/#leadership" : (reflection ? "/#reflections" : (experience ? "/#experience" : (project ? "/#projects" : (research ? "/#research" : "/#certifications"))));

  return (
    <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <Link 
          to={backLink} 
          onClick={() => { window.__USER_NAVIGATED__ = true; }}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-accent dark:text-slate-400 dark:hover:text-accent mb-8 transition-colors"
        >
          <ArrowLeft size={18} /> Back to Portfolio
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold dark:text-white mb-4">{title}</h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 flex items-center gap-2">
            <ImageIcon className="text-accent" /> Photo Gallery
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedImage(photo)}
              className="aspect-video rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <img 
                src={photo} 
                alt={`${title} photo ${index + 1}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Image Modal */}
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
                alt="Fullscreen View"
                className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
