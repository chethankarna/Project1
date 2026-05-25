import { useEffect, useState, useRef } from 'react';
import { GraduationCap, BookOpen, PlayCircle } from 'lucide-react';

const steps = [
  {
    step: 1,
    title: 'Choose Your Grade',
    description:
      'Select your grade from Grade 3 to Grade 12. The platform automatically shows the right subjects and content for your level.',
    icon: GraduationCap,
    iconColor: 'text-[#4F46E5]',
  },
  {
    step: 2,
    title: 'Pick a Subject',
    description:
      'Browse Maths, Physics, Chemistry, or General Science. Every subject has structured chapters and topics to follow.',
    icon: BookOpen,
    iconColor: 'text-[#10B981]',
  },
  {
    step: 3,
    title: 'Start Learning',
    description:
      'Watch video lessons, take topic quizzes, generate question papers, and track your progress — all in one place.',
    icon: PlayCircle,
    iconColor: 'text-[#F59E0B]',
  },
];

export default function HowItWorksSection() {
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
      className="bg-[#F8F7FF] py-24 px-6 flex justify-center w-full"
    >
      <div className="max-w-[1280px] w-full flex flex-col items-center">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center">
          <div className="inline-block text-[13px] font-bold text-[#4F46E5] uppercase tracking-[0.08em] bg-[#4F46E5]/[0.08] border border-[#4F46E5]/15 rounded-full px-4 py-[5px] mb-4">
            How It Works
          </div>
          <h2
            className="font-extrabold text-[#1E1B4B] tracking-tight mb-3"
            style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}
          >
            Start Learning in 3 Simple Steps
          </h2>
          <p className="text-base text-[#6B7280] mb-16">
            Getting started with Project1 is quick, easy, and completely free.
          </p>
        </div>

        {/* Steps Row */}
        <div className="relative w-full grid grid-cols-1 lg:grid-cols-3 gap-y-16 lg:gap-y-0 items-start">
          {/* Connecting dashed line (desktop only) */}
          <div
            className="hidden lg:block absolute top-10 left-[calc(16.67%+40px)] right-[calc(16.67%+40px)] h-[2px] z-0"
            style={{
              background:
                'repeating-linear-gradient(90deg, #C7D2FE 0px, #C7D2FE 8px, transparent 8px, transparent 16px)',
            }}
          />

          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.step}
                className={`flex flex-col items-center text-center px-8 relative z-10 transition-all duration-700 ease-out ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                {/* Number badge / Icon circle */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-white border-2 border-[#EDE9FE] flex items-center justify-center shadow-[0_4px_16px_rgba(79,70,229,0.1)] hover:border-[#4F46E5] transition-all duration-300 group cursor-default">
                    <IconComponent size={32} className={`${step.iconColor}`} />
                  </div>
                  {/* Step number badge */}
                  <div className="absolute -top-2 -right-2 w-[26px] h-[26px] bg-[#4F46E5] rounded-full border-2 border-white flex items-center justify-center text-[11px] text-white font-bold">
                    {step.step}
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="text-lg font-bold text-[#1E1B4B] mb-3">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-[15px] text-[#6B7280] leading-relaxed max-w-[260px]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
