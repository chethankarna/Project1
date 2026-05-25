import { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import {
  Clock,
  CheckCircle,
  XCircle,
  Search,
  Calendar,
  ExternalLink,
  Calculator,
  Zap,
  FlaskConical,
  Microscope,
  X,
} from 'lucide-react';

const statsCards = [
  { label: '7 Pending Review', icon: Clock, gradient: 'from-[#F59E0B] to-[#D97706]', subtext: 'Needs your attention' },
  { label: '142 Published', icon: CheckCircle, gradient: 'from-[#10B981] to-[#059669]', subtext: 'Live on platform' },
  { label: '8 Rejected', icon: XCircle, gradient: 'from-[#EF4444] to-[#DC2626]', subtext: 'Sent back to teachers' },
];

const initialContent = [
  {
    id: 1,
    title: 'Laws of Motion',
    teacher: 'Mr. Rajesh Kumar',
    subject: 'Physics',
    grade: 'Grade 11',
    duration: '18:30',
    uploadedDate: 'May 22, 2026',
    status: 'Pending',
    thumbnail: 'physics',
  },
  {
    id: 2,
    title: 'Chemical Bonding',
    teacher: 'Mrs. Kavitha Nair',
    subject: 'Chemistry',
    grade: 'Grade 12',
    duration: '22:15',
    uploadedDate: 'May 21, 2026',
    status: 'Pending',
    thumbnail: 'chemistry',
  },
  {
    id: 3,
    title: 'Algebra Ch.3',
    teacher: 'Mr. Arjun Mehta',
    subject: 'Maths',
    grade: 'Grade 10',
    duration: '15:40',
    uploadedDate: 'May 20, 2026',
    status: 'Approved',
    thumbnail: 'maths',
  },
  {
    id: 4,
    title: 'Newton Third Law',
    teacher: 'Dr. Priya Sharma',
    subject: 'Physics',
    grade: 'Grade 11',
    duration: '20:10',
    uploadedDate: 'May 19, 2026',
    status: 'Approved',
    thumbnail: 'physics',
  },
  {
    id: 5,
    title: 'Organic Chemistry',
    teacher: 'Mrs. Kavitha Nair',
    subject: 'Chemistry',
    grade: 'Grade 12',
    duration: '25:30',
    uploadedDate: 'May 18, 2026',
    status: 'Rejected',
    thumbnail: 'chemistry',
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

export default function AdminContent() {
  const [contentList, setContentList] = useState(initialContent);
  const [statusFilter, setStatusFilter] = useState('All'); // All, Pending, Approved, Rejected
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedGrade, setSelectedGrade] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [rejectItem, setRejectItem] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  const handleApprove = (id, title) => {
    setContentList(
      contentList.map((c) => {
        if (c.id === id) {
          alert(`Content "${title}" successfully approved and published!`);
          return { ...c, status: 'Approved' };
        }
        return c;
      })
    );
  };

  const handleUnpublish = (id, title) => {
    setContentList(
      contentList.map((c) => {
        if (c.id === id) {
          alert(`Content "${title}" successfully unpublished (set to draft).`);
          return { ...c, status: 'Pending' };
        }
        return c;
      })
    );
  };

  const handleRejectClick = (item) => {
    setRejectItem(item);
  };

  const handleSendRejection = (e) => {
    e.preventDefault();
    if (!rejectReason.trim()) return;

    setContentList(
      contentList.map((c) => {
        if (c.id === rejectItem.id) {
          alert(`Content "${rejectItem.title}" rejected. Reason sent to teacher: "${rejectReason}"`);
          return { ...c, status: 'Rejected' };
        }
        return c;
      })
    );

    setRejectReason('');
    setRejectItem(null);
  };

  const handleDelete = (id, title) => {
    if (confirm(`Are you sure you want to permanently delete "${title}"?`)) {
      setContentList(contentList.filter((c) => c.id !== id));
    }
  };

  const getSubjectBadgeStyles = (subj) => {
    switch (subj) {
      case 'Physics':
        return 'bg-[#FEF3C7] text-[#D97706]';
      case 'Maths':
        return 'bg-[#EEF2FF] text-[#4F46E5]';
      case 'Chemistry':
        return 'bg-[#D1FAE5] text-[#10B981]';
      case 'General Science':
      default:
        return 'bg-[#EFF6FF] text-[#3B82F6]';
    }
  };

  const filteredContent = contentList.filter((c) => {
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchesSubject = selectedSubject === 'All' || c.subject === selectedSubject;
    const matchesGrade = selectedGrade === 'All' || c.grade === selectedGrade;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.teacher.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSubject && matchesGrade && matchesSearch;
  });

  return (
    <AdminLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
            Content Management
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            Review and approve video content uploaded by teachers.
          </p>
        </div>

        {/* STATUS SUMMARY ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {statsCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 shadow-sm flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${card.gradient} rounded-2xl flex items-center justify-center text-white shrink-0`}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-[#1E1B4B] leading-none">
                    {card.label}
                  </h3>
                  <span className="text-[12px] text-[#9CA3AF] mt-1 block">
                    {card.subtext}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* FILTER ROW */}
        <div className="flex flex-col gap-4 mb-6 bg-white border border-[#F0EDFF] rounded-[20px] p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            
            <div className="flex flex-wrap items-center gap-3">
              {/* Status pills */}
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Pending', 'Approved', 'Rejected'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2 min-h-[38px] rounded-full text-xs font-bold transition-all duration-200 cursor-pointer border-none ${
                      statusFilter === status
                        ? 'bg-[#4F46E5] text-white shadow-sm'
                        : 'bg-[#F8F7FF] text-[#6B7280] hover:bg-gray-150'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <div className="hidden lg:block w-[1px] h-6 bg-[#E5E7EB]" />

              {/* Subject dropdown */}
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="py-2 px-3 min-h-[38px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-xs font-semibold text-[#1E1B4B] cursor-pointer outline-none focus:border-[#4F46E5]"
              >
                <option value="All">All Subjects</option>
                <option value="Maths">Maths</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="General Science">General Science</option>
              </select>

              {/* Grade dropdown */}
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="py-2 px-3 min-h-[38px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-xs font-semibold text-[#1E1B4B] cursor-pointer outline-none focus:border-[#4F46E5]"
              >
                <option value="All">All Grades</option>
                {Array.from({ length: 10 }, (_, i) => `Grade ${i + 3}`).map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-60">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search videos or teachers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-9 pr-4 py-2 min-h-[38px] text-xs text-[#1E1B4B] focus:outline-none focus:border-[#4F46E5] placeholder-[#9CA3AF] transition-colors"
              />
            </div>

          </div>
        </div>

        {/* CONTENT CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredContent.map((c) => {
            const Gradient = subjectGradients[c.subject] || 'linear-gradient(135deg, #9CA3AF 0%, #4B5563 100%)';
            const Icon = subjectIcons[c.subject] || Calculator;

            return (
              <div
                key={c.id}
                className="bg-white border border-[#F0EDFF] rounded-[20px] overflow-hidden flex flex-col justify-between shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div>
                  {/* Thumbnail area */}
                  <div
                    className="w-full h-40 flex items-center justify-center relative select-none"
                    style={{ background: Gradient }}
                  >
                    <Icon size={32} className="text-white" />
                    <div className="absolute bottom-2.5 right-2.5 bg-black/50 rounded-md px-2 py-1 flex items-center gap-1 text-[11px] text-white">
                      <Clock size={11} />
                      <span>{c.duration}</span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${getSubjectBadgeStyles(c.subject)}`}>
                        {c.subject}
                      </span>
                      <span className="bg-[#EEF2FF] text-[#4F46E5] text-[10px] font-bold rounded-full px-2 py-0.5">
                        {c.grade}
                      </span>
                    </div>

                    <h3 className="text-[15px] font-bold text-[#1E1B4B] line-clamp-2 leading-snug my-2">
                      {c.title}
                    </h3>

                    <div className="flex items-center gap-2 mt-3">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-[9px] text-white font-bold shrink-0">
                        {c.teacher.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <span className="text-[12px] font-medium text-[#6B7280]">{c.teacher}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] text-[#9CA3AF] mt-2.5">
                      <Calendar size={13} />
                      <span>Uploaded {c.uploadedDate}</span>
                    </div>
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="px-5 pb-5 pt-2 border-t border-[#F0EDFF]/50 flex gap-2">
                  {c.status === 'Pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(c.id, c.title)}
                        className="flex-1 py-2.5 min-h-[44px] bg-[#10B981] hover:bg-[#059669] text-white rounded-xl text-xs font-bold border-none cursor-pointer flex items-center justify-center gap-1 hover:scale-102 transition-all duration-205"
                      >
                        <CheckCircle size={13} />
                        Approve
                      </button>
                      <button
                        onClick={() => handleRejectClick(c)}
                        className="flex-1 py-2.5 min-h-[44px] bg-[#EF4444] hover:bg-[#DC2626] text-white rounded-xl text-xs font-bold border-none cursor-pointer flex items-center justify-center gap-1 hover:scale-102 transition-all duration-205"
                      >
                        <XCircle size={13} />
                        Reject
                      </button>
                    </>
                  )}

                  {c.status === 'Approved' && (
                    <>
                      <button
                        onClick={() => handleUnpublish(c.id, c.title)}
                        className="flex-1 py-2.5 min-h-[44px] border border-[#F59E0B] text-[#F59E0B] bg-transparent hover:bg-[#FFFBEB] rounded-xl text-xs font-bold cursor-pointer transition-all"
                      >
                        Unpublish
                      </button>
                      <button
                        onClick={() => alert(`Redirecting to view lesson live: ${c.title}`)}
                        className="flex-1 py-2.5 min-h-[44px] border border-[#4F46E5] text-[#4F46E5] bg-transparent hover:bg-[#EEF2FF] rounded-xl text-xs font-bold cursor-pointer flex items-center justify-center gap-1 transition-all"
                      >
                        <ExternalLink size={13} />
                        View Live
                      </button>
                    </>
                  )}

                  {c.status === 'Rejected' && (
                    <>
                      <button
                        onClick={() => handleApprove(c.id, c.title)}
                        className="flex-1 py-2.5 min-h-[44px] border border-[#4F46E5] text-[#4F46E5] bg-transparent hover:bg-[#EEF2FF] rounded-xl text-xs font-bold cursor-pointer transition-all"
                      >
                        Review Again
                      </button>
                      <button
                        onClick={() => handleDelete(c.id, c.title)}
                        className="flex-1 py-2.5 min-h-[44px] border border-[#EF4444] text-[#EF4444] bg-transparent hover:bg-[#FFF1F2] rounded-xl text-xs font-bold cursor-pointer transition-all"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* REJECT REASON MODAL */}
        {rejectItem && (
          <div className="fixed inset-0 bg-[#1E1B4B]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white border border-[#F0EDFF] rounded-[24px] p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
              <button
                type="button"
                onClick={() => setRejectItem(null)}
                className="absolute top-4 right-4 text-[#9CA3AF] hover:text-[#1E1B4B] bg-transparent border-none cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-bold text-[#1E1B4B] mb-3">Reason for Rejection</h3>
              <p className="text-xs text-[#6B7280] mb-4">
                Please provide feedback for <strong className="text-[#1E1B4B]">{rejectItem.title}</strong>. This note will be sent directly to <strong className="text-[#1E1B4B]">{rejectItem.teacher}</strong>.
              </p>

              <form onSubmit={handleSendRejection}>
                <textarea
                  required
                  placeholder="e.g. Video resolution is low or audio requires noise cancellation..."
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  className="w-full p-4 min-h-[110px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#EF4444] transition-all font-sans resize-none"
                />

                <div className="flex gap-3 justify-end mt-5">
                  <button
                    type="button"
                    onClick={() => setRejectItem(null)}
                    className="px-4 py-2.5 min-h-[44px] border border-[#E5E7EB] text-[#6B7280] rounded-xl text-xs font-bold hover:bg-gray-50 transition-colors cursor-pointer bg-transparent"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 min-h-[44px] bg-[#EF4444] text-white rounded-xl text-xs font-bold hover:bg-[#DC2626] transition-colors cursor-pointer border-none"
                  >
                    Send to Teacher
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}
