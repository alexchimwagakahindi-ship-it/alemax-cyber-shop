import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import GamingZone from './pages/GamingZone';
import JerseyShop from './pages/JerseyShop';
import Printing from './pages/Printing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CyberServices from './pages/CyberServices';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<CyberServices />} />
          <Route path="/gaming" element={<GamingZone />} />
          <Route path="/shop" element={<JerseyShop />} />
          <Route path="/printing" element={<Printing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Dashboard />} />
          <Route path="/admin" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;