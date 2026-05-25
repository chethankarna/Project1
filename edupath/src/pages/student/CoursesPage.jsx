import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { courses } from '../../data/courses';
import {
  Calculator,
  Zap,
  FlaskConical,
  Microscope,
  Search,
  BookOpen,
  CheckCircle,
  Play,
  Lock,
} from 'lucide-react';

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

const badgeColorMap = {
  Maths: 'bg-[#EEF2FF] text-[#4F46E5]',
  Physics: 'bg-[#FEF3C7] text-[#D97706]',
  Chemistry: 'bg-[#D1FAE5] text-[#10B981]',
  'General Science': 'bg-[#E0F2FE] text-[#0284C7]',
};

export default function CoursesPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSubject, setActiveSubject] = useState('All');
  const [activeFilter, setActiveFilter] = useState('All');

  // Stats calculation
  const totalCourses = courses.length;
  const inProgress = courses.filter((c) => c.progress > 0 && c.progress < 100).length;
  const completed = courses.filter((c) => c.progress === 100).length;

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.teacher.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSubject = activeSubject === 'All' || course.subject === activeSubject;

    const matchesStatus = activeFilter === 'All' ||
      (activeFilter === 'In Progress' && course.progress > 0 && course.progress < 100) ||
      (activeFilter === 'Completed' && course.progress === 100) ||
      (activeFilter === 'Premium' && course.isPremium) ||
      (activeFilter === 'Free' && !course.isPremium);

    return matchesSearch && matchesSubject && matchesStatus;
  });

  return (
    <DashboardLayout>
      <div className="w-full min-w-0 overflow-hidden">
        {/* Page Header */}
        <div className="mb-6">
          <h1
            className="font-extrabold tracking-tight text-[#1E1B4B]"
            style={{ fontSize: 24 }}
          >
            My Courses
          </h1>
          <p className="text-[#6B7280] mt-1" style={{ fontSize: 14 }}>
            Explore your enrolled courses, keep track of your learning milestones, and resume lessons.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div>
              <span className="text-[11px] uppercase tracking-wide text-[#9CA3AF] font-bold">Total Courses</span>
              <h3 className="text-3xl font-extrabold text-[#1E1B4B] mt-1">{totalCourses}</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white">
              <BookOpen size={18} />
            </div>
          </div>

          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div>
              <span className="text-[11px] uppercase tracking-wide text-[#9CA3AF] font-bold">In Progress</span>
              <h3 className="text-3xl font-extrabold text-[#1E1B4B] mt-1">{inProgress}</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center text-white">
              <Play size={16} />
            </div>
          </div>

          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div>
              <span className="text-[11px] uppercase tracking-wide text-[#9CA3AF] font-bold">Completed</span>
              <h3 className="text-3xl font-extrabold text-[#1E1B4B] mt-1">{completed}</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-white">
              <CheckCircle size={18} />
            </div>
          </div>
        </div>

        {/* Filter and Search Section */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 mb-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search courses by title, subject, or teacher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2.5 pl-9 pr-3 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all duration-300 font-sans"
              />
            </div>

            {/* Subject Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {['All', 'Maths', 'Physics', 'Chemistry', 'General Science'].map((subject) => (
                <button
                  key={subject}
                  onClick={() => setActiveSubject(subject)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 border hover:scale-105 active:scale-95 ${
                    activeSubject === subject
                      ? 'bg-[#4F46E5] text-white border-[#4F46E5] shadow-[0_4px_12px_rgba(79,70,229,0.3)]'
                      : 'bg-white text-[#6B7280] border-[#E5E7EB] hover:bg-[#F8F7FF]'
                  }`}
                >
                  {subject}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[1px] bg-[#F0EDFF] my-4" />

          {/* Sub Filters (Status/Tiers) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {['All', 'In Progress', 'Completed', 'Premium', 'Free'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 hover:scale-105 active:scale-95 ${
                  activeFilter === filter
                    ? 'bg-[#EEF2FF] text-[#4F46E5]'
                    : 'bg-transparent text-[#6B7280] hover:bg-[#F8F7FF]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {filteredCourses.map((course) => {
              const IconComponent = iconMap[course.subject] || Calculator;
              const bgGradient = gradientMap[course.subject] || gradientMap['Maths'];
              const badgeColors = badgeColorMap[course.subject] || 'bg-[#EEF2FF] text-[#4F46E5]';

              return (
                <div
                  key={course.id}
                  onClick={() => {
                    if (!course.isPremium) {
                      navigate(`/course/${course.id}`);
                    } else {
                      navigate('/payment');
                    }
                  }}
                  className="bg-white border border-[#F0EDFF] rounded-[20px] overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                >
                  <div>
                    {/* Thumbnail banner */}
                    <div
                      className="h-[140px] relative flex items-center justify-center"
                      style={{ background: bgGradient }}
                    >
                      <IconComponent
                        size={36}
                        className="text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.2)]"
                      />
                      {/* Grade Badge */}
                      <div className="absolute top-3 left-3 bg-black/30 backdrop-blur-md border border-white/20 rounded-full px-2.5 py-0.5 text-xs text-white font-semibold">
                        {course.grade}
                      </div>

                      {/* Premium Badge */}
                      {course.isPremium && (
                        <div className="absolute top-3 right-3 bg-amber-500 text-white rounded-full p-1.5 shadow-md flex items-center justify-center">
                          <Lock size={12} />
                        </div>
                      )}
                    </div>

                    {/* Content Body */}
                    <div className="p-6">
                      <span className={`text-[10px] font-bold uppercase tracking-[0.06em] rounded-full px-2.5 py-0.5 inline-block mb-3 ${badgeColors}`}>
                        {course.subject}
                      </span>
                      <h4 className="text-base font-extrabold text-[#1E1B4B] leading-snug line-clamp-2 h-12 mb-4 group-hover:text-[#4F46E5] transition-colors">
                        {course.title}
                      </h4>

                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-[10px] text-white font-bold flex-shrink-0">
                          {course.teacherInitials}
                        </div>
                        <span className="text-[13px] text-[#6B7280] font-medium">
                          {course.teacher}
                        </span>
                      </div>

                      {/* Progress Metrics */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs text-[#6B7280] font-medium">
                          <span>{course.progress}% completed</span>
                          <span>{course.completedLessons}/{course.lessons} lessons</span>
                        </div>
                        <div className="w-full h-1.5 bg-[#F0EDFF] rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED]"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Button */}
                  <div className="px-6 pb-6 pt-2">
                    {course.isPremium ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('/payment');
                        }}
                        className="w-full py-2.5 rounded-xl bg-[#F59E0B] text-white text-xs font-bold flex items-center justify-center gap-1.5 border border-transparent shadow-[0_4px_12px_rgba(245,158,11,0.2)] hover:bg-[#D97706] hover:scale-105 active:scale-95 transition-all duration-200"
                      >
                        <Lock size={14} />
                        Unlock Premium Access
                      </button>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/course/${course.id}`);
                        }}
                        className="w-full py-2.5 rounded-xl border border-[#4F46E5] text-[#4F46E5] bg-transparent text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#4F46E5] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200"
                      >
                        <Play size={12} fill="currentColor" />
                        {course.progress === 100 ? 'Review Lessons' : 'Resume Learning'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-12 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04)] mb-6">
            <BookOpen size={48} className="text-[#9CA3AF] mx-auto mb-4" />
            <h4 className="text-lg font-bold text-[#1E1B4B]">No courses found</h4>
            <p className="text-sm text-[#6B7280] mt-1 max-w-sm mx-auto">
              We couldn't find any courses matching your search query or active filter. Try adjusting your selections.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
