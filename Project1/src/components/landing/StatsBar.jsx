import { useEffect, useState, useRef } from 'react';
import { Users, GraduationCap, PlayCircle, FileText } from 'lucide-react';

export default function StatsBar() {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [studentsCount, setStudentsCount] = useState(0);
  const [lessonsCount, setLessonsCount] = useState(0);
  const [papersCount, setPapersCount] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 1500; // ms
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quad
      const easeProgress = progress * (2 - progress);

      setStudentsCount(Math.floor(easeProgress * 10000));
      setLessonsCount(Math.floor(easeProgress * 500));
      setPapersCount(Math.floor(easeProgress * 200));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setStudentsCount(10000);
        setLessonsCount(500);
        setPapersCount(200);
      }
    };

    requestAnimationFrame(animate);
  }, [hasAnimated]);

  const stats = [
    {
      id: 'students',
      icon: Users,
      value: `${studentsCount.toLocaleString()}+`,
      label: 'Active Students',
      iconBg: 'bg-[#4F46E5]/[0.08]',
      iconColor: 'text-[#4F46E5]',
      hoverIconBg: 'hover:bg-[#4F46E5]/15',
    },
    {
      id: 'curriculum',
      icon: GraduationCap,
      value: 'Grade 3–12',
      label: 'Full Curriculum',
      iconBg: 'bg-[#10B981]/[0.08]',
      iconColor: 'text-[#10B981]',
      hoverIconBg: 'hover:bg-[#10B981]/15',
      skipAnim: true,
    },
    {
      id: 'lessons',
      icon: PlayCircle,
      value: `${lessonsCount}+`,
      label: 'Video Lessons',
      iconBg: 'bg-[#F59E0B]/[0.08]',
      iconColor: 'text-[#F59E0B]',
      hoverIconBg: 'hover:bg-[#F59E0B]/15',
    },
    {
      id: 'papers',
      icon: FileText,
      value: `${papersCount}+`,
      label: 'Question Papers',
      iconBg: 'bg-[#EC4899]/[0.08]',
      iconColor: 'text-[#EC4899]',
      hoverIconBg: 'hover:bg-[#EC4899]/15',
    },
  ];

  return (
    <div className="bg-[#F8F7FF] px-6 flex justify-center w-full" ref={containerRef}>
      <div className="max-w-[1280px] w-full bg-white border border-[#F0EDFF] rounded-[24px] px-6 sm:px-12 py-9 shadow-[0_4px_24px_rgba(79,70,229,0.08),0_1px_3px_rgba(0,0,0,0.04)] -mt-10 relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-y-0">
        {stats.map((stat, idx) => {
          const IconComponent = stat.icon;
          return (
            <div
              key={stat.id}
              className={`flex flex-col items-center text-center px-8 cursor-default group transition-all duration-300 ${
                idx < 3 ? 'lg:border-r lg:border-[#F0EDFF]' : ''
              }`}
            >
              <div
                className={`w-[52px] h-[52px] rounded-[14px] flex items-center justify-center transition-all duration-300 ${stat.iconBg} ${stat.iconColor} ${stat.hoverIconBg}`}
              >
                <IconComponent size={24} />
              </div>
              <span
                className={`text-[28px] font-extrabold text-[#1E1B4B] mt-3 tracking-tight transition-opacity duration-500 ${
                  stat.skipAnim || hasAnimated ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {stat.skipAnim ? 'Grade 3–12' : stat.value}
              </span>
              <span className="text-sm text-[#6B7280] font-medium mt-1">
                {stat.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
