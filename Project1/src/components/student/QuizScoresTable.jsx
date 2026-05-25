import { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { currentStudent } from '../../data/students';

const dotColorMap = {
  Maths: '#4F46E5',
  Physics: '#F59E0B',
  Chemistry: '#10B981',
  'General Science': '#3B82F6',
};

export default function QuizScoresTable() {
  const [filter, setFilter] = useState('All');

  // Filter quizzes based on selected filter option
  const filteredQuizzes = currentStudent.recentQuizzes.filter((quiz) => {
    if (filter === 'All') return true;
    return quiz.status === filter;
  });

  return (
    <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_rgba(79,70,229,0.05)] select-none">
      {/* Card Header */}
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-[17px] font-bold text-[#1E1B4B]">Recent Quiz Scores</h4>

        {/* Filter Dropdown */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-[#F8F7FF] border border-[#F0EDFF] hover:border-[#4F46E5] text-[#6B7280] text-[13px] font-medium py-2 px-3 rounded-lg cursor-pointer outline-none transition-all duration-300 font-sans"
        >
          <option value="All">All</option>
          <option value="Passed">Passed</option>
          <option value="Failed">Failed</option>
        </select>
      </div>

      {/* Table Container */}
      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-[#F8F7FF]">
              <th className="bg-[#F8F7FF] p-[10px_16px] text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.06em] text-left rounded-l-[10px]">
                Subject
              </th>
              <th className="bg-[#F8F7FF] p-[10px_16px] text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.06em] text-left">
                Topic
              </th>
              <th className="bg-[#F8F7FF] p-[10px_16px] text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.06em] text-left">
                Score
              </th>
              <th className="bg-[#F8F7FF] p-[10px_16px] text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.06em] text-left rounded-r-[10px]">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredQuizzes.length > 0 ? (
              filteredQuizzes.map((quiz, index) => {
                const isLastRow = index === filteredQuizzes.length - 1;
                const dotColor = dotColorMap[quiz.subject] || '#4F46E5';

                return (
                  <tr
                    key={quiz.id}
                    className={`hover:bg-[#F8F7FF] transition-colors duration-200 ${
                      isLastRow ? '' : 'border-b border-[#F0EDFF]'
                    }`}
                  >
                    {/* Subject Cell */}
                    <td className="p-4 flex items-center gap-[10px] align-middle">
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: dotColor }}
                      />
                      <span className="text-sm font-semibold text-[#1E1B4B]">
                        {quiz.subject}
                      </span>
                    </td>

                    {/* Topic Cell */}
                    <td className="p-4 text-sm text-[#6B7280] align-middle">
                      {quiz.topic}
                    </td>

                    {/* Score Cell */}
                    <td className="p-4 text-sm font-bold text-[#1E1B4B] align-middle">
                      {quiz.score}/{quiz.total}
                    </td>

                    {/* Status Cell */}
                    <td className="p-4 align-middle">
                      {quiz.status === 'Passed' ? (
                        <span className="inline-flex items-center gap-1 bg-[#F0FDF4] text-[#16A34A] text-[12px] font-bold rounded-full px-3 py-1">
                          <CheckCircle size={12} />
                          Passed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-[#FFF1F2] text-[#E11D48] text-[12px] font-bold rounded-full px-3 py-1">
                          <XCircle size={12} />
                          Failed
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="4" className="p-8 text-center text-sm text-[#9CA3AF]">
                  No quiz scores found for status "{filter}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="flex justify-between items-center mt-4 pt-2">
        <span className="text-sm text-[#6B7280] font-medium">
          Showing {filteredQuizzes.length} of {currentStudent.recentQuizzes.length} results
        </span>

        {/* Pagination Dots */}
        <div className="flex gap-[6px]">
          <div className="w-2 h-2 rounded-full bg-[#4F46E5]" />
          <div className="w-2 h-2 rounded-full bg-[#E5E7EB]" />
          <div className="w-2 h-2 rounded-full bg-[#E5E7EB]" />
        </div>
      </div>
    </div>
  );
}
