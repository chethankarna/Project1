import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/layout/AdminLayout';
import {
  Shield,
  GraduationCap,
  Users,
  CreditCard,
  BookOpen,
  Clock,
  ClipboardList,
  UserPlus,
  UserCheck,
  Eye,
  AlertCircle,
  XCircle,
  CheckCircle,
} from 'lucide-react';

const stats = [
  {
    label: 'Total Students',
    value: '10,248',
    icon: GraduationCap,
    iconBg: 'from-[#4F46E5] to-[#7C3AED]',
    trend: '+124 this month',
    trendColor: 'text-[#10B981]',
  },
  {
    label: 'Total Teachers',
    value: '48',
    icon: Users,
    iconBg: 'from-[#10B981] to-[#059669]',
    trend: '+3 this month',
    trendColor: 'text-[#10B981]',
  },
  {
    label: 'Total Revenue',
    value: '₹4.8L',
    icon: CreditCard,
    iconBg: 'from-[#F59E0B] to-[#EF4444]',
    trend: '+18% this month',
    trendColor: 'text-[#10B981]',
  },
  {
    label: 'Active Courses',
    value: '124',
    icon: BookOpen,
    iconBg: 'from-[#EC4899] to-[#F43F5E]',
    trend: '12 added this week',
    trendColor: 'text-[#10B981]',
  },
  {
    label: 'Pending Reviews',
    value: '7',
    icon: Clock,
    iconBg: 'from-[#8B5CF6] to-[#6D28D9]',
    trend: 'Needs attention',
    trendColor: 'text-[#EF4444]',
  },
  {
    label: 'Total Exams',
    value: '342',
    icon: ClipboardList,
    iconBg: 'from-[#3B82F6] to-[#1D4ED8]',
    trend: '28 this month',
    trendColor: 'text-[#10B981]',
  },
];

