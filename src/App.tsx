/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import SkillsPage from './pages/SkillsPage';
import ExperiencePage from './pages/ExperiencePage';
import LeadershipPage from './pages/LeadershipPage';
import ResearchPage from './pages/ResearchPage';
import CertificationsPage from './pages/CertificationsPage';
import ReflectionPage from './pages/ReflectionPage';
import CareerGoalsPage from './pages/CareerGoalsPage';
import ContactPage from './pages/ContactPage';
import Gallery from './pages/Gallery';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <Router>
      <div className="flex min-h-screen bg-slate-50 dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main className="flex-1 w-full lg:pl-64 flex flex-col min-h-screen relative pt-16 lg:pt-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/leadership" element={<LeadershipPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/reflection" element={<ReflectionPage />} />
            <Route path="/career-goals" element={<CareerGoalsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/gallery/:id" element={<Gallery />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}


