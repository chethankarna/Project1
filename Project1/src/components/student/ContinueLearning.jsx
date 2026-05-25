import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, Zap, FlaskConical, Microscope, ArrowRight } from 'lucide-react';
import { courses } from '../../data/courses';

const iconMap = {
  Maths: Calculator,
  Physics: Zap,
  Chemistry: FlaskConical,
  'General Science': Microscope,
};

const gradientMap = {
  Maths: 'linear-gradient(135deg, #667EEA, #764BA2)',
  Physics: 'linear-gradient(135deg, #4776E6, #8E54E9)',
  Chemistry: 'linear-gradient(135deg, #0BA360, #3CBA92)',
  'General Science': 'linear-gradient(135deg, #11998E, #38EF7D)',
};

const labelColorMap = {
  Maths: '#4F46E5',
  Physics: '#F59E0B',
  Chemistry: '#10B981',
  'General Science': '#3B82F6',
};

export default function ContinueLearning() {
  const navigate = useNavigate();
  const [animatedProgress, setAnimatedProgress] = useState({});

  useEffect(() => {
    const timer = setTimeout(() => {
      const targetProgress = {};
      courses.slice(0, 4).forEach((course) => {
        targetProgress[course.id] = course.progress;
      });
      setAnimatedProgress(targetProgress);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_rgba(79,70,229,0.05)] mb-6 select-none transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Section Header */}
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-[17px] font-bold text-[#1E1B4B]">Continue Learning</h4>
        <div 
          onClick={() => navigate('/courses')}
          className="group flex items-center gap-1 text-[13px] text-[#4F46E5] font-semibold cursor-pointer"
        >
          <span>View All</span>
          <ArrowRight
            size={14}
            className="transition-all duration-300 group-hover:translate-x-[2px]"
          />
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="flex gap-5 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
        {courses.slice(0, 4).map((course) => {
          const IconComponent = iconMap[course.subject] || Calculator;
          const bgGradient = gradientMap[course.subject] || gradientMap['Maths'];
          const labelColor = labelColorMap[course.subject] || '#4F46E5';

          return (
            <div
              key={course.id}
              onClick={() => navigate(course.isPremium ? '/payment' : `/course/${course.id}`)}
              className="min-w-[260px] max-w-[260px] bg-white border border-[#F0EDFF] rounded-2xl overflow-hidden flex-shrink-0 snap-start cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Card Thumbnail */}
              <div
                className="h-[140px] relative flex items-center justify-center"
                style={{ background: bgGradient }}
              >
                <IconComponent
                  size={32}
                  className="text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
                />
                {/* Grade Badge */}
                <div className="absolute top-[10px] left-[10px] bg-black/30 backdrop-blur-md border border-white/20 rounded-full px-[10px] py-[3px] text-[11px] text-white font-semibold">
                  {course.grade}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4">
                {/* Subject Label */}
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.06em] block mb-[6px]"
                  style={{ color: labelColor }}
                >
                  {course.subject}
                </span>

                {/* Course Title */}
                <h5 className="text-sm font-bold text-[#1E1B4B] leading-snug mb-3 line-clamp-2 h-10">
                  {course.title}
                </h5>

                {/* Teacher Row */}
                <div className="flex items-center gap-2 mb-[14px]">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-[9px] text-white font-bold flex-shrink-0 select-none">
                    {course.teacherInitials}
                  </div>
                  <span className="text-[12px] text-[#6B7280] truncate">
                    {course.teacher}
                  </span>
                </div>

                <div className="h-[1px] bg-[#F0EDFF] mb-3" />

                {/* Progress Section */}
                <div className="flex justify-between items-center text-xs text-[#6B7280] mb-[6px] font-medium">
                  <span>{course.progress}% completed</span>
                  <span>
                    {course.completedLessons}/{course.lessons} lessons
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-[6px] bg-[#F0EDFF] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] transition-all"
                    style={{
                      width: `${animatedProgress[course.id] || 0}%`,
                      transitionDuration: '1000ms',
                      transitionTimingFunction: 'ease-out',
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
