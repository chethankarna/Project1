import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  TrendingUp,
  ClipboardList,
  Calendar,
  User,
  BookOpen,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Check,
  LogIn,
  Loader,
  AlertCircle,
  Shield,
} from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();

  // Form States
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [role, setRole] = useState('Student'); // 'Student' or 'Teacher'
  const [isLoading, setIsLoading] = useState(false);

  // Email format validation helper
  const isValidEmail = (val) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  // Form Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    let hasError = false;

    // Email validation
    if (!email.trim()) {
      setEmailError('Email is required');
      hasError = true;
    } else if (!isValidEmail(email)) {
      setEmailError('Please enter a valid email');
      hasError = true;
    } else {
      setEmailError('');
    }

    // Password validation
    if (!password) {
      setPasswordError('Password is required');
      hasError = true;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      hasError = true;
    } else {
      setPasswordError('');
    }

    if (hasError) return;

    // Simulate authentication process
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (role === 'Student') {
        navigate('/student-dashboard');
      } else if (role === 'Teacher') {
        navigate('/teacher-dashboard');
      } else {
        navigate('/admin-dashboard');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[45%_55%] bg-white font-sans">
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          LEFT PANEL (Hidden on Mobile)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="hidden lg:flex flex-col justify-between p-12 h-screen sticky top-0 overflow-hidden bg-gradient-to-br from-[#0F0A2E] via-[#1E1B4B] to-[#4F46E5] select-none">
        {/* Background Decorative Orbs */}
        <div
          className="absolute rounded-full pointer-events-none top-[-80px] right-[-80px] w-[350px] h-[350px]"
          style={{
            background: 'radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute rounded-full pointer-events-none bottom-[-80px] left-[-80px] w-[400px] h-[400px]"
          style={{
            background: 'radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)',
          }}
        />

        {/* TOP — LOGO */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-11 h-11 bg-white/15 border border-white/20 rounded-xl flex items-center justify-center text-white">
            <GraduationCap size={22} />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">Project1</span>
        </div>

        {/* MIDDLE — MAIN CONTENT */}
        <div className="relative z-10 my-auto">
          <h1
            className="font-extrabold text-white tracking-tight mb-4"
            style={{ fontSize: 'clamp(32px, 3vw, 44px)' }}
          >
            Welcome back.
          </h1>
          <p className="text-base text-[#A5B4FC]/80 leading-relaxed mb-12 max-w-[340px]">
            Log in to continue your learning journey.
          </p>

          {/* Stats Mini Cards */}
          <div className="flex flex-col gap-3 max-w-[340px]">
            {/* Card 1 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-[14px]">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-[#10B981] to-[#059669]">
                <TrendingUp size={18} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-tight">87 Lessons Completed</p>
                <p className="text-[13px] text-[#A5B4FC]/60 mt-[2px]">Keep up the momentum</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-[14px]">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-[#F59E0B] to-[#EF4444]">
                <ClipboardList size={18} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-tight">12 Tests Taken</p>
                <p className="text-[13px] text-[#A5B4FC]/60 mt-[2px]">Great consistency</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-[14px]">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9]">
                <Calendar size={18} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-tight">3 Upcoming Exams</p>
                <p className="text-[13px] text-[#A5B4FC]/60 mt-[2px]">Stay prepared</p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM — TESTIMONIAL QUOTE */}
        <div className="bg-white/[0.06] border border-white/[0.1] rounded-2xl p-6 relative z-10 max-w-[400px]">
          <p className="text-sm italic text-white/80 leading-relaxed mb-3">
            &ldquo;Project1 helped me score 94% in my board exams. Best platform for PCM students!&rdquo;
          </p>
          <div className="flex items-center gap-[10px]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#EC4899] to-[#F43F5E] flex items-center justify-center text-[11px] text-white font-bold">
              SR
            </div>
            <div>
              <span className="text-[13px] text-white font-semibold">Sneha Reddy</span>
              <span className="text-[13px] text-[#A5B4FC]/60 ml-1">&bull; Grade 12 Student</span>
            </div>
          </div>
        </div>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          RIGHT PANEL (Form Container)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="min-h-screen flex items-center justify-center px-10 py-12 bg-white">
        <div className="w-full max-w-[420px]">
          {/* Header */}
          <div className="mb-8">
            <span className="text-[13px] font-bold text-[#4F46E5] uppercase tracking-[0.08em] block mb-2">
              Welcome back
            </span>
            <h2 className="text-[28px] font-extrabold text-[#1E1B4B] tracking-tight mb-2">
              Log in to Project1
            </h2>
            <p className="text-sm text-[#6B7280]">
              Don&apos;t have an account?{' '}
              <button
                onClick={() => navigate('/signup')}
                className="text-[#4F46E5] font-semibold hover:underline bg-transparent border-none cursor-pointer"
              >
                Sign up free
              </button>
            </p>
          </div>

          {/* Role Toggle */}
          <div className="bg-[#F8F7FF] rounded-xl p-1 grid grid-cols-3 mb-7">
            <button
              type="button"
              onClick={() => setRole('Student')}
              className={`py-[10px] text-xs text-center flex items-center justify-center gap-[4px] transition-all duration-200 hover:scale-105 active:scale-95 border-none cursor-pointer ${
                role === 'Student'
                  ? 'bg-white text-[#4F46E5] font-bold rounded-lg shadow-[0_1px_4px_rgba(0,0,0,0.1)]'
                  : 'bg-transparent text-[#6B7280] font-medium'
              }`}
            >
              <User size={14} />
              Student
            </button>
            <button
              type="button"
              onClick={() => setRole('Teacher')}
              className={`py-[10px] text-xs text-center flex items-center justify-center gap-[4px] transition-all duration-200 hover:scale-105 active:scale-95 border-none cursor-pointer ${
                role === 'Teacher'
                  ? 'bg-white text-[#4F46E5] font-bold rounded-lg shadow-[0_1px_4px_rgba(0,0,0,0.1)]'
                  : 'bg-transparent text-[#6B7280] font-medium'
              }`}
            >
              <BookOpen size={14} />
              Teacher
            </button>
            <button
              type="button"
              onClick={() => setRole('Admin')}
              className={`py-[10px] text-xs text-center flex items-center justify-center gap-[4px] transition-all duration-200 hover:scale-105 active:scale-95 border-none cursor-pointer ${
                role === 'Admin'
                  ? 'bg-white text-[#4F46E5] font-bold rounded-lg shadow-[0_1px_4px_rgba(0,0,0,0.1)]'
                  : 'bg-transparent text-[#6B7280] font-medium'
              }`}
            >
              <Shield size={14} />
              Admin
            </button>
          </div>

          {/* Google Login Button */}
          <button className="w-full bg-white border border-[#E5E7EB] hover:border-[#C7D2FE] hover:bg-[#F8F7FF] rounded-xl py-[13px] px-5 flex items-center justify-center gap-[10px] cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 mb-6">
            <svg
              className="w-[18px] h-[18px]"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                fill="#EA4335"
              />
            </svg>
            <span className="text-sm font-semibold text-[#374151]">Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-[1px] bg-[#E5E7EB]" />
            <span className="text-[13px] text-[#9CA3AF]">or</span>
            <div className="flex-1 h-[1px] bg-[#E5E7EB]" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="mb-4">
              <label className="text-[13px] font-semibold text-[#374151] block mb-[6px]">
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="text-[#9CA3AF] absolute left-[14px] top-1/2 -translate-y-1/2"
                />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={`w-full py-3 pl-[42px] pr-4 border rounded-xl text-[15px] text-[#1E1B4B] outline-none transition-all duration-300 font-sans ${
                    emailError
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]'
                      : 'border-[#E5E7EB] focus:border-[#4F46E5] focus:shadow-[0_0_0_3px_rgba(79,70,229,0.1)]'
                  }`}
                />
              </div>
              {emailError && (
                <div className="flex items-center gap-1 mt-2 text-xs text-[#EF4444]">
                  <AlertCircle size={13} />
                  <span>{emailError}</span>
                </div>
              )}
            </div>

            {/* Password Field */}
            <div className="mb-2">
              <div className="flex justify-between items-center mb-[6px]">
                <label className="text-[13px] font-semibold text-[#374151]">Password</label>
                <span className="text-[13px] text-[#4F46E5] font-medium hover:underline cursor-pointer">
                  Forgot password?
                </span>
              </div>
              <div className="relative">
                <Lock
                  size={16}
                  className="text-[#9CA3AF] absolute left-[14px] top-1/2 -translate-y-1/2"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={`w-full py-3 pl-[42px] pr-11 border rounded-xl text-[15px] text-[#1E1B4B] outline-none transition-all duration-300 font-sans ${
                    passwordError
                      ? 'border-[#EF4444] focus:border-[#EF4444] focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]'
                      : 'border-[#E5E7EB] focus:border-[#4F46E5] focus:shadow-[0_0_0_3px_rgba(79,70,229,0.1)]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#4F46E5] bg-transparent border-none cursor-pointer"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {passwordError && (
                <div className="flex items-center gap-1 mt-2 text-xs text-[#EF4444]">
                  <AlertCircle size={13} />
                  <span>{passwordError}</span>
                </div>
              )}
            </div>

            {/* Remember Me Row */}
            <div className="flex items-center gap-2 mt-4 mb-6">
              <div
                onClick={() => setRememberMe(!rememberMe)}
                className={`w-[18px] h-[18px] border rounded-[5px] flex items-center justify-center cursor-pointer transition-all duration-300 ${
                  rememberMe ? 'bg-[#4F46E5] border-[#4F46E5]' : 'border-[#E5E7EB] bg-white'
                }`}
              >
                {rememberMe && <Check size={12} className="text-white" />}
              </div>
              <span
                onClick={() => setRememberMe(!rememberMe)}
                className="text-sm text-[#6B7280] select-none cursor-pointer"
              >
                Remember me for 30 days
              </span>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#4F46E5] text-white text-[15px] font-bold py-[14px] rounded-xl border-none cursor-pointer flex items-center justify-center gap-2 transition-all duration-200 hover:bg-[#4338CA] hover:scale-105 hover:shadow-[0_8px_25px_rgba(79,70,229,0.35)] active:scale-95 disabled:opacity-75 disabled:cursor-not-allowed mb-6"
            >
              {isLoading ? (
                <>
                  <Loader size={18} className="animate-spin" />
                  <span>Logging in...</span>
                </>
              ) : (
                <>
                  <LogIn size={18} />
                  <span>Log In</span>
                </>
              )}
            </button>
          </form>

          {/* Bottom Sign Up Link */}
          <div className="text-center mt-2">
            <span className="text-sm text-[#6B7280]">
              New to Project1?{' '}
              <button
                onClick={() => navigate('/signup')}
                className="text-[#4F46E5] font-semibold hover:underline bg-transparent border-none cursor-pointer"
              >
                Create a free account
              </button>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
