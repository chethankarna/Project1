import React, { useState, useEffect } from 'react';
import TeacherLayout from '../../components/layout/TeacherLayout';
import {
  User,
  Shield,
  Bell,
  Palette,
  LogOut,
  Camera,
  Trash2,
  Mail,
  Lock,
  Phone,
  Calendar,
  Building,
  Eye,
  EyeOff,
  Key,
  Sun,
  Moon,
  Save,
  CheckCircle,
  X,
} from 'lucide-react';

export default function TeacherSettings() {
  // Tab Navigation State
  const [activeTab, setActiveTab] = useState('profile');

  // Form Fields - Profile Tab
  const [name, setName] = useState('Mr. Rajesh Kumar');
  const [email] = useState('rajesh.kumar@project1.in'); // Disabled/read-only
  const [phone, setPhone] = useState('+91 98765 43210');
  const [dob, setDob] = useState('1985-08-15');
  const [subject, setSubject] = useState('Physics');
  const [school, setSchool] = useState('National Public School, Bangalore');
  const [bio, setBio] = useState('Senior Physics Educator with 15+ years of experience teaching grades 9 to 12. Passionate about conceptual clarity and interactive experiments.');
  const [photo, setPhoto] = useState(null); // base64 string or url of uploaded profile image

  // Form Fields - Account Tab
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form Fields - Notifications Tab
  const [emailSettings, setEmailSettings] = useState({
    examReminders: true,
    quizResults: true,
    newContent: false,
    weeklyProgress: true,
  });

  const [pushSettings, setPushSettings] = useState({
    examAlerts: true,
    streakNotifications: true,
    aiChatReplies: true,
  });

  // Form Fields - Appearance Tab
  const [theme, setTheme] = useState('light');
  const [fontSize, setFontSize] = useState('medium');
  const [language, setLanguage] = useState('English');

  // Async simulated state actions
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState('Profile updated successfully!');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Profile Photo Initials Helper
  const getInitials = (fullName) => {
    if (!fullName) return 'RK';
    const parts = fullName.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  // Password Strength Meter Helper
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: 'None', color: 'bg-gray-200', text: 'text-gray-400' };
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    if (score <= 1) return { score, label: 'Weak', color: 'bg-[#EF4444]', text: 'text-[#EF4444]' };
    if (score <= 3) return { score, label: 'Medium', color: 'bg-[#F59E0B]', text: 'text-[#F59E0B]' };
    return { score, label: 'Strong', color: 'bg-[#10B981]', text: 'text-[#10B981]' };
  };

  // Save Simulation
  const triggerSaveSimulation = (message) => {
    setIsSaving(true);
    setSaveSuccess(false);
    setTimeout(() => {
      setIsSaving(false);
      setToastMessage(message);
      setSaveSuccess(true);
      // Auto-hide toast after 3000ms
      const timeoutId = setTimeout(() => {
        setSaveSuccess(false);
      }, 3000);
      return () => clearTimeout(timeoutId);
    }, 1500);
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    triggerSaveSimulation('Profile updated successfully!');
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!currentPassword) {
      alert('Please fill out your current password.');
      return;
    }
    if (newPassword !== confirmPassword) {
      alert('New passwords do not match.');
      return;
    }
    triggerSaveSimulation('Password updated successfully!');
    // Reset passwords
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handlePreferencesSubmit = (e) => {
    e.preventDefault();
    triggerSaveSimulation('Preferences updated successfully!');
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoRemove = () => {
    setPhoto(null);
  };

  const goToDeleteAccount = () => {
    setActiveTab('account');
    setTimeout(() => {
      const el = document.getElementById('danger-zone');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  return (
    <TeacherLayout>
      <div className="max-w-6xl mx-auto w-full box-border font-sans">
        {/* Header Title Section */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1E1B4B]">Settings</h1>
          <p className="text-sm text-[#6B7280]">Manage your profile details, security preferences, and dashboard look.</p>
        </div>

        {/* Master Content Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[240px_minmax(0,_1fr)] gap-6 items-start w-full">
          
          {/* LEFT COLUMN — SETTINGS NAV Card */}
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-4 md:p-[28px] shadow-sm overflow-hidden">
            <nav className="flex flex-row md:flex-col gap-2 md:gap-1 overflow-x-auto md:overflow-visible whitespace-nowrap scrollbar-none pb-2 md:pb-0">
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all text-left w-auto md:w-full flex-shrink-0 min-h-[44px] cursor-pointer border-none bg-transparent ${
                  activeTab === 'profile'
                    ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
                    : 'text-[#6B7280] hover:bg-[#F8F7FF]'
                }`}
              >
                <User className="w-4 h-4 flex-shrink-0" />
                <span>Profile</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('account')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all text-left w-auto md:w-full flex-shrink-0 min-h-[44px] cursor-pointer border-none bg-transparent ${
                  activeTab === 'account'
                    ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
                    : 'text-[#6B7280] hover:bg-[#F8F7FF]'
                }`}
              >
                <Shield className="w-4 h-4 flex-shrink-0" />
                <span>Account</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('notifications')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all text-left w-auto md:w-full flex-shrink-0 min-h-[44px] cursor-pointer border-none bg-transparent ${
                  activeTab === 'notifications'
                    ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
                    : 'text-[#6B7280] hover:bg-[#F8F7FF]'
                }`}
              >
                <Bell className="w-4 h-4 flex-shrink-0" />
                <span>Notifications</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('appearance')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all text-left w-auto md:w-full flex-shrink-0 min-h-[44px] cursor-pointer border-none bg-transparent ${
                  activeTab === 'appearance'
                    ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
                    : 'text-[#6B7280] hover:bg-[#F8F7FF]'
                }`}
              >
                <Palette className="w-4 h-4 flex-shrink-0" />
                <span>Appearance</span>
              </button>

              <hr className="hidden md:block my-4 border-[#F0EDFF] flex-shrink-0" />

              <button
                type="button"
                onClick={goToDeleteAccount}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all text-left text-[#EF4444] hover:bg-[#FFF1F2] w-auto md:w-full flex-shrink-0 min-h-[44px] cursor-pointer border-none bg-transparent"
              >
                <LogOut className="w-4 h-4 flex-shrink-0" />
                <span>Delete Account</span>
              </button>
            </nav>
          </div>

          {/* RIGHT COLUMN — SETTINGS CONTENT */}
          <div className="space-y-6 w-full">
            
            {/* 1. Profile Tab Content */}
            {activeTab === 'profile' && (
              <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-[28px] shadow-sm">
                <form onSubmit={handleProfileSubmit}>
                  {/* Profile Photo Header Section */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-[#F0EDFF] mb-6">
                    <div className="relative">
                      {photo ? (
                        <img
                          src={photo}
                          alt="Profile Avatar"
                          className="w-20 h-20 rounded-full object-cover border border-[#F0EDFF]"
                        />
                      ) : (
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] text-white flex items-center justify-center text-[28px] font-bold shadow-sm select-none">
                          {getInitials(name)}
                        </div>
                      )}
                    </div>
                    
                    <div className="text-center sm:text-left flex-grow">
                      <h3 className="text-sm font-bold text-[#1E1B4B]">Profile Photo</h3>
                      <p className="text-xs text-[#9CA3AF] mt-0.5">JPG, PNG up to 2MB</p>
                      
                      <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
                        <label className="flex items-center gap-2 bg-[#4F46E5] hover:bg-[#7C3AED] hover:scale-105 active:scale-95 text-white px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-200 shadow-sm">
                          <Camera className="w-3.5 h-3.5" />
                          <span>Upload Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handlePhotoUpload}
                          />
                        </label>
                        
                        <button
                          type="button"
                          onClick={handlePhotoRemove}
                          className="flex items-center gap-2 border border-[#EF4444] text-[#EF4444] hover:bg-[#FFF1F2] hover:scale-105 active:scale-95 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Input Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Mr. Rajesh Kumar"
                          className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] text-[#1E1B4B]"
                        />
                      </div>
                    </div>

                    {/* Email Address (Disabled) */}
                    <div>
                      <label className="block text-xs font-semibold text-[#6B7280] mb-1.5">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type="email"
                          disabled
                          value={email}
                          className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-10 pr-10 py-2.5 text-sm cursor-not-allowed opacity-75 text-[#9CA3AF]"
                        />
                        <Lock className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] text-[#1E1B4B]"
                        />
                      </div>
                    </div>

                    {/* Date of Birth */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Date of Birth</label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type="date"
                          value={dob}
                          onChange={(e) => setDob(e.target.value)}
                          className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] text-[#1E1B4B]"
                        />
                      </div>
                    </div>

                    {/* Specialization (Full width select dropdown) */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Your Subject</label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] text-[#1E1B4B] cursor-pointer"
                      >
                        <option value="Maths">Maths</option>
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="General Science">General Science</option>
                      </select>
                    </div>

                    {/* School Name (Full width Building icon) */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">School Name</label>
                      <div className="relative">
                        <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type="text"
                          value={school}
                          onChange={(e) => setSchool(e.target.value)}
                          placeholder="National Public School, Bangalore"
                          className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] text-[#1E1B4B]"
                        />
                      </div>
                    </div>

                    {/* Bio (Full width textarea, min-h-[100px]) */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Bio</label>
                      <textarea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Tell us a little bit about your teaching experience..."
                        className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] text-[#1E1B4B] min-h-[100px] resize-y"
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex justify-end">
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="flex items-center gap-2 bg-[#4F46E5] hover:bg-[#7C3AED] hover:scale-105 active:scale-95 text-white px-5 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm disabled:opacity-50 cursor-pointer border-none"
                    >
                      {isSaving ? (
                        <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* 2. Account Tab Content */}
            {activeTab === 'account' && (
              <div className="space-y-6 w-full">
                
                {/* Change Password Card */}
                <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-[28px] shadow-sm">
                  <h2 className="text-lg font-bold text-[#1E1B4B] mb-5">Change Password</h2>
                  <form onSubmit={handlePasswordSubmit} className="space-y-4">
                    {/* Current Password */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Current Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type="password"
                          required
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Enter current password"
                          className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] text-[#1E1B4B]"
                        />
                      </div>
                    </div>

                    {/* New Password */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">New Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type={showNewPassword ? 'text' : 'password'}
                          required
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="Enter new password"
                          className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] text-[#1E1B4B]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#1E1B4B] focus:outline-none"
                        >
                          {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Password Strength Meter */}
                      {newPassword && (
                        <div className="mt-2.5">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[11px] font-semibold text-[#6B7280]">Password Strength:</span>
                            <span className={`text-[11px] font-bold ${getPasswordStrength(newPassword).text}`}>
                              {getPasswordStrength(newPassword).label}
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-full overflow-hidden">
                            <div
                              className={`h-full transition-all duration-300 ${getPasswordStrength(newPassword).color}`}
                              style={{ width: `${(getPasswordStrength(newPassword).score / 4) * 100}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Confirm New Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Confirm new password"
                          className="w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] text-[#1E1B4B]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#1E1B4B] focus:outline-none"
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Update Password Actions */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="flex items-center gap-2 bg-[#4F46E5] hover:bg-[#7C3AED] hover:scale-105 active:scale-95 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm disabled:opacity-50"
                      >
                        {isSaving ? (
                          <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                        ) : (
                          <Key className="w-4 h-4" />
                        )}
                        <span>{isSaving ? 'Updating...' : 'Update Password'}</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Danger Zone Card */}
                <div id="danger-zone" className="border border-[#FECDD3] bg-[#FFF1F2]/50 rounded-[20px] p-[28px] shadow-sm">
                  <h2 className="text-lg font-bold text-[#EF4444] mb-2 flex items-center gap-2">
                    Delete Account
                  </h2>
                  <p className="text-sm text-[#6B7280] mb-6 leading-relaxed">
                    This action is permanent and cannot be undone. All your data, progress, and subscriptions will be lost.
                  </p>
                  
                  <button
                    type="button"
                    onClick={() => setShowDeleteModal(true)}
                    className="flex items-center gap-2 border-2 border-[#EF4444] text-[#EF4444] hover:bg-[#FFF1F2] hover:scale-105 active:scale-95 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 shadow-sm"
                  >
                    <Trash2 className="w-4 h-4 flex-shrink-0" />
                    <span>Delete My Account</span>
                  </button>
                </div>

              </div>
            )}

            {/* 3. Notifications Tab Content */}
            {activeTab === 'notifications' && (
              <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-[28px] shadow-sm space-y-8">
                
                {/* Email Notifications Section */}
                <div>
                  <div className="mb-4">
                    <h2 className="text-lg font-bold text-[#1E1B4B]">Email Notifications</h2>
                    <p className="text-xs text-[#6B7280] mt-0.5">Control which emails you receive from Project1.</p>
                  </div>

                  <div className="divide-y divide-[#F0EDFF]">
                    {/* Exam Reminders */}
                    <div className="flex justify-between items-center py-4">
                      <div className="pr-4">
                        <span className="block text-sm font-semibold text-[#1E1B4B]">Exam Reminders</span>
                        <span className="block text-[13px] text-[#6B7280] mt-0.5">Get notified about upcoming exams, deadlines, and schedule changes.</span>
                      </div>
                      <div
                        onClick={() => setEmailSettings(prev => ({ ...prev, examReminders: !prev.examReminders }))}
                        className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                          emailSettings.examReminders ? 'bg-[#4F46E5]' : 'bg-[#E5E7EB]'
                        }`}
                      >
                        <div
                          className={`absolute top-[3px] left-[3px] w-[18px] h-[18px] bg-white rounded-full transition-transform ${
                            emailSettings.examReminders ? 'translate-x-[20px]' : 'translate-x-0'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Quiz Results */}
                    <div className="flex justify-between items-center py-4">
                      <div className="pr-4">
                        <span className="block text-sm font-semibold text-[#1E1B4B]">Quiz Results</span>
                        <span className="block text-[13px] text-[#6B7280] mt-0.5">Receive detailed score reports and feedback on completed quizzes.</span>
                      </div>
                      <div
                        onClick={() => setEmailSettings(prev => ({ ...prev, quizResults: !prev.quizResults }))}
                        className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                          emailSettings.quizResults ? 'bg-[#4F46E5]' : 'bg-[#E5E7EB]'
                        }`}
                      >
                        <div
                          className={`absolute top-[3px] left-[3px] w-[18px] h-[18px] bg-white rounded-full transition-transform ${
                            emailSettings.quizResults ? 'translate-x-[20px]' : 'translate-x-0'
                          }`}
                        />
                      </div>
                    </div>

                    {/* New Content */}
                    <div className="flex justify-between items-center py-4">
                      <div className="pr-4">
                        <span className="block text-sm font-semibold text-[#1E1B4B]">New Content</span>
                        <span className="block text-[13px] text-[#6B7280] mt-0.5">Stay updated on newly added lessons, courses, and resources.</span>
                      </div>
                      <div
                        onClick={() => setEmailSettings(prev => ({ ...prev, newContent: !prev.newContent }))}
                        className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                          emailSettings.newContent ? 'bg-[#4F46E5]' : 'bg-[#E5E7EB]'
                        }`}
                      >
                        <div
                          className={`absolute top-[3px] left-[3px] w-[18px] h-[18px] bg-white rounded-full transition-transform ${
                            emailSettings.newContent ? 'translate-x-[20px]' : 'translate-x-0'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Weekly Progress Report */}
                    <div className="flex justify-between items-center py-4 last:border-b-0">
                      <div className="pr-4">
                        <span className="block text-sm font-semibold text-[#1E1B4B]">Weekly Progress Report</span>
                        <span className="block text-[13px] text-[#6B7280] mt-0.5">Get a summary of weekly learning metrics and study streaks.</span>
                      </div>
                      <div
                        onClick={() => setEmailSettings(prev => ({ ...prev, weeklyProgress: !prev.weeklyProgress }))}
                        className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                          emailSettings.weeklyProgress ? 'bg-[#4F46E5]' : 'bg-[#E5E7EB]'
                        }`}
                      >
                        <div
                          className={`absolute top-[3px] left-[3px] w-[18px] h-[18px] bg-white rounded-full transition-transform ${
                            emailSettings.weeklyProgress ? 'translate-x-[20px]' : 'translate-x-0'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Push Notifications Section */}
                <div>
                  <div className="mb-4">
                    <h2 className="text-lg font-bold text-[#1E1B4B]">Push Notifications</h2>
                    <p className="text-xs text-[#6B7280] mt-0.5">Manage real-time browser alerts and notifications.</p>
                  </div>

                  <div className="divide-y divide-[#F0EDFF]">
                    {/* Exam alerts */}
                    <div className="flex justify-between items-center py-4">
                      <div className="pr-4">
                        <span className="block text-sm font-semibold text-[#1E1B4B]">Exam Alerts</span>
                        <span className="block text-[13px] text-[#6B7280] mt-0.5">Instant notifications on mobile/browser for exam releases.</span>
                      </div>
                      <div
                        onClick={() => setPushSettings(prev => ({ ...prev, examAlerts: !prev.examAlerts }))}
                        className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                          pushSettings.examAlerts ? 'bg-[#4F46E5]' : 'bg-[#E5E7EB]'
                        }`}
                      >
                        <div
                          className={`absolute top-[3px] left-[3px] w-[18px] h-[18px] bg-white rounded-full transition-transform ${
                            pushSettings.examAlerts ? 'translate-x-[20px]' : 'translate-x-0'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Daily streak notifications */}
                    <div className="flex justify-between items-center py-4">
                      <div className="pr-4">
                        <span className="block text-sm font-semibold text-[#1E1B4B]">Daily Streak Notifications</span>
                        <span className="block text-[13px] text-[#6B7280] mt-0.5">Friendly reminders to maintain learning consistency.</span>
                      </div>
                      <div
                        onClick={() => setPushSettings(prev => ({ ...prev, streakNotifications: !prev.streakNotifications }))}
                        className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                          pushSettings.streakNotifications ? 'bg-[#4F46E5]' : 'bg-[#E5E7EB]'
                        }`}
                      >
                        <div
                          className={`absolute top-[3px] left-[3px] w-[18px] h-[18px] bg-white rounded-full transition-transform ${
                            pushSettings.streakNotifications ? 'translate-x-[20px]' : 'translate-x-0'
                          }`}
                        />
                      </div>
                    </div>

                    {/* AI chat replies */}
                    <div className="flex justify-between items-center py-4 last:border-b-0">
                      <div className="pr-4">
                        <span className="block text-sm font-semibold text-[#1E1B4B]">AI Chat Replies</span>
                        <span className="block text-[13px] text-[#6B7280] mt-0.5">Get notified when the AI Tutor answers questions.</span>
                      </div>
                      <div
                        onClick={() => setPushSettings(prev => ({ ...prev, aiChatReplies: !prev.aiChatReplies }))}
                        className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                          pushSettings.aiChatReplies ? 'bg-[#4F46E5]' : 'bg-[#E5E7EB]'
                        }`}
                      >
                        <div
                          className={`absolute top-[3px] left-[3px] w-[18px] h-[18px] bg-white rounded-full transition-transform ${
                            pushSettings.aiChatReplies ? 'translate-x-[20px]' : 'translate-x-0'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Save Notifications Button */}
                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => triggerSaveSimulation('Notification preferences updated successfully!')}
                    disabled={isSaving}
                    className="flex items-center gap-2 bg-[#4F46E5] hover:bg-[#7C3AED] hover:scale-105 active:scale-95 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm disabled:opacity-50"
                  >
                    {isSaving ? (
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>{isSaving ? 'Saving...' : 'Save Preferences'}</span>
                  </button>
                </div>

              </div>
            )}

            {/* 4. Appearance Tab Content */}
            {activeTab === 'appearance' && (
              <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-[28px] shadow-sm space-y-6">
                
                {/* Theme Selector */}
                <div>
                  <h3 className="text-sm font-bold text-[#1E1B4B] mb-3">Theme Mode</h3>
                  <div className="flex gap-4 flex-wrap">
                    {/* Light Theme Card */}
                    <div
                      onClick={() => setTheme('light')}
                      className={`w-[140px] border rounded-xl p-4 text-center cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:scale-105 active:scale-95 ${
                        theme === 'light'
                          ? 'border-[#4F46E5] bg-[#EEF2FF]'
                          : 'border-[#E5E7EB] hover:border-[#4F46E5] bg-white'
                      }`}
                    >
                      <Sun className="mx-auto mb-2 text-[#4F46E5] w-6 h-6" />
                      <span className="text-sm font-semibold text-[#1E1B4B]">Light Theme</span>
                    </div>

                    {/* Dark Theme Card */}
                    <div
                      onClick={() => setTheme('dark')}
                      className={`w-[140px] border rounded-xl p-4 text-center cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:scale-105 active:scale-95 ${
                        theme === 'dark'
                          ? 'border-[#4F46E5] bg-[#EEF2FF]'
                          : 'border-[#E5E7EB] hover:border-[#4F46E5] bg-white'
                      }`}
                    >
                      <Moon className="mx-auto mb-2 text-[#4F46E5] w-6 h-6" />
                      <span className="text-sm font-semibold text-[#1E1B4B]">Dark Theme</span>
                    </div>
                  </div>
                </div>

                {/* Font Size Selector */}
                <div>
                  <h3 className="text-sm font-bold text-[#1E1B4B] mb-3">Font Size</h3>
                  <div className="flex gap-2">
                    {['small', 'medium', 'large'].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setFontSize(size)}
                        className={`px-4 py-2 text-sm font-semibold rounded-lg capitalize transition-all duration-200 hover:scale-105 active:scale-95 ${
                          fontSize === size
                            ? 'bg-[#4F46E5] text-white shadow-sm'
                            : 'bg-[#F8F7FF] text-[#6B7280] border border-[#F0EDFF] hover:bg-[#EEF2FF]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Language Selector */}
                <div>
                  <label className="block text-sm font-bold text-[#1E1B4B] mb-3">Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="max-w-xs w-full bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 focus:border-[#4F46E5] text-[#1E1B4B]"
                  >
                    <option value="English">English</option>
                    <option value="Spanish">Spanish</option>
                    <option value="French">French</option>
                    <option value="Hindi">Hindi</option>
                  </select>
                </div>

                {/* Save Appearance Preferences */}
                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => triggerSaveSimulation('Appearance settings updated successfully!')}
                    disabled={isSaving}
                    className="flex items-center gap-2 bg-[#4F46E5] hover:bg-[#7C3AED] hover:scale-105 active:scale-95 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm disabled:opacity-50"
                  >
                    {isSaving ? (
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>{isSaving ? 'Saving...' : 'Save Preferences'}</span>
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>

        {/* Delete Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-[#1E1B4B]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white border border-[#F0EDFF] rounded-[24px] p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="absolute top-4 right-4 text-[#9CA3AF] hover:text-[#1E1B4B] bg-transparent border-none cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h3 className="text-lg font-bold text-[#EF4444] mb-3">Delete Your Account</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
                Are you absolutely sure you want to delete your teacher account? All files uploaded, classroom statistics, and history will be permanently deleted.
              </p>
              
              <div className="flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2.5 min-h-[44px] border border-[#E5E7EB] text-[#6B7280] rounded-xl text-xs font-bold hover:bg-gray-50 transition-colors cursor-pointer bg-transparent"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowDeleteModal(false);
                    alert('Simulated account deletion complete.');
                  }}
                  className="px-5 py-2.5 min-h-[44px] bg-[#EF4444] text-white rounded-xl text-xs font-bold hover:bg-[#DC2626] transition-colors cursor-pointer border-none"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast Alerts */}
        {saveSuccess && (
          <div className="fixed bottom-6 right-6 border border-[#BBF7D0] bg-white text-[#1E1B4B] px-4 py-3 rounded-xl shadow-xl z-50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300 max-w-sm">
            <CheckCircle className="w-5 h-5 text-[#10B981] shrink-0" />
            <div className="flex-grow text-xs font-semibold pr-2">{toastMessage}</div>
            <button
              onClick={() => setSaveSuccess(false)}
              className="text-[#9CA3AF] hover:text-[#1E1B4B] shrink-0 bg-transparent border-none cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </TeacherLayout>
  );
}
