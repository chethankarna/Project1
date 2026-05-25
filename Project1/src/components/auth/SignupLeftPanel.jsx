import { GraduationCap, PlayCircle, FileText, Bot, TrendingUp, Star } from 'lucide-react';

const features = [
  {
    icon: PlayCircle,
    title: '500+ Video Lessons',
    subtitle: 'From Grade 3 to Grade 12',
  },
  {
    icon: FileText,
    title: 'Question Paper Generator',
    subtitle: 'Custom papers in seconds',
  },
  {
    icon: Bot,
    title: 'AI Study Assistant',
    subtitle: '24/7 doubt clearing',
  },
  {
    icon: TrendingUp,
    title: 'Progress Tracking',
    subtitle: 'Know exactly where you stand',
  },
];

const avatars = [
  { initials: 'AS', gradient: 'linear-gradient(135deg, #4F46E5, #7C3AED)' },
  { initials: 'KM', gradient: 'linear-gradient(135deg, #10B981, #059669)' },
  { initials: 'SR', gradient: 'linear-gradient(135deg, #EC4899, #F43F5E)' },
  { initials: 'RP', gradient: 'linear-gradient(135deg, #3B82F6, #1D4ED8)' },
];

export default function SignupLeftPanel() {
  return (
    <div className="flex flex-col justify-between p-12 h-screen sticky top-0 overflow-hidden bg-gradient-to-br from-[#0F0A2E] via-[#1E1B4B] to-[#7C3AED] select-none">
      {/* Decorative Orbs */}
      <div
        className="absolute rounded-full pointer-events-none top-[-80px] right-[-80px] w-[350px] h-[350px]"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none bottom-[-80px] left-[-80px] w-[400px] h-[400px]"
        style={{
          background: 'radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)',
        }}
      />

      {/* TOP — LOGO */}
      <div className="flex items-center gap-3 relative z-10">
        <div className="w-11 h-11 bg-white/15 border border-white/20 rounded-xl flex items-center justify-center text-white">
          <GraduationCap size={22} />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">Project1</span>
      </div>

      {/* MIDDLE — MAIN CONTENT */}
      <div className="relative z-10 my-auto">
        <h1
          className="font-extrabold text-white tracking-tight leading-[1.1]"
          style={{ fontSize: 'clamp(32px, 3vw, 44px)' }}
        >
          Start learning
        </h1>
        <h1
          className="font-extrabold tracking-tight leading-[1.1] mb-4"
          style={{
            fontSize: 'clamp(32px, 3vw, 44px)',
            background: 'linear-gradient(135deg, #818CF8, #F472B6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          for free today.
        </h1>
        <p className="text-base text-[#A5B4FC]/80 leading-relaxed mb-10 max-w-[360px]">
          Join 10,000+ students already learning Maths, Physics, and Chemistry on Project1.
        </p>

        {/* Feature List */}
        <div className="flex flex-col gap-5">
          {features.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <div key={idx} className="flex items-center gap-[14px]">
                <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0 text-white">
                  <IconComponent size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white leading-tight">
                    {feat.title}
                  </h4>
                  <p className="text-[13px] text-[#A5B4FC]/65 mt-[2px] leading-tight">
                    {feat.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* BOTTOM — SOCIAL PROOF */}
      <div className="bg-white/[0.06] border border-white/[0.1] rounded-2xl p-5 relative z-10 max-w-[400px] w-full">
        {/* Top Row */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[13px] text-white font-semibold">Join our students</span>
          {/* Overlapping Avatars */}
          <div className="flex items-center -space-x-3">
            {avatars.map((av, idx) => (
              <div
                key={idx}
                className="w-[30px] h-[30px] rounded-full border border-[#1E1B4B] flex items-center justify-center text-[10px] text-white font-bold select-none"
                style={{ background: av.gradient }}
              >
                {av.initials}
              </div>
            ))}
          </div>
        </div>

        {/* Rating Row */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-[1px]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={13} className="text-[#F59E0B]" fill="#F59E0B" />
            ))}
          </div>
          <span className="text-[13px] text-white font-semibold">4.9 out of 5</span>
          <span className="text-xs text-[#A5B4FC]/60">(2,400+ reviews)</span>
        </div>
      </div>
    </div>
  );
}
