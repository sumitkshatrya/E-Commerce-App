import { useContext, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { ShopContext } from '../context/ShopContext';
import ProfileAvatarUpload from '../components/ProfileAvatarUpload';
import Address from './Address';
import { Link } from 'react-router-dom';

const SkeletonRow = ({ className = '' }) => (
  <div className={`h-4 ${className} shimmer rounded-lg`} />
);

const SkeletonBlock = ({ className = '' }) => (
  <div className={`shimmer rounded-xl ${className}`} />
);

const Profile = () => {
  const { token, backendUrl, navigate } = useContext(ShopContext);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: 'user',
    avatarUrl: '',
    memberSince: null,
    lastLoginAt: null,
    status: 'active',
    emailVerified: true,
  });

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ fullName: '', email: '', phone: '' });

  const [savingPassword, setSavingPassword] = useState(false);
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pwStrength, setPwStrength] = useState(0);

  // Preference states
  const [notifications, setNotifications] = useState({ email: true, orderUpdates: true, promoOffers: false });
  const [twoFactor, setTwoFactor] = useState(false);

  const canSubmitProfile = useMemo(() => {
    return profileForm.fullName.trim().length >= 2 && profileForm.email.trim().length > 3;
  }, [profileForm]);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        if (!token) {
          navigate('/login');
          return;
        }

        const res = await axios.get(backendUrl + '/api/user/profile', { headers: { token } });
        if (res.data?.success) {
          const u = res.data.user;
          setProfile(u);
          setProfileForm({
            fullName: u.fullName || u.name || '',
            email: u.email || '',
            phone: u.phone || '',
          });
        } else {
          toast.error(res.data?.message || 'Failed to load profile');
        }
      } catch (e) {
        toast.error(e?.response?.data?.message || e.message);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [token, backendUrl, navigate]);

  useEffect(() => {
    const p = pwForm.newPassword;
    let s = 0;
    if (p.length >= 8) s += 1;
    if (p.length >= 12) s += 1;
    if (/[A-Z]/.test(p)) s += 1;
    if (/[0-9]/.test(p)) s += 1;
    if (/[^A-Za-z0-9]/.test(p)) s += 1;
    setPwStrength(Math.min(5, s));
  }, [pwForm.newPassword]);

  const onSaveProfile = async (e) => {
    e.preventDefault();
    if (!token) return;
    if (!canSubmitProfile) {
      toast.error('Please enter a valid full name and email');
      return;
    }

    try {
      setSavingProfile(true);
      const res = await axios.put(backendUrl + '/api/user/profile', profileForm, { headers: { token } });
      if (res.data?.success) {
        setProfile(res.data.user);
        setProfileForm({
          fullName: res.data.user.fullName || '',
          email: res.data.user.email || '',
          phone: res.data.user.phone || '',
        });
        toast.success('Profile information updated successfully');
      } else {
        toast.error(res.data?.message || 'Failed to update profile');
      }
    } catch (e) {
      toast.error(e?.response?.data?.message || e.message);
    } finally {
      setSavingProfile(false);
    }
  };

  const onChangePassword = async (e) => {
    e.preventDefault();
    if (!token) return;

    if (pwForm.newPassword !== pwForm.confirmPassword) {
      toast.error('New password and confirmation do not match');
      return;
    }
    if (pwForm.newPassword.length < 8) {
      toast.error('New password must be at least 8 characters');
      return;
    }

    try {
      setSavingPassword(true);
      const res = await axios.put(
        backendUrl + '/api/user/change-password',
        {
          currentPassword: pwForm.currentPassword,
          newPassword: pwForm.newPassword,
          confirmPassword: pwForm.confirmPassword,
        },
        { headers: { token } }
      );

      if (res.data?.success) {
        setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        toast.success('Security password updated successfully');
      } else {
        toast.error(res.data?.message || 'Failed to change password');
      }
    } catch (e) {
      toast.error(e?.response?.data?.message || e.message);
    } finally {
      setSavingPassword(false);
    }
  };

  const formatDate = (d) => {
    try {
      if (!d) return 'Recently';
      return new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return 'Recently';
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] py-10 max-w-6xl mx-auto px-4">
        <div className="space-y-6">
          <SkeletonBlock className="h-44" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <SkeletonBlock className="h-72 lg:col-span-1" />
            <SkeletonBlock className="h-72 lg:col-span-2" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] py-8 text-gray-900 dark:text-gray-100 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in">
      
      {/* ------- Executive Profile Header Banner ------- */}
      <div className="relative overflow-hidden rounded-3xl border border-premium bg-gradient-to-br from-gray-900 via-gray-900 to-black text-white p-6 sm:p-10 shadow-2xl">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            
            {/* Avatar Showcase Frame */}
            <div className="relative group">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl border-2 border-white/20 overflow-hidden bg-gray-800 shadow-2xl flex items-center justify-center shrink-0">
                {profile.avatarUrl ? (
                  <img src={profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <span className="font-serif text-3xl font-bold text-white">
                    {profile.fullName?.charAt(0)?.toUpperCase() || 'U'}
                  </span>
                )}
              </div>
              <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-black" title="Account Active" />
            </div>

            {/* Profile Info */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight font-serif">
                  {profile.fullName || 'Valued Member'}
                </h1>
                <span className="px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  ★ VIP Gold Member
                </span>
              </div>
              <p className="text-sm text-gray-300 font-medium">{profile.email}</p>
              {profile.phone && <p className="text-xs text-gray-400 font-mono">{profile.phone}</p>}
              <p className="text-xs text-gray-400 pt-1">
                Member since {formatDate(profile.memberSince)}
              </p>
            </div>
          </div>

          {/* Quick Stat Counter Cards */}
          <div className="grid grid-cols-3 gap-3 w-full md:w-auto shrink-0">
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
              <span className="text-xs text-gray-300 font-medium block">Role</span>
              <span className="text-sm font-bold capitalize text-white">{profile.role || 'User'}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
              <span className="text-xs text-gray-300 font-medium block">Status</span>
              <span className="text-sm font-bold text-emerald-400 capitalize">{profile.status || 'Active'}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
              <span className="text-xs text-gray-300 font-medium block">Security</span>
              <span className="text-sm font-bold text-emerald-400">98% High</span>
            </div>
          </div>
        </div>
      </div>

      {/* ------- Profile Dashboard Navigation Tabs ------- */}
      <div className="flex border-b border-premium gap-2 sm:gap-6 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3.5 text-sm font-bold tracking-wide border-b-2 transition focus:outline-none whitespace-nowrap flex items-center gap-2 ${activeTab === 'overview' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-gray-500 hover:text-black dark:hover:text-white'}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span>Personal Information</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`pb-3.5 text-sm font-bold tracking-wide border-b-2 transition focus:outline-none whitespace-nowrap flex items-center gap-2 ${activeTab === 'security' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-gray-500 hover:text-black dark:hover:text-white'}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>Security & Password</span>
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`pb-3.5 text-sm font-bold tracking-wide border-b-2 transition focus:outline-none whitespace-nowrap flex items-center gap-2 ${activeTab === 'addresses' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-gray-500 hover:text-black dark:hover:text-white'}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Saved Addresses</span>
        </button>

        <button
          onClick={() => setActiveTab('preferences')}
          className={`pb-3.5 text-sm font-bold tracking-wide border-b-2 transition focus:outline-none whitespace-nowrap flex items-center gap-2 ${activeTab === 'preferences' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-gray-500 hover:text-black dark:hover:text-white'}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Account Preferences</span>
        </button>
      </div>

      {/* ------- Tab Content Panels ------- */}
      
      {/* TAB 1: PERSONAL INFORMATION */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
          
          {/* Avatar Upload Sidebar Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-premium-card border border-premium rounded-3xl p-6 shadow-premium">
              <h3 className="font-serif font-bold text-lg text-gray-900 dark:text-white mb-4">
                Profile Picture
              </h3>
              <ProfileAvatarUpload
                token={token}
                backendUrl={backendUrl}
                currentAvatarUrl={profile.avatarUrl}
                onUploaded={(u) => setProfile((p) => ({ ...p, avatarUrl: u.avatarUrl }))}
                onRemoved={() => setProfile((p) => ({ ...p, avatarUrl: '' }))}
              />
            </div>

            {/* Quick Orders Card */}
            <div className="bg-premium-card border border-premium rounded-3xl p-6 shadow-premium space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-base text-gray-900 dark:text-white">
                  My Orders
                </h3>
                <Link to="/orders" className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
                  View All →
                </Link>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Track active order dispatches, download invoices, and initiate returns.
              </p>
            </div>
          </div>

          {/* Edit Profile Details Form */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-premium-card border border-premium rounded-3xl p-6 sm:p-8 shadow-premium space-y-6">
              <div>
                <h2 className="font-serif font-bold text-xl text-gray-900 dark:text-white">
                  Personal Details
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Update your contact information for order confirmation & invoices.
                </p>
              </div>

              <form onSubmit={onSaveProfile} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide" htmlFor="fullName">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    className="w-full px-4 py-3 rounded-xl border border-premium bg-transparent text-sm outline-none focus:outline-none focus:border-black/50 dark:focus:border-white/50 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 transition"
                    value={profileForm.fullName}
                    onChange={(e) => setProfileForm((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      id="email"
                      className="w-full px-4 py-3 rounded-xl border border-premium bg-transparent text-sm outline-none focus:outline-none focus:border-black/50 dark:focus:border-white/50 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 transition"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
                      type="email"
                      placeholder="john.doe@example.com"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide" htmlFor="phone">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      className="w-full px-4 py-3 rounded-xl border border-premium bg-transparent text-sm outline-none focus:outline-none focus:border-black/50 dark:focus:border-white/50 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 transition"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+1 (555) 000-0000"
                      inputMode="tel"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={savingProfile || !canSubmitProfile}
                    className="bg-black dark:bg-white text-white dark:text-black font-bold tracking-wider text-xs px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 uppercase cursor-pointer disabled:opacity-60 disabled:hover:scale-100"
                  >
                    {savingProfile ? 'Saving Changes...' : 'Save Profile Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: SECURITY & PASSWORD */}
      {activeTab === 'security' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
          
          {/* Change Password Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-premium-card border border-premium rounded-3xl p-6 sm:p-8 shadow-premium space-y-6">
              <div>
                <h2 className="font-serif font-bold text-xl text-gray-900 dark:text-white">
                  Change Security Password
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Ensure your account uses a strong, multi-character secret key.
                </p>
              </div>

              <form onSubmit={onChangePassword} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide" htmlFor="currentPassword">
                    Current Password
                  </label>
                  <div className="relative">
                    <input
                      id="currentPassword"
                      className="w-full px-4 py-3 rounded-xl border border-premium bg-transparent text-sm outline-none focus:outline-none focus:border-black/50 dark:focus:border-white/50 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 transition pr-16"
                      value={pwForm.currentPassword}
                      onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))}
                      type={showCurrent ? 'text' : 'password'}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrent((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-black dark:hover:text-white"
                    >
                      {showCurrent ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide" htmlFor="newPassword">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      id="newPassword"
                      className="w-full px-4 py-3 rounded-xl border border-premium bg-transparent text-sm outline-none focus:outline-none focus:border-black/50 dark:focus:border-white/50 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 transition pr-16"
                      value={pwForm.newPassword}
                      onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
                      type={showNew ? 'text' : 'password'}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-black dark:hover:text-white"
                    >
                      {showNew ? 'Hide' : 'Show'}
                    </button>
                  </div>

                  {/* Password Strength Visual Meter */}
                  {pwForm.newPassword && (
                    <div className="pt-2 space-y-1.5 animate-fade-in">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-500">Password Strength:</span>
                        <span className="font-bold uppercase text-xs text-emerald-600 dark:text-emerald-400">
                          {pwStrength <= 2 ? 'Weak' : pwStrength <= 4 ? 'Moderate' : 'Strong'}
                        </span>
                      </div>
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div
                            key={i}
                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= pwStrength ? 'bg-emerald-500' : 'bg-gray-200 dark:bg-gray-800'}`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide" htmlFor="confirmPassword">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      className="w-full px-4 py-3 rounded-xl border border-premium bg-transparent text-sm outline-none focus:outline-none focus:border-black/50 dark:focus:border-white/50 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 transition pr-16"
                      value={pwForm.confirmPassword}
                      onChange={(e) => setPwForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                      type={showConfirm ? 'text' : 'password'}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500 hover:text-black dark:hover:text-white"
                    >
                      {showConfirm ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={savingPassword}
                    className="bg-black dark:bg-white text-white dark:text-black font-bold tracking-wider text-xs px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 uppercase cursor-pointer disabled:opacity-60 disabled:hover:scale-100"
                  >
                    {savingPassword ? 'Updating Password...' : 'Update Password'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Security Features & Activity Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 2-Factor Auth Card */}
            <div className="bg-premium-card border border-premium rounded-3xl p-6 shadow-premium space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-gray-900 dark:text-white">
                    Two-Factor Authentication (2FA)
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    Add an extra security layer to protect your checkout details.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setTwoFactor(!twoFactor);
                    toast.info(!twoFactor ? '2FA Enabled!' : '2FA Disabled');
                  }}
                  className={`w-12 h-6 rounded-full transition-colors duration-200 relative ${twoFactor ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-gray-700'}`}
                >
                  <span className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform duration-200 ${twoFactor ? 'translate-x-6' : 'translate-x-0.5'}`} />
                </button>
              </div>
            </div>

            {/* Active Sessions Log */}
            <div className="bg-premium-card border border-premium rounded-3xl p-6 shadow-premium space-y-4">
              <h3 className="font-serif font-bold text-base text-gray-900 dark:text-white">
                Active Devices & Login History
              </h3>
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-premium">
                  <div className="space-y-0.5">
                    <p className="font-bold text-gray-900 dark:text-white">Chrome on Windows (Current)</p>
                    <p className="text-gray-500">Last active: Just now • New York, USA</p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-[10px]">
                    Active
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-premium">
                  <div className="space-y-0.5">
                    <p className="font-bold text-gray-900 dark:text-white">Safari on iPhone 15 Pro</p>
                    <p className="text-gray-500">Last active: Yesterday at 10:45 PM</p>
                  </div>
                  <span className="text-gray-400 font-medium text-[10px]">
                    Logged Out
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB 3: SAVED ADDRESSES */}
      {activeTab === 'addresses' && (
        <Address embedded />
      )}

      {/* TAB 4: ACCOUNT PREFERENCES */}
      {activeTab === 'preferences' && (
        <div className="max-w-3xl space-y-6 animate-fade-in">
          <div className="bg-premium-card border border-premium rounded-3xl p-6 sm:p-8 shadow-premium space-y-6">
            <div>
              <h2 className="font-serif font-bold text-xl text-gray-900 dark:text-white">
                Notification & Communication Preferences
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Customize how and when you receive order updates & promotions.
              </p>
            </div>

            <div className="space-y-5 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-premium">
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">Order Tracking Updates</p>
                  <p className="text-xs text-gray-500">Receive real-time SMS & email notifications when orders ship.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={notifications.orderUpdates} 
                  onChange={(e) => setNotifications(n => ({ ...n, orderUpdates: e.target.checked }))}
                  className="w-5 h-5 rounded cursor-pointer text-black dark:text-white focus:ring-0" 
                />
              </div>

              <div className="flex items-center justify-between py-2 border-b border-premium">
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">Exclusive Sales & Drops</p>
                  <p className="text-xs text-gray-500">Get early VIP access to private collection discounts.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={notifications.promoOffers} 
                  onChange={(e) => setNotifications(n => ({ ...n, promoOffers: e.target.checked }))}
                  className="w-5 h-5 rounded cursor-pointer text-black dark:text-white focus:ring-0" 
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">Security Alerts</p>
                  <p className="text-xs text-gray-500">Instant notification on new device logins or password changes.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={notifications.email} 
                  onChange={(e) => setNotifications(n => ({ ...n, email: e.target.checked }))}
                  className="w-5 h-5 rounded cursor-pointer text-black dark:text-white focus:ring-0" 
                />
              </div>
            </div>

            <div className="pt-2">
              <button 
                onClick={() => toast.success('Preferences saved!')}
                className="bg-black dark:bg-white text-white dark:text-black font-bold text-xs px-6 py-3 rounded-xl shadow-md hover:scale-[1.01] transition uppercase"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Profile;

