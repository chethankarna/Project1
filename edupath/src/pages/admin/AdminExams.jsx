import { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  BookOpen,
  Users,
  Award,
  FileText,
  AlertCircle,
} from 'lucide-react';

const initialExams = [
  {
    id: 1,
    title: 'Physics Monthly Exam',
    grade: 'Grade 12',
    subject: 'Physics',
    teacher: 'Dr. Priya Sharma',
    type: 'Monthly Exam',
    date: '2026-05-28',
    time: '09:00',
    duration: '2 hrs',
    marks: 100,
    status: 'Scheduled',
    topics: ['Laws of Motion', 'Thermodynamics'],
  },
  {
    id: 2,
    title: 'Maths Weekly Test',
    grade: 'Grade 10',
    subject: 'Maths',
    teacher: 'Mr. Arjun Mehta',
    type: 'Weekly Test',
    date: '2026-05-30',
    time: '10:00',
    duration: '1 hr',
    marks: 50,
    status: 'Scheduled',
    topics: ['Algebra', 'Trigonometry'],
  },
  {
    id: 3,
    title: 'Chemistry Unit Test',
    grade: 'Grade 11',
    subject: 'Chemistry',
    teacher: 'Mrs. Kavitha Nair',
    type: 'Unit Test',
    date: '2026-06-02',
    time: '11:30',
    duration: '1.5 hrs',
    marks: 75,
    status: 'Scheduled',
    topics: ['Periodic Table', 'Chemical Bonding'],
  },
  {
    id: 4,
    title: 'Science Quarterly Exam',
    grade: 'Grade 8',
    subject: 'General Science',
    teacher: 'Mr. Suresh Patel',
    type: 'Quarterly Exam',
    date: '2026-06-05',
    time: '09:00',
    duration: '2.5 hrs',
    marks: 100,
    status: 'Scheduled',
    topics: ['Living World', 'Matter', 'Force and Energy'],
  },
  {
    id: 5,
    title: 'Maths Final Mock',
    grade: 'Grade 12',
    subject: 'Maths',
    teacher: 'Mr. Arjun Mehta',
    date: '2026-05-20',
    time: '14:00',
    duration: '3 hrs',
    marks: 100,
    type: 'Final Exam',
    status: 'Completed',
    topics: ['Calculus', 'Geometry', 'Probability'],
  },
];

const topicsBySubject = {
  Maths: ['Algebra', 'Trigonometry', 'Geometry', 'Statistics', 'Calculus', 'Number Systems', 'Probability'],
  Physics: ['Laws of Motion', 'Thermodynamics', 'Optics', 'Electricity', 'Magnetism', 'Modern Physics'],
  Chemistry: ['Periodic Table', 'Chemical Bonding', 'Organic Chemistry', 'Acids and Bases', 'Electrochemistry'],
  'General Science': ['Living World', 'Matter', 'Force and Energy', 'Earth and Space', 'Human Body'],
};

const teachersBySubject = {
  Maths: ['Mr. Arjun Mehta', 'Mrs. Lakshmi Rao'],
  Physics: ['Mr. Rajesh Kumar', 'Dr. Priya Sharma'],
  Chemistry: ['Mrs. Kavitha Nair'],
  'General Science': ['Mr. Suresh Patel'],
};

const getAvailableSubjects = (grade) => {
  if (!grade) return [];
  const num = parseInt(grade.replace('Grade ', ''), 10);
  if (num >= 3 && num <= 9) {
    return ['Maths', 'General Science'];
  } else if (num >= 10 && num <= 12) {
    return ['Maths', 'Physics', 'Chemistry'];
  }
  return [];
};

