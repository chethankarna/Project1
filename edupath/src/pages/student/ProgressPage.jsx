import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Calculator, Zap, FlaskConical } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const weeklyData = [
  { week: 'Week 1', score: 65, lessons: 8 },
  { week: 'Week 2', score: 70, lessons: 12 },
  { week: 'Week 3', score: 68, lessons: 10 },
  { week: 'Week 4', score: 75, lessons: 15 },
  { week: 'Week 5', score: 80, lessons: 18 },
  { week: 'Week 6', score: 76, lessons: 18 },
];

const topStats = [
  {
    value: '52%',
    label: 'Overall Course Completion',
    color: '#4F46E5',
    fill: 52,
  },
  {
    value: '18',
    label: 'Lessons Completed This Week',
    color: '#10B981',
    fill: 72,
  },
  {
    value: '76%',
    label: 'Average Quiz Score',
    color: '#F59E0B',
    fill: 76,
  },
];

const subjects = [
  {
    name: 'Maths',
    icon: Calculator,
    color: '#4F46E5',
    bgColor: 'rgba(79,70,229,0.1)',
    overall: 69,
    chapters: [
      { name: 'Algebra', progress: 90 },
      { name: 'Trigonometry', progress: 72 },
      { name: 'Calculus', progress: 45 },
    ],
  },
  {
    name: 'Physics',
    icon: Zap,
    color: '#F59E0B',
    bgColor: 'rgba(245,158,11,0.1)',
    overall: 35,
    chapters: [
      { name: 'Laws of Motion', progress: 60 },
      { name: 'Thermodynamics', progress: 30 },
      { name: 'Optics', progress: 15 },
    ],
  },
  {
    name: 'Chemistry',
    icon: FlaskConical,
    color: '#10B981',
    bgColor: 'rgba(16,185,129,0.1)',
    overall: 28,
    chapters: [
      { name: 'Periodic Table', progress: 50 },
      { name: 'Chemical Bonding', progress: 25 },
      { name: 'Organic Chemistry', progress: 10 },
    ],
  },
];

const activityItems = [
  {
    dotColor: '#10B981',
    text: 'Completed: Reference Frames — Physics',
    time: '2 hours ago',
  },
  {
    dotColor: '#4F46E5',
    text: 'Quiz Passed: Algebra Ch.1 — 85/100',
    time: 'Yesterday',
  },
  {
    dotColor: '#F59E0B',
    text: 'Started: Thermodynamics Chapter',
    time: '2 days ago',
  },
  {
    dotColor: '#10B981',
    text: 'Completed: Chemical Bonding — Chemistry',
    time: '3 days ago',
  },
  {
    dotColor: '#EF4444',
    text: 'Quiz Failed: Periodic Table — 42/100',
    time: '4 days ago',
  },
  {
    dotColor: '#4F46E5',
    text: 'Quiz Passed: Laws of Motion — 78/100',
    time: '5 days ago',
  },
  {
    dotColor: '#10B981',
    text: "Completed: Newton's Laws — Physics",
    time: '1 week ago',
  },
  {
    dotColor: '#F59E0B',
    text: 'Started: Organic Chemistry',
    time: '1 week ago',
  },
];

