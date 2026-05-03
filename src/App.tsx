/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Layout from './components/Layout';
import Onboarding from './components/Onboarding';
import AuthLanding from './components/AuthLanding';
import Login from './components/Login';
import Signup from './components/Signup';
import ProfileSetup from './components/ProfileSetup';
import Dashboard from './components/Dashboard';
import LiveMonitor from './components/LiveMonitor';
import HistoryScreen from './components/History';
import ReadingDetails from './components/ReadingDetails';
import Reports from './components/Reports';
import Profile from './components/Profile';
import Settings from './components/Settings';
import Assistant from './components/Assistant';
import Environmental from './components/Environmental';
import Emergency from './components/Emergency';
import MedicationSchedule from './components/MedicationSchedule';
import DeviceManagement from './components/DeviceManagement';
import ShareData from './components/ShareData';
import Account from './components/Account';
import DeviceSimulator from './components/DeviceSimulator';

function AnimatedRoutes() {
  const location = useLocation();
  
  // Determine title and layout props based on path
  const getLayoutProps = (path: string) => {
    switch (path) {
      case '/dashboard': return { title: "Leo's Tracker", rightElement: <ProfileAvatar /> };
      case '/monitor': return { title: 'Live Monitor', showBack: true };
      case '/history': return { title: 'Reading History' };
      case '/reading-details': return { title: 'Reading Details', showBack: true };
      case '/reports': return { title: 'Reports & Analytics' };
      case '/profile': return { title: 'Child Profile', rightElement: <button className="text-primary font-bold">Edit</button> };
      case '/settings': return { title: 'Settings', showBack: true };
      case '/assistant': return { title: 'Health Assistant', showBack: true };
      case '/environmental': return { title: 'Environmental Tracking', showBack: true };
      case '/meds': return { title: 'Medication Schedule', showBack: true };
      case '/devices': return { title: 'Device Management', showBack: true };
      case '/share': return { title: 'Share Data', showBack: true };
      case '/account': return { title: 'Account & Subscription', showBack: true };
      default: return {};
    }
  };

  const layoutProps = getLayoutProps(location.pathname);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<ScreenWrapper><Onboarding /></ScreenWrapper>} />
        <Route path="/auth-landing" element={<ScreenWrapper><AuthLanding /></ScreenWrapper>} />
        <Route path="/login" element={<ScreenWrapper><Login /></ScreenWrapper>} />
        <Route path="/signup" element={<ScreenWrapper><Signup /></ScreenWrapper>} />
        <Route path="/profile-setup" element={<ScreenWrapper><ProfileSetup /></ScreenWrapper>} />
        
        <Route path="/dashboard" element={<LayoutWrapper {...layoutProps}><Dashboard /></LayoutWrapper>} />
        <Route path="/monitor" element={<LayoutWrapper {...layoutProps}><LiveMonitor /></LayoutWrapper>} />
        <Route path="/history" element={<LayoutWrapper {...layoutProps}><HistoryScreen /></LayoutWrapper>} />
        <Route path="/reading-details" element={<LayoutWrapper {...layoutProps}><ReadingDetails /></LayoutWrapper>} />
        <Route path="/reports" element={<LayoutWrapper {...layoutProps}><Reports /></LayoutWrapper>} />
        <Route path="/profile" element={<LayoutWrapper {...layoutProps}><Profile /></LayoutWrapper>} />
        <Route path="/settings" element={<LayoutWrapper {...layoutProps}><Settings /></LayoutWrapper>} />
        <Route path="/meds" element={<LayoutWrapper {...layoutProps}><MedicationSchedule /></LayoutWrapper>} />
        <Route path="/devices" element={<LayoutWrapper {...layoutProps}><DeviceManagement /></LayoutWrapper>} />
        <Route path="/share" element={<LayoutWrapper {...layoutProps}><ShareData /></LayoutWrapper>} />
        <Route path="/account" element={<LayoutWrapper {...layoutProps}><Account /></LayoutWrapper>} />
        
        <Route path="/assistant" element={<ScreenWrapper><Assistant /></ScreenWrapper>} />
        <Route path="/environmental" element={<LayoutWrapper {...layoutProps}><Environmental /></LayoutWrapper>} />
        <Route path="/emergency" element={<ScreenWrapper><Emergency /></ScreenWrapper>} />
        <Route path="/sim" element={<DeviceSimulator />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

function ScreenWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

function LayoutWrapper({ children, ...props }: any) {
  return (
    <Layout {...props}>
      <ScreenWrapper>{children}</ScreenWrapper>
    </Layout>
  );
}

function ProfileAvatar() {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      className="w-10 h-10 rounded-full overflow-hidden bg-primary/20 flex items-center justify-center border-2 border-white shadow-sm"
    >
      <img 
        alt="Child Profile" 
        className="w-full h-full object-cover" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC76r62nnNS7c0Q7NOFE8Z73kDpTjB61d8ah3_17PMmtJoNLq6zB7YVYLVwZktnkV-V-L_70QvHJrzdhaS2axt5cat19yEs1fIT4wEXX5X59W9Ly0-cEX-N54YqTCKBxIOg-mKzebdbp1-CEQ7b4N5wsKnjyyhTpqESsp1OXc7wELSm1W-fHzkeatqSDNty-3glfQqH3liMl5E_wVtoofdZLt3IoaJemE160mCqAAPgHNOpM6xgrTqkTpek7qEvXeKrgJrs-UvhbCg" 
        referrerPolicy="no-referrer"
      />
    </motion.div>
  );
}

export default function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

