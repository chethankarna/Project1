import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UploadCloud,
  FileText,
  BarChart2,
  Calendar,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Topbar from './Topbar';

const teacherNavItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/teacher-dashboard' },
  { name: 'My Classes', icon: Users, path: '/teacher-classes' },
  { name: 'Upload Content', icon: UploadCloud, path: '/teacher-upload' },
  { name: 'Question Papers', icon: FileText, path: '/question-paper' },
  { name: 'Student Reports', icon: BarChart2, path: '/teacher-reports' },
  { name: 'Exam Slots', icon: Calendar, path: '/exam-slots' },
  { name: 'Settings', icon: Settings, path: '/settings' },
];

function TeacherSidebar({ isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen }) {
  const location = useLocation();
  const navigate = useNavigate();

  const renderNavItems = (items) => {
    return items.map((item) => {
      const Icon = item.icon;
      const isActive =
        location.pathname === item.path ||
        (item.path !== '/teacher-dashboard' && location.pathname.startsWith(item.path));

      return (
        <div
          key={item.name}
          onClick={() => {
            navigate(item.path);
            setIsMobileOpen(false);
          }}
          className={`group relative flex items-center gap-3 px-3 py-[11px] rounded-xl mb-[2px] cursor-pointer transition-all duration-300 ${
            isActive
              ? 'bg-[#4F46E5] text-white font-semibold shadow-[0_4px_12px_rgba(79,70,229,0.4)]'
              : 'text-[#C7D2FE]/60 hover:bg-[#4F46E5]/15 hover:text-[#C7D2FE]'
          }`}
        >
          <Icon
            size={20}
            className={`flex-shrink-0 transition-colors duration-300 ${
              isActive ? 'text-white' : 'text-[#C7D2FE]/60 group-hover:text-[#C7D2FE]'
            }`}
          />
          <span
            className={`text-sm font-medium transition-all duration-300 whitespace-nowrap ${
              isCollapsed ? 'lg:opacity-0 lg:w-0 overflow-hidden' : 'opacity-100 w-auto'
            } ${isActive ? 'text-white' : 'text-[#C7D2FE]/60 group-hover:text-[#C7D2FE]'}`}
          >
            {item.name}
          </span>

          {/* Collapsed Tooltip */}
          {isCollapsed && (
            <div className="absolute left-[76px] bg-[#1E1B4B] border border-white/10 rounded-lg px-3 py-[6px] text-xs text-white opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-lg z-50 whitespace-nowrap hidden lg:block">
              {item.name}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <>
      {/* Mobile Sidebar Backdrop Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-39 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-[#1E1B4B] flex flex-col z-40 transition-all duration-300 border-r border-white/5 select-none ${
          isCollapsed ? 'w-[72px]' : 'w-[260px]'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* LOGO SECTION */}
        <div className="p-5 flex items-center gap-3 border-b border-white/[0.06] flex-shrink-0 h-16">
          <div className="w-10 h-10 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-xl flex items-center justify-center text-white flex-shrink-0">
            <GraduationCap size={20} />
          </div>
          <span
            className={`text-lg font-bold text-white tracking-tight transition-all duration-300 ${
              isCollapsed ? 'lg:opacity-0 lg:w-0 overflow-hidden' : 'opacity-100 w-auto'
            }`}
          >
            EduPath
          </span>
        </div>

        {/* NAVIGATION SECTION */}
        <nav className="flex-1 p-3 overflow-y-auto scrollbar-none">
          {/* Teacher Menu */}
          <div>
            <div
              className={`text-[10px] font-bold text-white/30 uppercase tracking-[0.1em] px-2 mb-2 mt-4 transition-all duration-300 ${
                isCollapsed ? 'lg:opacity-0 lg:h-0 lg:overflow-hidden' : 'opacity-100 h-auto'
              }`}
            >
              Teacher Menu
            </div>
            {renderNavItems(teacherNavItems)}
          </div>
        </nav>

        {/* BOTTOM USER PROFILE CARD */}
        <div className="p-3 border-t border-white/[0.06] flex-shrink-0 bg-white/[0.01]">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.05] border border-white/[0.08]">
            <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-sm text-white font-bold flex-shrink-0 select-none">
              RP
            </div>
            <div
              className={`flex-1 transition-all duration-300 min-w-0 ${
                isCollapsed ? 'lg:opacity-0 lg:w-0 lg:hidden' : 'opacity-100'
              }`}
            >
              <h5 className="text-[13px] font-bold text-white truncate leading-normal">
                Mr. Rajesh Kumar
              </h5>
              <p className="text-[12px] text-[#C7D2FE]/60 truncate leading-normal mt-[2px]">
                Teacher
              </p>
            </div>
            <button
              onClick={() => navigate('/login')}
              title="Logout"
              className={`w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer text-[#C7D2FE]/40 hover:bg-red-500/15 hover:text-[#EF4444] transition-all duration-300 flex-shrink-0 ${
                isCollapsed ? 'lg:hidden' : 'block'
              }`}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>

        {/* COLLAPSE TOGGLE BUTTON */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute right-[-12px] top-20 w-6 h-6 bg-[#4F46E5] hover:bg-[#4338CA] border-2 border-[#1E1B4B] rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 z-50 text-white hidden md:flex"
        >
          {isCollapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>
    </>
  );
}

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
      {/* Teacher Sidebar */}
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
