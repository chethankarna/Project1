import AdminLayout from '../../components/layout/AdminLayout';
import {
  Download,
  TrendingUp,
  UserPlus,
  Users,
  Award,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const topStats = [
  { label: 'Monthly Revenue', value: '₹48,500', icon: TrendingUp, color: 'text-[#4F46E5]', bg: 'bg-[#EEF2FF]' },
  { label: 'New Signups', value: '124', icon: UserPlus, color: 'text-[#10B981]', bg: 'bg-[#ECFDF5]' },
  { label: 'Active Users', value: '8,420', icon: Users, color: 'text-[#F59E0B]', bg: 'bg-[#FFFBEB]' },
  { label: 'Course Completions', value: '342', icon: Award, color: 'text-[#EC4899]', bg: 'bg-[#FDF2F8]' },
];

const revenueData = [
  { month: 'Dec', revenue: 28000 },
  { month: 'Jan', revenue: 32000 },
  { month: 'Feb', revenue: 38000 },
  { month: 'Mar', revenue: 35000 },
  { month: 'Apr', revenue: 42000 },
  { month: 'May', revenue: 48500 },
];

const userGrowthData = [
  { name: 'Dec', Students: 5200, Teachers: 30 },
  { name: 'Jan', Students: 6100, Teachers: 34 },
  { name: 'Feb', Students: 7200, Teachers: 38 },
  { name: 'Mar', Students: 7800, Teachers: 42 },
  { name: 'Apr', Students: 8100, Teachers: 45 },
  { name: 'May', Students: 8420, Teachers: 48 },
];

const gradeDistributionData = [
  { name: 'Grade 3-5', value: 2100 },
  { name: 'Grade 6-8', value: 3200 },
  { name: 'Grade 9-10', value: 2800 },
  { name: 'Grade 11-12', value: 2148 },
];

const PIE_COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EC4899'];

const topContent = [
  { rank: 1, title: 'Laws of Motion', subject: 'Physics', grade: 'Grade 11', views: '4,820', rating: 4.9 },
  { rank: 2, title: 'Algebra Basics', subject: 'Maths', grade: 'Grade 10', views: '4,210', rating: 4.8 },
  { rank: 3, title: 'Organic Chemistry', subject: 'Chemistry', grade: 'Grade 12', views: '3,980', rating: 4.7 },
  { rank: 4, title: 'Trigonometry', subject: 'Maths', grade: 'Grade 11', views: '3,650', rating: 4.9 },
  { rank: 5, title: 'General Science Intro', subject: 'General Science', grade: 'Grade 6', views: '3,420', rating: 4.6 },
];

export default function AdminAnalytics() {
  const handleExport = () => {
    alert('Report downloaded successfully!');
  };

  const getRankBadgeStyles = (rank) => {
    switch (rank) {
      case 1:
        return 'bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A]'; // Gold
      case 2:
        return 'bg-gray-100 text-gray-700 border border-gray-250'; // Silver
      case 3:
        return 'bg-[#FFEDD5] text-[#C2410C] border border-[#FED7AA]'; // Bronze
      default:
        return 'bg-[#F3F4F6] text-gray-500 border border-[#E5E7EB]'; // Grey
    }
  };

  return (
    <AdminLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
            Analytics & Reports
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            Platform-wide performance and usage statistics.
          </p>
        </div>

        {/* TOP STATS ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {topStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 shadow-sm flex items-center justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">
                    {stat.label}
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#1E1B4B] mt-1">
                    {stat.value}
                  </h3>
                </div>
                <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center shrink-0`}>
                  <Icon size={18} />
                </div>
              </div>
            );
          })}
        </div>

        {/* REVENUE CHART CARD */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3 pb-3 border-b border-[#F0EDFF]">
            <div>
              <h2 className="text-[16px] font-bold text-[#1E1B4B]">Monthly Revenue</h2>
              <p className="text-[12px] text-[#9CA3AF] mt-0.5">Last 6 months</p>
            </div>
            <button
              onClick={handleExport}
              className="flex items-center justify-center gap-1.5 border border-[#EF4444] text-[#EF4444] bg-transparent rounded-xl px-4 py-2.5 min-h-[44px] font-bold text-xs hover:bg-[#EF4444] hover:text-white transition-all duration-200 cursor-pointer"
            >
              <Download size={14} />
              Export Report
            </button>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#F0EDFF" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: 'white',
                  border: '1px solid #F0EDFF',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  fontSize: '13px',
                }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#4F46E5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" name="Revenue (₹)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* TWO CHARTS ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* User Growth */}
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
            <h2 className="text-[16px] font-bold text-[#1E1B4B] mb-5 pb-3 border-b border-[#F0EDFF]">User Growth</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={userGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#F0EDFF" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid #F0EDFF',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    fontSize: '13px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Line type="monotone" dataKey="Students" stroke="#4F46E5" strokeWidth={2} dot={{ fill: '#4F46E5', r: 3 }} name="Students" />
                <Line type="monotone" dataKey="Teachers" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981', r: 3 }} name="Teachers" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Grade Distribution */}
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
            <h2 className="text-[16px] font-bold text-[#1E1B4B] mb-5 pb-3 border-b border-[#F0EDFF]">Grade Distribution</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={gradeDistributionData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {gradeDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid #F0EDFF',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    fontSize: '13px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* TOP PERFORMING CONTENT TABLE */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
          <h2 className="text-[16px] font-bold text-[#1E1B4B] mb-5 pb-3 border-b border-[#F0EDFF]">
            Top Performing Content
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" style={{ minWidth: '600px' }}>
              <thead>
                <tr className="bg-[#F8F7FF] rounded-xl">
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-l-xl">Rank</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Video Title</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Subject</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Grade</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Views</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-r-xl">Rating</th>
                </tr>
              </thead>
              <tbody>
                {topContent.map((content) => (
                  <tr key={content.rank} className="border-b border-[#F0EDFF] last:border-b-0 hover:bg-[#F8F7FF]/50 transition-colors">
                    <td className="px-4 py-4">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${getRankBadgeStyles(content.rank)}`}>
                        {content.rank}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-[13px] font-bold text-[#1E1B4B]">{content.title}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-[13px] text-[#6B7280]">{content.subject}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-[13px] text-[#6B7280]">{content.grade}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-[13px] font-bold text-[#1E1B4B]">{content.views} views</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-[13px] font-extrabold text-[#10B981]">{content.rating} ★</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}
