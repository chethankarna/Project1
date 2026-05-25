import { useState } from 'react';
import TeacherLayout from '../../components/layout/TeacherLayout';
import {
  Calendar,
  Clock,
  Timer,
  Award,
  Bell,
  Pencil,
  Trash2,
  Calculator,
  Zap,
  FlaskConical,
  Microscope,
} from 'lucide-react';

const initialExams = [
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
    grade: 'Grade 11',
    type: 'Weekly',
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
    grade: 'Grade 10',
    type: 'Monthly',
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
    grade: 'Grade 12',
    type: 'Weekly',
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
    grade: 'Grade 11',
    type: 'Monthly',
  },
  {
    id: 5,
    title: 'Maths Weekly Quiz',
    status: 'Completed',
    date: '2026-05-18',
    time: '09:00 AM',
    duration: '45 mins',
    marks: 25,
    topics: ['Probability'],
    subject: 'Maths',
    grade: 'Grade 9',
    type: 'Weekly',
  },
  {
    id: 6,
    title: 'Chemistry Monthly Exam',
    status: 'Completed',
    date: '2026-05-10',
    time: '10:00 AM',
    duration: '2 hrs',
    marks: 100,
    topics: ['Organic Chemistry', 'Acids and Bases'],
    subject: 'Chemistry',
    grade: 'Grade 12',
    type: 'Monthly',
  },
];

const topicsBySubject = {
  Maths: ['Algebra', 'Trigonometry', 'Geometry', 'Statistics', 'Calculus', 'Number Systems', 'Probability'],
  Physics: ['Laws of Motion', 'Thermodynamics', 'Optics', 'Electricity', 'Magnetism', 'Modern Physics'],
  Chemistry: ['Periodic Table', 'Chemical Bonding', 'Organic Chemistry', 'Acids and Bases', 'Electrochemistry'],
  'General Science': ['Living World', 'Matter', 'Force and Energy', 'Earth and Space', 'Human Body'],
};

