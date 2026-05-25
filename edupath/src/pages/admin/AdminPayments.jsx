import { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import {
  TrendingUp,
  CreditCard,
  Clock,
  AlertCircle,
  Download,
  Eye,
  RotateCcw,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const revenueCards = [
  { label: 'Total Revenue', value: '₹48,500', icon: TrendingUp, gradient: 'from-[#10B981] to-[#059669]' },
  { label: 'This Month', value: '₹12,400', icon: CreditCard, gradient: 'from-[#4F46E5] to-[#7C3AED]' },
  { label: 'Pending', value: '₹1,766', icon: Clock, gradient: 'from-[#F59E0B] to-[#D97706]' },
  { label: 'Failed/Refunded', value: '₹1,177', icon: AlertCircle, gradient: 'from-[#EF4444] to-[#DC2626]' },
];

const initialPayments = [
  {
    id: 'TXN001',
    student: 'Aarav Sharma',
    initials: 'AS',
    plan: 'Premium',
    amount: 588.82,
    date: 'May 20, 2026',
    method: 'UPI',
    status: 'Paid',
    avatarBg: 'from-[#4F46E5] to-[#7C3AED]',
  },
  {
    id: 'TXN002',
    student: 'Sneha Reddy',
    initials: 'SR',
    plan: 'Premium',
    amount: 588.82,
    date: 'May 18, 2026',
    method: 'Card',
    status: 'Paid',
    avatarBg: 'from-[#EC4899] to-[#F43F5E]',
  },
  {
    id: 'TXN003',
    student: 'Karan Mehta',
    initials: 'KM',
    plan: 'Premium',
    amount: 588.82,
    date: 'May 15, 2026',
    method: 'Net Banking',
    status: 'Pending',
    avatarBg: 'from-[#10B981] to-[#059669]',
  },
  {
    id: 'TXN004',
    student: 'Rohan Patel',
    initials: 'RP',
    plan: 'Premium',
    amount: 588.82,
    date: 'May 10, 2026',
    method: 'UPI',
    status: 'Failed',
    avatarBg: 'from-gray-500 to-gray-700',
  },
  {
    id: 'TXN005',
    student: 'Divya Nair',
    initials: 'DN',
    plan: 'Premium',
    amount: 588.82,
    date: 'May 8, 2026',
    method: 'Card',
    status: 'Paid',
    avatarBg: 'from-[#F59E0B] to-[#D97706]',
  },
  {
    id: 'TXN006',
    student: 'Ananya Singh',
    initials: 'AN',
    plan: 'Premium',
    amount: 588.82,
    date: 'May 5, 2026',
    method: 'UPI',
    status: 'Paid',
    avatarBg: 'from-[#3B82F6] to-[#1D4ED8]',
  },
  {
    id: 'TXN007',
    student: 'Vikram Kumar',
    initials: 'VK',
    plan: 'Premium',
    amount: 588.82,
    date: 'May 1, 2026',
    method: 'Card',
    status: 'Refunded',
    avatarBg: 'from-[#8B5CF6] to-[#6D28D9]',
  },
];

export default function AdminPayments() {
  const [payments, setPayments] = useState(initialPayments);
  const [dateRange, setDateRange] = useState('All Time'); // This Week, This Month, Last 3 Months, All Time
  const [statusFilter, setStatusFilter] = useState('All'); // All, Paid, Pending, Failed, Refunded

  const handleRefund = (id, student) => {
    if (confirm(`Are you sure you want to issue a refund for transaction ${id} (${student})?`)) {
      setPayments(
        payments.map((p) => {
          if (p.id === id) {
            alert(`Transaction ${id} successfully updated to Refunded.`);
            return { ...p, status: 'Refunded' };
          }
          return p;
        })
      );
    }
  };

  const handleViewReceipt = (id) => {
    alert(`Viewing invoice details for transaction: ${id}`);
  };

  const handleExportCSV = () => {
    alert('Exporting payment ledger. CSV downloaded successfully.');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Paid':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold text-[#10B981] bg-[#10B981]/10 px-2.5 py-1 rounded-full w-max">
            <CheckCircle size={12} />
            Paid
          </span>
        );
      case 'Pending':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold text-[#F59E0B] bg-[#F59E0B]/10 px-2.5 py-1 rounded-full w-max">
            <Clock size={12} />
            Pending
          </span>
        );
      case 'Failed':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold text-[#EF4444] bg-[#EF4444]/10 px-2.5 py-1 rounded-full w-max">
            <XCircle size={12} />
            Failed
          </span>
        );
      case 'Refunded':
      default:
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold text-gray-500 bg-gray-150 px-2.5 py-1 rounded-full w-max">
            <RotateCcw size={12} />
            Refunded
          </span>
        );
    }
  };

  const filteredPayments = payments.filter((payment) => {
    if (statusFilter === 'All') return true;
    return payment.status === statusFilter;
  });

  return (
    <AdminLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
            Payment Transactions
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            Track all student payments and subscription transactions.
          </p>
        </div>

        {/* REVENUE SUMMARY ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {revenueCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#F0EDFF] rounded-[20px] p-6 shadow-sm flex items-center justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <span className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-wider">
                    {card.label}
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#1E1B4B] mt-1">
                    {card.value}
                  </h3>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-br ${card.gradient} rounded-2xl flex items-center justify-center text-white shrink-0`}>
                  <Icon size={18} />
                </div>
              </div>
            );
          })}
        </div>

        {/* FILTER ROW */}
        <div className="flex flex-col gap-4 mb-6 bg-white border border-[#F0EDFF] rounded-[20px] p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            
            {/* Left: Toggles */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Date Toggles */}
              <div className="flex flex-wrap gap-1.5">
                {['This Week', 'This Month', 'Last 3 Months', 'All Time'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setDateRange(range)}
                    className={`px-4 py-2 min-h-[38px] rounded-full text-xs font-bold transition-all duration-200 cursor-pointer border-none ${
                      dateRange === range
                        ? 'bg-[#4F46E5] text-white shadow-sm'
                        : 'bg-[#F8F7FF] text-[#6B7280] hover:bg-gray-150'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>

              <div className="hidden lg:block w-[1px] h-6 bg-[#E5E7EB]" />

              {/* Status Toggles */}
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Paid', 'Pending', 'Failed', 'Refunded'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2 min-h-[38px] rounded-full text-xs font-bold transition-all duration-200 cursor-pointer border-none ${
                      statusFilter === status
                        ? 'bg-[#10B981] text-white shadow-sm'
                        : 'bg-[#F8F7FF] text-[#6B7280] hover:bg-gray-150'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Export */}
            <button
              onClick={handleExportCSV}
              className="flex items-center justify-center gap-1.5 border border-[#4F46E5] text-[#4F46E5] bg-transparent rounded-xl px-4 py-2.5 min-h-[44px] font-bold text-xs hover:bg-[#4F46E5] hover:text-white transition-all duration-200 cursor-pointer w-full md:w-auto"
            >
              <Download size={14} />
              Export CSV
            </button>

          </div>
        </div>

        {/* PAYMENTS TABLE CARD */}
        <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm mb-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" style={{ minWidth: '880px' }}>
              <thead>
                <tr className="bg-[#F8F7FF] rounded-xl">
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-l-xl">Transaction ID</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Student</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Plan</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Amount</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Date</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Method</th>
                  <th className="text-left text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3">Status</th>
                  <th className="text-center text-xs uppercase text-[#9CA3AF] font-bold px-4 py-3 rounded-r-xl w-32">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((p) => {
                  const isFailedOrRefunded = p.status === 'Failed' || p.status === 'Refunded';
                  return (
                    <tr
                      key={p.id}
                      className="border-b border-[#F0EDFF] last:border-b-0 hover:bg-[#F8F7FF]/50 transition-colors"
                    >
                      {/* ID */}
                      <td className="px-4 py-4">
                        <span className="text-[13px] font-bold text-[#1E1B4B]">{p.id}</span>
                      </td>

                      {/* Student */}
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${p.avatarBg} flex items-center justify-center text-[10px] text-white font-bold shrink-0 select-none`}>
                            {p.initials}
                          </div>
                          <span className="text-[13px] font-bold text-[#1E1B4B]">{p.student}</span>
                        </div>
                      </td>

                      {/* Plan */}
                      <td className="px-4 py-4">
                        <span className="bg-[#FEF3C7] text-[#D97706] text-[11px] font-bold rounded-full px-2.5 py-1">
                          {p.plan}
                        </span>
                      </td>

                      {/* Amount */}
                      <td className="px-4 py-4">
                        <span className={`text-[14px] font-extrabold ${isFailedOrRefunded ? 'line-through text-[#EF4444]' : 'text-[#1E1B4B]'}`}>
                          ₹{p.amount}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-4 py-4">
                        <span className="text-[13px] text-[#6B7280]">{p.date}</span>
                      </td>

                      {/* Method */}
                      <td className="px-4 py-4">
                        <span className="text-[13px] font-medium text-[#374151]">{p.method}</span>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-4">
                        {getStatusBadge(p.status)}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => handleViewReceipt(p.id)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer text-[#9CA3AF] hover:bg-[#EEF2FF] hover:text-[#4F46E5] transition-colors"
                            title="View Details"
                          >
                            <Eye size={14} />
                          </button>
                          
                          {p.status === 'Paid' ? (
                            <button
                              onClick={() => handleRefund(p.id, p.student)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center bg-transparent border-none cursor-pointer text-[#9CA3AF] hover:bg-[#FFF1F2] hover:text-[#EF4444] transition-colors"
                              title="Issue Refund"
                            >
                              <RotateCcw size={14} />
                            </button>
                          ) : (
                            <div className="w-8 h-8" />
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-[13px] text-[#6B7280]">
            Showing <strong>1-{filteredPayments.length}</strong> of <strong>{payments.length}</strong> transactions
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

      </div>
    </AdminLayout>
  );
}
