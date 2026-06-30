import type React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import NotificationToast from '../components/NotificationToast';
import { useAppContext } from '../context/AppContext';
import { cn } from '../utils/helpers';

const MainLayout: React.FC = () => {
  const { sidebarCollapsed } = useAppContext();

  return (
    <div className="min-h-screen layout-bg">
      <Navbar />
      <Sidebar />
      <NotificationToast />

      <main
        className={cn(
          'pt-16 min-h-screen transition-all duration-300 ease-in-out',
          sidebarCollapsed ? 'lg:pl-[70px]' : 'lg:pl-64'
        )}
      >
        <div className="p-4 lg:p-6 max-w-[1600px] mx-auto animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