export default function ProgressPage() {
  return (
    <DashboardLayout>
      <div style={{ width: '100%', minWidth: 0 }}>
        {/* Page Header */}
        <div className="mb-6">
          <h1
            className="font-extrabold tracking-tight"
            style={{ fontSize: '24px', color: '#1E1B4B' }}
          >
            Progress Tracker
          </h1>
          <p className="mt-1" style={{ fontSize: '14px', color: '#6B7280' }}>
            Track your learning journey across all subjects.
          </p>
        </div>

        {/* Top Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {topStats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#F0EDFF] rounded-[20px] p-7"
            >
              <div
                className="font-extrabold"
                style={{ fontSize: '40px', color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="mt-1" style={{ fontSize: '14px', color: '#6B7280' }}>
                {stat.label}
              </div>
              <div className="w-full h-2.5 bg-[#F0EDFF] rounded-full mt-4">
                <div
                  className="h-2.5 rounded-full"
                  style={{
                    width: `${stat.fill}%`,
                    backgroundColor: stat.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Subject Progress Section */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 mb-6">
          <h2
            className="font-bold mb-6"
            style={{ fontSize: '18px', color: '#1E1B4B' }}
          >
            Subject Progress Breakdown
          </h2>

          {subjects.map((subject, sIdx) => {
            const Icon = subject.icon;
            const isLast = sIdx === subjects.length - 1;
            return (
              <div
                key={subject.name}
                className={`py-5 ${!isLast ? 'border-b border-[#F0EDFF]' : ''}`}
              >
                {/* Subject header */}
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: subject.bgColor }}
                    >
                      <Icon
                        size={18}
                        style={{ color: subject.color }}
                      />
                    </div>
                    <span
                      className="font-bold"
                      style={{ fontSize: '16px', color: '#1E1B4B' }}
                    >
                      {subject.name}
                    </span>
                  </div>
                  <span
                    className="font-bold"
                    style={{ color: subject.color }}
                  >
                    {subject.overall}%
                  </span>
                </div>

                {/* Chapter progress bars */}
                {subject.chapters.map((ch) => (
                  <div
                    key={ch.name}
                    className="flex items-center gap-3 mb-2.5"
                  >
                    <span
                      className="w-40 flex-shrink-0"
                      style={{ fontSize: '13px', color: '#6B7280' }}
                    >
                      {ch.name}
                    </span>
                    <div className="flex-1 h-2 bg-[#F0EDFF] rounded-full">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${ch.progress}%`,
                          backgroundColor: subject.color,
                        }}
                      />
                    </div>
                    <span
                      className="text-xs font-semibold w-9 text-right"
                      style={{ color: subject.color }}
                    >
                      {ch.progress}%
                    </span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Recent Activity Timeline */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 mb-6">
          <h2
            className="font-bold mb-6"
            style={{ fontSize: '18px', color: '#1E1B4B' }}
          >
            Recent Activity
          </h2>

          <div>
            {activityItems.map((item, idx) => {
              const isLast = idx === activityItems.length - 1;
              return (
                <div
                  key={idx}
                  className="flex items-start gap-4 pb-5 relative"
                >
                  {/* Dot */}
                  <div
                    className="w-3 h-3 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: item.dotColor }}
                  />
                  {/* Vertical line */}
                  {!isLast && (
                    <div
                      className="absolute w-0.5 bg-[#F0EDFF]"
                      style={{
                        left: '5px',
                        top: '20px',
                        bottom: '0px',
                      }}
                    />
                  )}
                  {/* Content */}
                  <div>
                    <div
                      className="font-semibold"
                      style={{ fontSize: '14px', color: '#1E1B4B' }}
                    >
                      {item.text}
                    </div>
                    <div
                      className="mt-0.5"
                      style={{ fontSize: '12px', color: '#9CA3AF' }}
                    >
                      {item.time}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Performance Chart */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7">
          <div className="flex items-center justify-between mb-6">
            <h2
              className="font-bold"
              style={{ fontSize: '18px', color: '#1E1B4B' }}
            >
              Weekly Performance
            </h2>
            <span style={{ fontSize: '13px', color: '#9CA3AF' }}>
              Last 6 weeks
            </span>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={weeklyData}>
              <CartesianGrid stroke="#F0EDFF" strokeDasharray="3 3" />
              <XAxis
                dataKey="week"
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip
                contentStyle={{
                  background: 'white',
                  border: '1px solid #F0EDFF',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  fontSize: '13px',
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: '12px', paddingTop: '16px' }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#4F46E5"
                strokeWidth={2.5}
                dot={{ fill: '#4F46E5', r: 4 }}
                name="Quiz Scores"
              />
              <Line
                type="monotone"
                dataKey="lessons"
                stroke="#10B981"
                strokeWidth={2.5}
                dot={{ fill: '#10B981', r: 4 }}
                name="Lessons Completed"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}
