import { useEffect, useState } from 'react';
import { Calculator, Zap, FlaskConical, ArrowRight } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { currentStudent } from '../../data/students';

const subjectConfigs = {
  Maths: {
    icon: Calculator,
    iconBg: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
    color: '#4F46E5',
    barGradient: 'linear-gradient(90deg, #4F46E5, #7C3AED)',
  },
  Physics: {
    icon: Zap,
    iconBg: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    color: '#F59E0B',
    barGradient: 'linear-gradient(90deg, #F59E0B, #EF4444)',
  },
  Chemistry: {
    icon: FlaskConical,
    iconBg: 'linear-gradient(135deg, #10B981, #059669)',
    color: '#10B981',
    barGradient: 'linear-gradient(90deg, #10B981, #059669)',
  },
};

export default function SubjectProgressCard() {
  const [widths, setWidths] = useState({
    Maths: 0,
    Physics: 0,
    Chemistry: 0,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      const newWidths = {};
      currentStudent.subjectProgress.forEach((item) => {
        newWidths[item.subject] = item.progress;
      });
      setWidths(newWidths);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Compute Pie Chart Data
  const pieData = currentStudent.subjectProgress.map((item) => ({
    name: item.subject,
    value: item.progress,
    color: subjectConfigs[item.subject]?.color || item.color,
  }));

  // Overall average
  const total = currentStudent.subjectProgress.reduce((sum, item) => sum + item.progress, 0);
  const average = Math.round(total / currentStudent.subjectProgress.length);

  return (
    <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_rgba(79,70,229,0.05)] h-fit select-none w-full min-w-0 overflow-hidden box-border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Card Header */}
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-[17px] font-bold text-[#1E1B4B]">Subject Progress</h4>
        <div className="group flex items-center gap-1 text-[13px] text-[#4F46E5] font-semibold cursor-pointer">
          <span>View All</span>
          <ArrowRight
            size={14}
            className="transition-all duration-300 group-hover:translate-x-[2px]"
          />
        </div>
      </div>

      {/* Subject Progress List */}
      <div className="flex flex-col gap-5">
        {currentStudent.subjectProgress.map((subj, index) => {
          const config = subjectConfigs[subj.subject] || {
            icon: Calculator,
            iconBg: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
            color: subj.color,
            barGradient: `linear-gradient(90deg, ${subj.color}, ${subj.color})`,
          };
          const Icon = config.icon;

          return (
            <div key={subj.subject} className="flex flex-col">
              {/* Row Top */}
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-[10px]">
                  <div
                    className="w-[30px] h-[30px] rounded-lg flex items-center justify-center text-white"
                    style={{ background: config.iconBg }}
                  >
                    <Icon size={15} />
                  </div>
                  <span className="text-sm font-semibold text-[#1E1B4B]">
                    {subj.subject}
                  </span>
                </div>
                <span
                  className="text-sm font-bold"
                  style={{ color: config.color }}
                >
                  {subj.progress}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-[#F0EDFF] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${widths[subj.subject]}%`,
                    background: config.barGradient,
                    transitionDuration: '1200ms',
                    transitionTimingFunction: 'ease-out',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div className="h-[1px] bg-[#F0EDFF] my-6" />

      {/* Overall Progress Donut Chart */}
      <div>
        <h5 className="text-sm font-semibold text-[#1E1B4B] mb-4">Overall Progress</h5>

        <div className="relative w-full h-[200px] min-w-0 overflow-hidden">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center text overlay */}
          <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none">
            <span className="text-[22px] font-bold text-[#1E1B4B] leading-none">
              {average}%
            </span>
            <span className="text-[11px] text-[#6B7280] font-medium mt-[2px]">
              Overall
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-5 mt-2">
          {pieData.map((item, index) => (
            <div key={index} className="flex items-center gap-[6px]">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-[#6B7280] font-medium">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
