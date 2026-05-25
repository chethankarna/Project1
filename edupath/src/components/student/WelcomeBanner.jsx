import { useEffect, useState } from 'react';
import { Sun, GraduationCap, Zap } from 'lucide-react';
import { currentStudent } from '../../data/students';

export default function WelcomeBanner() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className={`w-full bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#EC4899] rounded-[20px] p-8 md:p-9 flex flex-col md:flex-row items-start md:items-center justify-between relative overflow-hidden mb-6 select-none transition-all duration-500 ease-out ${
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* Background Decorative Circles */}
      <div
        className="absolute rounded-full pointer-events-none top-[-40px] right-[120px] w-[180px] h-[180px]"
        style={{ background: 'rgba(255,255,255,0.05)' }}
      />
      <div
        className="absolute rounded-full pointer-events-none bottom-[-60px] right-[60px] w-[240px] h-[240px]"
        style={{ background: 'rgba(255,255,255,0.04)' }}
      />

      {/* LEFT CONTENT */}
      <div className="relative z-10 flex-1">
        {/* Greeting row */}
        <div className="flex items-center gap-[10px] mb-2 flex-wrap">
          <Sun size={20} className="text-[#FDE68A] animate-pulse" />
          <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
            Good morning, {currentStudent.name.split(' ')[0]}
          </h2>
          {/* Grade Badge */}
          <div className="inline-flex items-center bg-white/15 border border-white/25 rounded-full px-3 py-[4px] text-xs text-white font-semibold ml-2">
            <GraduationCap size={13} className="mr-[5px] text-white" />
            {currentStudent.grade}
          </div>
        </div>

        {/* Motivational text */}
        <p className="text-sm text-white/80 leading-relaxed max-w-[480px]">
          You are making excellent progress. Keep it up and reach your goals!
        </p>
      </div>

      {/* RIGHT CONTENT — Quick stats pills & Zap decoration */}
      <div className="relative z-10 flex items-center gap-4 mt-6 md:mt-0 flex-shrink-0 w-full md:w-auto justify-start md:justify-end hidden md:flex">
        {/* Pill 1 */}
        <div className="bg-white/12 border border-white/20 rounded-[14px] p-[12px_20px] text-center min-w-[110px]">
          <span className="text-xl md:text-2xl font-extrabold text-white block">
            {currentStudent.lessonsCompleted}
          </span>
          <span className="text-[11px] text-white/70 block mt-[2px] font-medium uppercase tracking-wider">
            Lessons Done
          </span>
        </div>

        {/* Pill 2 */}
        <div className="bg-white/12 border border-white/20 rounded-[14px] p-[12px_20px] text-center min-w-[110px]">
          <span className="text-xl md:text-2xl font-extrabold text-white block">72%</span>
          <span className="text-[11px] text-white/70 block mt-[2px] font-medium uppercase tracking-wider">
            Avg. Score
          </span>
        </div>

        {/* Decorative Zap Icon */}
        <div className="text-white/8 ml-2 hidden lg:block flex-shrink-0">
          <Zap size={64} />
        </div>
      </div>
    </div>
  );
}
