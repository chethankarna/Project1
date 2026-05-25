import { useState, useEffect } from 'react';
import TeacherSidebar from './TeacherSidebar';
import Topbar from './Topbar';

export default function TeacherLayout({ children }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setIsMobileOpen(false);
      }
    };

    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sidebarWidth = isMobile ? '0px' : (isCollapsed ? '72px' : '260px');
  const mainWidth = isMobile ? '100%' : (isCollapsed ? 'calc(100% - 72px)' : 'calc(100% - 260px)');

  return (
    <div
      className="min-h-screen bg-[#F8F7FF] font-sans w-full max-w-full overflow-x-hidden"
      style={{ '--sidebar-width': sidebarWidth }}
    >
      {/* Teacher Sidebar Component */}
      <TeacherSidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area */}
      <div
        className="transition-all duration-300 min-h-screen flex flex-col overflow-x-hidden bg-[#F8F7FF]"
        style={{
          marginLeft: sidebarWidth,
          width: mainWidth,
        }}
      >
        {/* Topbar Component */}
        <Topbar
          isCollapsed={isCollapsed}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
        />

        {/* Dynamic Page Content */}
        <main className="pt-[88px] min-h-screen p-8 flex-1 overflow-x-hidden w-full box-border bg-[#F8F7FF]">
          {children}
        </main>
      </div>
    </div>
  );
}
