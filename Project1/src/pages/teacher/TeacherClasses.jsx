import { useState } from 'react';
import TeacherLayout from '../../components/layout/TeacherLayout';
import {
  Users,
  BookOpen,
  TrendingUp,
  Search,
  Zap,
} from 'lucide-react';

const initialClasses = [
  {
    id: 1,
    subject: 'Physics',
    grade: 'Grade 11',
    gradeVal: 11,
    students: 32,
    lessons: 20,
    avgScore: 78,
    progress: 75,
  },
  {
    id: 2,
    subject: 'Physics',
    grade: 'Grade 12',
    gradeVal: 12,
    students: 28,
    lessons: 24,
    avgScore: 72,
    progress: 45,
  },
  {
    id: 3,
    subject: 'Physics',
    grade: 'Grade 10',
    gradeVal: 10,
    students: 35,
    lessons: 18,
    avgScore: 80,
    progress: 60,
  },
  {
    id: 4,
    subject: 'Physics',
    grade: 'Grade 9',
    gradeVal: 9,
    students: 33,
    lessons: 16,
    avgScore: 75,
    progress: 30,
  },
];

export default function TeacherClasses() {
  const [selectedGrade, setSelectedGrade] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const gradesList = ['All', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

  const filteredClasses = initialClasses.filter((cls) => {
    const matchesGrade = selectedGrade === 'All' || cls.grade === selectedGrade;
    const matchesSearch =
      cls.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.grade.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGrade && matchesSearch;
  });

  return (
    <TeacherLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
            My Classes
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            Manage your classes and track student performance.
          </p>
        </div>

        {/* Filter Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          {/* Grade filter pills */}
          <div className="flex flex-wrap gap-2">
            {gradesList.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGrade(g)}
                className={`px-5 py-2.5 min-h-[44px] rounded-full text-xs font-bold tracking-wide transition-all duration-200 flex items-center justify-center cursor-pointer border-none ${
                  selectedGrade === g
                    ? 'bg-[#4F46E5] text-white shadow-sm'
                    : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-gray-50'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-64">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search classes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#E5E7EB] rounded-xl pl-9 pr-4 py-2.5 min-h-[44px] text-xs text-[#1E1B4B] focus:outline-none focus:border-[#4F46E5] placeholder-[#9CA3AF] transition-colors"
            />
          </div>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredClasses.map((cls) => (
            <div
              key={cls.id}
              className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between"
            >
              <div>
                {/* Subject Gradient Thumbnail */}
                <div
                  className="w-full h-[120px] rounded-2xl flex items-center justify-center relative overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #4776E6 0%, #8E54E9 100%)',
                  }}
                >
                  {/* Visual Background Orbs */}
                  <div className="absolute w-24 h-24 rounded-full bg-white/[0.08] top-[-20px] right-[-20px]" />
                  <div className="absolute w-16 h-16 rounded-full bg-white/[0.05] bottom-[-20px] left-[-20px]" />
                  <Zap size={32} className="text-white relative z-10" />
                </div>

                {/* Badges Row */}
                <div className="flex items-center gap-2 mt-4">
                  <span className="bg-[#4F46E5]/10 text-[#4F46E5] text-[11px] font-bold rounded-full px-2.5 py-0.5">
                    {cls.grade}
                  </span>
                  <span className="bg-[#10B981]/10 text-[#10B981] text-[11px] font-bold rounded-full px-2.5 py-0.5">
                    {cls.subject}
                  </span>
                </div>

                {/* Class Title */}
                <h3 className="text-[16px] font-bold text-[#1E1B4B] mt-3">
                  {cls.subject} — Grade {cls.gradeVal}
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">Mr. Rajesh Kumar</p>

                {/* Stats Row */}
                <div className="flex items-center gap-4 mt-4 text-[12px] text-[#6B7280] flex-wrap">
                  <div className="flex items-center gap-1.5 min-h-[24px]">
                    <Users size={14} className="text-[#9CA3AF]" />
                    <span>{cls.students} students</span>
                  </div>
                  <div className="flex items-center gap-1.5 min-h-[24px]">
                    <BookOpen size={14} className="text-[#9CA3AF]" />
                    <span>{cls.lessons} lessons</span>
                  </div>
                  <div className="flex items-center gap-1.5 min-h-[24px]">
                    <TrendingUp size={14} className="text-[#9CA3AF]" />
                    <span>{cls.avgScore}% avg score</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[12px] font-medium text-[#6B7280]">Course completion</span>
                    <span className="text-[12px] font-bold text-[#4F46E5]">{cls.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#F0EDFF] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] rounded-full transition-all duration-500"
                      style={{ width: `${cls.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-6">
                <button className="flex-1 py-2.5 px-4 min-h-[44px] flex items-center justify-center rounded-xl border border-[#4F46E5] text-[#4F46E5] bg-transparent text-[13px] font-bold cursor-pointer hover:bg-[#4F46E5] hover:text-white hover:scale-102 active:scale-98 transition-all duration-200">
                  View Students
                </button>
                <button className="flex-1 py-2.5 px-4 min-h-[44px] flex items-center justify-center rounded-xl border border-[#E5E7EB] text-[#6B7280] bg-transparent text-[13px] font-bold cursor-pointer hover:border-[#6B7280] hover:text-[#1E1B4B] hover:scale-102 active:scale-98 transition-all duration-200">
                  Edit Class
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </TeacherLayout>
  );
}
