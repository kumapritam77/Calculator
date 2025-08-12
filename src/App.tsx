import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import Layout from '@/components/Layout';
import Calculator from '@/components/Calculator';
import CurrencyConverter from '@/components/CurrencyConverter';
import UnitConverter from '@/components/UnitConverter';
import History from '@/components/History';
import Settings from '@/components/Settings';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
        <Layout>
          <Routes>
            <Route path="/" element={<Calculator />} />
            <Route path="/currency" element={<CurrencyConverter />} />
            <Route path="/units" element={<UnitConverter />} />
            <Route path="/history" element={<History />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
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