export default function TeacherExamSlots() {
  const [exams, setExams] = useState(initialExams);
  const [filter, setFilter] = useState('All');
  
  // Form states
  const [title, setTitle] = useState('');
  const [grade, setGrade] = useState('');
  const [subject, setSubject] = useState('');
  const [type, setType] = useState('Weekly'); // 'Weekly' or 'Monthly'
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState('');
  const [marks, setMarks] = useState(50);
  const [selectedTopics, setSelectedTopics] = useState([]);

  // K-12 subject filters
  const getSubjectsForGrade = (g) => {
    if (!g) return [];
    const num = parseInt(g.replace('Grade ', ''));
    if (num >= 3 && num <= 9) {
      return ['Maths', 'General Science'];
    } else if (num >= 10 && num <= 12) {
      return ['Maths', 'Physics', 'Chemistry'];
    }
    return [];
  };

  const availableSubjects = getSubjectsForGrade(grade);
  const availableTopics = subject ? topicsBySubject[subject] || [] : [];

  const handleGradeChange = (e) => {
    setGrade(e.target.value);
    setSubject('');
    setSelectedTopics([]);
  };

  const handleSubjectChange = (e) => {
    setSubject(e.target.value);
    setSelectedTopics([]);
  };

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleCreateExam = (e) => {
    e.preventDefault();
    if (!title || !grade || !subject || !date || !time) return;

    const newExam = {
      id: Date.now(),
      title,
      status: 'Upcoming',
      date,
      time,
      duration: duration || '1 hr',
      marks: parseInt(marks) || 50,
      topics: selectedTopics,
      subject,
      grade,
      type,
    };

    setExams([newExam, ...exams]);
    alert(`Exam "${title}" successfully scheduled!`);
    
    // reset form
    setTitle('');
    setGrade('');
    setSubject('');
    setType('Weekly');
    setDate('');
    setTime('');
    setDuration('');
    setMarks(50);
    setSelectedTopics([]);
  };

  const handleDeleteExam = (id) => {
    if (confirm('Are you sure you want to delete this exam?')) {
      setExams(exams.filter((exam) => exam.id !== id));
    }
  };

  const handleNotifyStudents = (exam) => {
    alert(`Notifications successfully dispatched to all students in ${exam.grade} for "${exam.title}"!`);
  };

  const getSubjectStyles = (subject) => {
    switch (subject) {
      case 'Physics':
        return { badgeBg: 'bg-[#FEF3C7] text-[#D97706]', Icon: Zap };
      case 'Maths':
        return { badgeBg: 'bg-[#EEF2FF] text-[#4F46E5]', Icon: Calculator };
      case 'Chemistry':
        return { badgeBg: 'bg-[#D1FAE5] text-[#10B981]', Icon: FlaskConical };
      case 'General Science':
      default:
        return { badgeBg: 'bg-[#EFF6FF] text-[#3B82F6]', Icon: Microscope };
    }
  };

  const filteredExams = exams.filter((exam) => {
    if (filter === 'All') return true;
    return exam.status === filter;
  });

  return (
    <TeacherLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
            Exam Slots
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            Schedule and manage exams for your classes.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,_1fr)_340px] gap-6 items-start">
          
          {/* LEFT: Scheduled Exams */}
          <div>
            <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm mb-6">
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-[#F0EDFF] flex-wrap gap-3">
                <h2 className="text-[18px] font-bold text-[#1E1B4B]">Scheduled Exams</h2>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Upcoming', 'Completed'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setFilter(tab)}
                      className={`px-4 py-2 min-h-[38px] rounded-full text-xs font-bold transition-all duration-200 cursor-pointer border-none ${
                        filter === tab
                          ? 'bg-[#4F46E5] text-white shadow-sm'
                          : 'bg-[#F8F7FF] text-[#6B7280] hover:bg-gray-150'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* List */}
              <div className="space-y-4">
                {filteredExams.map((exam) => {
                  const { badgeBg, badgeText } = getSubjectStyles(exam.subject);
                  return (
                    <div
                      key={exam.id}
                      className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
                    >
                      {/* Top elements */}
                      <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-2">
                          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${badgeBg} ${badgeText}`}>
                            {exam.subject}
                          </span>
                          <span className="bg-[#F0EDFF] text-[#4F46E5] text-[11px] font-bold rounded-full px-2.5 py-1">
                            {exam.grade}
                          </span>
                        </div>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                            exam.status === 'Completed'
                              ? 'bg-[#10B981]/10 text-[#10B981]'
                              : 'bg-[#4F46E5]/10 text-[#4F46E5]'
                          }`}
                        >
                          {exam.status}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-[16px] font-bold text-[#1E1B4B] mb-4">{exam.title}</h3>

                      {/* Details */}
                      <div className="grid grid-cols-2 gap-3 mb-4 text-[12px] text-[#6B7280]">
                        <div className="flex items-center gap-1.5 min-h-[24px]">
                          <Calendar size={14} className="text-[#9CA3AF]" />
                          <span>{exam.date}</span>
                        </div>
                        <div className="flex items-center gap-1.5 min-h-[24px]">
                          <Clock size={14} className="text-[#9CA3AF]" />
                          <span>{exam.time}</span>
                        </div>
                        <div className="flex items-center gap-1.5 min-h-[24px]">
                          <Timer size={14} className="text-[#9CA3AF]" />
                          <span>{exam.duration}</span>
                        </div>
                        <div className="flex items-center gap-1.5 min-h-[24px]">
                          <Award size={14} className="text-[#9CA3AF]" />
                          <span>{exam.marks} Marks</span>
                        </div>
                      </div>

                      {/* Topics */}
                      <div className="flex flex-wrap items-center gap-1.5 mb-5 min-h-[26px]">
                        <span className="text-[11px] text-[#9CA3AF] font-bold mr-1">Topics:</span>
                        {exam.topics.map((t, idx) => (
                          <span
                            key={idx}
                            className="bg-[#F8F7FF] border border-[#F0EDFF] text-[#6B7280] text-[11px] rounded-full px-2.5 py-0.5"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Teacher Actions Footer */}
                      <div className="border-t border-[#F0EDFF] pt-4 flex flex-wrap gap-2 justify-between items-center">
                        <button
                          onClick={() => handleNotifyStudents(exam)}
                          className="flex items-center gap-1.5 px-4 py-2 border border-[#4F46E5] text-[#4F46E5] bg-transparent hover:bg-[#4F46E5] hover:text-white rounded-xl text-xs font-bold cursor-pointer transition-all min-h-[44px]"
                        >
                          <Bell size={13} />
                          Notify Students
                        </button>
                        
                        <div className="flex gap-2">
                          <button className="p-2.5 w-11 h-11 border border-[#E5E7EB] text-[#6B7280] bg-transparent hover:border-[#6B7280] rounded-xl flex items-center justify-center cursor-pointer transition-all">
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteExam(exam.id)}
                            className="p-2.5 w-11 h-11 border border-[#EF4444] text-[#EF4444] bg-transparent hover:bg-[#EF4444]/10 rounded-xl flex items-center justify-center cursor-pointer transition-all"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Schedule New Exam */}
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm sticky top-[88px]">
            <h2 className="text-[16px] font-bold text-[#1E1B4B] mb-5 pb-3 border-b border-[#F0EDFF]">
              Schedule New Exam
            </h2>

            <form onSubmit={handleCreateExam} className="space-y-4">
              {/* Title */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Exam Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter exam title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all duration-300 font-sans"
                />
              </div>

              {/* Grade */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Grade
                </label>
                <select
                  required
                  value={grade}
                  onChange={handleGradeChange}
                  className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#4F46E5] transition-all duration-300 font-sans cursor-pointer appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 12px center',
                  }}
                >
                  <option value="">Select Grade</option>
                  {Array.from({ length: 10 }, (_, i) => `Grade ${i + 3}`).map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subject */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Subject
                </label>
                <select
                  required
                  value={subject}
                  onChange={handleSubjectChange}
                  disabled={!grade}
                  className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#4F46E5] transition-all duration-300 font-sans cursor-pointer appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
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

              {/* Exam Type toggle */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Exam Type
                </label>
                <div className="bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl p-1 grid grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setType('Weekly')}
                    className={`py-2 text-xs font-bold rounded-lg cursor-pointer border-none text-center ${
                      type === 'Weekly'
                        ? 'bg-white text-[#4F46E5] shadow-xs'
                        : 'bg-transparent text-[#6B7280]'
                    }`}
                  >
                    Weekly
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('Monthly')}
                    className={`py-2 text-xs font-bold rounded-lg cursor-pointer border-none text-center ${
                      type === 'Monthly'
                        ? 'bg-white text-[#4F46E5] shadow-xs'
                        : 'bg-transparent text-[#6B7280]'
                    }`}
                  >
                    Monthly
                  </button>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] focus:outline-none focus:border-[#4F46E5] transition-all font-sans cursor-pointer"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                    Time
                  </label>
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] focus:outline-none focus:border-[#4F46E5] transition-all font-sans cursor-pointer"
                  />
                </div>
              </div>

              {/* Duration and Marks */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                    Duration
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2 hours"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all font-sans"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                    Marks
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="200"
                    value={marks}
                    onChange={(e) => setMarks(e.target.value)}
                    className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#4F46E5] transition-all font-sans"
                  />
                </div>
              </div>

              {/* Topics checkbox area */}
              {availableTopics.length > 0 && (
                <div>
                  <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-2 block">
                    Select Topics
                  </label>
                  <div className="max-h-36 overflow-y-auto border border-[#F0EDFF] bg-[#F8F7FF] rounded-xl p-3 space-y-2">
                    {availableTopics.map((t) => {
                      const isChecked = selectedTopics.includes(t);
                      return (
                        <div key={t} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id={`topic-${t}`}
                            checked={isChecked}
                            onChange={() => toggleTopic(t)}
                            className="cursor-pointer"
                          />
                          <label
                            htmlFor={`topic-${t}`}
                            className="text-xs font-semibold text-[#1E1B4B] cursor-pointer select-none"
                          >
                            {t}
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[14px] font-bold py-3 px-5 rounded-xl border-none cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 shadow-[0_4px_12px_rgba(79,70,229,0.3)] mt-2"
              >
                <Calendar size={16} />
                Schedule Exam
              </button>
            </form>
          </div>

        </div>
      </div>
    </TeacherLayout>
  );
}
