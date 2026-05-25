import { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import {
  UserCheck,
  Search,
  Eye,
  Pencil,
  UserX,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const initialTeachers = [
  {
    id: 1,
    name: 'Mr. Rajesh Kumar',
    initials: 'RK',
    email: 'rajesh.kumar@project1.in',
    subject: 'Physics',
    grades: 'Grades 9-12',
    courses: 4,
    students: 128,
    status: 'Active',
    avatarBg: 'from-[#10B981] to-[#059669]',
  },
  {
    id: 2,
    name: 'Dr. Priya Sharma',
    initials: 'PS',
    email: 'priya.sharma@project1.in',
    subject: 'Physics',
    grades: 'Grades 11-12',
    courses: 3,
    students: 89,
    status: 'Active',
    avatarBg: 'from-[#3B82F6] to-[#1D4ED8]',
  },
  {
    id: 3,
    name: 'Mrs. Kavitha Nair',
    initials: 'KN',
    email: 'kavitha.nair@project1.in',
    subject: 'Chemistry',
    grades: 'Grades 10-12',
    courses: 3,
    students: 96,
    status: 'Active',
    avatarBg: 'from-[#EC4899] to-[#F43F5E]',
  },
  {
    id: 4,
    name: 'Mr. Suresh Patel',
    initials: 'SP',
    email: 'suresh.patel@project1.in',
    subject: 'General Science',
    grades: 'Grades 3-9',
    courses: 5,
    students: 210,
    status: 'Active',
    avatarBg: 'from-[#F59E0B] to-[#D97706]',
  },
  {
    id: 5,
    name: 'Mr. Arjun Mehta',
    initials: 'AM',
    email: 'arjun.mehta@project1.in',
    subject: 'Maths',
    grades: 'Grades 6-12',
    courses: 6,
    students: 245,
    status: 'Active',
    avatarBg: 'from-[#8B5CF6] to-[#6D28D9]',
  },
  {
    id: 6,
    name: 'Mrs. Lakshmi Rao',
    initials: 'LR',
    email: 'lakshmi.rao@project1.in',
    subject: 'Maths',
    grades: 'Grades 3-8',
    courses: 4,
    students: 178,
    status: 'Inactive',
    avatarBg: 'from-gray-500 to-gray-700',
  },
];

export default function AdminTeachers() {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All'); // All, Active, Inactive
  const [showInviteModal, setShowInviteModal] = useState(false);

  // Invite form states
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteSubject, setInviteSubject] = useState('');
  const [inviteGrades, setInviteGrades] = useState([]);

  const handleToggleGradeCheckbox = (val) => {
    setInviteGrades((prev) =>
      prev.includes(val) ? prev.filter((g) => g !== val) : [...prev, val]
    );
  };

  const handleSendInvite = (e) => {
    e.preventDefault();
    if (!inviteName || !inviteEmail || !inviteSubject) return;

    alert(`Invitation successfully sent to ${inviteName} (${inviteEmail})!`);
    
    // Add dummy invited teacher
    const newTeacher = {
      id: Date.now(),
      name: inviteName,
      initials: inviteName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2),
      email: inviteEmail,
      subject: inviteSubject,
      grades: inviteGrades.join(', ') || 'Grades 3-12',
      courses: 0,
      students: 0,
      status: 'Inactive',
      avatarBg: 'from-blue-400 to-indigo-500',
    };

    setTeachers([...teachers, newTeacher]);

    // reset
    setInviteName('');
    setInviteEmail('');
    setInviteSubject('');
    setInviteGrades([]);
    setShowInviteModal(false);
  };

  const handleDeleteTeacher = (id, name) => {
    if (confirm(`Are you sure you want to remove teacher "${name}"?`)) {
      setTeachers(teachers.filter((t) => t.id !== id));
    }
  };

  const handleEdit = (name) => {
    alert(`Editing teacher settings: ${name}`);
  };

  const handleView = (name) => {
    alert(`Viewing teacher statistics: ${name}`);
  };

  const filteredTeachers = teachers.filter((teacher) => {
    const matchesSearch =
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.subject.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      filterType === 'All' ? true : teacher.status === filterType;

    return matchesSearch && matchesFilter;
  });

  return (
    <AdminLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
            Manage Teachers
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            View, manage and monitor all teacher accounts.
          </p>
        </div>

        {/* Action Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          {/* Left: Stats Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[13px] font-bold text-[#10B981] bg-[#D1FAE5] px-4 py-2 rounded-full min-h-[36px] flex items-center justify-center">
              {teachers.filter(t => t.status === 'Active').length} Active
            </span>
            <span className="text-[13px] font-bold text-gray-500 bg-gray-100 px-4 py-2 rounded-full min-h-[36px] flex items-center justify-center">
              {teachers.filter(t => t.status === 'Inactive').length} Inactive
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
                placeholder="Search teachers..."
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
            </select>

            <button
              onClick={() => setShowInviteModal(true)}
              className="flex items-center justify-center gap-1.5 bg-[#10B981] hover:bg-[#059669] text-white rounded-xl px-4 py-2.5 min-h-[44px] font-bold text-xs hover:scale-102 active:scale-98 transition-all duration-200 cursor-pointer border-none shadow-sm"
            >
              <UserCheck size={15} />
              Add Teacher
            </button>
          </div>
        </div>

        {/* TEACHERS TABLE CARD */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm mb-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" style={{ minWidth: '880px' }}>
              <thead>
                <tr className="bg-[#F8F7FF] rounded-xl">
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-l-xl">Teacher</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Subject</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Grades</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Courses</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Students</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Status</th>
                  <th className="text-center text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-r-xl w-32">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeachers.map((teacher) => (
                  <tr
                    key={teacher.id}
                    className="border-b border-[#F0EDFF] last:border-b-0 hover:bg-[#F8F7FF]/50 transition-colors"
                  >
                    {/* Teacher Info */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${teacher.avatarBg} flex items-center justify-center text-[10px] text-white font-bold shrink-0 select-none`}>
                          {teacher.initials}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-[14px] font-bold text-[#1E1B4B] truncate">{teacher.name}</h4>
                          <p className="text-[12px] text-[#6B7280] truncate mt-[2px]">{teacher.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Subject */}
                    <td className="px-4 py-4">
                      <span className="text-[13px] font-semibold text-[#374151]">{teacher.subject}</span>
                    </td>

                    {/* Grades */}
                    <td className="px-4 py-4">
                      <span className="bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-bold rounded-full px-2.5 py-1">
                        {teacher.grades}
                      </span>
                    </td>

                    {/* Courses */}
                    <td className="px-4 py-4">
                      <span className="text-[13px] font-bold text-[#1E1B4B]">{teacher.courses} Courses</span>
                    </td>

                    {/* Students */}
                    <td className="px-4 py-4">
                      <span className="text-[13px] font-bold text-[#1E1B4B]">{teacher.students} Students</span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-4">
                      <span
                        className={`text-[11px] font-bold rounded-full px-2.5 py-1 ${
                          teacher.status === 'Active'
                            ? 'bg-[#10B981]/10 text-[#10B981]'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {teacher.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => handleView(teacher.name)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer text-[#9CA3AF] hover:bg-[#EEF2FF] hover:text-[#4F46E5] transition-colors"
                          title="View Profile"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => handleEdit(teacher.name)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer text-[#9CA3AF] hover:bg-[#FFFBEB] hover:text-[#F59E0B] transition-colors"
                          title="Edit Profile"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteTeacher(teacher.id, teacher.name)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer text-[#EF4444] hover:bg-[#FFF1F2] hover:text-[#EF4444] transition-colors"
                          title="Remove Teacher"
                        >
                          <UserX size={14} />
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
            Showing <strong>1-{filteredTeachers.length}</strong> of <strong>{teachers.length}</strong> teachers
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

        {/* INVITE TEACHER MODAL */}
        {showInviteModal && (
          <div className="fixed inset-0 bg-[#1E1B4B]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white border border-[#F0EDFF] rounded-[24px] p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
              <button
                type="button"
                onClick={() => setShowInviteModal(false)}
                className="absolute top-4 right-4 text-[#9CA3AF] hover:text-[#1E1B4B] bg-transparent border-none cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-bold text-[#1E1B4B] mb-5">Invite Teacher</h3>
              
              <form onSubmit={handleSendInvite} className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter teacher's full name"
                    value={inviteName}
                    onChange={(e) => setInviteName(e.target.value)}
                    className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#10B981] transition-all font-sans"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="teacher@project1.in"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none placeholder-[#9CA3AF] focus:border-[#10B981] transition-all font-sans"
                  />
                </div>

                {/* Subject dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Subject</label>
                  <select
                    required
                    value={inviteSubject}
                    onChange={(e) => setInviteSubject(e.target.value)}
                    className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#10B981] transition-all font-sans cursor-pointer appearance-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 12px center',
                    }}
                  >
                    <option value="">Select Subject</option>
                    <option value="Maths">Maths</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="General Science">General Science</option>
                  </select>
                </div>

                {/* Grades check boxes */}
                <div>
                  <label className="block text-xs font-semibold text-[#1E1B4B] mb-2">Assign Grades</label>
                  <div className="grid grid-cols-2 gap-2 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl p-3">
                    {[
                      { label: 'Grade 3-5', val: 'Grades 3-5' },
                      { label: 'Grade 6-8', val: 'Grades 6-8' },
                      { label: 'Grade 9-10', val: 'Grades 9-10' },
                      { label: 'Grade 11-12', val: 'Grades 11-12' },
                    ].map((g) => (
                      <div key={g.val} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={`grade-${g.val}`}
                          checked={inviteGrades.includes(g.val)}
                          onChange={() => handleToggleGradeCheckbox(g.val)}
                          className="cursor-pointer"
                        />
                        <label
                          htmlFor={`grade-${g.val}`}
                          className="text-xs font-semibold text-[#1E1B4B] cursor-pointer select-none"
                        >
                          {g.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-[#10B981] hover:bg-[#059669] text-white text-[14px] font-bold py-3 px-5 rounded-xl border-none cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 shadow-sm mt-3"
                >
                  Send Invite
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}