export default function AdminExams() {
  const [exams, setExams] = useState(initialExams);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGrade, setFilterGrade] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  // Form states
  const [title, setTitle] = useState('');
  const [grade, setGrade] = useState('');
  const [subject, setSubject] = useState('');
  const [teacher, setTeacher] = useState('');
  const [type, setType] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState('');
  const [marks, setMarks] = useState('');
  const [selectedTopics, setSelectedTopics] = useState([]);

  // Handles changing the grade in form
  const handleGradeChange = (val) => {
    setGrade(val);
    setSubject('');
    setTeacher('');
    setSelectedTopics([]);
  };

  // Handles changing the subject in form
  const handleSubjectChange = (val) => {
    setSubject(val);
    setTeacher('');
    setSelectedTopics([]);
  };

  // Toggle topics checkboxes
  const handleToggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleOpenScheduleModal = () => {
    setEditId(null);
    setTitle('');
    setGrade('');
    setSubject('');
    setTeacher('');
    setType('Weekly Test');
    setDate('');
    setTime('');
    setDuration('1 hr');
    setMarks('50');
    setSelectedTopics([]);
    setShowModal(true);
  };

  const handleOpenEditModal = (exam) => {
    setEditId(exam.id);
    setTitle(exam.title);
    setGrade(exam.grade);
    setSubject(exam.subject);
    setTeacher(exam.teacher);
    setType(exam.type);
    setDate(exam.date);
    setTime(exam.time);
    setDuration(exam.duration);
    setMarks(String(exam.marks));
    setSelectedTopics(exam.topics || []);
    setShowModal(true);
  };

  const handleDeleteExam = (id, title) => {
    if (confirm(`Are you sure you want to delete the exam "${title}"?`)) {
      setExams(exams.filter((e) => e.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !grade || !subject || !teacher || !type || !date || !time || !duration || !marks) {
      alert('Please fill out all fields.');
      return;
    }

    if (selectedTopics.length === 0) {
      alert('Please select at least one topic.');
      return;
    }

    if (editId) {
      // Edit
      setExams(
        exams.map((ex) =>
          ex.id === editId
            ? {
                ...ex,
                title,
                grade,
                subject,
                teacher,
                type,
                date,
                time,
                duration,
                marks: parseInt(marks, 10),
                topics: selectedTopics,
              }
            : ex
        )
      );
      alert('Exam successfully updated!');
    } else {
      // Add
      const newExam = {
        id: Date.now(),
        title,
        grade,
        subject,
        teacher,
        type,
        date,
        time,
        duration,
        marks: parseInt(marks, 10),
        status: 'Scheduled',
        topics: selectedTopics,
      };
      setExams([...exams, newExam]);
      alert('Exam successfully scheduled!');
    }

    setShowModal(false);
  };

  const availableSubjects = getAvailableSubjects(grade);
  const availableTeachers = teachersBySubject[subject] || [];
  const availableTopics = topicsBySubject[subject] || [];

  // Filtering logic
  const filteredExams = exams.filter((exam) => {
    const matchesSearch =
      exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exam.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exam.teacher.toLowerCase().includes(searchQuery.toLowerCase());

    let matchesGrade = true;
    if (filterGrade !== 'All') {
      if (filterGrade === '3-5') {
        matchesGrade = ['Grade 3', 'Grade 4', 'Grade 5'].includes(exam.grade);
      } else if (filterGrade === '6-8') {
        matchesGrade = ['Grade 6', 'Grade 7', 'Grade 8'].includes(exam.grade);
      } else if (filterGrade === '9-10') {
        matchesGrade = ['Grade 9', 'Grade 10'].includes(exam.grade);
      } else if (filterGrade === '11-12') {
        matchesGrade = ['Grade 11', 'Grade 12'].includes(exam.grade);
      }
    }

    const matchesType = filterType === 'All' ? true : exam.type === filterType;
    const matchesStatus = filterStatus === 'All' ? true : exam.status === filterStatus;

    return matchesSearch && matchesGrade && matchesType && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        
        {/* Page Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
              Exam Management
            </h1>
            <p className="text-[14px] text-[#6B7280] mt-1">
              Create, edit, and schedule platform-wide exams and quizzes.
            </p>
          </div>
          <button
            onClick={handleOpenScheduleModal}
            className="flex items-center justify-center gap-1.5 bg-[#EF4444] hover:bg-[#DC2626] text-white rounded-xl px-4 py-2.5 min-h-[44px] font-bold text-xs hover:scale-102 active:scale-98 transition-all duration-200 cursor-pointer border-none shadow-md shrink-0 self-start sm:self-center"
          >
            <Plus size={16} />
            Schedule Exam
          </button>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">Total Exams</span>
              <h3 className="text-2xl font-extrabold text-[#1E1B4B] mt-1">{exams.length}</h3>
            </div>
            <div className="w-11 h-11 bg-red-50 text-[#EF4444] rounded-2xl flex items-center justify-center shrink-0">
              <FileText size={18} />
            </div>
          </div>

          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">Scheduled</span>
              <h3 className="text-2xl font-extrabold text-[#1E1B4B] mt-1">
                {exams.filter((e) => e.status === 'Scheduled').length}
              </h3>
            </div>
            <div className="w-11 h-11 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center shrink-0">
              <Calendar size={18} />
            </div>
          </div>

          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">Completed</span>
              <h3 className="text-2xl font-extrabold text-[#1E1B4B] mt-1">
                {exams.filter((e) => e.status === 'Completed').length}
              </h3>
            </div>
            <div className="w-11 h-11 bg-green-50 text-[#10B981] rounded-2xl flex items-center justify-center shrink-0">
              <Award size={18} />
            </div>
          </div>

          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">Subject Count</span>
              <h3 className="text-2xl font-extrabold text-[#1E1B4B] mt-1">4 Subjects</h3>
            </div>
            <div className="w-11 h-11 bg-indigo-50 text-[#4F46E5] rounded-2xl flex items-center justify-center shrink-0">
              <BookOpen size={18} />
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 shadow-sm mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none" />
            <input
              type="text"
              placeholder="Search by exam title, subject, or teacher..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-10 pr-4 py-2.5 min-h-[44px] text-xs text-[#1E1B4B] focus:outline-none focus:border-[#EF4444] placeholder-[#9CA3AF] transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Grade Filter */}
            <div className="relative min-w-[130px]">
              <select
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
                className="w-full py-2.5 pl-3 pr-8 min-h-[44px] bg-white border border-[#E5E7EB] rounded-xl text-xs text-[#1E1B4B] outline-none focus:border-[#EF4444] cursor-pointer appearance-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 10px center',
                }}
              >
                <option value="All">All Grades</option>
                <option value="3-5">Grades 3-5</option>
                <option value="6-8">Grades 6-8</option>
                <option value="9-10">Grades 9-10</option>
                <option value="11-12">Grades 11-12</option>
              </select>
            </div>

            {/* Type Filter */}
            <div className="relative min-w-[130px]">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full py-2.5 pl-3 pr-8 min-h-[44px] bg-white border border-[#E5E7EB] rounded-xl text-xs text-[#1E1B4B] outline-none focus:border-[#EF4444] cursor-pointer appearance-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 10px center',
                }}
              >
                <option value="All">All Types</option>
                <option value="Weekly Test">Weekly Test</option>
                <option value="Monthly Exam">Monthly Exam</option>
                <option value="Unit Test">Unit Test</option>
                <option value="Quarterly Exam">Quarterly Exam</option>
                <option value="Final Exam">Final Exam</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="relative min-w-[130px]">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full py-2.5 pl-3 pr-8 min-h-[44px] bg-white border border-[#E5E7EB] rounded-xl text-xs text-[#1E1B4B] outline-none focus:border-[#EF4444] cursor-pointer appearance-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 10px center',
                }}
              >
                <option value="All">All Statuses</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Exams Table */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm mb-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" style={{ minWidth: '950px' }}>
              <thead>
                <tr className="bg-[#F8F7FF] rounded-xl">
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-l-xl">Exam Details</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Grade & Subject</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Assigned Teacher</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Schedule</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Marks & Duration</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Status</th>
                  <th className="text-center text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-r-xl w-32">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredExams.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-10">
                      <div className="flex flex-col items-center justify-center text-[#9CA3AF] gap-2">
                        <AlertCircle size={28} />
                        <span className="text-sm font-semibold">No exams found matching the filters.</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredExams.map((exam) => (
                    <tr
                      key={exam.id}
                      className="border-b border-[#F0EDFF] last:border-b-0 hover:bg-[#F8F7FF]/50 transition-colors"
                    >
                      {/* Exam Title & Type */}
                      <td className="px-4 py-4">
                        <div className="min-w-0">
                          <h4 className="text-[14px] font-bold text-[#1E1B4B]">{exam.title}</h4>
                          <span className="inline-block mt-1 text-[11px] font-bold text-[#7C3AED] bg-[#F5F3FF] rounded-full px-2.5 py-0.5 border border-[#F0EDFF]">
                            {exam.type}
                          </span>
                        </div>
                      </td>

                      {/* Grade & Subject */}
                      <td className="px-4 py-4">
                        <div className="space-y-1">
                          <span className="bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-bold rounded-full px-2.5 py-0.5 border border-[#E0E7FF] block w-fit">
                            {exam.grade}
                          </span>
                          <span className="text-[12px] font-semibold text-[#6B7280] block">
                            {exam.subject}
                          </span>
                        </div>
                      </td>

                      {/* Teacher */}
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-[9px] text-white font-bold select-none shrink-0">
                            {exam.teacher.split(' ').slice(-1)[0][0]}
                          </div>
                          <span className="text-[13px] font-semibold text-[#374151]">{exam.teacher}</span>
                        </div>
                      </td>

                      {/* Date & Time */}
                      <td className="px-4 py-4">
                        <div className="space-y-1 text-[#374151]">
                          <div className="flex items-center gap-1.5 text-xs">
                            <Calendar size={13} className="text-[#9CA3AF]" />
                            <span className="font-semibold">{exam.date}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                            <Clock size={13} className="text-[#9CA3AF]" />
                            <span>{exam.time} hrs</span>
                          </div>
                        </div>
                      </td>

                      {/* Marks & Duration */}
                      <td className="px-4 py-4">
                        <div className="space-y-1 text-[#1E1B4B]">
                          <span className="text-[13px] font-extrabold block">{exam.marks} Marks</span>
                          <span className="text-[12px] text-[#6B7280] block font-semibold">{exam.duration}</span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-4">
                        <span
                          className={`text-[11px] font-bold rounded-full px-2.5 py-1 ${
                            exam.status === 'Scheduled'
                              ? 'bg-[#FEF3C7] text-[#D97706]'
                              : 'bg-green-100 text-green-700'
                          }`}
                        >
                          {exam.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => handleOpenEditModal(exam)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer text-[#9CA3AF] hover:bg-[#FFFBEB] hover:text-[#F59E0B] transition-colors"
                            title="Edit Exam"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteExam(exam.id, exam.title)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer text-[#EF4444] hover:bg-[#FFF1F2] hover:text-[#EF4444] transition-colors"
                            title="Delete Exam"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-[13px] text-[#6B7280]">
            Showing <strong>1-{filteredExams.length}</strong> of <strong>{exams.length}</strong> exams
          </span>

          <div className="flex items-center gap-1 bg-white border border-[#E5E7EB] rounded-xl p-1 shadow-sm shrink-0">
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border-none bg-transparent hover:bg-gray-100 text-gray-500 cursor-pointer transition-all">
              <ChevronLeft size={16} />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border-none bg-[#EF4444] text-white font-bold cursor-pointer transition-all">
              1
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border-none bg-transparent hover:bg-gray-100 text-gray-500 cursor-pointer transition-all">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* SCHEDULE/EDIT EXAM MODAL */}
        {showModal && (
          <div className="fixed inset-0 bg-[#1E1B4B]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white border border-[#F0EDFF] rounded-[24px] p-8 max-w-lg w-full shadow-2xl relative my-8 animate-in fade-in zoom-in-95 duration-200">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-[#9CA3AF] hover:text-[#1E1B4B] bg-transparent border-none cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-bold text-[#1E1B4B] mb-5">
                {editId ? 'Edit Exam' : 'Schedule Exam'}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Exam Title */}
                <div>
                  <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Exam Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Physics Ch. 3 Unit Test"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#EF4444] transition-all font-sans"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Grade */}
                  <div>
                    <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Grade</label>
                    <select
                      required
                      value={grade}
                      onChange={(e) => handleGradeChange(e.target.value)}
                      className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans cursor-pointer appearance-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 12px center',
                      }}
                    >
                      <option value="">Select Grade</option>
                      {Array.from({ length: 10 }, (_, i) => `Grade ${i + 3}`).map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Subject</label>
                    <select
                      required
                      disabled={!grade}
                      value={subject}
                      onChange={(e) => handleSubjectChange(e.target.value)}
                      className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans cursor-pointer appearance-none disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 12px center',
                      }}
                    >
                      <option value="">Select Subject</option>
                      {availableSubjects.map((sub) => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Teacher */}
                  <div>
                    <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Assign Teacher</label>
                    <select
                      required
                      disabled={!subject}
                      value={teacher}
                      onChange={(e) => setTeacher(e.target.value)}
                      className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans cursor-pointer appearance-none disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 12px center',
                      }}
                    >
                      <option value="">Select Teacher</option>
                      {availableTeachers.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  {/* Exam Type */}
                  <div>
                    <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Exam Type</label>
                    <select
                      required
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans cursor-pointer appearance-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 12px center',
                      }}
                    >
                      <option value="Weekly Test">Weekly Test</option>
                      <option value="Monthly Exam">Monthly Exam</option>
                      <option value="Unit Test">Unit Test</option>
                      <option value="Quarterly Exam">Quarterly Exam</option>
                      <option value="Final Exam">Final Exam</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Date */}
                  <div>
                    <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Date</label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans"
                    />
                  </div>

                  {/* Time */}
                  <div>
                    <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Start Time</label>
                    <input
                      type="time"
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Duration */}
                  <div>
                    <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Duration</label>
                    <select
                      required
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans cursor-pointer appearance-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 12px center',
                      }}
                    >
                      <option value="45 mins">45 mins</option>
                      <option value="1 hr">1 hr</option>
                      <option value="1.5 hrs">1.5 hrs</option>
                      <option value="2 hrs">2 hrs</option>
                      <option value="2.5 hrs">2.5 hrs</option>
                      <option value="3 hrs">3 hrs</option>
                    </select>
                  </div>

                  {/* Total Marks */}
                  <div>
                    <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Total Marks</label>
                    <input
                      type="number"
                      required
                      min="10"
                      max="200"
                      placeholder="e.g. 100"
                      value={marks}
                      onChange={(e) => setMarks(e.target.value)}
                      className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Topics Selection */}
                <div>
                  <label className="block text-xs font-semibold text-[#1E1B4B] mb-2">Select Topics</label>
                  {!subject ? (
                    <div className="text-xs text-[#9CA3AF] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl p-4 text-center">
                      Please select a subject to load topics.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl p-3 max-h-[140px] overflow-y-auto">
                      {availableTopics.map((topic) => (
                        <div key={topic} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id={`topic-${topic}`}
                            checked={selectedTopics.includes(topic)}
                            onChange={() => handleToggleTopic(topic)}
                            className="cursor-pointer"
                          />
                          <label
                            htmlFor={`topic-${topic}`}
                            className="text-xs font-semibold text-[#1E1B4B] cursor-pointer select-none"
                          >
                            {topic}
                          </label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-[#EF4444] hover:bg-[#DC2626] text-white text-[14px] font-bold py-3 px-5 rounded-xl border-none cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 shadow-md mt-3"
                >
                  {editId ? 'Save Changes' : 'Schedule Exam'}
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}
