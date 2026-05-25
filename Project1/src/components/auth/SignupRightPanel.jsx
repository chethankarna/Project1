import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  BookOpen,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ChevronDown,
  Check,
  UserPlus,
  Loader,
  AlertCircle,
} from 'lucide-react';

export default function SignupRightPanel() {
  const navigate = useNavigate();

  // Role Toggle State
  const [role, setRole] = useState('Student'); // 'Student' or 'Teacher'

  // Input States
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [grade, setGrade] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Visibility States
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Loading State
  const [isLoading, setIsLoading] = useState(false);

  // Error States
  const [fullNameError, setFullNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [gradeError, setGradeError] = useState('');
  const [termsError, setTermsError] = useState('');

  // Email format validation helper
  const isValidEmail = (val) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  // Password strength calculation
  const getStrength = (pass) => {
    if (!pass) return { score: 0, label: '', bgClass: '', textColor: '' };
    const len = pass.length;
    if (len <= 3) {
      return { score: 1, label: 'Weak', bgClass: 'bg-[#EF4444]', textColor: 'text-[#EF4444]' };
    }
    if (len <= 6) {
      return { score: 2, label: 'Fair', bgClass: 'bg-[#F59E0B]', textColor: 'text-[#F59E0B]' };
    }
    if (len <= 9) {
      return { score: 3, label: 'Good', bgClass: 'bg-[#3B82F6]', textColor: 'text-[#3B82F6]' };
    }
    return { score: 4, label: 'Strong', bgClass: 'bg-[#10B981]', textColor: 'text-[#10B981]' };
  };

  const passwordStrength = getStrength(password);

  // Form Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    let hasError = false;

    // Validate Full Name
    if (!fullName.trim()) {
      setFullNameError('Full name is required');
      hasError = true;
    } else if (fullName.trim().length < 3) {
      setFullNameError('Name must be at least 3 characters');
      hasError = true;
    } else {
      setFullNameError('');
    }

    // Validate Email
    if (!email.trim()) {
      setEmailError('Email is required');
      hasError = true;
    } else if (!isValidEmail(email)) {
      setEmailError('Enter a valid email address');
      hasError = true;
    } else {
      setEmailError('');
    }

    // Validate Password
    if (!password) {
      setPasswordError('Password is required');
      hasError = true;
    } else if (password.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      hasError = true;
    } else {
      setPasswordError('');
    }

    // Validate Confirm Password
    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your password');
      hasError = true;
    } else if (confirmPassword !== password) {
      setConfirmPasswordError('Passwords do not match');
      hasError = true;
    } else {
      setConfirmPasswordError('');
    }

    // Validate Grade (Student role only)
    if (role === 'Student') {
      if (!grade) {
        setGradeError('Please select your grade');
        hasError = true;
      } else {
        setGradeError('');
      }
    } else {
      setGradeError('');
    }

    // Validate Terms checkbox
    if (!termsAccepted) {
      setTermsError('You must agree to the terms');
      hasError = true;
    } else {
      setTermsError('');
    }

    if (hasError) return;

    // Simulate account creation
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (role === 'Student') {
        navigate('/student-dashboard');
      } else {
        navigate('/teacher-dashboard');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-10 py-12 bg-white overflow-y-auto">
      <div className="w-full max-w-[440px]">
        {/* Form Header */}
        <div className="mb-7">
          <span className="text-[13px] font-bold text-[#4F46E5] uppercase tracking-[0.08em] block mb-2">
            Create your account
          </span>
          <h2 className="text-[28px] font-extrabold text-[#1E1B4B] tracking-tight mb-2">
            Join Project1 Free
          </h2>
          <p className="text-sm text-[#6B7280]">
            Already have an account?{' '}
            <button
              onClick={() => navigate('/login')}
              className="text-[#4F46E5] font-semibold hover:underline bg-transparent border-none cursor-pointer"
            >
              Log in
            </button>
          </p>
        </div>

        {/* Role Toggle */}
        <div className="bg-[#F8F7FF] rounded-xl p-1 grid grid-cols-2 mb-7">
          <button
            type="button"
            onClick={() => setRole('Student')}
            className={`py-[10px] text-sm text-center flex items-center justify-center gap-[6px] transition-all duration-200 hover:scale-105 active:scale-95 border-none cursor-pointer ${
              role === 'Student'
                ? 'bg-white text-[#4F46E5] font-bold rounded-lg shadow-[0_1px_4px_rgba(0,0,0,0.1)]'
                : 'bg-transparent text-[#6B7280] font-medium'
            }`}
          >
            <User size={16} />
            Student
          </button>
          <button
            type="button"
            onClick={() => setRole('Teacher')}
            className={`py-[10px] text-sm text-center flex items-center justify-center gap-[6px] transition-all duration-200 hover:scale-105 active:scale-95 border-none cursor-pointer ${
              role === 'Teacher'
                ? 'bg-white text-[#4F46E5] font-bold rounded-lg shadow-[0_1px_4px_rgba(0,0,0,0.1)]'
                : 'bg-transparent text-[#6B7280] font-medium'
            }`}
          >
            <BookOpen size={16} />
            Teacher
          </button>
        </div>

        {/* Google Signup Button */}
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
          <span className="text-sm font-semibold text-[#374151]">Sign up with Google</span>
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-[1px] bg-[#E5E7EB]" />
          <span className="text-[13px] text-[#9CA3AF]">or</span>
          <div className="flex-1 h-[1px] bg-[#E5E7EB]" />
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit}>
          {/* Field 1: Full Name */}
          <div className="mb-4">
            <label className="text-[13px] font-semibold text-[#374151] block mb-[6px]">
              Full Name
            </label>
            <div className="relative">
              <User
                size={16}
                className="text-[#9CA3AF] absolute left-[14px] top-1/2 -translate-y-1/2"
              />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className={`w-full py-3 pl-[42px] pr-4 border rounded-xl text-[15px] text-[#1E1B4B] outline-none transition-all duration-300 font-sans ${
                  fullNameError
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]'
                    : 'border-[#E5E7EB] focus:border-[#4F46E5] focus:shadow-[0_0_0_3px_rgba(79,70,229,0.1)]'
                }`}
              />
            </div>
            {fullNameError && (
              <div className="flex items-center gap-1 mt-2 text-xs text-[#EF4444]">
                <AlertCircle size={13} />
                <span>{fullNameError}</span>
              </div>
            )}
          </div>

          {/* Field 2: Email Address */}
          <div className="mb-4">
            <label className="text-[13px] font-semibold text-[#374151] block mb-[6px]">
              Email Address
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

          {/* Field 3: Password */}
          <div className="mb-4">
            <label className="text-[13px] font-semibold text-[#374151] block mb-[6px]">
              Password
            </label>
            <div className="relative">
              <Lock
                size={16}
                className="text-[#9CA3AF] absolute left-[14px] top-1/2 -translate-y-1/2"
              />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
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

            {/* Password Strength Indicator */}
            {password.length > 0 && (
              <div className="mt-3">
                <div className="flex gap-[4px] mb-1">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        i < passwordStrength.score ? passwordStrength.bgClass : 'bg-[#E5E7EB]'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-right">
                  <span className={`text-[12px] font-bold ${passwordStrength.textColor}`}>
                    {passwordStrength.label}
                  </span>
                </div>
              </div>
            )}

            {passwordError && (
              <div className="flex items-center gap-1 mt-2 text-xs text-[#EF4444]">
                <AlertCircle size={13} />
                <span>{passwordError}</span>
              </div>
            )}
          </div>

          {/* Field 4: Confirm Password */}
          <div className="mb-4">
            <label className="text-[13px] font-semibold text-[#374151] block mb-[6px]">
              Confirm Password
            </label>
            <div className="relative">
              <Lock
                size={16}
                className="text-[#9CA3AF] absolute left-[14px] top-1/2 -translate-y-1/2"
              />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className={`w-full py-3 pl-[42px] pr-11 border rounded-xl text-[15px] text-[#1E1B4B] outline-none transition-all duration-300 font-sans ${
                  confirmPasswordError
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]'
                    : 'border-[#E5E7EB] focus:border-[#4F46E5] focus:shadow-[0_0_0_3px_rgba(79,70,229,0.1)]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#4F46E5] bg-transparent border-none cursor-pointer"
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {confirmPasswordError && (
              <div className="flex items-center gap-1 mt-2 text-xs text-[#EF4444]">
                <AlertCircle size={13} />
                <span>{confirmPasswordError}</span>
              </div>
            )}
          </div>

          {/* Field 5: Grade (Student only with smooth transition) */}
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              role === 'Student'
                ? 'max-h-[100px] opacity-100 mb-4'
                : 'max-h-0 opacity-0 mb-0 pointer-events-none'
            }`}
          >
            <label className="text-[13px] font-semibold text-[#374151] block mb-[6px]">
              Your Grade
            </label>
            <div className="relative">
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className={`w-full py-3 pl-4 pr-11 border rounded-xl text-[15px] text-[#1E1B4B] outline-none bg-white transition-all duration-300 font-sans appearance-none ${
                  gradeError
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]'
                    : 'border-[#E5E7EB] focus:border-[#4F46E5] focus:shadow-[0_0_0_3px_rgba(79,70,229,0.1)]'
                }`}
              >
                <option value="" disabled>
                  Select your grade
                </option>
                {[...Array(10)].map((_, i) => (
                  <option key={i} value={`Grade ${i + 3}`}>
                    Grade {i + 3}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="text-[#9CA3AF] absolute right-[14px] top-1/2 -translate-y-1/2 pointer-events-none"
              />
            </div>
            {gradeError && (
              <div className="flex items-center gap-1 mt-2 text-xs text-[#EF4444]">
                <AlertCircle size={13} />
                <span>{gradeError}</span>
              </div>
            )}
          </div>

          {/* Terms Checkbox Row */}
          <div className="flex items-start gap-[10px] mt-4 mb-6">
            <div
              onClick={() => setTermsAccepted(!termsAccepted)}
              className={`w-[18px] h-[18px] border rounded-[5px] flex items-center justify-center cursor-pointer flex-shrink-0 mt-[2px] transition-all duration-300 ${
                termsAccepted ? 'bg-[#4F46E5] border-[#4F46E5]' : 'border-[#E5E7EB] bg-white'
              }`}
            >
              {termsAccepted && <Check size={12} className="text-white" />}
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-[#6B7280] leading-normal select-none">
                I agree to the{' '}
                <span className="text-[#4F46E5] hover:underline cursor-pointer">
                  Terms of Service
                </span>{' '}
                and{' '}
                <span className="text-[#4F46E5] hover:underline cursor-pointer">
                  Privacy Policy
                </span>
              </span>
              {termsError && (
                <div className="flex items-center gap-1 mt-2 text-xs text-[#EF4444]">
                  <AlertCircle size={13} />
                  <span>{termsError}</span>
                </div>
              )}
            </div>
          </div>

          {/* Create Account Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#4F46E5] text-white text-[15px] font-bold py-[14px] rounded-xl border-none cursor-pointer flex items-center justify-center gap-2 transition-all duration-200 hover:bg-[#4338CA] hover:scale-105 hover:shadow-[0_8px_25px_rgba(79,70,229,0.35)] active:scale-95 disabled:opacity-75 disabled:cursor-not-allowed mb-4"
          >
            {isLoading ? (
              <>
                <Loader size={18} className="animate-spin" />
                <span>Creating account...</span>
              </>
            ) : (
              <>
                <UserPlus size={18} />
                <span>Create Free Account</span>
              </>
            )}
          </button>
        </form>

        {/* Bottom Login Link */}
        <div className="text-center">
          <span className="text-sm text-[#6B7280]">
            Already have an account?{' '}
            <button
              onClick={() => navigate('/login')}
              className="text-[#4F46E5] font-semibold hover:underline bg-transparent border-none cursor-pointer"
            >
              Log in here
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}