const activities = [
  {
    dotColor: '#EF4444',
    text: 'New student registered: Arjun Mehta (Grade 11)',
    time: '2 minutes ago',
  },
  {
    dotColor: '#10B981',
    text: 'Payment received: ₹499 from Sneha Reddy',
    time: '15 minutes ago',
  },
  {
    dotColor: '#F59E0B',
    text: 'Video pending review: Laws of Motion — Mr. Rajesh Kumar',
    time: '1 hour ago',
  },
  {
    dotColor: '#4F46E5',
    text: 'New teacher added: Dr. Kavitha Nair',
    time: '3 hours ago',
  },
  {
    dotColor: '#EF4444',
    text: 'Student blocked: Spam account detected',
    time: '5 hours ago',
  },
  {
    dotColor: '#10B981',
    text: 'Exam scheduled: Physics Grade 12 — May 28',
    time: 'Yesterday',
  },
  {
    dotColor: '#F59E0B',
    text: 'Content approved: Organic Chemistry Ch.1',
    time: 'Yesterday',
  },
  {
    dotColor: '#10B981',
    text: 'Payment received: ₹499 from Karan Mehta',
    time: '2 days ago',
  },
];

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <AdminLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        
        {/* WELCOME BANNER */}
        <div
          className="rounded-[20px] p-8 mb-6 text-white relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0F0A2E 0%, #1E1B4B 50%, #EF4444 100%)',
          }}
        >
          {/* Decorative Shield in BG */}
          <Shield
            size={120}
            className="absolute right-[-20px] bottom-[-20px] text-white/5 pointer-events-none"
          />

          <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-[22px] font-[800] leading-tight">
                  Good morning, Super Admin
                </h1>
                <span className="bg-[#EF4444]/20 border border-[#EF4444]/30 text-white rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  Administrator
                </span>
              </div>
              <p className="text-sm text-white/70">
                Here is your platform overview for today.
              </p>
            </div>
          </div>
        </div>

        {/* 6 STAT CARDS ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] uppercase tracking-wide text-[#9CA3AF] font-bold">
                    {stat.label}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.iconBg} flex items-center justify-center`}
                  >
                    <Icon size={18} className="text-white" />
                  </div>
                </div>
                <div className="text-[32px] font-extrabold text-[#1E1B4B] leading-tight mb-1">
                  {stat.value}
                </div>
                <div className={`text-[12px] font-semibold ${stat.trendColor}`}>
                  {stat.trend}
                </div>
              </div>
            );
          })}
        </div>

        {/* TWO COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,_1fr)_360px] gap-6 items-start">
          
          {/* LEFT: Recent Activity */}
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#F0EDFF]">
              <h2 className="text-[18px] font-bold text-[#1E1B4B]">Recent Activity</h2>
              <button className="text-[13px] font-semibold text-[#EF4444] bg-transparent border-none cursor-pointer hover:underline">
                View All
              </button>
            </div>

            {/* Timeline */}
            <div className="relative pl-6 space-y-6">
              {/* Vertical bar line */}
              <div className="absolute left-[5px] top-2 bottom-2 w-0.5 bg-[#F0EDFF]" />

              {activities.map((item, idx) => (
                <div key={idx} className="relative flex items-start gap-4">
                  {/* Dot */}
                  <div
                    className="absolute left-[-25px] top-1.5 w-3 h-3 rounded-full border-2 border-white"
                    style={{ backgroundColor: item.dotColor }}
                  />
                  <div>
                    <p className="text-[14px] font-semibold text-[#1E1B4B] leading-snug">
                      {item.text}
                    </p>
                    <p className="text-[12px] text-[#9CA3AF] mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Quick Actions & Alerts */}
          <div className="space-y-6">
            
            {/* Quick Actions */}
            <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
              <h2 className="text-[16px] font-bold text-[#1E1B4B] mb-5 pb-3 border-b border-[#F0EDFF]">
                Quick Actions
              </h2>

              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => navigate('/admin-students')}
                  className="border-[1.5px] border-[#F0EDFF] rounded-[14px] p-4 text-center cursor-pointer hover:border-[#4F46E5] transition-colors duration-200 group flex flex-col items-center justify-center min-h-[100px]"
                >
                  <UserPlus size={20} className="text-[#4F46E5] mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-[12px] font-bold text-[#1E1B4B]">Add Student</span>
                </div>

                <div
                  onClick={() => navigate('/admin-teachers')}
                  className="border-[1.5px] border-[#F0EDFF] rounded-[14px] p-4 text-center cursor-pointer hover:border-[#10B981] transition-colors duration-200 group flex flex-col items-center justify-center min-h-[100px]"
                >
                  <UserCheck size={20} className="text-[#10B981] mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-[12px] font-bold text-[#1E1B4B]">Add Teacher</span>
                </div>

                <div
                  onClick={() => navigate('/admin-content')}
                  className="border-[1.5px] border-[#F0EDFF] rounded-[14px] p-4 text-center cursor-pointer hover:border-[#F59E0B] relative transition-colors duration-200 group flex flex-col items-center justify-center min-h-[100px]"
                >
                  <span className="absolute top-1.5 right-1.5 bg-[#EF4444] text-white text-[9px] font-bold rounded-full px-1.5 py-0.5 leading-none">
                    7
                  </span>
                  <Eye size={20} className="text-[#F59E0B] mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-[12px] font-bold text-[#1E1B4B]">Review Content</span>
                </div>

                <div
                  onClick={() => navigate('/admin-payments')}
                  className="border-[1.5px] border-[#F0EDFF] rounded-[14px] p-4 text-center cursor-pointer hover:border-[#EC4899] transition-colors duration-200 group flex flex-col items-center justify-center min-h-[100px]"
                >
                  <CreditCard size={20} className="text-[#EC4899] mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-[12px] font-bold text-[#1E1B4B]">View Payments</span>
                </div>
              </div>
            </div>

            {/* Platform Alerts */}
            <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
              <div className="flex items-center gap-2 mb-5 pb-3 border-b border-[#F0EDFF]">
                <AlertCircle size={18} className="text-[#EF4444]" />
                <h2 className="text-[16px] font-bold text-[#1E1B4B]">Platform Alerts</h2>
              </div>

              <div className="space-y-4">
                {/* Alert 1 */}
                <div className="bg-[#FFF1F2] border border-[#FECDD3] rounded-xl p-4 flex gap-3 items-start">
                  <AlertCircle size={18} className="text-[#EF4444] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[13px] font-bold text-[#1E1B4B]">7 videos pending content review</h4>
                    <p className="text-[11px] text-[#6B7280] mt-1 leading-normal">
                      Uploaded by teachers, needs your approval before publishing
                    </p>
                    <button
                      onClick={() => navigate('/admin-content')}
                      className="text-[11px] font-bold text-[#EF4444] bg-transparent border-none cursor-pointer mt-2 hover:underline block"
                    >
                      Review Now
                    </button>
                  </div>
                </div>

                {/* Alert 2 */}
                <div className="bg-[#FFFBEB] border border-[#FEF3C7] rounded-xl p-4 flex gap-3 items-start">
                  <XCircle size={18} className="text-[#F59E0B] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[13px] font-bold text-[#1E1B4B]">3 payment disputes reported</h4>
                    <p className="text-[11px] text-[#6B7280] mt-1 leading-normal">
                      Students reported payment issues this week
                    </p>
                    <button
                      onClick={() => navigate('/admin-payments')}
                      className="text-[11px] font-bold text-[#F59E0B] bg-transparent border-none cursor-pointer mt-2 hover:underline block"
                    >
                      View Disputes
                    </button>
                  </div>
                </div>

                {/* Alert 3 */}
                <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-4 flex gap-3 items-start">
                  <CheckCircle size={18} className="text-[#10B981] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[13px] font-bold text-[#1E1B4B]">System running normally</h4>
                    <p className="text-[11px] text-[#6B7280] mt-1 leading-normal">
                      All services operational. Last checked 5 mins ago
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </AdminLayout>
  );
}
