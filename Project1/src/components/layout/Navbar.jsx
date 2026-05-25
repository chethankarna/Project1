import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Menu, X } from 'lucide-react';

const navLinks = ['Home', 'Courses', 'Grades', 'Pricing', 'About'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-500 ${
        scrolled
          ? 'bg-[#0F0A2E]/85 backdrop-blur-[20px] border-b border-white/[0.08]'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#4F46E5] to-[#7C3AED]">
            <GraduationCap size={22} className="text-white" />
          </div>
          <span className="text-white font-bold text-[22px]">Project1</span>
        </div>

        {/* Center Nav Links — Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-white/75 hover:text-white hover:underline underline-offset-4 decoration-indigo-400 transition-all duration-300 cursor-pointer"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right — Action Buttons — Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => navigate('/login')}
            className="text-sm font-semibold text-white/85 hover:text-white px-4 py-2 rounded-[10px] hover:bg-white/[0.08] hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Log in
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="text-sm font-semibold text-white bg-[#4F46E5] px-5 py-[9px] rounded-[10px] hover:bg-[#4338CA] hover:scale-105 active:scale-95 hover:shadow-[0_4px_14px_rgba(79,70,229,0.4)] transition-all duration-200"
          >
            Sign Up
          </button>
        </div>

        {/* Hamburger — Mobile */}
        <button
          className="md:hidden text-white w-11 h-11 flex items-center justify-center rounded-lg hover:bg-white/[0.08] transition-all duration-300 border-none bg-transparent cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`absolute top-[72px] left-0 right-0 md:hidden overflow-hidden transition-all duration-300 bg-[#1E1B4B] rounded-b-2xl shadow-xl ${
          mobileOpen ? 'max-h-[450px] py-5 px-6 border-b border-white/[0.08]' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-white/75 hover:text-white transition-all duration-300 cursor-pointer flex items-center min-h-[44px] py-2"
              onClick={() => setMobileOpen(false)}
            >
              {link}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-3">
            <button
              onClick={() => {
                setMobileOpen(false);
                navigate('/login');
              }}
              className="w-full text-sm font-semibold text-white/85 hover:text-white py-3 min-h-[44px] rounded-[10px] hover:bg-white/[0.08] bg-transparent border border-white/20 transition-all duration-300 flex items-center justify-center cursor-pointer"
            >
              Log in
            </button>
            <button
              onClick={() => {
                setMobileOpen(false);
                navigate('/signup');
              }}
              className="w-full text-sm font-semibold text-white bg-[#4F46E5] py-3 min-h-[44px] rounded-[10px] hover:bg-[#4338CA] border-none transition-all duration-300 flex items-center justify-center cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

