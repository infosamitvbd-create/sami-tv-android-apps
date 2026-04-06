import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/Home';
import { LiveTVPage } from './pages/LiveTV';
import { SearchPage } from './pages/Search';
import { AdminPanel } from './pages/Admin';

// Simple placeholder pages
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center">
    <h1 className="text-2xl font-bold text-white mb-2">{title}</h1>
    <p className="text-gray-400">This feature is coming soon to Sami TV.</p>
  </div>
);

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/live" element={<LiveTVPage />} />
          <Route path="/settings" element={<AdminPanel />} />
        </Routes>
      </Layout>
    </Router>
  );
}
