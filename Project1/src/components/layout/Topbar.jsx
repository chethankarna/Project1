import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Search, Moon, Bell, ChevronDown, GraduationCap } from 'lucide-react';

const titleMap = {
  '/student-dashboard': 'Dashboard',
  '/courses': 'My Courses',
  '/progress': 'Progress Tracker',
  '/exam-slots': 'Exam Slots',
  '/question-paper': 'Question Papers',
  '/quiz': 'Tests & Quizzes',
  '/ai-assistant': 'AI Assistant',
  '/settings': 'Settings',
};

const notificationsData = [
  { id: 1, text: 'New quiz available in Physics', time: '2 minutes ago' },
  { id: 2, text: 'Exam slot scheduled for Friday', time: '1 hour ago' },
  { id: 3, text: 'Your Maths paper is ready', time: '3 hours ago' },
];

export default function Topbar({
  isCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}) {
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute dynamic header title
  const currentTitle = titleMap[location.pathname] || 'Dashboard';

  return (
    <header
      className="fixed top-0 right-0 h-16 bg-white border-b border-[#F0EDFF] z-30 flex items-center px-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 select-none"
      style={{
        left: isMobileOpen
          ? '0px'
          : 'var(--sidebar-width, 260px)',
      }}
    >
      <div className="w-full flex items-center justify-between">
        {/* LEFT SECTION */}
        <div className="flex items-center gap-3">
          {/* Hamburger (Mobile/Tablet) */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden p-2.5 w-11 h-11 flex items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F8F7FF] border-none bg-transparent cursor-pointer transition-all duration-300"
          >
            <Menu size={22} />
          </button>

          {/* School Logo (Mobile only) */}
          <div className="flex md:hidden items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#4F46E5] to-[#7C3AED]">
              <GraduationCap size={16} className="text-white" />
            </div>
            <span className="text-[#1E1B4B] font-bold text-[15px] leading-none">Project1</span>
          </div>

          {/* Dynamic Title (Desktop only) */}
          <h2 className="hidden md:block text-xl font-bold text-[#1E1B4B] tracking-tight whitespace-nowrap">
            {currentTitle}
          </h2>
        </div>

        {/* CENTER SECTION — Search Bar (Desktop only) */}
        <div className="hidden md:block w-[360px] relative">
          <Search
            size={16}
            className="text-[#9CA3AF] absolute left-[14px] top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search courses, subjects, topics..."
            className="w-full py-[10px] pl-10 pr-4 bg-[#F8F7FF] border-1.5 border-[#F0EDFF] focus:border-[#4F46E5] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:shadow-[0_0_0_3px_rgba(79,70,229,0.08)] transition-all duration-300 font-sans"
          />
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-2">
          {/* Dark Mode UI-only Toggle (Desktop only) */}
          <button className="hidden md:flex w-[38px] h-[38px] rounded-lg border-1.5 border-[#F0EDFF] bg-transparent text-[#6B7280] hover:bg-[#F8F7FF] items-center justify-center cursor-pointer transition-all duration-300">
            <Moon size={16} />
          </button>

          {/* Notification Button & Dropdown (Desktop only) */}
          <div className="relative hidden md:block" ref={dropdownRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="w-[38px] h-[38px] rounded-lg border-1.5 border-[#F0EDFF] bg-transparent text-[#6B7280] hover:bg-[#F8F7FF] flex items-center justify-center cursor-pointer relative transition-all duration-300"
            >
              <Bell size={16} />
              {/* Unread indicator red dot */}
              <div className="absolute top-2 right-2 w-[6px] h-[6px] bg-[#EF4444] rounded-full border border-white" />
            </button>

            {/* Notification Dropdown Menu */}
            {showNotifications && (
              <div className="absolute top-12 right-0 w-[320px] bg-white border border-[#F0EDFF] rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] p-4 z-[100] animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[15px] font-bold text-[#1E1B4B]">Notifications</span>
                  <span
                    onClick={() => setShowNotifications(false)}
                    className="text-xs text-[#4F46E5] font-semibold cursor-pointer hover:underline"
                  >
                    Mark all read
                  </span>
                </div>

                <div className="flex flex-col">
                  {notificationsData.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 p-[10px_8px] rounded-lg hover:bg-[#F8F7FF] cursor-pointer transition-all duration-300"
                    >
                      <div className="w-[8px] h-[8px] rounded-full bg-[#4F46E5] flex-shrink-0 mt-[6px]" />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-[#1E1B4B] leading-tight">
                          {item.text}
                        </p>
                        <span className="text-[11px] text-[#9CA3AF] mt-1 block">
                          {item.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Card (Initials only on Mobile) */}
          <div className="flex items-center gap-[10px] p-[6px] md:p-[6px_10px_6px_6px] rounded-xl border-1.5 border-[#F0EDFF] hover:bg-[#F8F7FF] hover:border-[#E5E7EB] cursor-pointer transition-all duration-300">
            <div className="w-[34px] h-[34px] rounded-full bg-gradient-to-br from-[#4F46E5] to-[#EC4899] flex items-center justify-center text-xs text-white font-bold select-none">
              AS
            </div>
            <div className="hidden md:block text-left">
              <p className="text-[13px] font-bold text-[#1E1B4B] leading-tight">Aarav Sharma</p>
              <p className="text-[12px] text-[#6B7280] leading-none mt-[2px]">Grade 11</p>
            </div>
            <ChevronDown size={14} className="text-[#9CA3AF] hidden md:block" />
          </div>
        </div>
      </div>
    </header>
  );
}
