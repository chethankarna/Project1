import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { currentStudent } from '../../data/students';
import {
  ClipboardList,
  CheckCircle,
  XCircle,
  Search,
  BookOpen,
  Trophy,
  Activity,
  ArrowRight,
  Calculator,
  Zap,
  FlaskConical,
  Microscope,
  PlayCircle,
  Sparkles,
} from 'lucide-react';

const dotColorMap = {
  Maths: '#4F46E5',
  Physics: '#F59E0B',
  Chemistry: '#10B981',
  'General Science': '#3B82F6',
};

const subjectIconMap = {
  Maths: Calculator,
  Physics: Zap,
  Chemistry: FlaskConical,
  'General Science': Microscope,
};

// Extended mock quizzes list for a richer dashboard
const allQuizzes = [
  ...currentStudent.recentQuizzes,
  {
    id: 5,
    subject: 'Physics',
    topic: 'Thermodynamics Ch.1',
    score: 80,
    total: 100,
    status: 'Passed',
    date: '2026-05-08',
  },
  {
    id: 6,
    subject: 'Chemistry',
    topic: 'Chemical Bonding',
    score: 95,
    total: 100,
    status: 'Passed',
    date: '2026-05-05',
  },
  {
    id: 7,
    subject: 'General Science',
    topic: 'Force and Energy',
    score: 65,
    total: 100,
    status: 'Failed',
    date: '2026-04-28',
  },
  {
    id: 8,
    subject: 'Maths',
    topic: 'Probability Basics',
    score: 88,
    total: 100,
    status: 'Passed',
    date: '2026-04-22',
  },
];

