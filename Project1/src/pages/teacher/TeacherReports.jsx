import { useState } from 'react';
import TeacherLayout from '../../components/layout/TeacherLayout';
import {
  Users,
  TrendingUp,
  CheckCircle,
  Search,
  Download,
  BookOpen,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const statsCards = [
  {
    label: 'Total Students',
    value: '128',
    icon: Users,
    gradient: 'from-[#4F46E5] to-[#7C3AED]',
  },
  {
    label: 'Average Score',
    value: '76%',
    icon: TrendingUp,
    gradient: 'from-[#10B981] to-[#059669]',
  },
  {
    label: 'Completion Rate',
    value: '89%',
    icon: CheckCircle,
    gradient: 'from-[#F59E0B] to-[#D97706]',
  },
];

const studentsPerformance = [
  {
    name: 'Aarav Sharma',
    initials: 'AS',
    grade: 'Grade 11',
    subject: 'Physics',
    lessons: 75,
    quizAvg: 92,
    lastActive: '2 hours ago',
    status: 'Active',
  },
  {
    name: 'Priya Patel',
    initials: 'PP',
    grade: 'Grade 11',
    subject: 'Chemistry',
    lessons: 60,
    quizAvg: 78,
    lastActive: '1 day ago',
    status: 'Active',
  },
  {
    name: 'Rohan Gupta',
    initials: 'RG',
    grade: 'Grade 12',
    subject: 'Physics',
    lessons: 90,
    quizAvg: 95,
    lastActive: '4 hours ago',
    status: 'Active',
  },
  {
    name: 'Ananya Singh',
    initials: 'AS',
    grade: 'Grade 10',
    subject: 'Maths',
    lessons: 50,
    quizAvg: 70,
    lastActive: 'Yesterday',
    status: 'Active',
  },
  {
    name: 'Karan Mehta',
    initials: 'KM',
    grade: 'Grade 12',
    subject: 'Physics',
    lessons: 40,
    quizAvg: 52,
    lastActive: '3 days ago',
    status: 'Inactive',
  },
  {
    name: 'Sneha Reddy',
    initials: 'SR',
    grade: 'Grade 11',
    subject: 'Maths',
    lessons: 85,
    quizAvg: 91,
    lastActive: '30 mins ago',
    status: 'Active',
  },
  {
    name: 'Vikram Das',
    initials: 'VD',
    grade: 'Grade 9',
    subject: 'General Science',
    lessons: 25,
    quizAvg: 35,
    lastActive: '1 week ago',
    status: 'Inactive',
  },
  {
    name: 'Meera Nair',
    initials: 'MN',
    grade: 'Grade 10',
    subject: 'Chemistry',
    lessons: 70,
    quizAvg: 82,
    lastActive: '5 hours ago',
    status: 'Active',
  },
  {
    name: 'Aditya Verma',
    initials: 'AV',
    grade: 'Grade 11',
    subject: 'Physics',
    lessons: 80,
    quizAvg: 88,
    lastActive: '12 hours ago',
    status: 'Active',
  },
  {
    name: 'Diya Malhotra',
    initials: 'DM',
    grade: 'Grade 12',
    subject: 'Maths',
    lessons: 95,
    quizAvg: 94,
    lastActive: '10 mins ago',
    status: 'Active',
  },
];

const chartData = [
  { name: 'Grade 9', score: 75 },
  { name: 'Grade 10', score: 80 },
  { name: 'Grade 11', score: 78 },
  { name: 'Grade 12', score: 72 },
];

const subjectColors = {
  Maths: '#4F46E5',
  Physics: '#F59E0B',
  Chemistry: '#10B981',
  'General Science': '#3B82F6',
};

export default function TeacherReports() {
  const [selectedGrade, setSelectedGrade] = useState('All');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const gradesList = ['All', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
  const subjectsList = ['All', 'Physics', 'Maths', 'Chemistry', 'General Science'];

  const filteredStudents = studentsPerformance.filter((student) => {
    const matchesGrade = selectedGrade === 'All' || student.grade === selectedGrade;
    const matchesSubject = selectedSubject === 'All' || student.subject === selectedSubject;
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGrade && matchesSubject && matchesSearch;
  });

  const handleExportCSV = () => {
    alert('CSV Export feature simulated successfully! File downloading...');
  };

  return (
    <TeacherLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
            Student Reports
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            Monitor student performance across all your classes.
          </p>
        </div>

        {/* TOP STATS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {statsCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 flex items-center justify-between shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">
                    {card.label}
                  </span>
                  <h3 className="text-3xl font-extrabold text-[#1E1B4B] mt-1">
                    {card.value}
                  </h3>
                </div>
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${card.gradient} rounded-2xl flex items-center justify-center text-white shrink-0`}
                >
                  <Icon size={20} />
                </div>
              </div>
            );
          })}
        </div>

        {/* FILTER ROW */}
        <div className="flex flex-col gap-4 mb-6 bg-white border border-[#F0EDFF] rounded-[20px] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-4 items-center">
              {/* Grade Pills */}
              <div className="flex flex-wrap gap-1.5">
                {gradesList.map((g) => (
                  <button
                    key={g}
                    onClick={() => setSelectedGrade(g)}
                    className={`px-4 py-2 min-h-[38px] rounded-full text-xs font-bold transition-all duration-200 cursor-pointer border-none ${
                      selectedGrade === g
                        ? 'bg-[#4F46E5] text-white shadow-sm'
                        : 'bg-[#F8F7FF] text-[#6B7280] hover:bg-gray-150'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div className="hidden lg:block w-[1px] h-6 bg-[#E5E7EB]" />

              {/* Subject Pills */}
              <div className="flex flex-wrap gap-1.5">
                {subjectsList.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSubject(s)}
                    className={`px-4 py-2 min-h-[38px] rounded-full text-xs font-bold transition-all duration-200 cursor-pointer border-none ${
                      selectedSubject === s
                        ? 'bg-[#10B981] text-white shadow-sm'
                        : 'bg-[#F8F7FF] text-[#6B7280] hover:bg-gray-150'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-64">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-9 pr-4 py-2.5 min-h-[44px] text-xs text-[#1E1B4B] focus:outline-none focus:border-[#4F46E5] placeholder-[#9CA3AF] transition-colors"
              />
            </div>
          </div>
        </div>

        {/* PERFORMANCE TABLE CARD */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3 pb-3 border-b border-[#F0EDFF]">
            <h3 className="text-[18px] font-bold text-[#1E1B4B]">Student Performance</h3>
            <button
              onClick={handleExportCSV}
              className="flex items-center justify-center gap-1.5 border border-[#4F46E5] text-[#4F46E5] bg-transparent rounded-xl px-4 py-2.5 min-h-[44px] font-bold text-xs hover:bg-[#4F46E5] hover:text-white transition-all duration-200 cursor-pointer"
            >
              <Download size={14} />
              Export CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse" style={{ minWidth: '780px' }}>
              <thead>
                <tr className="bg-[#F8F7FF] rounded-xl">
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-l-xl">
                    Student
                  </th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">
                    Grade
                  </th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">
                    Subject
                  </th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">
                    Lessons Complete
                  </th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">
                    Quiz Avg
                  </th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">
                    Last Active
                  </th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-r-xl">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-[#F0EDFF] last:border-b-0 hover:bg-[#F8F7FF] transition-colors duration-200"
                  >
                    {/* Student */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-[11px] text-white font-bold flex-shrink-0 select-none">
                          {student.initials}
                        </div>
                        <span className="text-[13px] font-bold text-[#1E1B4B]">
                          {student.name}
                        </span>
                      </div>
                    </td>

                    {/* Grade */}
                    <td className="px-4 py-4">
                      <span className="bg-[#F0EDFF] text-[#4F46E5] text-[11px] font-bold rounded-full px-2.5 py-1">
                        {student.grade}
                      </span>
                    </td>

                    {/* Subject */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: subjectColors[student.subject] || '#9CA3AF' }}
                        />
                        <span className="text-[13px] font-medium text-[#374151]">
                          {student.subject}
                        </span>
                      </div>
                    </td>

                    {/* Lessons */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-[100px] h-1.5 rounded-full bg-[#F0EDFF] overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] rounded-full"
                            style={{ width: `${student.lessons}%` }}
                          />
                        </div>
                        <span className="text-[12px] text-[#6B7280] font-bold">
                          {student.lessons}%
                        </span>
                      </div>
                    </td>

                    {/* Quiz Avg */}
                    <td className="px-4 py-4">
                      <span className="text-[13px] font-extrabold text-[#1E1B4B]">
                        {student.quizAvg}%
                      </span>
                    </td>

                    {/* Last Active */}
                    <td className="px-4 py-4">
                      <span className="text-[13px] text-[#6B7280]">
                        {student.lastActive}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-4">
                      <span
                        className={`text-[11px] font-bold rounded-full px-2.5 py-1 ${
                          student.status === 'Active'
                            ? 'bg-[#10B981]/10 text-[#10B981]'
                            : 'bg-[#9CA3AF]/10 text-[#9CA3AF]'
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PERFORMANCE CHART CARD */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
          <h2 className="text-[18px] font-bold text-[#1E1B4B] mb-5">
            Class Performance Overview
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="#F0EDFF" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: 'white',
                  border: '1px solid #F0EDFF',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  fontSize: '13px',
                }}
              />
              <Bar
                dataKey="score"
                fill="#4F46E5"
                radius={[8, 8, 0, 0]}
                maxBarSize={50}
                name="Average Score (%)"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </TeacherLayout>
  );
}
