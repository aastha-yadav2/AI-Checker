import type React from 'react';
import { Outlet } from 'react-router-dom';
import LandingNavbar from '../components/LandingNavbar';

const LandingLayout: React.FC = () => {
  return (
    <div className="min-h-screen layout-bg">
      <LandingNavbar />
      <main className="pt-16 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
};

export default LandingLayout;