export default function QuizzesPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Interactive state for Mock Quiz generator form
  const [selectedSubject, setSelectedSubject] = useState('Maths');
  const [numQuestions, setNumQuestions] = useState(10);
  const [difficulty, setDifficulty] = useState('Medium');
  const [startMessage, setStartMessage] = useState(false);

  // Stats
  const totalQuizzes = allQuizzes.length;
  const passedQuizzes = allQuizzes.filter((q) => q.status === 'Passed').length;
  const successRate = totalQuizzes > 0 ? Math.round((passedQuizzes / totalQuizzes) * 100) : 0;
  const averageScore = totalQuizzes > 0 ? Math.round(allQuizzes.reduce((acc, q) => acc + (q.score / q.total) * 100, 0) / totalQuizzes) : 0;

  const filteredQuizzes = allQuizzes.filter((quiz) => {
    const matchesSearch = quiz.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quiz.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = subjectFilter === 'All' || quiz.subject === subjectFilter;
    const matchesStatus = statusFilter === 'All' || quiz.status === statusFilter;
    return matchesSearch && matchesSubject && matchesStatus;
  });

  const handleStartMockQuiz = (e) => {
    e.preventDefault();
    setStartMessage(true);
    setTimeout(() => {
      setStartMessage(false);
      // Simulating loading a quiz page with ID 101
      navigate('/course/1');
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="w-full min-w-0 overflow-hidden">
        {/* Page Header */}
        <div className="mb-6">
          <h1
            className="font-extrabold tracking-tight text-[#1E1B4B]"
            style={{ fontSize: 24 }}
          >
            Tests & Quizzes
          </h1>
          <p className="text-[#6B7280] mt-1" style={{ fontSize: 14 }}>
            Assess your understanding, review past performance, or generate a custom mock quiz.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div>
              <span className="text-[11px] uppercase tracking-wide text-[#9CA3AF] font-bold">Total Quizzes</span>
              <h3 className="text-3xl font-extrabold text-[#1E1B4B] mt-1">{totalQuizzes}</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white">
              <ClipboardList size={18} />
            </div>
          </div>

          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div>
              <span className="text-[11px] uppercase tracking-wide text-[#9CA3AF] font-bold">Passed</span>
              <h3 className="text-3xl font-extrabold text-[#1E1B4B] mt-1">{passedQuizzes}</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-white">
              <CheckCircle size={18} />
            </div>
          </div>

          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div>
              <span className="text-[11px] uppercase tracking-wide text-[#9CA3AF] font-bold">Success Rate</span>
              <h3 className="text-3xl font-extrabold text-[#1E1B4B] mt-1">{successRate}%</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#0284C7] flex items-center justify-center text-white">
              <Trophy size={18} />
            </div>
          </div>

          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div>
              <span className="text-[11px] uppercase tracking-wide text-[#9CA3AF] font-bold">Avg. Accuracy</span>
              <h3 className="text-3xl font-extrabold text-[#1E1B4B] mt-1">{averageScore}%</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center text-white">
              <Activity size={18} />
            </div>
          </div>
        </div>

        {/* Layout Column Wrapper */}
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,_1fr)_360px] gap-6 items-start">
          {/* Left Column: List of Quiz Scores */}
          <div className="min-w-0 flex flex-col gap-6">
            {/* Filter and Table Card */}
            <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              {/* Header Toggles */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h4 className="text-[16px] font-bold text-[#1E1B4B]">Quiz History</h4>
                
                <div className="flex flex-wrap items-center gap-2">
                  {/* Subject selector */}
                  <select
                    value={subjectFilter}
                    onChange={(e) => setSubjectFilter(e.target.value)}
                    className="bg-[#F8F7FF] border border-[#F0EDFF] hover:border-[#4F46E5] text-[#6B7280] text-xs font-semibold py-2.5 min-h-[44px] px-3 rounded-xl cursor-pointer outline-none transition-all duration-300 font-sans flex items-center justify-center"
                  >
                    <option value="All">All Subjects</option>
                    <option value="Maths">Maths</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="General Science">General Science</option>
                  </select>

                  {/* Status selector */}
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-[#F8F7FF] border border-[#F0EDFF] hover:border-[#4F46E5] text-[#6B7280] text-xs font-semibold py-2.5 min-h-[44px] px-3 rounded-xl cursor-pointer outline-none transition-all duration-300 font-sans flex items-center justify-center"
                  >
                    <option value="All">All Status</option>
                    <option value="Passed">Passed</option>
                    <option value="Failed">Failed</option>
                  </select>
                </div>
              </div>

              {/* Search bar inside the block */}
              <div className="relative mb-5">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search quizzes by topic..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-2.5 pl-9 pr-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-xs text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all duration-300 font-sans"
                />
              </div>

              {/* Mobile View — Cards (shown only on mobile viewports) */}
              <div className="md:hidden flex flex-col gap-3">
                {filteredQuizzes.length > 0 ? (
                  filteredQuizzes.map((quiz) => {
                    const dotColor = dotColorMap[quiz.subject] || '#4F46E5';
                    return (
                      <div
                        key={quiz.id}
                        className="bg-white border border-[#F0EDFF] rounded-[20px] p-5 shadow-sm space-y-3"
                      >
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                              style={{ backgroundColor: dotColor }}
                            />
                            <span className="text-xs font-bold text-[#1E1B4B]">
                              {quiz.subject}
                            </span>
                          </div>
                          {quiz.status === 'Passed' ? (
                            <span className="inline-flex items-center gap-1 bg-[#F0FDF4] text-[#16A34A] text-[10px] font-bold rounded-full px-2.5 py-0.5">
                              <CheckCircle size={10} />
                              Passed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 bg-[#FFF1F2] text-[#E11D48] text-[10px] font-bold rounded-full px-2.5 py-0.5">
                              <XCircle size={10} />
                              Failed
                            </span>
                          )}
                        </div>

                        <div>
                          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider">Topic / Chapter</p>
                          <p className="text-xs font-semibold text-[#1E1B4B] mt-0.5">{quiz.topic}</p>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-[#F0EDFF] text-xs">
                          <div>
                            <span className="text-[#9CA3AF] block font-medium">Date</span>
                            <span className="font-semibold text-[#374151]">{quiz.date}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[#9CA3AF] block font-medium">Score</span>
                            <span className="font-bold text-[#1E1B4B]">{quiz.score}/{quiz.total}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-xs text-[#9CA3AF] bg-gray-50 rounded-[20px]">
                    No quiz history found matching filters.
                  </div>
                )}
              </div>

              {/* Desktop View — Table (hidden on mobile) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-[#F8F7FF]">
                      <th className="bg-[#F8F7FF] p-[10px_16px] text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.06em] text-left rounded-l-[10px]">
                        Subject
                      </th>
                      <th className="bg-[#F8F7FF] p-[10px_16px] text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.06em] text-left">
                        Topic / Chapter
                      </th>
                      <th className="bg-[#F8F7FF] p-[10px_16px] text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.06em] text-left">
                        Score
                      </th>
                      <th className="bg-[#F8F7FF] p-[10px_16px] text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.06em] text-left">
                        Date
                      </th>
                      <th className="bg-[#F8F7FF] p-[10px_16px] text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.06em] text-left rounded-r-[10px]">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredQuizzes.length > 0 ? (
                      filteredQuizzes.map((quiz, index) => {
                        const isLastRow = index === filteredQuizzes.length - 1;
                        const dotColor = dotColorMap[quiz.subject] || '#4F46E5';

                        return (
                          <tr
                            key={quiz.id}
                            className={`hover:bg-[#F8F7FF] transition-colors duration-200 ${
                              isLastRow ? '' : 'border-b border-[#F0EDFF]'
                            }`}
                          >
                            <td className="p-4 flex items-center gap-[10px] align-middle">
                              <div
                                className="w-2 h-2 rounded-full flex-shrink-0"
                                style={{ backgroundColor: dotColor }}
                              />
                              <span className="text-xs font-semibold text-[#1E1B4B]">
                                {quiz.subject}
                              </span>
                            </td>
                            <td className="p-4 text-xs font-medium text-[#6B7280] align-middle">
                              {quiz.topic}
                            </td>
                            <td className="p-4 text-xs font-bold text-[#1E1B4B] align-middle">
                              {quiz.score}/{quiz.total}
                            </td>
                            <td className="p-4 text-xs text-[#9CA3AF] align-middle">
                              {quiz.date}
                            </td>
                            <td className="p-4 align-middle">
                              {quiz.status === 'Passed' ? (
                                <span className="inline-flex items-center gap-1 bg-[#F0FDF4] text-[#16A34A] text-[10px] font-bold rounded-full px-2.5 py-0.5">
                                  <CheckCircle size={10} />
                                  Passed
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 bg-[#FFF1F2] text-[#E11D48] text-[10px] font-bold rounded-full px-2.5 py-0.5">
                                  <XCircle size={10} />
                                  Failed
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="5" className="p-8 text-center text-xs text-[#9CA3AF]">
                          No quiz history found matching filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Generator Form */}
          <div className="flex flex-col gap-6 static xl:sticky xl:top-[88px]">
            {/* Quick Generator Panel */}
            <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={16} className="text-[#4F46E5]" />
                <h4 className="text-[16px] font-bold text-[#1E1B4B]">Start Mock Quiz</h4>
              </div>
              <p className="text-xs text-[#6B7280] mb-5 leading-relaxed">
                Generate a custom quiz to check your knowledge in minutes. Complete lessons to unlock topics.
              </p>

              <form onSubmit={handleStartMockQuiz} className="space-y-4">
                {/* Select Subject */}
                <div>
                  <label className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wide block mb-1.5">
                    Subject
                  </label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl px-3 py-2.5 min-h-[44px] text-xs text-[#1E1B4B] outline-none focus:border-[#4F46E5] font-sans cursor-pointer"
                  >
                    <option value="Maths">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="General Science">General Science</option>
                  </select>
                </div>

                {/* Number of Questions */}
                <div>
                  <label className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wide block mb-1.5">
                    Number of Questions
                  </label>
                  <div className="flex items-center gap-2">
                    {[5, 10, 15, 20].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setNumQuestions(num)}
                        className={`flex-1 py-2.5 min-h-[44px] rounded-lg border text-xs font-semibold transition-all flex items-center justify-center cursor-pointer border-[#F0EDFF] ${
                          numQuestions === num
                            ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                            : 'bg-[#F8F7FF] text-[#6B7280] hover:border-[#4F46E5]'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Difficulty Pill */}
                <div>
                  <label className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wide block mb-1.5">
                    Difficulty Level
                  </label>
                  <div className="flex items-center gap-2">
                    {['Easy', 'Medium', 'Hard'].map((diff) => (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => setDifficulty(diff)}
                        className={`flex-1 py-2.5 min-h-[44px] rounded-lg border text-xs font-semibold transition-all flex items-center justify-center cursor-pointer border-[#E5E7EB] ${
                          difficulty === diff
                            ? 'bg-[#EEF2FF] text-[#4F46E5] border-[#4F46E5]'
                            : 'bg-transparent text-[#6B7280] hover:bg-[#F8F7FF]'
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={startMessage}
                  className="w-full bg-[#4F46E5] text-white font-bold py-3.5 min-h-[44px] rounded-xl text-xs flex items-center justify-center gap-2 hover:bg-[#4338CA] transition-all disabled:opacity-50 cursor-pointer border-none"
                >
                  <PlayCircle size={16} />
                  {startMessage ? 'Launching Quiz...' : 'Launch Quiz Now'}
                </button>
              </form>

              {/* Toast banner inside generator */}
              {startMessage && (
                <div className="mt-4 p-3 bg-[#EEF2FF] text-[#4F46E5] text-xs font-semibold rounded-xl text-center animate-pulse">
                  Mock quiz created successfully! Loading your syllabus...
                </div>
              )}
            </div>

            {/* AI Assistant Help */}
            <div className="bg-[#1E1B4B] rounded-[20px] p-6 text-white relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="absolute top-[-30px] right-[-30px] w-24 h-24 rounded-full bg-white/[0.04]" />
              <h5 className="text-sm font-bold mb-1 relative z-10 flex items-center gap-1.5">
                <Sparkles size={14} className="text-[#10B981]" />
                Quiz Preparation
              </h5>
              <p className="text-[11px] text-white/70 mb-4 z-10 relative leading-relaxed">
                Struggling with certain subjects? Ask the Project1 AI assistant to explain difficult topics before trying again.
              </p>
              <button
                onClick={() => navigate('/student-dashboard')}
                className="text-[11px] font-bold text-white flex items-center gap-1 hover:underline active:scale-95 hover:scale-105 transition-all duration-200 cursor-pointer"
              >
                Go to Assistant
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
