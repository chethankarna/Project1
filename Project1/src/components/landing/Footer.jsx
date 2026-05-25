import {
  GraduationCap,
  Video,
  Send,
  Camera,
  Code,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0F0A2E] pt-16 px-6 flex flex-col items-center justify-center w-full">
      <div className="max-w-[1280px] w-full">
        {/* Top Section — 4 Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/[0.08]">
          {/* Column 1 — Brand */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-4 select-none">
              <div className="bg-[#4F46E5] p-[10px] rounded-xl flex items-center justify-center text-white">
                <GraduationCap size={24} />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Project1</span>
            </div>
            <p className="text-sm text-[#A5B4FC]/70 leading-relaxed max-w-[220px] mb-6">
              Learn Smarter, Grade by Grade.
            </p>
            {/* Social Icons Row */}
            <div className="flex items-center gap-3">
              {[
                { icon: Video, url: '#' },
                { icon: Send, url: '#' },
                { icon: Camera, url: '#' },
                { icon: Code, url: '#' },
              ].map((soc, idx) => {
                const IconComponent = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.url}
                    className="w-[38px] h-[38px] bg-white/[0.06] border border-white/[0.1] rounded-[10px] flex items-center justify-center text-white hover:bg-[#4F46E5]/30 hover:border-[#4F46E5]/50 transition-all duration-300"
                  >
                    <IconComponent size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h4 className="text-[13px] font-bold text-white uppercase tracking-[0.08em] mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {['Home', 'Courses', 'Grades', 'Pricing', 'About Us', 'Contact'].map((link) => (
                <li key={link}>
                  <span className="text-sm text-[#A5B4FC]/70 hover:text-white cursor-pointer transition-colors duration-300">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Subjects */}
          <div>
            <h4 className="text-[13px] font-bold text-white uppercase tracking-[0.08em] mb-5">
              Subjects
            </h4>
            <ul className="flex flex-col gap-3">
              {['Mathematics', 'Physics', 'Chemistry', 'General Science'].map((subject) => (
                <li key={subject}>
                  <span className="text-sm text-[#A5B4FC]/70 hover:text-white cursor-pointer transition-colors duration-300">
                    {subject}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 className="text-[13px] font-bold text-white uppercase tracking-[0.08em] mb-5">
              Contact Us
            </h4>
            <ul className="flex flex-col gap-[14px]">
              <li className="flex items-center gap-[10px]">
                <Mail size={16} className="text-[#A5B4FC] flex-shrink-0" />
                <span className="text-sm text-[#A5B4FC]/70">support@project1.in</span>
              </li>
              <li className="flex items-center gap-[10px]">
                <Phone size={16} className="text-[#A5B4FC] flex-shrink-0" />
                <span className="text-sm text-[#A5B4FC]/70">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-[10px]">
                <MapPin size={16} className="text-[#A5B4FC] flex-shrink-0" />
                <span className="text-sm text-[#A5B4FC]/70">Hyderabad, Telangana, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center py-6 gap-3 flex-wrap">
          <span className="text-[13px] text-[#A5B4FC]/50">
            &copy; 2026 Project1. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <span className="text-[13px] text-[#A5B4FC]/50 hover:text-[#A5B4FC]/90 cursor-pointer transition-colors duration-300">
              Privacy Policy
            </span>
            <span className="text-[13px] text-[#A5B4FC]/50 hover:text-[#A5B4FC]/90 cursor-pointer transition-colors duration-300">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
