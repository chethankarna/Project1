import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import {
  LayoutGrid,
  List,
  CalendarDays,
  Calendar,
  Clock,
  Timer,
  Award,
  Bell,
  Eye,
  Calculator,
  Zap,
  FlaskConical
} from 'lucide-react';

// Mock Data defined inside the component
const examSlots = [
  {
    id: 1,
    title: 'Physics Weekly Test',
    status: 'Upcoming',
    date: '2026-05-25',
    time: '10:00 AM',
    duration: '1 hr',
    marks: 50,
    topics: ['Laws of Motion', 'Reference Frames'],
    subject: 'Physics',
    type: 'Weekly'
  },
  {
    id: 2,
    title: 'Maths Monthly Exam',
    status: 'Upcoming',
    date: '2026-05-28',
    time: '09:00 AM',
    duration: '2 hrs',
    marks: 100,
    topics: ['Algebra', 'Trigonometry', 'Calculus'],
    subject: 'Maths',
    type: 'Monthly'
  },
  {
    id: 3,
    title: 'Chemistry Weekly Test',
    status: 'Upcoming',
    date: '2026-06-01',
    time: '11:00 AM',
    duration: '1 hr',
    marks: 50,
    topics: ['Periodic Table', 'Chemical Bonding'],
    subject: 'Chemistry',
    type: 'Weekly'
  },
  {
    id: 4,
    title: 'Physics Unit Test',
    status: 'Upcoming',
    date: '2026-06-08',
    time: '10:00 AM',
    duration: '2.5 hrs',
    marks: 100,
    topics: ['Thermodynamics', 'Optics'],
    subject: 'Physics',
    type: 'Unit Test'
  },
  {
    id: 5,
    title: 'Maths Weekly Quiz',
    status: 'Completed',
    date: '2026-05-18',
    time: '09:00 AM',
    duration: '45 mins',
    marks: 25,
    score: 20,
    topics: ['Probability'],
    subject: 'Maths',
    type: 'Quiz'
  },
  {
    id: 6,
    title: 'Chemistry Monthly Exam',
    status: 'Completed',
    date: '2026-05-10',
    time: '10:00 AM',
    duration: '2 hrs',
    marks: 100,
    score: 78,
    topics: ['Organic Chemistry', 'Acids and Bases'],
    subject: 'Chemistry',
    type: 'Monthly'
  }
];

// Topic performance map for Completed exam details
const topicPerformanceMap = {
  5: [{ name: 'Probability', score: 80 }],
  6: [
    { name: 'Organic Chemistry', score: 82 },
    { name: 'Acids and Bases', score: 74 }
  ]
};

// Reference Date for calculation: May 24, 2026
const REFERENCED_CURRENT_DATE = '2026-05-24';

