import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PortfolioData } from '../types';
import { ExternalLink, Code2, Layers, CheckCircle2, Target, Github, Image as ImageIcon, Wrench, Presentation } from 'lucide-react';

interface ProjectsProps {
  projects: PortfolioData['projects'];
}

export default function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 dark:text-white">Academic Projects</h2>
          <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
          <p className="mt-6 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            A selection of projects completed during my first and second years of university.
          </p>
        </div>

        <div className="grid gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
            >
              <div className="relative overflow-hidden aspect-video w-full">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <span className="text-white font-bold text-lg">{project.course}</span>
                </div>
              </div>

              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold dark:text-white">{project.title}</h3>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="p-2 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-accent hover:text-white transition-colors dark:text-white">
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex gap-3">
                    <Wrench size={18} className="text-accent shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tools & Technologies</p>
                      <p className="text-slate-600 dark:text-slate-300 text-sm">{project.tools.join(', ')}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Target size={18} className="text-accent shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Objective</p>
                      <p className="text-slate-600 dark:text-slate-300 text-sm">{project.objective}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Code2 size={18} className="text-accent shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Description</p>
                      <p className="text-slate-600 dark:text-slate-300 text-sm text-justify">{project.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Layers size={18} className="text-accent shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">My Role</p>
                      <p className="text-slate-600 dark:text-slate-300 text-sm text-justify">{project.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 size={18} className="text-accent shrink-0 mt-1" />
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Outcomes</p>
                      <p className="text-slate-600 dark:text-slate-300 text-sm text-justify mb-4">{project.outcomes}</p>
                      <div className="flex flex-wrap gap-3">
                        {project.link && (
                          <a 
                            href={project.link} 
                            target="_blank" 
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 hover:bg-accent text-accent hover:text-white rounded-xl font-bold text-xs transition-all"
                          >
                            <ExternalLink size={14} /> View Project Demo
                          </a>
                        )}
                        {project.github && (
                          <a 
                            href={project.github} 
                            target="_blank" 
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 rounded-xl font-bold text-xs transition-all"
                          >
                            <Github size={14} /> GitHub
                          </a>
                        )}
                        {project.hasGallery && project.id && (
                          <Link 
                            to={`/gallery/${project.id}`}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 rounded-xl font-bold text-xs transition-colors"
                          >
                            <ImageIcon size={14} /> View Photos
                          </Link>
                        )}
                        {project.presentation && (
                          <a 
                            href={project.presentation} 
                            target="_blank" 
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300 rounded-xl font-bold text-xs transition-colors"
                          >
                            <Presentation size={14} /> View Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
