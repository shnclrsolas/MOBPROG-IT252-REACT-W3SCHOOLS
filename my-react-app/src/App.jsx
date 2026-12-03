
import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import headerStyles from './component/Header.module.css';
import LegacyBadge from './component/LegacyBadge';
import ProjectCard from './component/ProjectCard';
import Modal from './component/Modal';
import withLogger from './hoc/withLogger';
import './styles/global.css';
import './styles/variables.scss';

const ContactForm = lazy(() => import('./component/ContactForm'));

const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const PortfolioContent = () => {
  const { state, dispatch } = useContext(ThemeContext);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  const projects = [
    { id: 1, title: "APC Shuttle Tracker", course: "MOBPROG", techStack: ["React Native", "Firebase"], isCompleted: true },
    { id: 2, title: "Makati Cafeteria Queue App", course: "WEBPROG", techStack: ["React", "Node.js"], isCompleted: false },
    { id: 3, title: "SoCIT Org Portal", course: "SYSARCH", techStack: ["React", "Sass"], isCompleted: true }
  ];

  useEffect(() => {
    document.title = state.darkMode ? "APC Portfolio (Dark)" : "APC Portfolio (Light)";
  }, [state.darkMode]);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => filter === 'ALL' ? true : p.isCompleted);
  }, [filter]);

  const handleSelectProject = useCallback((title) => {
    setSelectedProject(title);
  }, []);

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div style={{ 
      backgroundColor: state.darkMode ? '#121212' : '#f9f9f9', 
      color: state.darkMode ? '#ffffff' : '#121212',
      minHeight: '100vh' 
    }}>
      <LegacyBadge />
      
      <nav className={headerStyles.navbar}>
        <h2>Sheena Clarisse Solas | APC</h2>
        <div>
          <Link to="/" style={{ color: 'white', marginRight: '15px' }}>Projects</Link>
          <Link to="/contact" style={{ color: 'white', marginRight: '15px' }}>Contact</Link>
          <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
            {state.darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={
            <>
              <div style={{ marginBottom: '1rem' }}>
                <button onClick={() => handleFilterChange('ALL')}>All Projects</button>
                <button onClick={() => handleFilterChange('COMPLETED')} style={{ marginLeft: '10px' }}>Completed Only</button>
                {isPending && <span> Filtering...</span>}
              </div>

              <div className="project-grid">
                {filteredProjects.map((proj) => (
                  <LoggedProjectCard 
                    key={proj.id} 
                    {...proj} 
                    onSelect={handleSelectProject} 
                  />
                ))}
              </div>
            </>
          } />

          <Route path="/contact" element={
            <Suspense fallback={<div>Loading Contact Form...</div>}>
              <ContactForm />
            </Suspense>
          } />
        </Routes>
      </main>

      <Modal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        projectTitle={selectedProject} 
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
