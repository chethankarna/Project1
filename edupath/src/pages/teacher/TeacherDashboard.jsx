import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  BookOpen,
  FileText,
  ClipboardList,
  TrendingUp,
  AlertCircle,
  Clock,
  Search,
  UploadCloud,
  Calendar,
  BarChart2,
} from 'lucide-react';
import TeacherLayout from '../../components/layout/TeacherLayout';

const statCards = [
  {
    label: 'TOTAL STUDENTS',
    value: 128,
    icon: Users,
    iconBg: 'from-[#4F46E5] to-[#7C3AED]',
    trend: '+8 this month',
    trendColor: 'text-[#10B981]',
    trendIcon: TrendingUp,
  },
  {
    label: 'ACTIVE COURSES',
    value: 4,
    icon: BookOpen,
    iconBg: 'from-[#10B981] to-[#059669]',
    trend: '2 in progress',
    trendColor: 'text-[#F59E0B]',
    trendIcon: AlertCircle,
  },
  {
    label: 'PAPERS CREATED',
    value: 24,
    icon: FileText,
    iconBg: 'from-[#F59E0B] to-[#EF4444]',
    trend: '+3 this week',
    trendColor: 'text-[#10B981]',
    trendIcon: TrendingUp,
  },
  {
    label: 'PENDING REVIEWS',
    value: 7,
    icon: ClipboardList,
    iconBg: 'from-[#EC4899] to-[#F43F5E]',
    trend: 'Due today',
    trendColor: 'text-[#EF4444]',
    trendIcon: AlertCircle,
  },
];

const classesData = [
  { subject: 'Physics', grade: 11, students: 32, progress: 75 },
  { subject: 'Physics', grade: 12, students: 28, progress: 45 },
  { subject: 'Physics', grade: 10, students: 35, progress: 60 },
  { subject: 'General Science', grade: 9, students: 33, progress: 30 },
];

const studentsData = [
  { name: 'Aarav Sharma', grade: 'Grade 11', progress: 85, score: '92/100', status: 'Active' },
  { name: 'Priya Patel', grade: 'Grade 11', progress: 72, score: '78/100', status: 'Active' },
  { name: 'Rohan Gupta', grade: 'Grade 12', progress: 90, score: '95/100', status: 'Active' },
  { name: 'Ananya Singh', grade: 'Grade 10', progress: 65, score: '70/100', status: 'Active' },
  { name: 'Karan Mehta', grade: 'Grade 12', progress: 45, score: '52/100', status: 'Inactive' },
  { name: 'Sneha Reddy', grade: 'Grade 11', progress: 88, score: '91/100', status: 'Active' },
  { name: 'Vikram Das', grade: 'Grade 9', progress: 30, score: '35/100', status: 'Inactive' },
  { name: 'Meera Nair', grade: 'Grade 10', progress: 78, score: '82/100', status: 'Active' },
];

const gradeSubjectMap = {
  'Grade 9': ['Mathematics', 'General Science'],
  'Grade 10': ['Physics', 'Chemistry', 'Mathematics'],
  'Grade 11': ['Physics', 'Chemistry', 'Mathematics'],
  'Grade 12': ['Physics', 'Chemistry', 'Mathematics'],
};

