import { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import {
  UserPlus,
  Search,
  Eye,
  Pencil,
  Ban,
  Unlock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const initialStudents = [
  {
    id: 1,
    name: 'Aarav Sharma',
    initials: 'AS',
    grade: 'Grade 11',
    email: 'aarav@email.com',
    plan: 'Premium',
    status: 'Active',
    joined: 'Jan 15, 2026',
    lastActive: '2 hours ago',
    lessonsCompleted: 87,
    avgScore: 82,
    avatarBg: 'from-[#4F46E5] to-[#7C3AED]',
  },
  {
    id: 2,
    name: 'Sneha Reddy',
    initials: 'SR',
    grade: 'Grade 12',
    email: 'sneha@email.com',
    plan: 'Premium',
    status: 'Active',
    joined: 'Feb 3, 2026',
    lastActive: 'Yesterday',
    lessonsCompleted: 124,
    avgScore: 91,
    avatarBg: 'from-[#EC4899] to-[#F43F5E]',
  },
  {
    id: 3,
    name: 'Karan Mehta',
    initials: 'KM',
    grade: 'Grade 10',
    email: 'karan@email.com',
    plan: 'Free',
    status: 'Active',
    joined: 'Mar 10, 2026',
    lastActive: '3 days ago',
    lessonsCompleted: 45,
    avgScore: 76,
    avatarBg: 'from-[#10B981] to-[#059669]',
  },
  {
    id: 4,
    name: 'Divya Nair',
    initials: 'DN',
    grade: 'Grade 9',
    email: 'divya@email.com',
    plan: 'Free',
    status: 'Inactive',
    joined: 'Apr 1, 2026',
    lastActive: '2 weeks ago',
    lessonsCompleted: 12,
    avgScore: 65,
    avatarBg: 'from-[#F59E0B] to-[#D97706]',
  },
  {
    id: 5,
    name: 'Rohan Patel',
    initials: 'RP',
    grade: 'Grade 11',
    email: 'rohan@email.com',
    plan: 'Premium',
    status: 'Blocked',
    joined: 'Jan 28, 2026',
    lastActive: '1 month ago',
    lessonsCompleted: 0,
    avgScore: 0,
    avatarBg: 'from-gray-500 to-gray-700',
  },
  {
    id: 6,
    name: 'Ananya Singh',
    initials: 'AN',
    grade: 'Grade 12',
    email: 'ananya@email.com',
    plan: 'Premium',
    status: 'Active',
    joined: 'Dec 12, 2025',
    lastActive: 'Today',
    lessonsCompleted: 156,
    avgScore: 88,
    avatarBg: 'from-[#3B82F6] to-[#1D4ED8]',
  },
  {
    id: 7,
    name: 'Vikram Kumar',
    initials: 'VK',
    grade: 'Grade 10',
    email: 'vikram@email.com',
    plan: 'Free',
    status: 'Active',
    joined: 'Mar 22, 2026',
    lastActive: '5 hours ago',
    lessonsCompleted: 34,
    avgScore: 72,
    avatarBg: 'from-[#8B5CF6] to-[#6D28D9]',
  },
  {
    id: 8,
    name: 'Priya Sharma',
    initials: 'PS',
    grade: 'Grade 11',
    email: 'priya.s@email.com',
    plan: 'Premium',
    status: 'Active',
    joined: 'Feb 14, 2026',
    lastActive: 'Today',
    lessonsCompleted: 98,
    avgScore: 85,
    avatarBg: 'from-[#F43F5E] to-[#E11D48]',
  },
];

export default function AdminStudents() {
  const [students, setStudents] = useState(initialStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All'); // All, Active, Inactive, Blocked, Free, Premium

  const handleToggleBlock = (id) => {
    setStudents(
      students.map((student) => {
        if (student.id === id) {
          const isBlocked = student.status === 'Blocked';
          const newStatus = isBlocked ? 'Active' : 'Blocked';
          alert(`Student "${student.name}" status updated to ${newStatus}.`);
          return { ...student, status: newStatus };
        }
        return student;
      })
    );
  };

  const handleEdit = (student) => {
    alert(`Editing student profile: ${student.name}`);
  };

  const handleView = (student) => {
    alert(`Viewing student profile detail modal: ${student.name}`);
  };

  const handleAddStudent = () => {
    alert('Add Student modal triggered.');
  };

  const getScoreColor = (score) => {
    if (score >= 75) return 'text-[#10B981]';
    if (score >= 50) return 'text-[#F59E0B]';
    return 'text-[#EF4444]';
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
        return (
          <div className="flex items-center gap-1 text-[11px] font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded-full mt-1.5 w-max">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            <span>Active</span>
          </div>
        );
      case 'Inactive':
        return (
          <div className="flex items-center gap-1 text-[11px] font-bold text-[#6B7280] bg-[#6B7280]/10 px-2 py-0.5 rounded-full mt-1.5 w-max">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6B7280]" />
            <span>Inactive</span>
          </div>
        );
      case 'Blocked':
      default:
        return (
          <div className="flex items-center gap-1 text-[11px] font-bold text-[#EF4444] bg-[#EF4444]/10 px-2 py-0.5 rounded-full mt-1.5 w-max">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
            <span>Blocked</span>
          </div>
        );
    }
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.grade.toLowerCase().includes(searchQuery.toLowerCase());

    let matchesFilter = true;
    if (filterType === 'Active') matchesFilter = student.status === 'Active';
    else if (filterType === 'Inactive') matchesFilter = student.status === 'Inactive';
    else if (filterType === 'Blocked') matchesFilter = student.status === 'Blocked';
    else if (filterType === 'Free') matchesFilter = student.plan === 'Free';
    else if (filterType === 'Premium') matchesFilter = student.plan === 'Premium';

    return matchesSearch && matchesFilter;
  });

  return (
    <AdminLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
            Manage Students
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            View, manage and monitor all student accounts.
          </p>
        </div>

        {/* Action Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          {/* Left: Stats pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[13px] font-bold text-[#4F46E5] bg-[#EEF2FF] px-4 py-2 rounded-full min-h-[36px] flex items-center justify-center">
              10,248 Total
            </span>
            <span className="text-[13px] font-bold text-[#10B981] bg-[#D1FAE5] px-4 py-2 rounded-full min-h-[36px] flex items-center justify-center">
              9,842 Active
            </span>
            <span className="text-[13px] font-bold text-[#EF4444] bg-[#FEE2E2] px-4 py-2 rounded-full min-h-[36px] flex items-center justify-center">
              406 Blocked
            </span>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
            <div className="relative flex-1 md:flex-none">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-60 bg-white border border-[#E5E7EB] rounded-xl pl-9 pr-4 py-2.5 min-h-[44px] text-xs text-[#1E1B4B] focus:outline-none focus:border-[#4F46E5] placeholder-[#9CA3AF] transition-colors"
              />
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="py-2.5 px-3 min-h-[44px] bg-white border border-[#E5E7EB] rounded-xl text-xs text-[#1E1B4B] outline-none focus:border-[#4F46E5] cursor-pointer appearance-none pr-8"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 12px center',
              }}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Blocked">Blocked</option>
              <option value="Free">Free Plan</option>
              <option value="Premium">Premium Plan</option>
            </select>

            <button
              onClick={handleAddStudent}
              className="flex items-center justify-center gap-1.5 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-xl px-4 py-2.5 min-h-[44px] font-bold text-xs hover:scale-102 active:scale-98 transition-all duration-200 cursor-pointer border-none shadow-sm"
            >
              <UserPlus size={15} />
              Add Student
            </button>
          </div>
        </div>

        {/* STUDENTS TABLE CARD */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm mb-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" style={{ minWidth: '960px' }}>
              <thead>
                <tr className="bg-[#F8F7FF] rounded-xl">
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-l-xl">Student</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Grade</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Plan</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Lessons Complete</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Avg Score</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Joined</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Last Active</th>
                  <th className="text-center text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-r-xl w-32">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b border-[#F0EDFF] last:border-b-0 hover:bg-[#F8F7FF]/50 transition-colors"
                    style={{ minHeight: '64px' }}
                  >
                    {/* Student */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${student.avatarBg} flex items-center justify-center text-[10px] text-white font-bold shrink-0 select-none`}>
                          {student.initials}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-[14px] font-bold text-[#1E1B4B] truncate">{student.name}</h4>
                          <p className="text-[12px] text-[#6B7280] truncate mt-[2px]">{student.email}</p>
                          {getStatusBadge(student.status)}
                        </div>
                      </div>
                    </td>

                    {/* Grade */}
                    <td className="px-4 py-4">
                      <span className="bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-bold rounded-full px-2.5 py-1">
                        {student.grade}
                      </span>
                    </td>

                    {/* Plan */}
                    <td className="px-4 py-4">
                      <span
                        className={`text-[11px] font-bold rounded-full px-2.5 py-1 ${
                          student.plan === 'Premium'
                            ? 'bg-[#FEF3C7] text-[#D97706]'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {student.plan}
                      </span>
                    </td>

                    {/* Lessons */}
                    <td className="px-4 py-4">
                      <span className="text-[12px] font-bold text-[#374151]">
                        {student.lessonsCompleted} lessons
                      </span>
                    </td>

                    {/* Avg Score */}
                    <td className="px-4 py-4">
                      <span className={`text-[14px] font-bold ${getScoreColor(student.avgScore)}`}>
                        {student.avgScore}%
                      </span>
                    </td>

                    {/* Joined */}
                    <td className="px-4 py-4">
                      <span className="text-[13px] text-[#6B7280]">{student.joined}</span>
                    </td>

                    {/* Last Active */}
                    <td className="px-4 py-4">
                      <span className="text-[13px] text-[#6B7280]">{student.lastActive}</span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => handleView(student)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer text-[#9CA3AF] hover:bg-[#EEF2FF] hover:text-[#4F46E5] transition-colors"
                          title="View Profile"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => handleEdit(student)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer text-[#9CA3AF] hover:bg-[#FFFBEB] hover:text-[#F59E0B] transition-colors"
                          title="Edit Profile"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleToggleBlock(student.id)}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer transition-colors ${
                            student.status === 'Blocked'
                              ? 'text-[#10B981] hover:bg-[#ECFDF5] hover:text-[#10B981]'
                              : 'text-[#EF4444] hover:bg-[#FFF1F2] hover:text-[#EF4444]'
                          }`}
                          title={student.status === 'Blocked' ? 'Unblock Student' : 'Block Student'}
                        >
                          {student.status === 'Blocked' ? <Unlock size={14} /> : <Ban size={14} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-[13px] text-[#6B7280]">
            Showing <strong>1-8</strong> of <strong>10,248</strong> students
          </span>

          <div className="flex items-center gap-1 bg-white border border-[#E5E7EB] rounded-xl p-1 shadow-sm shrink-0">
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border-none bg-transparent hover:bg-gray-100 text-gray-500 cursor-pointer transition-all">
              <ChevronLeft size={16} />
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border-none bg-[#EF4444] text-white font-bold cursor-pointer transition-all shadow-[0_2px_6px_rgba(239,68,68,0.2)]">
              1
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border-none bg-transparent hover:bg-gray-100 text-[#1E1B4B] font-semibold cursor-pointer transition-all">
              2
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border-none bg-transparent hover:bg-gray-100 text-[#1E1B4B] font-semibold cursor-pointer transition-all">
              3
            </button>
            <span className="px-2 text-gray-400 font-bold select-none">&bull;&bull;&bull;</span>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border-none bg-transparent hover:bg-gray-100 text-[#1E1B4B] font-semibold cursor-pointer transition-all">
              1281
            </button>
            <button className="w-9 h-9 flex items-center justify-center rounded-lg border-none bg-transparent hover:bg-gray-100 text-gray-500 cursor-pointer transition-all">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
