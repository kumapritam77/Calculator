import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import LandingPage from '@/pages/LandingPage';
import AppPage from '@/pages/AppPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app/*" element={<AppPage />} />
        </Routes>
        <Toaster 
          position="top-right" 
          richColors 
          theme="system"
          closeButton
        />
      </div>
    </Router>
  );
}

export default App;
