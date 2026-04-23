import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Skills', href: '/skills' },
    { name: 'Field visits', href: '/experience' },
    { name: 'Club Activities', href: '/leadership' },
    { name: 'Research', href: '/research' },
    { name: 'Certifications', href: '/certifications' },
    { name: 'Reflection', href: '/reflection' },
    { name: 'Career Goals', href: '/career-goals' },
    { name: 'Contact', href: '/contact' },
  ];

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 w-full z-50 glass border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex justify-between items-center">
        <Link 
          to="/"
          onClick={handleNavClick}
          className="text-xl font-serif font-bold tracking-tight dark:text-white"
        >
          KS
        </Link>
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 dark:text-white">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Backstop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
          />
        )}
      </AnimatePresence>

      {/* Desktop/Mobile Sidebar Navigation */}
      <nav className={`fixed z-50 top-0 left-0 h-full w-64 bg-slate-50 dark:bg-[#0f172a] border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-12">
            <Link 
              to="/"
              onClick={handleNavClick}
              className="text-3xl font-serif font-bold tracking-tight dark:text-white"
            >
              KS
            </Link>
            <div className="hidden lg:block">
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
            </div>
          </div>

          <div className="flex flex-col space-y-2 flex-1">
            {navLinks.map((link, i) => {
              const isActive = link.href === '/' ? location.pathname === '/' : location.pathname.startsWith(link.href);
              return (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.href}
                    onClick={handleNavClick}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive 
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 text-xs text-slate-500 dark:text-slate-500 font-medium px-4">
            © {new Date().getFullYear()} Kaveesha Senarathna.
          </div>
        </div>
      </nav>
    </>
  );
}
