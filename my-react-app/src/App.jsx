import headerStyles from './component/Header.module.css';
import LegacyBadge from './component/LegacyBadge';
import ProjectCard from './component/ProjectCard';
import Modal from './component/Modal';

const ContactForm = lazy(() => import('./component/ContactForm'));

      {/* React Portal Modal */}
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

