import { useNavigate } from 'react-router-dom';
import { CheckCircle, X, Zap } from 'lucide-react';

export default function PricingSection() {
  const navigate = useNavigate();

  return (
    <section className="bg-white py-24 px-6 flex justify-center w-full">
      <div className="max-w-[900px] w-full flex flex-col items-center">
        {/* Section Header */}
        <div className="text-center flex flex-col items-center">
          <div className="inline-block text-[13px] font-bold text-[#4F46E5] uppercase tracking-[0.08em] bg-[#4F46E5]/[0.08] border border-[#4F46E5]/15 rounded-full px-4 py-[5px] mb-4">
            Simple Pricing
          </div>
          <h2
            className="font-extrabold text-[#1E1B4B] tracking-tight mb-3"
            style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}
          >
            Choose Your Plan
          </h2>
          <p className="text-base text-[#6B7280] mb-16">
            Start free and upgrade when you are ready to unlock everything.
          </p>
        </div>

        {/* Pricing Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full items-start">
          {/* Card 1 — Free Plan */}
          <div className="bg-white border-2 border-[#E5E7EB] rounded-[24px] p-10 flex flex-col justify-between hover:border-[#4F46E5]/40 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(79,70,229,0.15)] transition-all duration-300">
            <div>
              <span className="text-xs font-bold text-[#6B7280] tracking-[0.08em] uppercase block mb-2">
                Free
              </span>
              <div className="flex items-baseline mb-4">
                <span className="text-[48px] font-extrabold text-[#1E1B4B]">₹0</span>
                <span className="text-base text-[#6B7280] ml-1 font-medium pb-2">/month</span>
              </div>
              <p className="text-sm text-[#6B7280] mb-8 leading-relaxed">
                Perfect for getting started and exploring the platform.
              </p>

              <button
                onClick={() => navigate('/signup')}
                className="w-full bg-white border-2 border-[#4F46E5] text-[#4F46E5] text-[15px] font-semibold py-[14px] min-h-[44px] rounded-xl cursor-pointer hover:bg-[#4F46E5] hover:text-white transition-all duration-300 mb-8"
              >
                Get Started Free
              </button>

              {/* Divider */}
              <div className="h-[1px] bg-[#F0EDFF] mb-8" />

              {/* Features List */}
              <ul className="flex flex-col gap-[14px] text-sm text-[#374151]">
                {/* Included */}
                <li className="flex items-start gap-[10px]">
                  <CheckCircle size={18} className="text-[#10B981] flex-shrink-0 mt-[2px]" />
                  <span>Access to Grade 3 to Grade 9 content</span>
                </li>
                <li className="flex items-start gap-[10px]">
                  <CheckCircle size={18} className="text-[#10B981] flex-shrink-0 mt-[2px]" />
                  <span>5 video lessons per day</span>
                </li>
                <li className="flex items-start gap-[10px]">
                  <CheckCircle size={18} className="text-[#10B981] flex-shrink-0 mt-[2px]" />
                  <span>Basic progress tracking</span>
                </li>
                <li className="flex items-start gap-[10px]">
                  <CheckCircle size={18} className="text-[#10B981] flex-shrink-0 mt-[2px]" />
                  <span>AI Chatbot (10 questions per day)</span>
                </li>
                <li className="flex items-start gap-[10px]">
                  <CheckCircle size={18} className="text-[#10B981] flex-shrink-0 mt-[2px]" />
                  <span>2 question papers per month</span>
                </li>

                {/* Not Included */}
                <li className="flex items-start gap-[10px] text-[#9CA3AF]">
                  <X size={18} className="text-[#D1D5DB] flex-shrink-0 mt-[2px]" />
                  <span>Grade 10, 11, 12 content</span>
                </li>
                <li className="flex items-start gap-[10px] text-[#9CA3AF]">
                  <X size={18} className="text-[#D1D5DB] flex-shrink-0 mt-[2px]" />
                  <span>Unlimited video lessons</span>
                </li>
                <li className="flex items-start gap-[10px] text-[#9CA3AF]">
                  <X size={18} className="text-[#D1D5DB] flex-shrink-0 mt-[2px]" />
                  <span>Full question paper generator</span>
                </li>
                <li className="flex items-start gap-[10px] text-[#9CA3AF]">
                  <X size={18} className="text-[#D1D5DB] flex-shrink-0 mt-[2px]" />
                  <span>Online tests and quizzes</span>
                </li>
                <li className="flex items-start gap-[10px] text-[#9CA3AF]">
                  <X size={18} className="text-[#D1D5DB] flex-shrink-0 mt-[2px]" />
                  <span>Exam slot scheduling</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 2 — Premium Plan */}
          <div
            className="bg-gradient-to-br from-[#1E1B4B] via-[#4F46E5] to-[#7C3AED] border-2 border-transparent rounded-[24px] p-10 flex flex-col justify-between relative overflow-hidden shadow-[0_20px_60px_rgba(79,70,229,0.35)] hover:-translate-y-1.5 hover:shadow-[0_24px_70px_rgba(79,70,229,0.45)] transition-all duration-300 lg:scale-[1.02]"
          >
            {/* Background shine effect */}
            <div
              className="absolute top-[-50%] right-[-30%] w-[300px] h-[300px] rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)',
              }}
            />

            {/* Most Popular badge */}
            <div className="absolute top-6 right-6 bg-gradient-to-r from-[#F59E0B] to-[#EF4444] rounded-full px-[14px] py-[5px] flex items-center gap-1">
              <Zap size={12} className="text-white" />
              <span className="text-xs text-white font-bold">Most Popular</span>
            </div>

            <div>
              <span className="text-xs font-bold text-[#A5B4FC]/80 tracking-[0.08em] uppercase block mb-2">
                Premium
              </span>
              <div className="flex items-baseline mb-4">
                <span className="text-[48px] font-extrabold text-white">₹499</span>
                <span className="text-base text-white/60 ml-1 font-medium pb-2">/month</span>
              </div>
              <p className="text-sm text-[#A5B4FC]/80 mb-8 leading-relaxed">
                Full access to everything Project1 has to offer. Unlimited learning.
              </p>

              <button
                onClick={() => navigate('/payment')}
                className="w-full bg-white text-[#4F46E5] text-[15px] font-bold py-[14px] min-h-[44px] rounded-xl cursor-pointer hover:bg-white/90 hover:scale-[1.02] shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-all duration-300 mb-8"
              >
                Get Premium Now
              </button>

              {/* Divider */}
              <div className="h-[1px] bg-white/15 mb-8" />

              {/* Features List */}
              <ul className="flex flex-col gap-[14px] text-sm text-white">
                <li className="flex items-start gap-[10px]">
                  <CheckCircle
                    size={18}
                    className="text-[#10B981] flex-shrink-0 mt-[2px]"
                    style={{ fill: 'rgba(16,185,129,0.2)' }}
                  />
                  <span>Full Grade 3 to Grade 12 content</span>
                </li>
                <li className="flex items-start gap-[10px]">
                  <CheckCircle
                    size={18}
                    className="text-[#10B981] flex-shrink-0 mt-[2px]"
                    style={{ fill: 'rgba(16,185,129,0.2)' }}
                  />
                  <span>Unlimited video lessons</span>
                </li>
                <li className="flex items-start gap-[10px]">
                  <CheckCircle
                    size={18}
                    className="text-[#10B981] flex-shrink-0 mt-[2px]"
                    style={{ fill: 'rgba(16,185,129,0.2)' }}
                  />
                  <span>Complete question paper generator</span>
                </li>
                <li className="flex items-start gap-[10px]">
                  <CheckCircle
                    size={18}
                    className="text-[#10B981] flex-shrink-0 mt-[2px]"
                    style={{ fill: 'rgba(16,185,129,0.2)' }}
                  />
                  <span>Unlimited online tests and quizzes</span>
                </li>
                <li className="flex items-start gap-[10px]">
                  <CheckCircle
                    size={18}
                    className="text-[#10B981] flex-shrink-0 mt-[2px]"
                    style={{ fill: 'rgba(16,185,129,0.2)' }}
                  />
                  <span>AI Chatbot unlimited access</span>
                </li>
                <li className="flex items-start gap-[10px]">
                  <CheckCircle
                    size={18}
                    className="text-[#10B981] flex-shrink-0 mt-[2px]"
                    style={{ fill: 'rgba(16,185,129,0.2)' }}
                  />
                  <span>Full progress tracking and insights</span>
                </li>
                <li className="flex items-start gap-[10px]">
                  <CheckCircle
                    size={18}
                    className="text-[#10B981] flex-shrink-0 mt-[2px]"
                    style={{ fill: 'rgba(16,185,129,0.2)' }}
                  />
                  <span>Weekly and monthly exam slots</span>
                </li>
                <li className="flex items-start gap-[10px]">
                  <CheckCircle
                    size={18}
                    className="text-[#10B981] flex-shrink-0 mt-[2px]"
                    style={{ fill: 'rgba(16,185,129,0.2)' }}
                  />
                  <span>Priority support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
