import { motion, AnimatePresence } from 'motion/react';
import {
  Rocket, Calendar, Globe,
  BarChart3, Shield, User, Settings, LogOut, FileText, Bell, X, CheckCircle,
  Briefcase, MapPin, Sparkles, ChevronRight, Check
} from 'lucide-react';
import logoSoloTechno from '@/assets/logos/logo_ibt.png';

type ToastState = { show: boolean; message: string; type: 'success' | 'error' | 'info' };
type DeleteConfirmState = { show: boolean; id: string | null; label: string };
import { ProfileForm } from '@/types/profileForm';
import React from 'react';

interface UserDashboardProps {
  dashboardTab: string;
  setDashboardTab: (tab: string) => void;
  profileForm: ProfileForm;
  setProfileForm: React.Dispatch<React.SetStateAction<ProfileForm>>;
  userData: any;
  setCurrentView: (v: any) => void;
  showSaveSuccess: boolean;
  setShowSaveSuccess: (v: boolean) => void;
  showLogoutConfirm: boolean;
  setShowLogoutConfirm: (v: boolean) => void;
  showDeleteConfirm: DeleteConfirmState;
  setShowDeleteConfirm: (v: DeleteConfirmState) => void;
  toast: ToastState;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  showChangePassword: boolean;
  setShowChangePassword: (v: boolean) => void;
  setIsLoggedIn: (v: boolean) => void;
  setUserRole: (v: any) => void;
  setUserData: (v: any) => void;
  profileCompletion: number;
  scrollToSection: (id: string) => void;
  selectedProgram?: any;
  registrations: any[];
  setRegistrations: (v: any) => void;
}

// Duplicate UserDashboardProps block removed – using earlier definition


const EMPTY_PROFILE: ProfileForm = {
  fullName: '', email: '', whatsapp: '', userType: '', gender: '', birthDate: '',
  address: '', city: '', province: '', photoUploaded: false, businessName: '',
  foundedYear: '', sector: '', stage: '', teamSize: '', website: '', instagram: '',
  linkedinBusiness: '', businessDesc: '', logoUploaded: false, proposalUploaded: false,
  pitchDeckUploaded: false, nibUploaded: false, npwpUploaded: false,
};

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 className="w-5 h-5" /> },
  { id: 'profil', label: 'Profil Saya', icon: <User className="w-5 h-5" /> },
  { id: 'program', label: 'Program Saya', icon: <Rocket className="w-5 h-5" /> },
  { id: 'pengajuan', label: 'Pengajuan Saya', icon: <FileText className="w-5 h-5" /> },
  { id: 'event', label: 'Event Saya', icon: <Calendar className="w-5 h-5" /> },
  { id: 'pengaturan', label: 'Pengaturan Akun', icon: <Settings className="w-5 h-5" /> },
];

