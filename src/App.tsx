import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import CompleteSignup from './pages/CompleteSignup';
import BusinessProfile from './pages/BusinessProfile';
import Dashboard from './pages/Dashboard';
import { MediaHub } from './pages/MediaHub';
import DashboardProfile from './pages/DashboardProfile';
import DashboardServices from './pages/DashboardServices';
import DashboardStaff from './pages/DashboardStaff';
import DashboardBookings from './pages/DashboardBookings';
import DashboardBilling from './pages/DashboardBilling';
import Navbar from './components/Navbar';
import { PageTransition } from './components/Transitions';

import { AuthProvider } from './contexts/AuthContext';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/business/register" element={<PageTransition><Register /></PageTransition>} />
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/complete-signup" element={<PageTransition><CompleteSignup /></PageTransition>} />
        <Route path="/business/:slug" element={<PageTransition><BusinessProfile /></PageTransition>} />
        <Route path="/dashboard" element={<PageTransition><Dashboard /></PageTransition>} />
        <Route path="/dashboard/media" element={<PageTransition><MediaHub /></PageTransition>} />
        <Route path="/dashboard/profile" element={<PageTransition><DashboardProfile /></PageTransition>} />
        <Route path="/dashboard/services" element={<PageTransition><DashboardServices /></PageTransition>} />
        <Route path="/dashboard/staff" element={<PageTransition><DashboardStaff /></PageTransition>} />
        <Route path="/dashboard/bookings" element={<PageTransition><DashboardBookings /></PageTransition>} />
        <Route path="/dashboard/billing" element={<PageTransition><DashboardBilling /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen text-white/90 selection:bg-neon-cyan/30">
          <Navbar />
          <main>
            <AnimatedRoutes />
          </main>
          <footer className="py-20 px-6 border-t border-white/5 text-center text-white/20 text-[10px] font-black uppercase tracking-[0.5em] italic">
            <p>© {new Date().getFullYear()} SMART SLOTS PROTOCOL. ALL RIGHTS RESERVED.</p>
          </footer>
        </div>
      </AuthProvider>
    </Router>
  );
}
