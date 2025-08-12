import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Calculator from '@/components/Calculator';
import CurrencyConverter from '@/components/CurrencyConverter';
import UnitConverter from '@/components/UnitConverter';
import History from '@/components/History';
import Settings from '@/components/Settings';

export default function AppPage() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Calculator />} />
        <Route path="/currency" element={<CurrencyConverter />} />
        <Route path="/units" element={<UnitConverter />} />
        <Route path="/history" element={<History />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  );
}