export default function UserDashboard({
  dashboardTab, setDashboardTab,
  profileForm, setProfileForm,
  userData, setCurrentView,
  showSaveSuccess, setShowSaveSuccess,
  showLogoutConfirm, setShowLogoutConfirm,
  showDeleteConfirm, setShowDeleteConfirm,
  toast, showToast,
  showChangePassword, setShowChangePassword,
  setIsLoggedIn, setUserRole, setUserData,
  profileCompletion, scrollToSection,
  selectedProgram, registrations, setRegistrations
}: UserDashboardProps) {
  const isBusinessType = profileForm.userType === 'startup' || profileForm.userType === 'umkm';

  const handleLogout = () => {
    setShowLogoutConfirm(false);
    setIsLoggedIn(false);
    setUserRole(null);
    setUserData(null);
    setCurrentView('main');
    setProfileForm(() => EMPTY_PROFILE);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-[#e2e8f0] fixed top-0 left-0 h-screen z-40">
        <div className="p-5 border-b border-[#e2e8f0]">
          <img src={logoSoloTechno} alt="Solo Techno Incubator" className="h-9 w-auto mb-4" />
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-[#0066cc] to-[#4776E6] rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {(String(profileForm.fullName) || userData?.name || 'U').split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#1a1a2e] truncate">{String(profileForm.fullName) || userData?.name || 'Pengguna'}</p>
              <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${profileForm.userType === 'startup' ? 'bg-blue-100 text-blue-700' : profileForm.userType === 'umkm' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'}`}>
                {profileForm.userType ? String(profileForm.userType).charAt(0).toUpperCase() + String(profileForm.userType).slice(1) : 'Anggota'}
              </span>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-1">
            {sidebarItems.map((item) => (
              <button key={item.id} onClick={() => setDashboardTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${dashboardTab === item.id ? 'bg-[#0066cc] text-white shadow-md shadow-blue-500/20' : 'text-[#64748b] hover:bg-[#f0f9ff] hover:text-[#0066cc]'}`}
              >
                {item.icon} {item.label}
              </button>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-[#e2e8f0] space-y-2">
          <button onClick={() => { setCurrentView('main'); window.scrollTo(0, 0); }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#64748b] hover:bg-[#f8fafc] transition-all"
          >
            <Globe className="w-5 h-5" /> Kunjungi Website
          </button>
          <button onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#ef4444] hover:bg-[#fee2e2] transition-all"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-[#e2e8f0] px-4 py-3 flex items-center justify-between">
        <img src={logoSoloTechno} alt="Solo Techno Incubator" className="h-8 w-auto" />
        <button onClick={() => setCurrentView('main')} className="text-sm text-[#0066cc] font-medium px-3 py-1.5 border border-[#0066cc] rounded-lg">Website</button>
      </div>

      <main className="flex-1 lg:ml-64 pt-0 lg:pt-0">
        {/* Mobile nav tabs */}
        <div className="lg:hidden flex overflow-x-auto gap-2 px-4 pt-16 pb-3 bg-white border-b border-[#e2e8f0]">
          {sidebarItems.map((item) => (
            <button key={item.id} onClick={() => setDashboardTab(item.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${dashboardTab === item.id ? 'bg-[#0066cc] text-white' : 'bg-[#f0f9ff] text-[#0066cc]'}`}
            >{item.label}</button>
          ))}
        </div>

        {/* ── DASHBOARD TAB ── */}
        {dashboardTab === 'dashboard' && (
          <div className="p-6 lg:p-8 max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl lg:text-3xl font-bold text-[#1a1a2e]">Dashboard</h1>
              <p className="text-[#64748b] text-sm mt-1">Selamat datang, {String(profileForm.fullName) || userData?.name || 'Pengguna'}!</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {[
                { label: 'Kelengkapan Profil', value: `${profileCompletion}%`, icon: <User className="w-6 h-6" />, color: 'from-[#0066cc] to-[#4776E6]' },
                { label: 'Program Diikuti', value: '0', icon: <Rocket className="w-6 h-6" />, color: 'from-[#f97316] to-[#ea580c]' },
                { label: 'Event Dihadiri', value: '0', icon: <Calendar className="w-6 h-6" />, color: 'from-[#10b981] to-[#059669]' },
              ].map((stat, i) => (
                <div key={i} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm">
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-white mb-3`}>{stat.icon}</div>
                  <div className="text-2xl font-bold text-[#1a1a2e]">{stat.value}</div>
                  <div className="text-sm text-[#64748b]">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm">
              <h3 className="font-bold text-[#1a1a2e] mb-4">Langkah Selanjutnya</h3>
              <div className="space-y-3">
                {[
                  { done: profileCompletion === 100, label: 'Lengkapi Profil', action: () => setDashboardTab('profil') },
                  { done: false, label: 'Pilih Program Inkubasi', action: () => { setCurrentView('main'); setTimeout(() => scrollToSection('program'), 300); } },
                  { done: false, label: 'Ajukan Pendaftaran Program', action: () => setDashboardTab('pengajuan') },
                ].map((step, i) => (
                  <button key={i} onClick={step.action}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${step.done ? 'border-green-200 bg-green-50' : 'border-[#e2e8f0] hover:border-[#0066cc]/30 hover:bg-[#f0f9ff]'}`}
                  >
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? 'bg-green-500' : 'bg-[#e2e8f0]'}`}>
                      {step.done ? <Check className="w-4 h-4 text-white" /> : <span className="text-xs font-bold text-[#64748b]">{i + 1}</span>}
                    </div>
                    <span className={`text-sm font-semibold ${step.done ? 'text-green-700 line-through' : 'text-[#1a1a2e]'}`}>{step.label}</span>
                    {!step.done && <ChevronRight className="w-4 h-4 text-[#64748b] ml-auto" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── PROFIL TAB ── */}
        {dashboardTab === 'profil' && (
          <div className="p-6 lg:p-8 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-[#1a1a2e]">Profil Saya</h1>
                <p className="text-[#64748b] text-sm mt-1">Lengkapi informasi profil Anda untuk mengakses seluruh layanan.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0066cc] to-[#4776E6] rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {String(profileForm.fullName) ? String(profileForm.fullName).split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : (userData?.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase() || 'U')}
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#1a1a2e] text-sm">{String(profileForm.fullName) || userData?.name || 'Pengguna'}</p>
                  <p className="text-xs text-[#64748b] capitalize">{String(profileForm.userType) || 'Belum dipilih'}</p>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-5 mb-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-[#1a1a2e]">Profil Anda {profileCompletion}% Lengkap</span>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${profileCompletion === 100 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-[#f97316]'}`}>
                  {profileCompletion === 100 ? 'Lengkap' : 'Belum Lengkap'}
                </span>
              </div>
              <div className="w-full h-3 bg-[#e2e8f0] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }} animate={{ width: `${profileCompletion}%` }} transition={{ duration: 0.8, ease: 'easeOut' }}
                  className={`h-full rounded-full ${profileCompletion === 100 ? 'bg-gradient-to-r from-green-500 to-emerald-400' : 'bg-gradient-to-r from-[#0066cc] to-[#4776E6]'}`}
                />
              </div>
              <p className="text-xs text-[#64748b] mt-2">
                {profileCompletion < 100 ? `Lengkapi ${100 - profileCompletion}% lagi untuk mendaftar Program Inkubasi` : 'Profil Anda sudah lengkap. Anda dapat mendaftar Program Inkubasi.'}
              </p>
            </div>

            <AnimatePresence>
              {profileCompletion < 100 && (
                <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5 flex items-start gap-3">
                  <Bell className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5"/>
                  <p className="text-sm text-amber-800"><span className="font-semibold">Profil belum lengkap.</span> Isi semua bagian di bawah ini sebelum mendaftar Program Inkubasi.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showSaveSuccess && (
                <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 mb-5 flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0"/>
                  <p className="text-sm text-green-800 font-semibold">Profil berhasil diperbarui!</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Informasi Akun */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 mb-5 shadow-sm">
              <h3 className="text-lg font-bold text-[#1a1a2e] mb-5 flex items-center gap-2">
                <div className="w-8 h-8 bg-[#e0f2fe] rounded-lg flex items-center justify-center"><User className="w-4 h-4 text-[#0066cc]"/></div>
                Informasi Akun
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Nama Lengkap <span className="text-red-500">*</span></label>
                  <input type="text" value={String(profileForm.fullName)} onChange={e => setProfileForm(p => ({...p, fullName: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm" placeholder="Masukkan nama lengkap"/>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Email <span className="text-red-500">*</span></label>
                  <input type="email" value={String(profileForm.email)} onChange={e => setProfileForm(p => ({...p, email: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm" placeholder="email@contoh.com"/>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Nomor WhatsApp <span className="text-red-500">*</span></label>
                  <input type="tel" value={String(profileForm.whatsapp)} onChange={e => setProfileForm(p => ({...p, whatsapp: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm" placeholder="+62 812 3456 7890"/>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Jenis Pengguna <span className="text-red-500">*</span></label>
                  <select value={String(profileForm.userType)} onChange={e => setProfileForm(p => ({...p, userType: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm">
                    <option value="">Pilih jenis pengguna</option>
                    <option value="startup">Startup</option><option value="umkm">UMKM</option>
                    <option value="mahasiswa">Mahasiswa</option><option value="peneliti">Peneliti</option><option value="umum">Umum</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Password</label>
                  <div className="flex gap-3">
                    <input type="password" value="••••••••" readOnly className="flex-1 px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl text-sm text-[#64748b]"/>
                    <button onClick={() => setShowChangePassword(true)} className="px-4 py-2.5 bg-[#f0f9ff] text-[#0066cc] font-semibold rounded-xl border-2 border-[#0066cc]/20 hover:bg-[#e0f2fe] transition-colors text-sm flex-shrink-0">Ubah Password</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Informasi Pribadi */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 mb-5 shadow-sm">
              <h3 className="text-lg font-bold text-[#1a1a2e] mb-5 flex items-center gap-2">
                <div className="w-8 h-8 bg-[#e0f2fe] rounded-lg flex items-center justify-center"><MapPin className="w-4 h-4 text-[#0066cc]"/></div>
                Informasi Pribadi
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Jenis Kelamin <span className="text-red-500">*</span></label>
                  <select value={String(profileForm.gender)} onChange={e => setProfileForm(p => ({...p, gender: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm">
                    <option value="">Pilih jenis kelamin</option><option value="laki-laki">Laki-laki</option><option value="perempuan">Perempuan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Tanggal Lahir <span className="text-red-500">*</span></label>
                  <input type="date" value={String(profileForm.birthDate)} onChange={e => setProfileForm(p => ({...p, birthDate: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm"/>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Alamat Lengkap <span className="text-red-500">*</span></label>
                  <textarea rows={2} value={String(profileForm.address)} onChange={e => setProfileForm(p => ({...p, address: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm resize-none" placeholder="Jl. Contoh No. 1, RT/RW..."/>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Kota/Kabupaten <span className="text-red-500">*</span></label>
                  <input type="text" value={String(profileForm.city)} onChange={e => setProfileForm(p => ({...p, city: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm" placeholder="Surakarta"/>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Provinsi <span className="text-red-500">*</span></label>
                  <input type="text" value={String(profileForm.province)} onChange={e => setProfileForm(p => ({...p, province: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm" placeholder="Jawa Tengah"/>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Foto Profil</label>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#0066cc] to-[#4776E6] rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                      {String(profileForm.fullName) ? String(profileForm.fullName).split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'U'}
                    </div>
                    <label className={`flex items-center gap-2 px-4 py-2.5 rounded-xl cursor-pointer font-semibold text-sm transition-all ${profileForm.photoUploaded ? 'bg-green-50 text-green-700 border-2 border-green-200' : 'bg-[#f0f9ff] text-[#0066cc] border-2 border-[#0066cc]/20 hover:bg-[#e0f2fe]'}`}>
                      <input type="file" accept="image/*" className="hidden" onChange={() => setProfileForm(p => ({...p, photoUploaded: true}))}/>
                      {profileForm.photoUploaded ? <><CheckCircle className="w-4 h-4"/> Foto Terunggah</> : <><FileText className="w-4 h-4"/> Unggah Foto</>}
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Informasi Usaha */}
            {isBusinessType && (
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 mb-5 shadow-sm">
                <h3 className="text-lg font-bold text-[#1a1a2e] mb-5 flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#fff7ed] rounded-lg flex items-center justify-center"><Briefcase className="w-4 h-4 text-[#f97316]"/></div>
                  Informasi {profileForm.userType === 'startup' ? 'Startup' : 'UMKM'}
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Nama {profileForm.userType === 'startup' ? 'Startup' : 'UMKM'} <span className="text-red-500">*</span></label>
                    <input type="text" value={String(profileForm.businessName)} onChange={e => setProfileForm(p => ({...p, businessName: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm" placeholder="Nama usaha Anda"/>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Tahun Berdiri <span className="text-red-500">*</span></label>
                    <input type="number" value={String(profileForm.foundedYear)} onChange={e => setProfileForm(p => ({...p, foundedYear: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm" placeholder="2024" min="1900" max="2026"/>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Bidang Usaha <span className="text-red-500">*</span></label>
                    <input type="text" value={String(profileForm.sector)} onChange={e => setProfileForm(p => ({...p, sector: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm" placeholder="Teknologi, Kesehatan..."/>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Tahap Bisnis <span className="text-red-500">*</span></label>
                    <select value={String(profileForm.stage)} onChange={e => setProfileForm(p => ({...p, stage: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm">
                      <option value="">Pilih tahap bisnis</option>
                      <option value="ide">Ide</option><option value="mvp">MVP</option>
                      <option value="early">Early Stage</option><option value="growth">Growth</option><option value="scaleup">Scale Up</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Jumlah Tim <span className="text-red-500">*</span></label>
                    <input type="number" value={String(profileForm.teamSize)} onChange={e => setProfileForm(p => ({...p, teamSize: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm" placeholder="3" min="1"/>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Website</label>
                    <input type="url" value={String(profileForm.website)} onChange={e => setProfileForm(p => ({...p, website: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm" placeholder="https://usaha.com"/>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Deskripsi Singkat Usaha <span className="text-red-500">*</span></label>
                    <textarea rows={3} value={String(profileForm.businessDesc)} onChange={e => setProfileForm(p => ({...p, businessDesc: e.target.value}))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors text-sm resize-none" placeholder="Ceritakan secara singkat tentang usaha Anda..."/>
                  </div>
                </div>
              </div>
            )}

            {/* Dokumen Pendukung */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 mb-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#1a1a2e] mb-5 flex items-center gap-2">
                <div className="w-8 h-8 bg-[#e0f2fe] rounded-lg flex items-center justify-center"><FileText className="w-4 h-4 text-[#0066cc]"/></div>
                Dokumen Pendukung
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
  { key: 'logoUploaded' as keyof ProfileForm, label: 'Logo Usaha', required: true },
  { key: 'proposalUploaded' as keyof ProfileForm, label: 'Proposal Bisnis', required: true },
  { key: 'pitchDeckUploaded' as keyof ProfileForm, label: 'Pitch Deck', required: true },
  { key: 'nibUploaded' as keyof ProfileForm, label: 'NIB (Nomor Induk Berusaha)', required: false },
  { key: 'npwpUploaded' as keyof ProfileForm, label: 'NPWP', required: false },
].map((doc) => {
                  const uploaded = profileForm[doc.key as keyof ProfileForm] as boolean;
                  return (
                    <motion.label key={doc.key} className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${uploaded ? 'bg-green-50 border-green-200' : 'bg-[#f8fafc] border-[#e2e8f0] hover:border-[#0066cc]/30'}`} whileHover={{ scale: 1.02 }}>
                      <input type="file" className="hidden" onChange={() => setProfileForm(p => ({...p, [doc.key]: true}))}/>
                      <div className="flex items-center gap-3">
                        {uploaded ? <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0"/> : <div className="w-5 h-5 rounded-full border-2 border-[#f97316] flex items-center justify-center flex-shrink-0"><div className="w-2 h-2 rounded-full bg-[#f97316]"/></div>}
                        <div>
                          <p className={`text-sm font-semibold ${uploaded ? 'text-green-700' : 'text-[#1a1a2e]'}`}>{doc.label}</p>
                          <p className="text-xs text-[#64748b]">{doc.required ? 'Wajib' : 'Opsional'} · {uploaded ? 'Terunggah' : 'Belum diunggah'}</p>
                        </div>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${uploaded ? 'bg-green-100 text-green-700' : 'bg-[#fff7ed] text-[#f97316]'}`}>{uploaded ? '✓' : 'Upload'}</span>
                    </motion.label>
                  );
                })}
              </div>
            </div>

            {profileCompletion === 100 && (
              <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="bg-green-50 border-2 border-green-200 rounded-2xl p-5 mb-6 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0"><CheckCircle className="w-7 h-7 text-green-600"/></div>
                <div className="flex-1 text-center sm:text-left">
                  <p className="font-bold text-green-800">Profil Anda telah lengkap!</p>
                  <p className="text-sm text-green-700">Anda dapat melanjutkan pendaftaran Program Inkubasi.</p>
                </div>
                <motion.button whileHover={{scale:1.03}} whileTap={{scale:0.97}}
                  onClick={() => { setCurrentView('main'); setTimeout(() => scrollToSection('program'), 300); }}
                  className="flex-shrink-0 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl text-sm flex items-center gap-2 transition-all"
                >
                  <Rocket className="w-4 h-4"/> Daftar Program Inkubasi
                </motion.button>
              </motion.div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}}
                onClick={() => { setShowSaveSuccess(true); setTimeout(() => setShowSaveSuccess(false), 4000); }}
                className="flex-1 py-3.5 bg-gradient-to-r from-[#0066cc] to-[#4776E6] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5"/> Simpan Perubahan
              </motion.button>
              <button onClick={() => setCurrentView('main')} className="sm:w-40 py-3.5 bg-[#f1f5f9] text-[#64748b] font-bold rounded-xl hover:bg-[#e2e8f0] transition-all">Batal</button>
            </div>
          </div>
        )}

        {/* ── PROGRAM TAB ── */}
        {dashboardTab === 'program' && (
          <div className="p-6 lg:p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-[#1a1a2e] mb-1">Program Saya</h1>
            <p className="text-[#64748b] text-sm mb-6">Program inkubasi yang sedang atau pernah Anda ikuti.</p>
            <div className="space-y-4">
              {[
                { title:'Inkubasi Bisnis', status:'Aktif', progress:60, color:'bg-green-100 text-green-700', date:'1 Sep – 30 Nov 2026' },
                { title:'Next Young Entrepreneur', status:'Selesai', progress:100, color:'bg-blue-100 text-blue-700', date:'1 – 31 Agustus 2026' },
                { title:'Pelatihan Wirausaha Berkembang', status:'Menunggu', progress:0, color:'bg-yellow-100 text-yellow-700', date:'10 – 30 Juli 2026' },
              ].map((p, i) => (
                <div key={i} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div><h3 className="font-bold text-[#1a1a2e]">{p.title}</h3><p className="text-xs text-[#64748b] mt-0.5">{p.date}</p></div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${p.color}`}>{p.status}</span>
                  </div>
                  {p.progress > 0 && (
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-[#64748b] mb-1"><span>Progress</span><span>{p.progress}%</span></div>
                      <div className="w-full h-2 bg-[#e2e8f0] rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#2563EB] to-[#4776E6] rounded-full" style={{width:`${p.progress}%`}}/>
                      </div>
                    </div>
                  )}
                  <button onClick={() => showToast(`Detail program ${p.title} akan segera tersedia.`, 'info')} className="text-sm font-semibold text-[#2563EB] hover:underline flex items-center gap-1">
                    Lihat Detail <ChevronRight className="w-3.5 h-3.5"/>
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <button onClick={() => { setCurrentView('main'); setTimeout(() => scrollToSection('program'), 300); }} className="w-full py-3 border-2 border-dashed border-[#2563EB]/30 rounded-2xl text-[#2563EB] font-semibold text-sm hover:bg-[#f0f9ff] transition-all flex items-center justify-center gap-2">
                <Rocket className="w-4 h-4"/> Daftar Program Baru
              </button>
            </div>
          </div>
        )}

        {/* ── EVENT TAB ── */}
        {dashboardTab === 'event' && (
          <div className="p-6 lg:p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-[#1a1a2e] mb-1">Event Saya</h1>
            <p className="text-[#64748b] text-sm mb-6">Event yang tersedia dan riwayat kehadiran Anda.</p>
            <div className="space-y-4">
              {[
                { title:'Demo Day Solo Techno 2026', date:'15 Juli 2026', time:'09:00 – 17:00 WIB', location:'Solo Technopark', status:'Terdaftar', badge:'bg-green-100 text-green-700' },
                { title:'Workshop AI for Business', date:'22 Juli 2026', time:'13:00 – 15:00 WIB', location:'Online (Zoom)', status:'Buka', badge:'bg-blue-100 text-blue-700' },
                { title:'Founder Meetup Surakarta', date:'5 Agustus 2026', time:'18:00 – 21:00 WIB', location:'Co-working Space STP', status:'Buka', badge:'bg-orange-100 text-orange-700' },
              ].map((ev, i) => (
                <div key={i} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-12 h-12 bg-[#e0f2fe] rounded-xl flex items-center justify-center flex-shrink-0"><Calendar className="w-6 h-6 text-[#2563EB]"/></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-[#1a1a2e] text-sm">{ev.title}</h3>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${ev.badge}`}>{ev.status}</span>
                    </div>
                    <p className="text-xs text-[#64748b] mt-0.5">{ev.date} · {ev.time}</p>
                    <p className="text-xs text-[#64748b]">{ev.location}</p>
                  </div>
                  <button
                    onClick={() => ev.status === 'Terdaftar' ? showToast('Anda sudah terdaftar di event ini.', 'info') : showToast(`Berhasil mendaftar event "${ev.title}"!`, 'success')}
                    className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition-all ${ev.status === 'Terdaftar' ? 'bg-[#f1f5f9] text-[#94a3b8] cursor-default' : 'bg-[#2563EB] text-white hover:bg-[#1d4ed8]'}`}
                  >
                    {ev.status === 'Terdaftar' ? 'Terdaftar' : 'Daftar'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── PENGATURAN TAB ── */}
        {dashboardTab === 'pengaturan' && (
          <div className="p-6 lg:p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold text-[#1a1a2e] mb-1">Pengaturan Akun</h1>
            <p className="text-[#64748b] text-sm mb-6">Kelola keamanan dan preferensi akun Anda.</p>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm mb-4">
              <h3 className="font-bold text-[#1a1a2e] mb-4 flex items-center gap-2"><Shield className="w-4 h-4 text-[#2563EB]"/> Keamanan</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-3 border-b border-[#f1f5f9]">
                  <div><p className="text-sm font-medium text-[#1a1a2e]">Password</p><p className="text-xs text-[#64748b]">Terakhir diubah: belum pernah</p></div>
                  <button onClick={() => setShowChangePassword(true)} className="text-sm font-semibold text-[#2563EB] hover:underline">Ubah Password</button>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div><p className="text-sm font-medium text-[#1a1a2e]">Verifikasi Email</p><p className="text-xs text-[#64748b]">Email Anda belum diverifikasi</p></div>
                  <button onClick={() => showToast('Link verifikasi telah dikirim ke email Anda.', 'success')} className="text-sm font-semibold text-[#F97316] hover:underline">Kirim Ulang</button>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm mb-4">
              <h3 className="font-bold text-[#1a1a2e] mb-4 flex items-center gap-2"><Bell className="w-4 h-4 text-[#F97316]"/> Notifikasi</h3>
              <div className="space-y-3">
                {[
                  { label:'Notifikasi Email', desc:'Terima info program & event via email' },
                  { label:'Notifikasi WhatsApp', desc:'Pengingat jadwal via WhatsApp' },
                  { label:'Pengumuman Platform', desc:'Berita terbaru dari Solo Techno Incubator' },
                ].map((n, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 border-b border-[#f1f5f9] last:border-0">
                    <div><p className="text-sm font-medium text-[#1a1a2e]">{n.label}</p><p className="text-xs text-[#64748b]">{n.desc}</p></div>
                    <button onClick={() => showToast('Pengaturan notifikasi diperbarui.', 'success')} className="w-10 h-5 bg-[#2563EB] rounded-full relative flex-shrink-0">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow"/>
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm mb-6">
              <h3 className="font-bold text-[#1a1a2e] mb-4 flex items-center gap-2"><Globe className="w-4 h-4 text-[#64748b]"/> Preferensi</h3>
              <div className="flex items-center justify-between">
                <div><p className="text-sm font-medium text-[#1a1a2e]">Bahasa</p><p className="text-xs text-[#64748b]">Bahasa tampilan antarmuka</p></div>
                <select onChange={() => showToast('Bahasa berhasil diperbarui.', 'success')} className="text-sm border border-[#e2e8f0] rounded-lg px-3 py-1.5 bg-[#f8fafc] text-[#1a1a2e] focus:outline-none focus:border-[#2563EB]">
                  <option>Bahasa Indonesia</option><option>English</option>
                </select>
              </div>
            </div>
            <button onClick={() => setShowLogoutConfirm(true)} className="w-full py-3 border-2 border-red-200 text-[#ef4444] font-bold rounded-2xl hover:bg-red-50 transition-all flex items-center justify-center gap-2 text-sm">
              <LogOut className="w-4 h-4"/> Keluar dari Akun
            </button>
          </div>
        )}

        {/* ── DAFTAR PROGRAM TAB ── */}
        {dashboardTab === 'daftar-program' && (
          <div className="p-6 lg:p-8 max-w-4xl mx-auto">
            <button onClick={() => setDashboardTab('dashboard')} className="flex items-center gap-2 text-sm text-[#64748b] hover:text-[#0066cc] mb-6 transition-colors">
              <ChevronRight className="w-4 h-4 rotate-180" /> Kembali
            </button>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 lg:p-8 shadow-sm">
              <h1 className="text-2xl font-bold text-[#1a1a2e] mb-2">Form Pendaftaran</h1>
              <p className="text-[#64748b] text-sm mb-6">Lengkapi data di bawah ini untuk mendaftar program atau event.</p>
              
              <div className="bg-[#f0f9ff] border-2 border-[#0066cc]/20 rounded-xl p-5 mb-8">
                <h3 className="font-bold text-[#0066cc] mb-3 text-sm">Informasi Program</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="block text-[#64748b] text-xs">Nama Program/Event</span><span className="font-semibold text-[#1a1a2e]">{selectedProgram?.title || 'Program Inkubasi Bisnis'}</span></div>
                  <div><span className="block text-[#64748b] text-xs">Kategori</span><span className="font-semibold text-[#1a1a2e]">{selectedProgram?.category || 'Inkubasi'}</span></div>
                  <div><span className="block text-[#64748b] text-xs">Periode</span><span className="font-semibold text-[#1a1a2e]">{selectedProgram?.duration || '1 - 3 Bulan'}</span></div>
                  <div><span className="block text-[#64748b] text-xs">Status Pendaftaran</span><span className="font-semibold text-green-600 bg-green-100 px-2 py-0.5 rounded-full inline-block mt-1">Dibuka</span></div>
                </div>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                if (!form.checkValidity()) {
                  showToast('Mohon lengkapi semua field yang wajib.', 'error');
                  return;
                }
                const newReg = {
                  id: 'REG-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
                  programTitle: selectedProgram?.title || 'Program Inkubasi Bisnis',
                  status: 'Menunggu Verifikasi',
                  date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
                  applicantName: (form.elements[0] as HTMLInputElement).value,
                };
                setRegistrations([...registrations, newReg]);
                showToast(`Pendaftaran berhasil! Kode: ${newReg.id}`, 'success');
                setDashboardTab('pengajuan');
              }}>
                <h3 className="font-bold text-[#1a1a2e] mb-4 border-b border-[#e2e8f0] pb-2">Data Diri & Usaha</h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Nama Lengkap <span className="text-red-500">*</span></label>
                    <input type="text" required defaultValue={String(profileForm.fullName)} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Email <span className="text-red-500">*</span></label>
                    <input type="email" required defaultValue={String(profileForm.email)} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Nomor WhatsApp <span className="text-red-500">*</span></label>
                    <input type="tel" required defaultValue={String(profileForm.whatsapp)} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Jenis Kelamin <span className="text-red-500">*</span></label>
                    <select required defaultValue={String(profileForm.gender)} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none text-sm">
                      <option value="">Pilih</option><option value="laki-laki">Laki-laki</option><option value="perempuan">Perempuan</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Alamat <span className="text-red-500">*</span></label>
                    <textarea required rows={2} defaultValue={String(profileForm.address)} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none text-sm resize-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Pendidikan Terakhir <span className="text-red-500">*</span></label>
                    <select required className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none text-sm">
                      <option value="">Pilih</option><option value="sma">SMA/SMK</option><option value="d3">D3</option><option value="s1">S1/D4</option><option value="s2">S2</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Pekerjaan <span className="text-red-500">*</span></label>
                    <input type="text" required className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none text-sm" />
                  </div>
                  
                  {/* Optional fields for Business */}
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Nama Usaha <span className="text-xs text-[#64748b] font-normal">(Opsional)</span></label>
                    <input type="text" defaultValue={String(profileForm.businessName)} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Bidang Usaha <span className="text-xs text-[#64748b] font-normal">(Opsional)</span></label>
                    <input type="text" defaultValue={String(profileForm.sector)} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none text-sm" />
                  </div>
                </div>

                <h3 className="font-bold text-[#1a1a2e] mb-4 border-b border-[#e2e8f0] pb-2">Dokumen Persyaratan</h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <label className="block p-4 border-2 border-dashed border-[#e2e8f0] rounded-xl text-center cursor-pointer hover:bg-[#f8fafc]">
                    <span className="block text-sm font-semibold text-[#1a1a2e] mb-1">Proposal (PDF) <span className="text-red-500">*</span></span>
                    <input type="file" required accept=".pdf" className="text-xs w-full ml-4" />
                  </label>
                  <label className="block p-4 border-2 border-dashed border-[#e2e8f0] rounded-xl text-center cursor-pointer hover:bg-[#f8fafc]">
                    <span className="block text-sm font-semibold text-[#1a1a2e] mb-1">Foto KTP <span className="text-red-500">*</span></span>
                    <input type="file" required accept="image/*" className="text-xs w-full ml-4" />
                  </label>
                  <label className="block p-4 border-2 border-dashed border-[#e2e8f0] rounded-xl text-center cursor-pointer hover:bg-[#f8fafc]">
                    <span className="block text-sm font-semibold text-[#1a1a2e] mb-1">Logo Usaha <span className="text-xs text-[#64748b] font-normal">(Opsional)</span></span>
                    <input type="file" accept="image/*" className="text-xs w-full ml-4" />
                  </label>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Link Web/Sosmed <span className="text-xs text-[#64748b] font-normal">(Opsional)</span></label>
                    <input type="url" defaultValue={String(profileForm.website)} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none text-sm" placeholder="https://" />
                  </div>
                </div>

                <label className="flex items-start gap-3 mb-8 cursor-pointer">
                  <input type="checkbox" required className="mt-1 w-4 h-4 text-[#0066cc] rounded border-gray-300 focus:ring-[#0066cc]" />
                  <span className="text-sm text-[#64748b]">Saya menyetujui syarat dan ketentuan yang berlaku dan menyatakan bahwa data yang saya isi adalah benar.</span>
                </label>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setDashboardTab('dashboard')} className="px-6 py-3 bg-[#f1f5f9] text-[#64748b] font-bold rounded-xl hover:bg-[#e2e8f0] transition-all">Batal</button>
                  <button type="submit" className="flex-1 py-3 bg-[#0066cc] text-white font-bold rounded-xl hover:bg-[#0052a3] transition-all shadow-md shadow-blue-500/20">Submit Pendaftaran</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ── PENGAJUAN TAB ── */}
        {dashboardTab === 'pengajuan' && (
          <div className="p-6 lg:p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-[#1a1a2e] mb-1">Riwayat Pendaftaran</h1>
            <p className="text-[#64748b] text-sm mb-6">Pantau status pendaftaran program dan event Anda di sini.</p>
            
            {registrations.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-10 flex flex-col items-center justify-center text-center shadow-sm">
                <div className="w-16 h-16 bg-[#f0f9ff] rounded-full flex items-center justify-center mb-4"><FileText className="w-8 h-8 text-[#0066cc]"/></div>
                <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">Belum Ada Pendaftaran</h3>
                <p className="text-[#64748b] text-sm mb-6 max-w-sm">Anda belum mendaftar ke program atau event apapun. Temukan program yang cocok untuk Anda!</p>
                <button onClick={() => { setCurrentView('main'); setTimeout(() => scrollToSection('program'), 300); }} className="px-6 py-2.5 bg-[#0066cc] text-white font-bold rounded-xl shadow hover:bg-[#0052a3] transition-all">Lihat Program</button>
              </div>
            ) : (
              <div className="space-y-4">
                {registrations.map((reg, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0"><Rocket className="w-6 h-6 text-[#0066cc]"/></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-[#1a1a2e] text-sm">{reg.programTitle}</h3>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${reg.status === 'Menunggu Verifikasi' ? 'bg-yellow-100 text-yellow-700' : reg.status === 'Diterima' ? 'bg-green-100 text-green-700' : reg.status === 'Ditolak' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                          {reg.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748b] mt-1">ID Pendaftaran: {reg.id}</p>
                      <p className="text-xs text-[#64748b]">Tanggal Daftar: {reg.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Fallback */}
        {!['profil','dashboard','program','event','pengaturan'].includes(dashboardTab) && (
          <div className="p-6 lg:p-8 max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-20 h-20 bg-[#e0f2fe] rounded-2xl flex items-center justify-center mb-4"><Sparkles className="w-10 h-10 text-[#2563EB]"/></div>
            <h2 className="text-xl font-bold text-[#1a1a2e] mb-2 capitalize">{sidebarItems.find(i => i.id === dashboardTab)?.label}</h2>
            <p className="text-[#64748b] text-center max-w-sm">Fitur ini sedang dalam pengembangan. Kami akan segera menghadirkannya untuk Anda.</p>
          </div>
        )}
      </main>

      {/* Modals */}
      <AnimatePresence>
        {toast.show && (
          <motion.div initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} exit={{opacity:0,y:40}}
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-semibold min-w-[260px] ${toast.type==='success'?'bg-[#10b981]':toast.type==='error'?'bg-[#ef4444]':'bg-[#2563EB]'}`}
          >
            {toast.type==='success'?<CheckCircle className="w-5 h-5 flex-shrink-0"/>:toast.type==='error'?<X className="w-5 h-5 flex-shrink-0"/>:<Bell className="w-5 h-5 flex-shrink-0"/>}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
            <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.9,opacity:0}} className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"><LogOut className="w-6 h-6 text-red-500"/></div>
              <h3 className="text-lg font-bold text-[#1a1a2e] text-center mb-2">Keluar dari Akun?</h3>
              <p className="text-[#64748b] text-sm text-center mb-6">Anda akan keluar dari sesi ini.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 py-2.5 bg-[#f1f5f9] text-[#475569] font-semibold rounded-xl hover:bg-[#e2e8f0] transition-all text-sm">Batal</button>
                <button onClick={handleLogout} className="flex-1 py-2.5 bg-[#ef4444] text-white font-semibold rounded-xl hover:bg-red-600 transition-all text-sm">Logout</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showDeleteConfirm.show && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
            <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.9,opacity:0}} className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"><X className="w-6 h-6 text-red-500"/></div>
              <h3 className="text-lg font-bold text-[#1a1a2e] text-center mb-2">Hapus {showDeleteConfirm.label}?</h3>
              <p className="text-[#64748b] text-sm text-center mb-6">Tindakan ini tidak dapat dibatalkan.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowDeleteConfirm({show:false,id:null,label:''})} className="flex-1 py-2.5 bg-[#f1f5f9] text-[#475569] font-semibold rounded-xl hover:bg-[#e2e8f0] transition-all text-sm">Batal</button>
                <button onClick={() => { setShowDeleteConfirm({show:false,id:null,label:''}); showToast('Data berhasil dihapus.','success'); }} className="flex-1 py-2.5 bg-[#ef4444] text-white font-semibold rounded-xl hover:bg-red-600 transition-all text-sm">Hapus</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showChangePassword && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4" onClick={() => setShowChangePassword(false)}>
            <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.9,opacity:0}} className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-[#1a1a2e]">Ubah Password</h3>
                <button onClick={() => setShowChangePassword(false)} className="text-[#64748b] hover:text-[#1a1a2e]"><X className="w-5 h-5"/></button>
              </div>
              <form onSubmit={e => { e.preventDefault(); setShowChangePassword(false); showToast('Password berhasil diubah!','success'); }} className="space-y-4">
                {[{label:'Password Lama',name:'old'},{label:'Password Baru',name:'new'},{label:'Konfirmasi Password Baru',name:'confirm'}].map(f => (
                  <div key={f.name}>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">{f.label}</label>
                    <input type="password" name={f.name} required className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm"/>
                  </div>
                ))}
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowChangePassword(false)} className="flex-1 py-2.5 bg-[#f1f5f9] text-[#475569] font-semibold rounded-xl text-sm">Batal</button>
                  <button type="submit" className="flex-1 py-2.5 bg-[#2563EB] text-white font-semibold rounded-xl text-sm">Simpan</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
