import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bot,
  PlayCircle,
  FileText,
  ClipboardList,
  TrendingUp,
  Calendar,
  ArrowRight,
} from 'lucide-react';

const features = [
  {
    id: 1,
    icon: Bot,
    gradient: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
    title: 'AI Study Assistant',
    description:
      'Get instant answers to any subject question. EduBot AI is available 24/7 to help you understand difficult concepts.',
  },
  {
    id: 2,
    icon: PlayCircle,
    gradient: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    title: 'Video Lessons',
    description:
      'Watch high quality video lessons for every topic, chapter by chapter, at your own pace from any device.',
  },
  {
    id: 3,
    icon: FileText,
    gradient: 'linear-gradient(135deg, #10B981, #059669)',
    title: 'Question Paper Generator',
    description:
      'Generate custom question papers by grade, subject, topic, and difficulty. Download as PDF instantly.',
  },
  {
    id: 4,
    icon: ClipboardList,
    gradient: 'linear-gradient(135deg, #EC4899, #F43F5E)',
    title: 'Online Tests & Quizzes',
    description:
      'Test your knowledge after every topic with auto-graded quizzes. Get instant scores and detailed feedback.',
  },
  {
    id: 5,
    icon: TrendingUp,
    gradient: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
    title: 'Progress Tracking',
    description:
      'Track your learning journey with subject-wise progress bars, completion stats, and performance insights.',
  },
  {
    id: 6,
    icon: Calendar,
    gradient: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
    title: 'Exam Slots',
    description:
      'Never miss an exam. View your weekly and monthly exam schedule in one place and prepare ahead of time.',
  },
];

export default function FeaturesSection() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0F0A2E] py-24 px-6 flex justify-center w-full relative overflow-hidden"
    >
      {/* Background Orbs */}
      <div
        className="absolute rounded-full pointer-events-none top-[-100px] right-[-100px] w-[500px] h-[500px]"
        style={{
          background: 'radial-gradient(circle, rgba(79,70,229,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none bottom-[-100px] left-[-100px] w-[600px] h-[600px]"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1280px] w-full relative z-10 flex flex-col items-center">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center">
          <div className="inline-block text-[13px] font-bold text-[#A5B4FC] uppercase tracking-[0.08em] bg-white/10 border border-[#A5B4FC]/20 rounded-full px-4 py-[5px] mb-4">
            Platform Features
          </div>
          <h2
            className="font-extrabold text-white tracking-tight mb-3"
            style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}
          >
            Everything You Need to Excel
          </h2>
          <p className="text-base text-[#A5B4FC]/75 mb-16">
            Powerful tools designed to make learning effective, engaging, and results-driven.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.id}
                className={`bg-white/[0.04] border border-white/[0.08] rounded-[20px] p-8 flex flex-col items-start cursor-pointer hover:bg-white/[0.07] hover:border-[#4F46E5]/50 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(79,70,229,0.2)] transition-all duration-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{
                  transitionDuration: '500ms',
                  transitionDelay: `${idx * 80}ms`,
                }}
              >
                {/* Icon Container */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: feature.gradient }}
                >
                  <IconComponent size={26} className="text-white" />
                </div>

                {/* Title */}
                <h3 className="text-[17px] font-bold text-white mb-[10px]">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#A5B4FC]/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 w-full bg-[#4F46E5]/15 border border-[#4F46E5]/30 rounded-[24px] px-10 py-12 text-center flex flex-col items-center">
          <h3
            className="font-extrabold text-white mb-3"
            style={{ fontSize: 'clamp(22px, 3vw, 32px)' }}
          >
            Ready to Start Your Learning Journey?
          </h3>
          <p className="text-base text-[#A5B4FC]/75 mb-7 max-w-lg">
            Join 10,000+ students already learning smarter with Project1.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => navigate('/signup')}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-white bg-[#4F46E5] px-8 py-[14px] rounded-xl border-none cursor-pointer hover:bg-[#4338CA] hover:scale-105 active:scale-95 hover:shadow-[0_8px_25px_rgba(79,70,229,0.45)] transition-all duration-200"
            >
              Get Started Free
              <ArrowRight size={18} />
            </button>
            <button className="inline-flex items-center gap-2 text-[15px] font-semibold text-white bg-transparent border-[1.5px] border-white/30 px-8 py-[14px] rounded-xl cursor-pointer hover:bg-white/[0.08] hover:border-white/60 hover:scale-105 active:scale-95 transition-all duration-200">
              View All Courses
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
