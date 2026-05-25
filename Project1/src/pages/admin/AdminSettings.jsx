import { useState } from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import {
  User,
  SlidersHorizontal,
  Mail,
  Phone,
  Calendar,
  Building,
  FileText,
  Lock,
  Camera,
  Trash2,
  Save,
  CheckCircle,
  AlertTriangle,
  Globe,
  DollarSign,
  AlertCircle,
  X,
} from 'lucide-react';

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState('profile'); // profile, platform
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Profile fields
  const [fullName, setFullName] = useState('Super Admin');
  const [email] = useState('admin@project1.in'); // Disabled
  const [phone, setPhone] = useState('+91 98765 43210');
  const [dob, setDob] = useState('1990-01-01');
  const [officeLocation, setOfficeLocation] = useState('Project1 HQ, Bangalore');
  const [bio, setBio] = useState('Super administrator managing the Project1 K-12 learning platform configuration, teacher onboarding, content guidelines, and payment schedules.');

  // Platform general settings
  const [platformName, setPlatformName] = useState('Project1 K-12');
  const [uploadLimit, setUploadLimit] = useState('500 MB');
  const [contentApproval, setContentApproval] = useState('Pending Review');

  // Platform payment settings
  const [price, setPrice] = useState('499');
  const [gst, setGst] = useState('18');
  const [currency, setCurrency] = useState('INR (₹)');

  // Maintenance mode
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1000);
  };

  const handleSavePlatform = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1000);
  };

  return (
    <AdminLayout>
      <div className="w-full min-w-0 max-w-full overflow-hidden font-sans">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-[24px] font-[800] text-[#1E1B4B] tracking-tight leading-tight">
            Settings
          </h1>
          <p className="text-[14px] text-[#6B7280] mt-1">
            Manage your admin profile and configure platform parameters.
          </p>
        </div>

        {/* Master Content Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[240px_minmax(0,_1fr)] gap-6 items-start w-full">
          
          {/* LEFT COLUMN — SETTINGS NAV Card */}
          <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-5 shadow-sm overflow-hidden">
            <nav className="flex flex-row md:flex-col gap-2 md:gap-1 overflow-x-auto md:overflow-visible whitespace-nowrap scrollbar-none pb-2 md:pb-0">
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all text-left w-auto md:w-full flex-shrink-0 min-h-[44px] cursor-pointer border-none bg-transparent ${
                  activeTab === 'profile'
                    ? 'bg-red-50 text-[#EF4444] font-semibold'
                    : 'text-[#6B7280] hover:bg-[#F8F7FF]'
                }`}
              >
                <User className="w-4 h-4 flex-shrink-0" />
                <span>Profile Settings</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('platform')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all text-left w-auto md:w-full flex-shrink-0 min-h-[44px] cursor-pointer border-none bg-transparent ${
                  activeTab === 'platform'
                    ? 'bg-red-50 text-[#EF4444] font-semibold'
                    : 'text-[#6B7280] hover:bg-[#F8F7FF]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4 flex-shrink-0" />
                <span>Platform Settings</span>
              </button>
            </nav>
          </div>

          {/* RIGHT COLUMN — SETTINGS CONTENT */}
          <div className="space-y-6 w-full">
            
            {/* 1. Profile Tab Content */}
            {activeTab === 'profile' && (
              <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
                <form onSubmit={handleSaveProfile}>
                  
                  {/* Profile Photo Header Section */}
                  <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-[#F0EDFF] mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#EF4444] to-[#DC2626] text-white flex items-center justify-center text-[28px] font-bold shrink-0 select-none">
                      SA
                    </div>
                    <div className="text-center sm:text-left">
                      <h4 className="text-[15px] font-bold text-[#1E1B4B] mb-1">Super Admin Photo</h4>
                      <p className="text-[12px] text-[#9CA3AF] mb-3">PNG, JPG or JPEG. Max 2MB.</p>
                      <div className="flex items-center gap-2 justify-center sm:justify-start">
                        <button
                          type="button"
                          className="flex items-center gap-1 bg-[#F8F7FF] border border-[#F0EDFF] hover:border-[#EF4444] text-[#1E1B4B] hover:text-[#EF4444] rounded-xl px-4 py-2 font-bold text-xs transition-all cursor-pointer"
                        >
                          <Camera className="w-3.5 h-3.5" />
                          Upload
                        </button>
                        <button
                          type="button"
                          className="flex items-center gap-1 bg-transparent border border-none text-[#EF4444] hover:underline rounded-xl px-3 py-2 font-bold text-xs transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Form Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full py-2.5 pl-10 pr-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type="email"
                          disabled
                          value={email}
                          className="w-full py-2.5 pl-10 pr-10 min-h-[44px] bg-[#F3F4F6] border border-[#E5E7EB] rounded-xl text-sm text-[#6B7280] outline-none cursor-not-allowed font-sans"
                        />
                        <Lock className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-3.5 h-3.5" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type="text"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full py-2.5 pl-10 pr-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Date of Birth</label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type="date"
                          required
                          value={dob}
                          onChange={(e) => setDob(e.target.value)}
                          className="w-full py-2.5 pl-10 pr-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Office Location</label>
                      <div className="relative">
                        <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                        <input
                          type="text"
                          required
                          value={officeLocation}
                          onChange={(e) => setOfficeLocation(e.target.value)}
                          className="w-full py-2.5 pl-10 pr-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Bio</label>
                      <div className="relative">
                        <FileText className="absolute left-3.5 top-3.5 text-[#9CA3AF] w-4 h-4" />
                        <textarea
                          required
                          value={bio}
                          onChange={(e) => setBio(e.target.value)}
                          rows={4}
                          className="w-full py-2.5 pl-10 pr-4 bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex justify-end pb-2">
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="flex items-center justify-center gap-1.5 bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-60 text-white rounded-xl px-5 py-2.5 min-h-[44px] font-bold text-xs hover:scale-102 active:scale-98 transition-all duration-200 cursor-pointer border-none shadow-md shrink-0"
                    >
                      <Save className="w-4 h-4" />
                      {isSaving ? 'Saving Changes...' : 'Save Profile'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* 2. Platform Tab Content */}
            {activeTab === 'platform' && (
              <div className="space-y-6">
                
                {/* Configuration form */}
                <div className="bg-white border border-[#F0EDFF] rounded-[20px] p-7 shadow-sm">
                  <form onSubmit={handleSavePlatform}>
                    <h3 className="text-sm font-bold text-[#1E1B4B] mb-4 pb-2 border-b border-[#F0EDFF]">General Settings</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Platform Name</label>
                        <div className="relative">
                          <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                          <input
                            type="text"
                            required
                            value={platformName}
                            onChange={(e) => setPlatformName(e.target.value)}
                            className="w-full py-2.5 pl-10 pr-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Max Video Upload Size</label>
                        <select
                          value={uploadLimit}
                          onChange={(e) => setUploadLimit(e.target.value)}
                          className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans cursor-pointer appearance-none"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right 12px center',
                          }}
                        >
                          <option value="100 MB">100 MB</option>
                          <option value="250 MB">250 MB</option>
                          <option value="500 MB">500 MB</option>
                          <option value="1 GB">1 GB</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Default Upload Approval</label>
                        <select
                          value={contentApproval}
                          onChange={(e) => setContentApproval(e.target.value)}
                          className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans cursor-pointer appearance-none"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right 12px center',
                          }}
                        >
                          <option value="Pending Review">Pending Review (Admin Approves)</option>
                          <option value="Auto-Approved">Auto-Approved (Immediate Publish)</option>
                        </select>
                      </div>
                    </div>

                    <h3 className="text-sm font-bold text-[#1E1B4B] mb-4 pb-2 border-b border-[#F0EDFF]">Payment Settings</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                      <div>
                        <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Premium Subscription Price</label>
                        <div className="relative">
                          <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-4 h-4" />
                          <input
                            type="number"
                            required
                            min="0"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className="w-full py-2.5 pl-10 pr-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">GST Rate (%)</label>
                        <input
                          type="number"
                          required
                          min="0"
                          max="100"
                          value={gst}
                          onChange={(e) => setGst(e.target.value)}
                          className="w-full py-2.5 px-4 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#1E1B4B] mb-1.5">Currency Setup</label>
                        <select
                          value={currency}
                          onChange={(e) => setCurrency(e.target.value)}
                          className="w-full py-2.5 px-3 min-h-[44px] bg-[#F8F7FF] border border-[#F0EDFF] rounded-xl text-sm text-[#1E1B4B] outline-none focus:border-[#EF4444] transition-all font-sans cursor-pointer appearance-none"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right 12px center',
                          }}
                        >
                          <option value="INR (₹)">INR (₹)</option>
                          <option value="USD ($)">USD ($)</option>
                          <option value="EUR (€)">EUR (€)</option>
                        </select>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end pb-2">
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="flex items-center justify-center gap-1.5 bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-60 text-white rounded-xl px-5 py-2.5 min-h-[44px] font-bold text-xs hover:scale-102 active:scale-98 transition-all duration-200 cursor-pointer border-none shadow-md shrink-0"
                      >
                        <Save className="w-4 h-4" />
                        {isSaving ? 'Saving Configurations...' : 'Save Configuration'}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Maintenance Mode Card */}
                <div className="bg-white border border-[#FECDD3] rounded-[20px] p-7 shadow-sm">
                  <div className="flex justify-between items-start gap-4 flex-wrap pb-4 border-b border-[#F0EDFF] mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#EF4444] flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        Maintenance Mode
                      </h3>
                      <p className="text-[12px] text-[#6B7280] mt-1 leading-normal">
                        Temporarily disable access to the student and teacher platform for system upgrades.
                      </p>
                    </div>

                    {/* Custom Toggle Switch */}
                    <div
                      onClick={() => setMaintenanceMode(!maintenanceMode)}
                      className={`w-[48px] h-[26px] rounded-full relative cursor-pointer transition-colors duration-300 shrink-0 ${
                        maintenanceMode ? 'bg-[#EF4444]' : 'bg-[#E5E7EB]'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white absolute top-[3px] shadow-sm transition-all duration-300 ${
                          maintenanceMode ? 'left-[25px]' : 'left-[3px]'
                        }`}
                      />
                    </div>
                  </div>

                  {maintenanceMode ? (
                    <div className="bg-[#FFF1F2] border border-[#FECDD3] rounded-xl p-4 flex gap-3 items-start animate-in fade-in slide-in-from-top-1 duration-200">
                      <AlertCircle size={18} className="text-[#EF4444] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-[13px] font-bold text-[#1E1B4B]">Platform is currently LOCKED</h4>
                        <p className="text-[11px] text-[#6B7280] mt-1 leading-normal">
                          Students and Teachers are greeted with a maintenance banner and will not be able to log in or browse courses.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-4 flex gap-3 items-start">
                      <CheckCircle size={18} className="text-[#10B981] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-[13px] font-bold text-[#1E1B4B]">Platform is active and live</h4>
                        <p className="text-[11px] text-[#6B7280] mt-1 leading-normal">
                          All users have normal access. High load parameters are monitored.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>
        </div>

        {/* Floating Toast Notification */}
        {saveSuccess && (
          <div className="fixed bottom-6 right-6 bg-white border border-[#BBF7D0] rounded-2xl p-4 shadow-xl flex items-center gap-3 z-50 animate-in fade-in slide-in-from-bottom-3 duration-300">
            <CheckCircle className="w-5 h-5 text-[#10B981] shrink-0" />
            <div className="min-w-0 pr-2">
              <h5 className="text-[13px] font-bold text-[#1E1B4B]">Changes Saved</h5>
              <p className="text-[11px] text-[#6B7280] mt-[2px] leading-normal">Settings have been updated successfully!</p>
            </div>
            <button
              onClick={() => setSaveSuccess(false)}
              className="text-[#9CA3AF] hover:text-[#1E1B4B] bg-transparent border-none cursor-pointer p-0.5 hover:bg-gray-50 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}