function getInitials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();
}

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [contentTitle, setContentTitle] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [topicTags, setTopicTags] = useState('');

  const filteredStudents = studentsData.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.grade.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const availableSubjects = selectedGrade ? gradeSubjectMap[selectedGrade] || [] : [];

  return (
    <TeacherLayout>
      {/* WELCOME BANNER */}
      <div
        className="rounded-[20px] p-8 mb-6 text-white relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0F0A2E 0%, #1E1B4B 50%, #10B981 100%)',
        }}
      >
        {/* Decorative circles */}
        <div className="absolute top-[-40px] right-[-40px] w-[160px] h-[160px] rounded-full bg-white/[0.04]" />
        <div className="absolute bottom-[-30px] right-[80px] w-[100px] h-[100px] rounded-full bg-white/[0.03]" />

        <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
          <div>
            <h1 className="text-[24px] font-extrabold leading-tight mb-2">
              Good morning, Mr. Rajesh Kumar
            </h1>
            <span className="bg-white/15 rounded-full px-3 py-1 text-xs font-bold">
              Physics Teacher
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-white/10 rounded-full px-3 py-1 text-xs">4 Active Classes</span>
            <span className="bg-white/10 rounded-full px-3 py-1 text-xs">128 Students</span>
          </div>
        </div>
      </div>

      {/* 4 STAT CARDS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          const TrendIcon = card.trendIcon;
          return (
            <div
              key={card.label}
              className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-wide text-[#9CA3AF] font-bold">
                  {card.label}
                </span>
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.iconBg} flex items-center justify-center`}
                >
                  <Icon size={18} className="text-white" />
                </div>
              </div>
              <div className="text-[32px] font-extrabold text-[#1E1B4B] leading-tight mb-1">
                {card.value}
              </div>
              <div className={`flex items-center gap-1 text-[12px] ${card.trendColor}`}>
                <TrendIcon size={14} />
                <span>{card.trend}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* TWO COLUMN LAYOUT */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 340px',
          gap: '24px',
          alignItems: 'start',
          width: '100%',
          minWidth: 0,
        }}
      >
        {/* LEFT COLUMN */}
        <div style={{ minWidth: 0 }}>
          {/* MY CLASSES SECTION */}
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 mb-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[18px] font-bold text-[#1E1B4B]">My Classes</h3>
              <button
                onClick={() => navigate('/teacher-classes')}
                className="text-[13px] font-semibold text-[#4F46E5] bg-transparent border-none cursor-pointer hover:underline"
              >
                View All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {classesData.map((cls, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8F7FF] border border-[#F0EDFF] rounded-2xl p-5 hover:bg-white hover:border-[#C7D2FE] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-[#4F46E5]/10 text-[#4F46E5] text-[11px] font-bold rounded-full px-2.5 py-0.5">
                      Grade {cls.grade}
                    </span>
                    <span className="bg-[#10B981]/10 text-[#10B981] text-[11px] font-bold rounded-full px-2.5 py-0.5">
                      {cls.subject}
                    </span>
                  </div>
                  <h4 className="text-[15px] font-bold text-[#1E1B4B] mb-3">
                    {cls.subject} — Grade {cls.grade}
                  </h4>
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-1 text-[12px] text-[#6B7280]">
                      <Users size={14} />
                      <span>{cls.students} students</span>
                    </div>
                    <div className="flex items-center gap-1 text-[12px] text-[#6B7280]">
                      <Clock size={14} />
                      <span>Last updated 2d ago</span>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-1.5 rounded-full bg-[#F0EDFF] mb-1">
                    <div
                      className="h-1.5 rounded-full bg-[#4F46E5] transition-all duration-500"
                      style={{ width: `${cls.progress}%` }}
                    />
                  </div>
                  <div className="text-right text-[11px] text-[#6B7280] mb-3">{cls.progress}%</div>
                  <button
                    onClick={() => navigate('/teacher-classes')}
                    className="w-full py-2 rounded-xl border border-[#4F46E5] text-[#4F46E5] bg-transparent text-[13px] font-semibold cursor-pointer hover:bg-[#4F46E5] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    View Class
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* STUDENT PERFORMANCE TABLE */}
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <h3 className="text-[18px] font-bold text-[#1E1B4B]">Student Performance</h3>
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-9 p-2 text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all duration-300 font-sans w-[200px]"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse" style={{ minWidth: '600px' }}>
                <thead>
                  <tr className="bg-[#F8F7FF] rounded-xl">
                    <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-l-xl">
                      Student
                    </th>
                    <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">
                      Grade
                    </th>
                    <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">
                      Progress
                    </th>
                    <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">
                      Score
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
                      className="border-b border-[#F0EDFF] last:border-b-0 hover:bg-[#F8F7FF]/50 transition-colors duration-200"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-[10px] text-white font-bold flex-shrink-0">
                            {getInitials(student.name)}
                          </div>
                          <span className="text-[13px] font-semibold text-[#1E1B4B] whitespace-nowrap">
                            {student.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="bg-[#F0EDFF] text-[#4F46E5] text-[11px] font-bold rounded-full px-2.5 py-1">
                          {student.grade}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-[120px] h-1.5 rounded-full bg-[#F0EDFF]">
                            <div
                              className="h-1.5 rounded-full bg-[#4F46E5] transition-all duration-500"
                              style={{ width: `${student.progress}%` }}
                            />
                          </div>
                          <span className="text-[12px] text-[#6B7280] font-medium">
                            {student.progress}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[13px] font-bold text-[#1E1B4B]">
                          {student.score}
                        </span>
                      </td>
                      <td className="px-4 py-3">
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
        </div>

        {/* RIGHT COLUMN (340px) */}
        <div style={{ minWidth: 0 }}>
          {/* UPLOAD CONTENT CARD */}
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-5">
              <h3 className="text-[16px] font-bold text-[#1E1B4B]">Upload Content</h3>
              <p className="text-[12px] text-[#6B7280] mt-1">Quick Upload</p>
            </div>

            <div className="space-y-4">
              {/* Content Title */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Content Title
                </label>
                <div className="relative">
                  <BookOpen
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
                  />
                  <input
                    type="text"
                    placeholder="Enter content title"
                    value={contentTitle}
                    onChange={(e) => setContentTitle(e.target.value)}
                    className="w-full py-2.5 pl-9 pr-3 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all duration-300 font-sans"
                  />
                </div>
              </div>

              {/* Grade Dropdown */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Grade
                </label>
                <select
                  value={selectedGrade}
                  onChange={(e) => {
                    setSelectedGrade(e.target.value);
                    setSelectedSubject('');
                  }}
                  className="w-full py-2.5 px-3 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#4F46E5] transition-all duration-300 font-sans cursor-pointer appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 12px center',
                  }}
                >
                  <option value="">Select Grade</option>
                  <option value="Grade 9">Grade 9</option>
                  <option value="Grade 10">Grade 10</option>
                  <option value="Grade 11">Grade 11</option>
                  <option value="Grade 12">Grade 12</option>
                </select>
              </div>

              {/* Subject Dropdown */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Subject
                </label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  disabled={!selectedGrade}
                  className="w-full py-2.5 px-3 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#4F46E5] transition-all duration-300 font-sans cursor-pointer appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 12px center',
                  }}
                >
                  <option value="">Select Subject</option>
                  {availableSubjects.map((subj) => (
                    <option key={subj} value={subj}>
                      {subj}
                    </option>
                  ))}
                </select>
              </div>

              {/* Topic Tags */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Topic Tags
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mechanics, Waves"
                  value={topicTags}
                  onChange={(e) => setTopicTags(e.target.value)}
                  className="w-full py-2.5 px-3 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all duration-300 font-sans"
                />
              </div>

              {/* File Upload Area */}
              <div className="border-2 border-dashed border-[#C7D2FE] rounded-2xl p-8 bg-[#F5F3FF] text-center cursor-pointer hover:border-[#4F46E5] transition-all duration-300">
                <UploadCloud size={36} className="text-[#4F46E5]/60 mx-auto mb-3" />
                <p className="text-[13px] text-[#6B7280] mb-1">Drag & drop video file here</p>
                <button className="text-[13px] text-[#4F46E5] font-semibold bg-transparent border-none cursor-pointer hover:underline">
                  Browse Files
                </button>
              </div>

              {/* Upload Button */}
              <button className="w-full py-3 rounded-xl bg-[#4F46E5] text-white text-[14px] font-semibold border-none cursor-pointer hover:bg-[#4338CA] hover:scale-105 active:scale-95 transition-all duration-200 shadow-[0_4px_12px_rgba(79,70,229,0.3)]">
                Upload Content
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS ROW */}
      <div className="flex gap-3 mt-6 flex-wrap">
        <button
          onClick={() => navigate('/teacher-question-paper')}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4F46E5] text-white text-[13px] font-semibold border-none cursor-pointer hover:bg-[#4338CA] hover:scale-105 active:scale-95 transition-all duration-200 shadow-[0_4px_12px_rgba(79,70,229,0.3)]"
        >
          <FileText size={16} />
          Create Question Paper
        </button>
        <button
          onClick={() => navigate('/teacher-exam-slots')}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent border border-[#4F46E5] text-[#4F46E5] text-[13px] font-semibold cursor-pointer hover:bg-[#4F46E5] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <Calendar size={16} />
          Schedule Exam
        </button>
        <button
          onClick={() => navigate('/teacher-reports')}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-transparent border border-[#10B981] text-[#10B981] text-[13px] font-semibold cursor-pointer hover:bg-[#10B981] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <BarChart2 size={16} />
          View All Reports
        </button>
      </div>
    </TeacherLayout>
  );
}