export default function ExamSlotsPage() {
  const [filter, setFilter] = useState('All');
  const [view, setView] = useState('grid'); // default is 'grid'
  const [searchQuery, setSearchQuery] = useState('');
  const [reminders, setReminders] = useState({});
  const [activeReminderExam, setActiveReminderExam] = useState(null);
  const [activeResultExam, setActiveResultExam] = useState(null);
  
  // Reminder form states
  const [selectedReminderTime, setSelectedReminderTime] = useState('30 minutes before');
  const [selectedReminderChannel, setSelectedReminderChannel] = useState('In-App Alert');
  
  // Toast Notification state
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Helper: Calculate difference in days from reference date (2026-05-24)
  const calculateDaysDifference = (examDateStr) => {
    const current = new Date(REFERENCED_CURRENT_DATE + 'T00:00:00');
    const exam = new Date(examDateStr + 'T00:00:00');
    const diffTime = exam - current;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Helper: Get countdown label string
  const getCountdownLabel = (examDateStr) => {
    const diffDays = calculateDaysDifference(examDateStr);
    if (diffDays === 0) return 'Today';
    if (diffDays < 0) return 'Passed';
    return `In ${diffDays} day${diffDays > 1 ? 's' : ''}`;
  };

  // Helper: Format ISO date string into readable layout (e.g. Mon, May 25, 2026)
  const formatDate = (dateStr) => {
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Helper: Map subject styles (badge colors, icons)
  const getSubjectStyles = (subject) => {
    switch (subject) {
      case 'Physics':
        return {
          badgeBg: 'bg-[#FEF3C7]',
          badgeText: 'text-[#D97706]',
          Icon: Zap
        };
      case 'Maths':
        return {
          badgeBg: 'bg-[#EEF2FF]',
          badgeText: 'text-[#4F46E5]',
          Icon: Calculator
        };
      case 'Chemistry':
      default:
        return {
          badgeBg: 'bg-[#D1FAE5]',
          badgeText: 'text-[#10B981]',
          Icon: FlaskConical
        };
    }
  };

  // Save study reminder preferences
  const saveReminder = () => {
    if (activeReminderExam) {
      setReminders((prev) => ({
        ...prev,
        [activeReminderExam.id]: {
          time: selectedReminderTime,
          channel: selectedReminderChannel
        }
      }));
      setToastMessage(`Study reminder set for ${activeReminderExam.title}!`);
      setActiveReminderExam(null);
    }
  };

  // Filter & Search calculation
  const filteredExams = examSlots.filter((exam) => {
    const matchesFilter = filter === 'All' ? true : exam.status === filter;
    const matchesSearch =
      exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exam.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exam.topics.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  // Calculate dynamic upcoming exam count for May 2026
  const upcomingCountThisMonth = examSlots.filter(
    (exam) => exam.status === 'Upcoming' && exam.date.includes('2026-05')
  ).length;

  // Statistics summaries
  const totalCount = examSlots.length;
  const upcomingCount = examSlots.filter((e) => e.status === 'Upcoming').length;
  const completedCount = examSlots.filter((e) => e.status === 'Completed').length;
  const averagePerformance = '79.2%';

  // Sub-component: Detail Grid Item
  const DetailItem = ({ Icon, label, value }) => (
    <div className="flex items-center gap-2 min-w-0">
      <Icon className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
      <div className="flex flex-col min-w-0">
        <span className="text-[12px] text-[#9CA3AF] leading-none mb-0.5">{label}</span>
        <span className="text-[13px] font-semibold text-[#374151] truncate leading-tight">
          {value}
        </span>
      </div>
    </div>
  );

  return (
    <DashboardLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-inter">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-[-0.5px] leading-tight">
            Exam Slots
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            Stay on top of your upcoming exams and test schedule.
          </p>
        </div>

        {/* Stats Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 flex items-center justify-between shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">
                Total Scheduled
              </span>
              <h3 className="text-2xl font-extrabold text-[#1E1B4B] mt-1">{totalCount}</h3>
            </div>
            <div className="w-12 h-12 bg-[#EEF2FF] rounded-2xl flex items-center justify-center text-[#4F46E5] shrink-0">
              <Award className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 flex items-center justify-between shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">
                Upcoming Tests
              </span>
              <h3 className="text-2xl font-extrabold text-[#1E1B4B] mt-1">{upcomingCount}</h3>
            </div>
            <div className="w-12 h-12 bg-[#F5F3FF] rounded-2xl flex items-center justify-center text-[#7C3AED] shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 flex items-center justify-between shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">
                Completed
              </span>
              <h3 className="text-2xl font-extrabold text-[#1E1B4B] mt-1">{completedCount}</h3>
            </div>
            <div className="w-12 h-12 bg-[#D1FAE5] rounded-2xl flex items-center justify-center text-[#10B981] shrink-0">
              <Eye className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 flex items-center justify-between shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">
                Overall Average
              </span>
              <h3 className="text-2xl font-extrabold text-[#10B981] mt-1">{averagePerformance}</h3>
            </div>
            <div className="w-12 h-12 bg-[#FEF3C7] rounded-2xl flex items-center justify-center text-[#D97706] shrink-0">
              <Timer className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Premium Upcoming Exams Highlight Banner */}
        {filter !== 'Completed' && (
          <div
            className="rounded-[20px] p-6 md:px-8 flex justify-between items-center mb-6 text-white shadow-md relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #4F46E5, #7C3AED)' }}
          >
            <div className="relative z-10">
              <h2 className="text-[18px] font-bold">
                You have {upcomingCountThisMonth} upcoming exams this month
              </h2>
              <p className="text-[13px] text-white/70 mt-1">
                Make sure you are well prepared for each one.
              </p>
            </div>
            <CalendarDays className="w-12 h-12 text-white/15 shrink-0 ml-4 relative z-10" />
          </div>
        )}

        {/* Filter + View Toggle + Search Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          
          {/* Left: Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {['All', 'Upcoming', 'Completed'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-5 py-2.5 min-h-[44px] rounded-full text-xs font-bold tracking-wide transition-all duration-200 flex items-center justify-center cursor-pointer border-none ${
                  filter === tab
                    ? 'bg-[#4F46E5] text-white shadow-sm'
                    : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-gray-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Right: Search and Layout Toggles */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:flex-none">
              <input
                type="text"
                placeholder="Search exams or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 bg-white border border-[#E5E7EB] rounded-xl pl-4 pr-4 py-2.5 min-h-[44px] text-xs text-[#1E1B4B] focus:outline-none focus:border-[#4F46E5] placeholder-[#9CA3AF] transition-colors"
              />
            </div>

            <div className="flex items-center bg-white border border-[#E5E7EB] rounded-xl p-1 shrink-0 shadow-sm">
              <button
                onClick={() => setView('grid')}
                className={`p-2.5 w-11 h-11 flex items-center justify-center rounded-lg transition-all duration-200 cursor-pointer border-none ${
                  view === 'grid'
                    ? 'bg-[#4F46E5] text-white'
                    : 'bg-white text-[#6B7280] hover:bg-gray-50'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setView('list')}
                className={`p-2.5 w-11 h-11 flex items-center justify-center rounded-lg transition-all duration-200 cursor-pointer border-none ${
                  view === 'list'
                    ? 'bg-[#4F46E5] text-white'
                    : 'bg-white text-[#6B7280] hover:bg-gray-50'
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Empty Search State */}
        {filteredExams.length === 0 && (
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-12 text-center shadow-sm">
            <Calendar className="w-10 h-10 text-[#9CA3AF] mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#1E1B4B]">No Exams Found</h3>
            <p className="text-xs text-[#6B7280] mt-1 max-w-sm mx-auto">
              We couldn't find any exams matching your search parameters. Try adjusting your search query or filters.
            </p>
          </div>
        )}

        {/* GRID VIEW CARDS */}
        {view === 'grid' && filteredExams.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredExams.map((exam) => {
              const { badgeBg, badgeText } = getSubjectStyles(exam.subject);
              const isCompleted = exam.status === 'Completed';
              
              // Score formatting logic
              const scorePercent = (exam.score / exam.marks) * 100;
              const scoreColorClass = scorePercent >= 70 ? 'text-[#10B981]' : 'text-[#EF4444]';
              
              // Countdown calculations
              const countdownInfo = getCountdownText(exam.date);
              const daysRemaining = calculateDaysDifference(exam.date);
              const isUrgent = daysRemaining >= 0 && daysRemaining <= 3;
              const countdownColorClass = isUrgent ? 'text-[#4F46E5] font-bold' : 'text-[#6B7280] font-medium';
              
              const isReminderSet = reminders[exam.id];

              return (
                <div
                  key={exam.id}
                  className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Subject & Type Badges */}
                    <div className="flex justify-between items-center mb-3">
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${badgeBg} ${badgeText}`}>
                        {exam.subject}
                      </span>
                      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                        exam.type === 'Weekly' || exam.type === 'Quiz'
                          ? 'bg-[#EEF2FF] text-[#4F46E5]'
                          : 'bg-[#F5F3FF] text-[#7C3AED]'
                      }`}>
                        {exam.type}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-[16px] font-bold text-[#1E1B4B] mb-4 truncate">
                      {exam.title}
                    </h3>

                    {/* Details Grid (2 columns, gap-2.5) */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-4">
                      <DetailItem Icon={Calendar} label="Date" value={formatDate(exam.date)} />
                      <DetailItem Icon={Clock} label="Time" value={exam.time} />
                      <DetailItem Icon={Timer} label="Duration" value={exam.duration} />
                      <DetailItem Icon={Award} label="Total Marks" value={`${exam.marks} Marks`} />
                    </div>

                    {/* Topics Row */}
                    <div className="mb-4 flex flex-wrap items-center gap-1.5 min-h-[26px]">
                      <span className="text-[11px] text-[#9CA3AF] font-bold mr-1">Topics:</span>
                      {exam.topics.map((topic, i) => (
                        <span
                          key={i}
                          className="bg-[#F8F7FF] border border-[#F0EDFF] text-[#6B7280] text-[11px] rounded-full px-2.5 py-0.5 font-medium"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer (mt-4 border-t pt-4) */}
                  <div className="mt-4 border-t border-[#F0EDFF] pt-4 flex justify-between items-center">
                    {isCompleted ? (
                      <>
                        {/* Completed Footer */}
                        <span className={`text-xs font-bold ${scoreColorClass}`}>
                          Score: {exam.score}/{exam.marks}
                        </span>
                        <button
                          onClick={() => setActiveResultExam(exam)}
                          className="flex items-center justify-center gap-1.5 border border-[#10B981] text-[#10B981] rounded-xl px-4 py-2.5 min-h-[44px] font-bold text-xs hover:bg-[#10B981] hover:text-white transition-all duration-200 cursor-pointer bg-transparent"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View Result
                        </button>
                      </>
                    ) : (
                      <>
                        {/* Upcoming Footer */}
                        <span className={`text-xs ${countdownColorClass}`}>
                          {countdownInfo.text}
                        </span>
                        <button
                          onClick={() => setActiveReminderExam(exam)}
                          className={`flex items-center justify-center gap-1.5 border rounded-xl px-4 py-2.5 min-h-[44px] font-bold text-xs transition-all duration-200 cursor-pointer ${
                            isReminderSet
                              ? 'bg-[#4F46E5] border-[#4F46E5] text-white hover:bg-[#4338CA]'
                              : 'border-[#4F46E5] text-[#4F46E5] hover:bg-[#4F46E5] hover:text-white bg-transparent'
                          }`}
                        >
                          <Bell className="w-3.5 h-3.5" />
                          {isReminderSet ? 'Reminder Set' : 'Set Reminder'}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* LIST VIEW CARDS */}
        {view === 'list' && filteredExams.length > 0 && (
          <div className="flex flex-col gap-3">
            {filteredExams.map((exam) => {
              const { badgeBg, badgeText, Icon } = getSubjectStyles(exam.subject);
              const isCompleted = exam.status === 'Completed';
              
              // Score formatting logic
              const scorePercent = (exam.score / exam.marks) * 100;
              const scoreColorClass = scorePercent >= 70 ? 'text-[#10B981]' : 'text-[#EF4444]';
              const isReminderSet = reminders[exam.id];

              return (
                <div
                  key={exam.id}
                  className="bg-white border border-[#F0EDFF] rounded-[16px] p-4 md:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-200 hover:shadow-md"
                >
                  {/* Left: Round Subject Icon Container */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${badgeBg} ${badgeText}`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Center: Title and Inline Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-[15px] font-bold text-[#1E1B4B]">{exam.title}</h3>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        exam.type === 'Weekly' || exam.type === 'Quiz'
                          ? 'bg-[#EEF2FF] text-[#4F46E5]'
                          : 'bg-[#F5F3FF] text-[#7C3AED]'
                      }`}>
                        {exam.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-[12px] text-[#6B7280] mt-1 flex-wrap">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
                        {formatDate(exam.date)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
                        {exam.time}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Timer className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
                        {exam.duration}
                      </span>
                    </div>
                  </div>

                  {/* Right: Action Buttons & Marks */}
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-[#F0EDFF] border-dashed">
                    <div className="text-left sm:text-right mr-2">
                      <div className="text-[10px] text-[#9CA3AF] uppercase font-bold tracking-wider leading-none mb-1">
                        Marks
                      </div>
                      <div className="text-[13px] font-bold text-[#1E1B4B]">
                        {isCompleted ? (
                          <span className={scoreColorClass}>
                            Score: {exam.score}/{exam.marks}
                          </span>
                        ) : (
                          <span>{exam.marks} Marks</span>
                        )}
                      </div>
                    </div>

                    {isCompleted ? (
                      <button
                        onClick={() => setActiveResultExam(exam)}
                        className="flex items-center justify-center gap-1.5 border border-[#10B981] text-[#10B981] rounded-xl px-4 py-2.5 min-h-[44px] font-bold text-xs hover:bg-[#10B981] hover:text-white transition-all duration-200 shrink-0 cursor-pointer bg-transparent"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Result
                      </button>
                    ) : (
                      <button
                        onClick={() => setActiveReminderExam(exam)}
                        className={`flex items-center justify-center gap-1.5 border rounded-xl px-4 py-2.5 min-h-[44px] font-bold text-xs transition-all duration-200 shrink-0 cursor-pointer ${
                          isReminderSet
                            ? 'bg-[#4F46E5] border-[#4F46E5] text-white hover:bg-[#4338CA]'
                            : 'border-[#4F46E5] text-[#4F46E5] hover:bg-[#4F46E5] hover:text-white bg-transparent'
                        }`}
                      >
                        <Bell className="w-3.5 h-3.5" />
                        {isReminderSet ? 'Reminder Set' : 'Set Reminder'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* SET REMINDER MODAL */}
        {activeReminderExam && (
          <div className="fixed inset-0 bg-[#1E1B4B]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 max-w-md w-full shadow-2xl transition-all duration-300">
              <h3 className="text-base font-bold text-[#1E1B4B] mb-2 flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#4F46E5]" />
                Set Study Reminder
              </h3>
              <p className="text-[13px] text-[#6B7280] mb-6">
                Configure notifications for <strong className="text-[#1E1B4B]">{activeReminderExam.title}</strong> to make sure you have enough time to review.
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider mb-2">
                    Reminder Timing
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: '15 Mins Before', value: '15 minutes before' },
                      { label: '30 Mins Before', value: '30 minutes before' },
                      { label: '1 Hour Before', value: '1 hour before' },
                      { label: '1 Day Before', value: '1 day before' }
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSelectedReminderTime(opt.value)}
                        className={`py-2.5 px-3 min-h-[44px] text-[11px] font-bold rounded-xl border text-center transition-all flex items-center justify-center cursor-pointer ${
                          selectedReminderTime === opt.value
                            ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5]'
                            : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-gray-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider mb-2">
                    Alert Method
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: 'In-App Pop-up', value: 'In-App Alert' },
                      { label: 'Email Alert', value: 'Email Notification' },
                      { label: 'SMS Alert', value: 'SMS Message' },
                      { label: 'Calendar Sync', value: 'Calendar Sync' }
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSelectedReminderChannel(opt.value)}
                        className={`py-2.5 px-3 min-h-[44px] text-[11px] font-bold rounded-xl border text-center transition-all flex items-center justify-center cursor-pointer ${
                          selectedReminderChannel === opt.value
                            ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5]'
                            : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-gray-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setActiveReminderExam(null)}
                  className="px-4 py-2.5 min-h-[44px] border border-[#E5E7EB] text-[#6B7280] rounded-xl text-xs font-bold hover:bg-gray-50 transition-colors cursor-pointer flex items-center justify-center bg-transparent"
                >
                  Cancel
                </button>
                <button
                  onClick={saveReminder}
                  className="px-5 py-2.5 min-h-[44px] bg-[#4F46E5] text-white rounded-xl text-xs font-bold hover:bg-[#4338CA] transition-colors cursor-pointer flex items-center justify-center border-none"
                >
                  Save Reminder
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW RESULT PERFORMANCE REPORT MODAL */}
        {activeResultExam && (
          <div className="fixed inset-0 bg-[#1E1B4B]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 max-w-md w-full shadow-2xl transition-all duration-300">
              
              {/* Modal Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    activeResultExam.subject === 'Physics'
                      ? 'bg-[#FEF3C7] text-[#D97706]'
                      : activeResultExam.subject === 'Maths'
                      ? 'bg-[#EEF2FF] text-[#4F46E5]'
                      : 'bg-[#D1FAE5] text-[#10B981]'
                  }`}>
                    {activeResultExam.subject}
                  </span>
                  <h3 className="text-base font-bold text-[#1E1B4B] mt-1">
                    {activeResultExam.title} Report
                  </h3>
                </div>
                <span className="text-[11px] text-[#9CA3AF] font-medium">
                  Done: {formatDate(activeResultExam.date)}
                </span>
              </div>

              {/* Radial percentage circle placeholder */}
              <div className="flex flex-col items-center justify-center my-5 py-4 bg-[#F8F7FF] rounded-[16px] border border-[#F0EDFF]">
                <div className="relative w-20 h-20 flex items-center justify-center rounded-full bg-white shadow-sm border border-[#F0EDFF] mb-2.5">
                  <div className="text-center">
                    <span className="text-xl font-extrabold text-[#1E1B4B]">
                      {Math.round((activeResultExam.score / activeResultExam.marks) * 100)}%
                    </span>
                    <div className="text-[8px] text-[#9CA3AF] font-bold uppercase tracking-wider">
                      Score
                    </div>
                  </div>
                </div>
                
                <div className="text-xs font-bold text-[#1E1B4B]">
                  Marks Obtained:{' '}
                  <span className={activeResultExam.score / activeResultExam.marks >= 0.70 ? 'text-[#10B981]' : 'text-[#EF4444]'}>
                    {activeResultExam.score}
                  </span>{' '}
                  / {activeResultExam.marks}
                </div>

                <p className="text-[11px] text-[#6B7280] text-center px-4 mt-2 leading-relaxed">
                  {activeResultExam.score / activeResultExam.marks >= 0.90
                    ? 'Outstanding performance! You have mastered these concepts.'
                    : activeResultExam.score / activeResultExam.marks >= 0.75
                    ? 'Great job! Very solid understanding of the topics.'
                    : activeResultExam.score / activeResultExam.marks >= 0.50
                    ? 'Good effort, but there is room for improvement. Keep practicing!'
                    : 'Needs improvement. Review the topics and try again.'}
                </p>
              </div>

              {/* Topic Breakdown Progress Bars */}
              <div className="mb-5">
                <h4 className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider mb-2.5">
                  Topic Mastery
                </h4>
                <div className="space-y-3">
                  {(topicPerformanceMap[activeResultExam.id] || []).map((t, idx) => {
                    const topicScore = t.score;
                    const topicColor =
                      topicScore >= 80 ? 'bg-[#10B981]' : topicScore >= 70 ? 'bg-[#4F46E5]' : 'bg-[#EF4444]';
                    const statusText =
                      topicScore >= 80 ? 'Mastered' : topicScore >= 70 ? 'Proficient' : 'Needs Review';
                    const statusTextColor =
                      topicScore >= 80 ? 'text-[#10B981]' : topicScore >= 70 ? 'text-[#4F46E5]' : 'text-[#EF4444]';
                    
                    return (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-[#374151]">{t.name}</span>
                          <span className={`${statusTextColor} text-[11px]`}>
                            {statusText} ({topicScore}%)
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-[#EEF2FF] rounded-full overflow-hidden">
                          <div
                            className={`h-full ${topicColor} rounded-full`}
                            style={{ width: `${topicScore}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Simple Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-5 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl p-3 text-[11px]">
                <div>
                  <span className="text-[#9CA3AF] font-medium">Completion Time</span>
                  <p className="font-bold text-[#374151] mt-0.5">
                    {activeResultExam.id === 5 ? '38 Mins' : '1 hr 48 Mins'}
                  </p>
                </div>
                <div>
                  <span className="text-[#9CA3AF] font-medium">Class Percentile</span>
                  <p className="font-bold text-[#374151] mt-0.5">
                    {activeResultExam.id === 5 ? '88th percentile' : '82nd percentile'}
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setActiveResultExam(null)}
                  className="w-full px-5 py-2.5 min-h-[44px] bg-[#4F46E5] text-white rounded-xl text-xs font-bold hover:bg-[#4338CA] transition-colors cursor-pointer flex items-center justify-center border-none"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TOAST SYSTEM (uses allowed Lucide icons) */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 bg-[#1E1B4B] text-white px-4 py-3 rounded-xl shadow-xl z-50 flex items-center gap-3 slide-in-right border border-[#F0EDFF]/10 max-w-sm">
            <Bell className="w-4 h-4 text-[#FEF3C7] shrink-0" />
            <div className="flex-1 text-xs font-semibold pr-2">{toastMessage}</div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}

// Sub-helper: return object containing countdown text & days difference
const getCountdownText = (dateStr) => {
  const current = new Date(REFERENCED_CURRENT_DATE + 'T00:00:00');
  const exam = new Date(dateStr + 'T00:00:00');
  const diffTime = exam - current;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    return { text: 'Today', days: 0 };
  } else if (diffDays < 0) {
    return { text: 'Passed', days: diffDays };
  } else {
    return { text: `In ${diffDays} day${diffDays > 1 ? 's' : ''}`, days: diffDays };
  }
};
