import { useLocation, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  LayoutDashboard,
  BarChart2,
  Users,
  PlayCircle,
  ClipboardList,
  CreditCard,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const overviewItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/admin-dashboard' },
  { name: 'Analytics', icon: BarChart2, path: '/admin-analytics' },
];

const managementItems = [
  { name: 'Students', icon: GraduationCap, path: '/admin-students' },
  { name: 'Teachers', icon: Users, path: '/admin-teachers' },
  { name: 'Content', icon: PlayCircle, path: '/admin-content' },
  { name: 'Exams', icon: ClipboardList, path: '/admin-exams' },
];

const financeItems = [
  { name: 'Payments', icon: CreditCard, path: '/admin-payments' },
];

const accountItems = [
  { name: 'Settings', icon: Settings, path: '/admin-settings' },
];

export default function AdminSidebar({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}) {
  const location = useLocation();
  const navigate = useNavigate();

  const renderNavItems = (items) => {
    return items.map((item) => {
      const Icon = item.icon;
      const isActive =
        location.pathname === item.path ||
        (item.path !== '/admin-dashboard' && location.pathname.startsWith(item.path));

      return (
        <div
          key={item.name}
          onClick={() => {
            navigate(item.path);
            setIsMobileOpen(false);
          }}
          className={`group relative flex items-center gap-3 px-3 py-[11px] rounded-xl mb-[2px] cursor-pointer transition-all duration-300 ${
            isActive
              ? 'bg-[#EF4444] text-white font-semibold shadow-[0_4px_12px_rgba(239,68,68,0.3)]'
              : 'text-[#94A3B8]/70 hover:bg-white/5 hover:text-[#94A3B8]'
          }`}
        >
          <Icon
            size={20}
            className={`flex-shrink-0 transition-colors duration-300 ${
              isActive ? 'text-white' : 'text-[#94A3B8]/70 group-hover:text-[#94A3B8]'
            }`}
          />
          <span
            className={`text-sm font-medium transition-all duration-300 whitespace-nowrap overflow-hidden ${
              isCollapsed ? 'lg:max-w-0 lg:opacity-0' : 'max-w-[200px] opacity-100'
            } ${isActive ? 'text-white' : 'text-[#94A3B8]/70 group-hover:text-[#94A3B8]'}`}
          >
            {item.name}
          </span>

          {/* Collapsed Tooltip */}
          {isCollapsed && (
            <div className="absolute left-[76px] bg-[#0F0A2E] border border-white/10 rounded-lg px-3 py-[6px] text-xs text-white opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-lg z-50 whitespace-nowrap hidden lg:block">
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
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-[#0F0A2E] flex flex-col z-50 transition-all duration-300 border-r border-white/5 select-none ${
          isCollapsed ? 'w-[72px]' : 'w-[260px]'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* LOGO SECTION */}
        <div className="p-5 flex flex-col justify-center border-b border-white/[0.06] flex-shrink-0 min-h-[96px]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] rounded-xl flex items-center justify-center text-white flex-shrink-0">
              <GraduationCap size={20} />
            </div>
            <span
              className={`text-lg font-bold text-white tracking-tight transition-all duration-300 overflow-hidden ${
                isCollapsed ? 'lg:max-w-0 lg:opacity-0' : 'max-w-[200px] opacity-100'
              }`}
            >
              Project1
            </span>
          </div>
          {!isCollapsed && (
            <div className="mt-2 text-left">
              <span className="inline-block bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/20 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                Admin Panel
              </span>
            </div>
          )}
        </div>

        {/* NAVIGATION SECTION */}
        <nav className="flex-1 p-3 overflow-y-auto scrollbar-none">
          {/* Overview Group */}
          <div>
            <div
              className={`text-[10px] font-bold text-white/30 uppercase tracking-[0.1em] px-2 mb-2 mt-4 transition-all duration-300 overflow-hidden whitespace-nowrap ${
                isCollapsed ? 'lg:max-w-0 lg:opacity-0' : 'max-w-[200px] opacity-100'
              }`}
            >
              Overview
            </div>
            {renderNavItems(overviewItems)}
          </div>

          {/* Management Group */}
          <div>
            <div
              className={`text-[10px] font-bold text-white/30 uppercase tracking-[0.1em] px-2 mb-2 mt-6 transition-all duration-300 overflow-hidden whitespace-nowrap ${
                isCollapsed ? 'lg:max-w-0 lg:opacity-0' : 'max-w-[200px] opacity-100'
              }`}
            >
              Management
            </div>
            {renderNavItems(managementItems)}
          </div>

          {/* Finance Group */}
          <div>
            <div
              className={`text-[10px] font-bold text-white/30 uppercase tracking-[0.1em] px-2 mb-2 mt-6 transition-all duration-300 overflow-hidden whitespace-nowrap ${
                isCollapsed ? 'lg:max-w-0 lg:opacity-0' : 'max-w-[200px] opacity-100'
              }`}
            >
              Finance
            </div>
            {renderNavItems(financeItems)}
          </div>

          {/* Account Group */}
          <div>
            <div
              className={`text-[10px] font-bold text-white/30 uppercase tracking-[0.1em] px-2 mb-2 mt-6 transition-all duration-300 overflow-hidden whitespace-nowrap ${
                isCollapsed ? 'lg:max-w-0 lg:opacity-0' : 'max-w-[200px] opacity-100'
              }`}
            >
              Account
            </div>
            {renderNavItems(accountItems)}
          </div>
        </nav>

        {/* BOTTOM USER PROFILE CARD */}
        <div className="p-3 border-t border-white/[0.06] flex-shrink-0 bg-white/[0.01]">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.05] border border-white/[0.08]">
            <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-[#EF4444] to-[#DC2626] flex items-center justify-center text-sm text-white font-bold flex-shrink-0 select-none">
              SA
            </div>
            <div
              className={`flex-1 transition-all duration-300 min-w-0 ${
                isCollapsed ? 'lg:opacity-0 lg:w-0 lg:hidden' : 'opacity-100'
              }`}
            >
              <h5 className="text-[13px] font-bold text-white truncate leading-normal">
                Super Admin
              </h5>
              <div className="flex items-center mt-[4px] min-w-0">
                <span className="bg-[#EF4444]/15 text-[#EF4444] text-[10px] font-bold rounded-full px-2 py-0.5 whitespace-nowrap block truncate">
                  Administrator
                </span>
              </div>
            </div>
            <button
              onClick={() => navigate('/login')}
              title="Logout"
              className={`w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer text-white/40 hover:bg-red-500/15 hover:text-[#EF4444] transition-all duration-300 flex-shrink-0 ${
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
          className="absolute right-[-12px] top-20 w-6 h-6 bg-[#EF4444] hover:bg-[#DC2626] border-2 border-[#0F0A2E] rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 z-50 text-white hidden md:flex"
        >
          {isCollapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>
    </>
  );
}
