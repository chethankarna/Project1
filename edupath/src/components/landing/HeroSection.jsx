import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  PlayCircle,
  Star,
  Calculator,
  Zap,
  Users,
  CheckCircle,
} from 'lucide-react';

const avatars = [
  { initials: 'AS', gradient: 'linear-gradient(135deg, #4F46E5, #7C3AED)' },
  { initials: 'RK', gradient: 'linear-gradient(135deg, #7C3AED, #EC4899)' },
  { initials: 'PM', gradient: 'linear-gradient(135deg, #10B981, #059669)' },
  { initials: 'KN', gradient: 'linear-gradient(135deg, #F59E0B, #EF4444)' },
];

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen relative overflow-hidden flex items-center pt-[72px] bg-[#0F0A2E]">
      {/* Background Decorative Orbs */}
      <div
        className="absolute rounded-full pointer-events-none top-[-100px] left-[-100px] w-[600px] h-[600px]"
        style={{
          background: 'radial-gradient(circle, rgba(79,70,229,0.15) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none top-[-50px] right-[-150px] w-[700px] h-[700px]"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none bottom-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[400px]"
        style={{
          background: 'radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Hero Inner Layout */}
      <div className="max-w-[1280px] mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-[60px]">
        {/* Left Column — 55% */}
        <div className="w-full lg:w-[55%] relative z-10">
          {/* Top Badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-[14px] py-[6px] mb-6 border border-[#4F46E5]/30 bg-[#4F46E5]/15 fade-in-up"
            style={{
              animationDelay: '0ms',
            }}
          >
            <Sparkles size={14} className="text-[#A5B4FC]" />
            <span className="text-[13px] font-medium text-[#A5B4FC]">
              India&apos;s #1 K-12 Learning Platform
            </span>
          </div>

          {/* Main Heading */}
          <div className="mb-5 fade-in-up" style={{ animationDelay: '100ms' }}>
            <h1
              className="font-extrabold leading-[1.1] tracking-[-2px]"
              style={{ fontSize: 'clamp(42px, 5vw, 68px)' }}
            >
              <span className="text-white block">Learn Smarter,</span>
              <span className="block bg-gradient-to-r from-[#818CF8] via-[#C084FC] to-[#F472B6] bg-clip-text text-transparent">
                Grade by Grade
              </span>
            </h1>
          </div>

          {/* Subtext */}
          <p
            className="text-[17px] leading-[1.75] max-w-[480px] mb-9 text-[#A5B4FC]/85 fade-in-up"
            style={{
              animationDelay: '200ms',
            }}
          >
            Interactive video lessons, AI-powered study tools, and personalized
            learning paths designed for Grade 3 to Grade 12 students.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-3 mb-10 fade-in-up w-full sm:w-auto"
            style={{ animationDelay: '300ms' }}
          >
            <button
              onClick={() => navigate('/signup')}
              className="inline-flex items-center justify-center gap-2 text-[15px] font-semibold text-white bg-[#4F46E5] px-7 py-[14px] min-h-[44px] rounded-xl border-none cursor-pointer hover:bg-[#4338CA] hover:scale-[1.03] hover:shadow-[0_8px_25px_rgba(79,70,229,0.45)] transition-all duration-300 w-full sm:w-auto"
            >
              Get Started Free
              <ArrowRight size={18} />
            </button>
            <button
              className="inline-flex items-center justify-center gap-2 text-[15px] font-semibold text-white bg-transparent px-7 py-[13px] min-h-[44px] rounded-xl cursor-pointer border-[1.5px] border-white/35 hover:bg-white/[0.08] hover:border-white/60 transition-all duration-300 w-full sm:w-auto"
            >
              <PlayCircle size={18} />
              Browse Courses
            </button>
          </div>

          {/* Social Proof */}
          <div
            className="flex items-center gap-3 fade-in-up"
            style={{ animationDelay: '400ms' }}
          >
            {/* Avatar Group */}
            <div className="flex items-center">
              {avatars.map((av, i) => (
                <div
                  key={av.initials}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold text-white border-2 border-[#0F0A2E] relative"
                  style={{
                    background: av.gradient,
                    marginLeft: i > 0 ? '-12px' : '0',
                    zIndex: avatars.length - i,
                  }}
                >
                  {av.initials}
                </div>
              ))}
            </div>

            {/* Stars */}
            <div className="flex items-center gap-[2px]">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className="text-[#F59E0B]"
                  fill="#F59E0B"
                />
              ))}
            </div>

            {/* Trusted text */}
            <span className="text-[13px] text-[#A5B4FC]/75">
              Trusted by 10,000+ students
            </span>
          </div>
        </div>

        {/* Right Column — 45% — Floating Hero Card (Hidden on mobile) */}
        <div className="w-full lg:w-[45%] relative z-10 hidden md:flex justify-center">
          <div className="float-animation relative w-full max-w-[420px]">
            {/* Main Card */}
            <div className="rounded-3xl p-7 bg-white/[0.07] border border-white/[0.12] backdrop-blur-[20px] shadow-[0_25px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)]">
              {/* Card Header */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[13px] font-medium text-white/50">
                  Continue Learning
                </span>
                <span className="text-xs font-semibold text-indigo-400 cursor-pointer">
                  View All
                </span>
              </div>

              {/* Course Row 1 */}
              <div className="flex items-center gap-3 py-3 border-b border-white/[0.08]">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-[#667EEA] to-[#764BA2]">
                  <Calculator size={20} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    Mathematics — Trigonometry
                  </p>
                  <p className="text-xs mt-[2px] text-white/45">
                    Grade 11 &bull; Dr. Priya Sharma
                  </p>
                  <div className="w-full h-1 rounded-full mt-2 bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#4F46E5]"
                      style={{ width: '72%' }}
                    />
                  </div>
                </div>
              </div>

              {/* Course Row 2 */}
              <div className="flex items-center gap-3 py-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-[#4776E6] to-[#8E54E9]">
                  <Zap size={20} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    Physics — Laws of Motion
                  </p>
                  <p className="text-xs mt-[2px] text-white/45">
                    Grade 11 &bull; Mr. Ravi Kumar
                  </p>
                  <div className="w-full h-1 rounded-full mt-2 bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#4F46E5]"
                      style={{ width: '45%' }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-[6px]">
                  <Users size={16} className="text-indigo-400" />
                  <span className="text-xs text-white/50">
                    10K+ Students Learning
                  </span>
                </div>
                <div className="flex items-center gap-[6px]">
                  <div className="w-2 h-2 rounded-full bg-[#10B981]" />
                  <span className="text-xs text-[#10B981]">Live Now</span>
                </div>
              </div>
            </div>

            {/* Floating Badge 1 — Quiz Passed (top right) */}
            <div className="absolute flex items-center gap-2 bg-white rounded-[14px] px-[14px] py-[10px] -top-4 -right-4 shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
              <CheckCircle size={18} className="text-[#10B981] flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#1E1B4B] leading-tight">
                  Quiz Passed!
                </p>
                <p className="text-[11px] text-[#6B7280] mt-[1px]">
                  Score: 95%
                </p>
              </div>
            </div>

            {/* Floating Badge 2 — Students (bottom left) */}
            <div className="absolute flex items-center gap-2 bg-[#4F46E5] rounded-[14px] px-4 py-[10px] -bottom-4 -left-4 shadow-[0_8px_24px_rgba(79,70,229,0.4)]">
              <Users size={16} className="text-white flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold text-white leading-tight">
                  10K+ Students
                </p>
                <p className="text-[11px] text-white/70">
                  Learning daily
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

