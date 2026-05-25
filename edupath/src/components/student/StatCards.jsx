import { useEffect, useState, useRef } from 'react';
import { BookOpen, CheckCircle, ClipboardList, Calendar, TrendingUp, Clock } from 'lucide-react';
import { currentStudent } from '../../data/students';

function AnimatedNumber({ value, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const end = parseInt(value, 10);
    if (start === end) {
      setCount(end);
      return;
    }
    const duration = 1200;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuad formula
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * (end - start) + start);
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [value, isVisible]);

  return <>{count}</>;
}

function StatCard({
  label,
  value,
  icon: Icon,
  iconBg,
  trend,
  trendColor,
  trendIcon: TrendIcon,
  delay,
}) {
  const [isVisible, setIsVisible] = useState(true);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`bg-white border border-[#F0EDFF] rounded-[20px] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_rgba(79,70,229,0.05)] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default flex flex-col justify-between ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: '500ms',
      }}
    >
      <div>
        {/* Top Row */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-[12px] font-bold text-[#6B7280] tracking-[0.06em] uppercase">
            {label}
          </span>
          <div
            className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center text-white"
            style={{ background: iconBg }}
          >
            <Icon size={18} />
          </div>
        </div>

        {/* Middle — Number */}
        <h3 className="text-[36px] font-bold text-[#1E1B4B] tracking-tight mb-2">
          <AnimatedNumber value={value} isVisible={isVisible} />
        </h3>
      </div>

      {/* Bottom — Trend Row */}
      <div className="flex items-center gap-[6px] mt-2">
        <TrendIcon size={14} style={{ color: trendColor }} />
        <span className="text-[13px] font-medium" style={{ color: trendColor }}>
          {trend}
        </span>
      </div>
    </div>
  );
}

export default function StatCards() {
  const cardsData = [
    {
      label: 'Courses Enrolled',
      value: currentStudent.coursesEnrolled,
      icon: BookOpen,
      iconBg: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
      trend: '+2 this month',
      trendColor: '#10B981',
      trendIcon: TrendingUp,
      delay: 0,
    },
    {
      label: 'Lessons Completed',
      value: currentStudent.lessonsCompleted,
      icon: CheckCircle,
      iconBg: 'linear-gradient(135deg, #10B981, #059669)',
      trend: '+12 this week',
      trendColor: '#10B981',
      trendIcon: TrendingUp,
      delay: 80,
    },
    {
      label: 'Tests Taken',
      value: currentStudent.testsTaken,
      icon: ClipboardList,
      iconBg: 'linear-gradient(135deg, #F59E0B, #EF4444)',
      trend: '+3 this week',
      trendColor: '#10B981',
      trendIcon: TrendingUp,
      delay: 160,
    },
    {
      label: 'Upcoming Exams',
      value: currentStudent.upcomingExams,
      icon: Calendar,
      iconBg: 'linear-gradient(135deg, #EC4899, #F43F5E)',
      trend: 'Next: May 25',
      trendColor: '#F59E0B',
      trendIcon: Clock,
      delay: 240,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
      {cardsData.map((card, idx) => (
        <StatCard key={idx} {...card} />
      ))}
    </div>
  );
}
