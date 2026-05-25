import { useState } from 'react';
import TeacherLayout from '../../components/layout/TeacherLayout';
import {
  BookOpen,
  Clock,
  UploadCloud,
  Image,
  Calculator,
  Zap,
  FlaskConical,
  Microscope,
} from 'lucide-react';

const recentUploads = [
  {
    id: 1,
    title: 'Laws of Motion Intro',
    grade: 'Grade 11',
    subject: 'Physics',
    duration: '12:30',
    date: 'May 24, 2026',
    status: 'Published',
  },
  {
    id: 2,
    title: "Newton's Second Law",
    grade: 'Grade 11',
    subject: 'Physics',
    duration: '18:45',
    date: 'May 22, 2026',
    status: 'Published',
  },
  {
    id: 3,
    title: 'Algebra Basics',
    grade: 'Grade 10',
    subject: 'Maths',
    duration: '15:20',
    date: 'May 20, 2026',
    status: 'Published',
  },
  {
    id: 4,
    title: 'Chemical Bonding',
    grade: 'Grade 12',
    subject: 'Chemistry',
    duration: '20:10',
    date: 'May 18, 2026',
    status: 'Draft',
  },
  {
    id: 5,
    title: 'Trigonometry Introduction',
    grade: 'Grade 11',
    subject: 'Maths',
    duration: '14:55',
    date: 'May 15, 2026',
    status: 'Published',
  },
];

const subjectGradients = {
  Maths: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
  Physics: 'linear-gradient(135deg, #4776E6 0%, #8E54E9 100%)',
  Chemistry: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
  'General Science': 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
};

const subjectIcons = {
  Maths: Calculator,
  Physics: Zap,
  Chemistry: FlaskConical,
  'General Science': Microscope,
};

export default function TeacherUpload() {
  const [title, setTitle] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [chapter, setChapter] = useState('');
  const [topic, setTopic] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');

  // Handle Grade selection dynamics
  const getSubjectsForGrade = (grade) => {
    if (!grade) return [];
    const num = parseInt(grade.replace('Grade ', ''));
    if (num >= 3 && num <= 9) {
      return ['Maths', 'General Science'];
    } else if (num >= 10 && num <= 12) {
      return ['Maths', 'Physics', 'Chemistry'];
    }
    return [];
  };

  const availableSubjects = getSubjectsForGrade(selectedGrade);

  const handleGradeChange = (e) => {
    setSelectedGrade(e.target.value);
    setSelectedSubject('');
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!title || !selectedGrade || !selectedSubject) return;
    alert(`Successfully simulated upload for "${title}"!`);
    // Clear form
    setTitle('');
    setSelectedGrade('');
    setSelectedSubject('');
    setChapter('');
    setTopic('');
    setDescription('');
    setDuration('');
  };

  const renderSubjectThumbnail = (subject) => {
    const Gradient = subjectGradients[subject] || 'linear-gradient(135deg, #9CA3AF 0%, #4B5563 100%)';
    const Icon = subjectIcons[subject] || BookOpen;

    return (
      <div
        className="w-14 h-14 rounded-lg flex items-center justify-center text-white flex-shrink-0"
        style={{ background: Gradient }}
      >
        <Icon size={20} />
      </div>
    );
  };

  return (
    <TeacherLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
            Upload Content
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            Add new video lessons and study materials for your students.
          </p>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,_1fr)_340px] gap-6 items-start">
          
          {/* LEFT: Upload Form Card */}
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
            <h2 className="text-[18px] font-bold text-[#1E1B4B] mb-5 pb-3 border-b border-[#F0EDFF]">
              New Video Lesson
            </h2>

            <form onSubmit={handleUploadSubmit} className="space-y-5">
              {/* Lesson Title */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Lesson Title *
                </label>
                <div className="relative">
                  <BookOpen
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Enter lesson title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full py-2.5 pl-9 pr-4 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15 transition-all duration-300 font-sans min-h-[44px]"
                  />
                </div>
              </div>

              {/* Grade and Subject row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                    Grade *
                  </label>
                  <select
                    required
                    value={selectedGrade}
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

                <div>
                  <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                    Subject *
                  </label>
                  <select
                    required
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    disabled={!selectedGrade}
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
              </div>

              {/* Chapter and Topic row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                    Chapter
                  </label>
                  <input
                    type="text"
                    placeholder="Enter chapter name"
                    value={chapter}
                    onChange={(e) => setChapter(e.target.value)}
                    className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all duration-300 font-sans"
                  />
                </div>

                <div>
                  <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                    Topic
                  </label>
                  <input
                    type="text"
                    placeholder="Enter topic name"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all duration-300 font-sans"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Description
                </label>
                <textarea
                  placeholder="Add lesson description..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-4 min-h-[100px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all duration-300 font-sans resize-y"
                />
              </div>

              {/* Duration */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Duration
                </label>
                <div className="relative">
                  <Clock
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
                  />
                  <input
                    type="text"
                    placeholder="e.g. 15:30"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full py-2.5 pl-9 pr-4 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#4F46E5] transition-all duration-300 font-sans min-h-[44px]"
                  />
                </div>
              </div>

              {/* Video Upload Area */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Upload Video File
                </label>
                <div className="border-2 border-dashed border-[#C7D2FE] rounded-2xl p-10 bg-[#F5F3FF] text-center cursor-pointer hover:bg-[#EEF2FF] hover:border-[#4F46E5] transition-all duration-300">
                  <UploadCloud size={48} className="text-[#4F46E5] mx-auto mb-3" />
                  <p className="text-[15px] font-semibold text-[#1E1B4B] mb-1">Drag & drop your video here</p>
                  <p className="text-[13px] text-[#9CA3AF]">
                    or <span className="text-[#4F46E5] font-semibold hover:underline">Click to browse files</span>
                  </p>
                  <p className="text-[12px] text-[#9CA3AF] mt-2">
                    Supported: MP4, MOV, AVI &bull; Max size: 2GB
                  </p>
                </div>
              </div>

              {/* Thumbnail Upload */}
              <div>
                <label className="text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5 block">
                  Upload Cover Image
                </label>
                <div className="border-2 border-dashed border-[#E5E7EB] rounded-2xl h-20 flex items-center justify-center gap-2 bg-[#F8F7FF] cursor-pointer hover:border-[#9CA3AF] transition-all duration-300">
                  <Image size={18} className="text-[#6B7280]" />
                  <span className="text-[13px] text-[#6B7280] font-medium">Upload thumbnail image</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white text-[15px] font-bold py-3.5 px-5 rounded-xl border-none cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 shadow-[0_4px_14px_rgba(245,158,11,0.3)]"
              >
                <UploadCloud size={18} />
                Upload Lesson
              </button>
            </form>
          </div>

          {/* RIGHT: Recently Uploaded */}
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#F0EDFF]">
              <h2 className="text-[16px] font-bold text-[#1E1B4B]">Recently Uploaded</h2>
              <button className="text-[12px] font-bold text-[#4F46E5] bg-transparent border-none cursor-pointer hover:underline">
                View All
              </button>
            </div>

            <div className="divide-y divide-[#F0EDFF]">
              {recentUploads.map((item) => (
                <div key={item.id} className="flex gap-3 py-3.5 first:pt-0 last:pb-0">
                  {renderSubjectThumbnail(item.subject)}

                  <div className="min-w-0 flex-1">
                    <h4 className="text-[13px] font-bold text-[#1E1B4B] truncate leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[12px] text-[#6B7280] mt-[2px]">
                      {item.grade} &bull; {item.subject}
                    </p>
                    <p className="text-[11px] text-[#9CA3AF] mt-[2px]">
                      {item.duration} &bull; {item.date}
                    </p>
                  </div>

                  <div className="flex-shrink-0 self-start">
                    <span
                      className={`text-[10px] font-bold rounded-full px-2 py-0.5 whitespace-nowrap block ${
                        item.status === 'Published'
                          ? 'bg-[#10B981]/10 text-[#10B981]'
                          : 'bg-[#F59E0B]/10 text-[#F59E0B]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </TeacherLayout>
  );
}
