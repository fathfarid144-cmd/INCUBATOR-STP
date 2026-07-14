import { motion, AnimatePresence } from 'motion/react';
import {
  Rocket, Users, TrendingUp, Target, Calendar, Zap, Globe, BookOpen, MessageSquare,
  Briefcase, GraduationCap, BarChart3, UserPlus, Shield, Box, Network,
  User, Settings, LogOut, FileText, Bell, Search, X, CheckCircle,
  Building2, Eye
} from 'lucide-react';
import logoSoloTechno from '@/assets/logos/logo_ibt.png';

type ToastState = { show: boolean; message: string; type: 'success' | 'error' | 'info' };
type DeleteConfirmState = { show: boolean; id: string | null; label: string };
type ProfileForm = { [key: string]: string | boolean };

interface AdminDashboardProps {
  adminTab: string;
  setAdminTab: (tab: string) => void;
  userData: any;
  setCurrentView: (v: any) => void;
  showLogoutConfirm: boolean;
  setShowLogoutConfirm: (v: boolean) => void;
  showDeleteConfirm: DeleteConfirmState;
  setShowDeleteConfirm: (v: DeleteConfirmState) => void;
  toast: ToastState;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  showChangePassword: boolean;
  setShowChangePassword: (v: boolean) => void;
  adminSearch: string;
  setAdminSearch: (v: string) => void;
  adminFilter: string;
  setAdminFilter: (v: string) => void;
  setIsLoggedIn: (v: boolean) => void;
  setUserRole: (v: any) => void;
  setUserData: (v: any) => void;
  setProfileForm: (v: ProfileForm) => void;
  registrations: any[];
  setRegistrations: (v: any) => void;
}

const EMPTY_PROFILE: ProfileForm = {
  fullName: '', email: '', whatsapp: '', userType: '', gender: '', birthDate: '',
  address: '', city: '', province: '', photoUploaded: false, businessName: '',
  foundedYear: '', sector: '', stage: '', teamSize: '', website: '', instagram: '',
  linkedinBusiness: '', businessDesc: '', logoUploaded: false, proposalUploaded: false,
  pitchDeckUploaded: false, nibUploaded: false, npwpUploaded: false,
};

const adminMenuGroups = [
  { label: 'Utama', items: [{ id: 'dashboard', label: 'Dashboard Admin', icon: <BarChart3 className="w-5 h-5" /> }] },
  { label: 'Manajemen Pengguna', items: [{ id: 'kelola-pengguna', label: 'Kelola Pengguna', icon: <Users className="w-5 h-5" /> }] },
  {
    label: 'Manajemen Program', items: [
      { id: 'kelola-program', label: 'Kelola Program Inkubasi', icon: <Rocket className="w-5 h-5" /> },
      { id: 'pendaftaran', label: 'Pendaftaran Program', icon: <FileText className="w-5 h-5" /> },
      { id: 'kelola-startup', label: 'Kelola Startup & UMKM', icon: <Briefcase className="w-5 h-5" /> },
      { id: 'kelola-mentor', label: 'Kelola Mentor', icon: <GraduationCap className="w-5 h-5" /> },
      { id: 'kelola-event', label: 'Kelola Event', icon: <Calendar className="w-5 h-5" /> },
    ]
  },
  {
    label: 'Manajemen Konten', items: [
      { id: 'kelola-produk', label: 'Kelola Produk Tenant', icon: <Box className="w-5 h-5" /> },
      { id: 'kelola-community', label: 'Kelola Community', icon: <Network className="w-5 h-5" /> },
      { id: 'kelola-insight', label: 'Kelola Insight', icon: <BookOpen className="w-5 h-5" /> },
      { id: 'kelola-testimoni', label: 'Kelola Testimoni', icon: <MessageSquare className="w-5 h-5" /> },
      { id: 'kelola-website', label: 'Kelola Website', icon: <Globe className="w-5 h-5" /> },
    ]
  },
  {
    label: 'Sistem', items: [
      { id: 'laporan', label: 'Laporan', icon: <TrendingUp className="w-5 h-5" /> },
      { id: 'pengaturan-sistem', label: 'Pengaturan Sistem', icon: <Settings className="w-5 h-5" /> },
    ]
  },
];

const allAdminItems = adminMenuGroups.flatMap(g => g.items);

export default function AdminDashboard({
  adminTab, setAdminTab, userData, setCurrentView,
  showLogoutConfirm, setShowLogoutConfirm,
  showDeleteConfirm, setShowDeleteConfirm,
  toast, showToast,
  showChangePassword, setShowChangePassword,
  adminSearch, setAdminSearch,
  adminFilter, setAdminFilter,
  setIsLoggedIn, setUserRole, setUserData, setProfileForm,
  registrations, setRegistrations,
}: AdminDashboardProps) {
  const currentAdminItem = allAdminItems.find(i => i.id === adminTab);

  const handleLogout = () => {
    setShowLogoutConfirm(false);
    setIsLoggedIn(false);
    setUserRole(null);
    setUserData(null);
    setCurrentView('main');
    setProfileForm(EMPTY_PROFILE);
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-[#e2e8f0] fixed top-0 left-0 h-screen z-40 shadow-sm">
        <div className="p-5 border-b border-[#e2e8f0]">
          <img src={logoSoloTechno} alt="Solo Techno Incubator" className="h-9 w-auto mb-4" />
          <div className="flex items-center gap-3 bg-gradient-to-r from-[#2563EB] to-[#4776E6] rounded-xl p-3">
            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 border border-white/30">
              {(userData?.name || 'A').split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-bold truncate">{userData?.name || 'Administrator'}</p>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#F97316]/30 text-white rounded text-[10px] font-bold mt-0.5">
                <Shield className="w-2.5 h-2.5" /> Administrator
              </span>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto space-y-4">
          {adminMenuGroups.map((group) => (
            <div key={group.label}>
              <p className="text-[#94a3b8] text-[10px] font-bold uppercase tracking-widest mb-1.5 px-3">{group.label}</p>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <button key={item.id} onClick={() => setAdminTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${adminTab === item.id ? 'bg-[#2563EB] text-white shadow-md shadow-blue-200' : 'text-[#64748b] hover:bg-[#f0f9ff] hover:text-[#2563EB]'}`}
                  >
                    {item.icon} {item.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-[#e2e8f0] space-y-1">
          <button onClick={() => { setCurrentView('main'); window.scrollTo(0, 0); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#64748b] hover:bg-[#f8fafc] hover:text-[#2563EB] transition-all"
          >
            <Globe className="w-5 h-5" /> Kunjungi Website
          </button>
          <button onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#ef4444] hover:bg-[#fee2e2] transition-all"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-[#e2e8f0] px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <img src={logoSoloTechno} alt="Solo Techno Incubator" className="h-7 w-auto" />
          <span className="text-[#2563EB] text-xs font-bold px-2 py-0.5 bg-[#e0f2fe] rounded-full">Admin</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => { setCurrentView('main'); window.scrollTo(0, 0); }} className="text-xs text-[#2563EB] font-medium px-3 py-1.5 border border-[#2563EB]/30 rounded-lg">Website</button>
          <button onClick={() => setShowLogoutConfirm(true)} className="text-xs text-[#ef4444] font-medium px-3 py-1.5 border border-red-200 rounded-lg">Logout</button>
        </div>
      </div>

      {/* Mobile Nav Tabs */}
      <div className="lg:hidden fixed top-[52px] left-0 right-0 z-40 flex overflow-x-auto gap-1.5 px-3 py-2 bg-white border-b border-[#e2e8f0]">
        {allAdminItems.map((item) => (
          <button key={item.id} onClick={() => setAdminTab(item.id)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${adminTab === item.id ? 'bg-[#2563EB] text-white' : 'bg-[#f0f9ff] text-[#2563EB]'}`}
          >{item.label}</button>
        ))}
      </div>

      <main className="flex-1 lg:ml-72 pt-0 lg:pt-0 min-h-screen">

        {/* Dashboard Overview */}
        {adminTab === 'dashboard' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl lg:text-3xl font-bold text-[#1a1a2e]">Dashboard Admin</h1>
                <span className="px-2.5 py-1 bg-[#F97316]/10 text-[#F97316] text-xs font-bold rounded-full border border-[#F97316]/20 flex items-center gap-1">
                  <Shield className="w-3 h-3" /> Administrator
                </span>
              </div>
              <p className="text-[#64748b] text-sm">Selamat datang, {userData?.name}. Kelola seluruh aspek platform dari sini.</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Total Pengguna', value: '247', sub: '+12 bulan ini', icon: <Users className="w-6 h-6" />, color: 'from-[#2563EB] to-[#4776E6]' },
                { label: 'Program Aktif', value: '5', sub: '2 segera dibuka', icon: <Rocket className="w-6 h-6" />, color: 'from-[#F97316] to-[#ea580c]' },
                { label: 'Startup & UMKM', value: '89', sub: '23 dalam inkubasi', icon: <Briefcase className="w-6 h-6" />, color: 'from-[#10b981] to-[#059669]' },
                { label: 'Pengajuan Masuk', value: '34', sub: '8 perlu review', icon: <FileText className="w-6 h-6" />, color: 'from-[#7c3aed] to-[#6d28d9]' },
              ].map((s, i) => (
                <div key={i} className="bg-white border border-[#e2e8f0] rounded-2xl p-5 shadow-sm">
                  <div className={`w-11 h-11 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center text-white mb-3`}>{s.icon}</div>
                  <div className="text-2xl font-bold text-[#1a1a2e]">{s.value}</div>
                  <div className="text-sm text-[#475569] mb-0.5">{s.label}</div>
                  <div className="text-xs text-[#94a3b8]">{s.sub}</div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6 mb-5 shadow-sm">
              <h3 className="text-[#1a1a2e] font-bold mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#F97316]" /> Aksi Cepat
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { label: 'Tambah Program', tab: 'kelola-program', icon: <Rocket className="w-5 h-5" />, color: 'text-[#2563EB] bg-[#e0f2fe]' },
                  { label: 'Kelola User', tab: 'kelola-pengguna', icon: <Users className="w-5 h-5" />, color: 'text-[#F97316] bg-[#fff7ed]' },
                  { label: 'Review Pengajuan', tab: 'kelola-startup', icon: <CheckCircle className="w-5 h-5" />, color: 'text-[#10b981] bg-[#dcfce7]' },
                  { label: 'Tambah Event', tab: 'kelola-event', icon: <Calendar className="w-5 h-5" />, color: 'text-[#7c3aed] bg-[#f3e8ff]' },
                  { label: 'Insight Baru', tab: 'kelola-insight', icon: <BookOpen className="w-5 h-5" />, color: 'text-[#0891b2] bg-[#e0f2fe]' },
                  { label: 'Lihat Laporan', tab: 'laporan', icon: <TrendingUp className="w-5 h-5" />, color: 'text-[#64748b] bg-[#f1f5f9]' },
                ].map((a, i) => (
                  <button key={i} onClick={() => setAdminTab(a.tab)}
                    className="flex flex-col items-center gap-2 p-4 bg-[#f8fafc] hover:bg-[#f0f9ff] border border-[#e2e8f0] hover:border-[#2563EB]/30 rounded-xl transition-all text-center group"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${a.color}`}>{a.icon}</div>
                    <span className="text-xs font-medium text-[#475569] group-hover:text-[#2563EB] transition-colors leading-tight">{a.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6 shadow-sm">
              <h3 className="text-[#1a1a2e] font-bold mb-4">Aktivitas Terkini</h3>
              <div className="space-y-1">
                {[
                  { text: 'Pengguna baru mendaftar: Rizky Pratama', time: '5 menit lalu', dot: 'bg-[#2563EB]' },
                  { text: 'Pengajuan Inkubasi Bisnis dari TechFlow ID', time: '23 menit lalu', dot: 'bg-[#F97316]' },
                  { text: 'Program NYE batch baru dibuka', time: '1 jam lalu', dot: 'bg-[#10b981]' },
                  { text: 'Insight baru dipublikasikan: "Cara Mengintegrasikan AI"', time: '3 jam lalu', dot: 'bg-[#7c3aed]' },
                ].map((a, i) => (
                  <div key={i} className="flex items-center gap-3 py-3 border-b border-[#f1f5f9] last:border-0">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${a.dot}`}></div>
                    <span className="text-sm text-[#475569] flex-1">{a.text}</span>
                    <span className="text-xs text-[#94a3b8] flex-shrink-0">{a.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Kelola Pengguna */}
        {adminTab === 'kelola-pengguna' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div><h1 className="text-2xl font-bold text-[#1a1a2e]">Kelola Pengguna</h1><p className="text-[#64748b] text-sm mt-0.5">Manajemen seluruh akun pengguna terdaftar.</p></div>
              <button onClick={() => showToast('Form tambah pengguna akan segera hadir.', 'info')} className="px-4 py-2.5 bg-[#2563EB] text-white font-semibold rounded-xl text-sm flex items-center gap-2 hover:bg-[#1d4ed8] transition-all flex-shrink-0">
                <UserPlus className="w-4 h-4" /> Tambah Pengguna
              </button>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm mb-5">
              <div className="p-4 border-b border-[#e2e8f0] flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                  <input value={adminSearch} onChange={e => setAdminSearch(e.target.value)} placeholder="Cari nama atau email..." className="w-full pl-9 pr-4 py-2 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB]" />
                </div>
                <select value={adminFilter} onChange={e => setAdminFilter(e.target.value)} className="px-3 py-2 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB]">
                  <option>Semua</option><option>Startup</option><option>UMKM</option><option>Mahasiswa</option><option>Umum</option>
                </select>
                <button onClick={() => { setAdminSearch(''); setAdminFilter('Semua'); showToast('Filter direset.', 'info'); }} className="px-3 py-2 bg-[#f1f5f9] text-[#64748b] rounded-xl text-sm font-medium hover:bg-[#e2e8f0] transition-all">Reset</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                    {['Pengguna','Jenis','Status','Bergabung','Aksi'].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-bold text-[#64748b] uppercase tracking-wider">{h}</th>)}
                  </tr></thead>
                  <tbody className="divide-y divide-[#f1f5f9]">
                    {[
                      { id:'1', name:'Rizky Pratama', email:'rizky@gmail.com', type:'Startup', status:'Aktif', join:'2 Jul 2026' },
                      { id:'2', name:'Siti Rahayu', email:'siti@yahoo.com', type:'UMKM', status:'Aktif', join:'28 Jun 2026' },
                      { id:'3', name:'Budi Santoso', email:'budi@outlook.com', type:'Mahasiswa', status:'Aktif', join:'25 Jun 2026' },
                      { id:'4', name:'Dewi Lestari', email:'dewi@gmail.com', type:'UMKM', status:'Nonaktif', join:'20 Jun 2026' },
                      { id:'5', name:'Ahmad Fauzi', email:'fauzi@gmail.com', type:'Startup', status:'Aktif', join:'15 Jun 2026' },
                    ].filter(u => (adminFilter === 'Semua' || u.type === adminFilter) && (adminSearch === '' || u.name.toLowerCase().includes(adminSearch.toLowerCase()) || u.email.toLowerCase().includes(adminSearch.toLowerCase())))
                    .map(u => (
                      <tr key={u.id} className="hover:bg-[#f8fafc] transition-colors">
                        <td className="px-4 py-3"><div className="font-semibold text-[#1a1a2e]">{u.name}</div><div className="text-xs text-[#64748b]">{u.email}</div></td>
                        <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${u.type==='Startup'?'bg-blue-100 text-blue-700':u.type==='UMKM'?'bg-orange-100 text-orange-700':'bg-gray-100 text-gray-600'}`}>{u.type}</span></td>
                        <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${u.status==='Aktif'?'bg-green-100 text-green-700':'bg-red-100 text-red-600'}`}>{u.status}</span></td>
                        <td className="px-4 py-3 text-[#64748b] text-xs">{u.join}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <button onClick={() => showToast(`Detail pengguna ${u.name} akan segera hadir.`, 'info')} className="p-1.5 text-[#2563EB] hover:bg-[#e0f2fe] rounded-lg transition-all" title="Lihat Detail"><Eye className="w-4 h-4" /></button>
                            <button onClick={() => showToast(`Edit pengguna ${u.name} akan segera hadir.`, 'info')} className="p-1.5 text-[#64748b] hover:bg-[#f1f5f9] rounded-lg transition-all" title="Edit"><Settings className="w-4 h-4" /></button>
                            <button onClick={() => setShowDeleteConfirm({ show: true, id: u.id, label: `pengguna "${u.name}"` })} className="p-1.5 text-[#ef4444] hover:bg-red-50 rounded-lg transition-all" title="Hapus"><X className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-4 py-3 border-t border-[#e2e8f0] flex items-center justify-between text-xs text-[#64748b]">
                <span>Menampilkan 5 dari 247 pengguna</span>
                <div className="flex items-center gap-1">
                  <button onClick={() => showToast('Halaman sebelumnya.', 'info')} className="px-3 py-1.5 border border-[#e2e8f0] rounded-lg hover:bg-[#f1f5f9] transition-all">← Prev</button>
                  <span className="px-3 py-1.5 bg-[#2563EB] text-white rounded-lg font-semibold">1</span>
                  <button onClick={() => showToast('Halaman 2.', 'info')} className="px-3 py-1.5 border border-[#e2e8f0] rounded-lg hover:bg-[#f1f5f9] transition-all">2</button>
                  <button onClick={() => showToast('Halaman berikutnya.', 'info')} className="px-3 py-1.5 border border-[#e2e8f0] rounded-lg hover:bg-[#f1f5f9] transition-all">Next →</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Kelola Program */}
        {adminTab === 'kelola-program' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div><h1 className="text-2xl font-bold text-[#1a1a2e]">Kelola Program Inkubasi</h1><p className="text-[#64748b] text-sm mt-0.5">Tambah, edit, dan kelola status program.</p></div>
              <button onClick={() => showToast('Form tambah program akan segera hadir.', 'info')} className="px-4 py-2.5 bg-[#2563EB] text-white font-semibold rounded-xl text-sm flex items-center gap-2 hover:bg-[#1d4ed8] transition-all flex-shrink-0">
                <Rocket className="w-4 h-4" /> Tambah Program
              </button>
            </div>
            <div className="space-y-4">
              {[
                { id:'1', title:'Inkubasi Bisnis', quota:20, registered:5, status:'Aktif', period:'1 Sep – 30 Nov 2026', badge:'bg-green-100 text-green-700' },
                { id:'2', title:'Next Young Entrepreneur', quota:50, registered:42, status:'Hampir Penuh', period:'1 – 31 Agustus 2026', badge:'bg-orange-100 text-orange-700' },
                { id:'3', title:'Hilirisasi Inovasi', quota:30, registered:18, status:'Aktif', period:'15 Agt – 15 Sep 2026', badge:'bg-green-100 text-green-700' },
                { id:'4', title:'Pelatihan Wirausaha Berkembang', quota:100, registered:96, status:'Penuh', period:'10 – 30 Jul 2026', badge:'bg-red-100 text-red-700' },
                { id:'5', title:'Business Acceleration', quota:10, registered:2, status:'Aktif', period:'15 Sep – 30 Sep 2026', badge:'bg-green-100 text-green-700' },
              ].map(p => (
                <div key={p.id} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-[#1a1a2e]">{p.title}</h3>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.badge}`}>{p.status}</span>
                      </div>
                      <p className="text-xs text-[#64748b]">{p.period}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-xs text-[#64748b]">Kuota: <strong className="text-[#1a1a2e]">{p.registered}/{p.quota}</strong></span>
                        <div className="flex-1 max-w-32 h-1.5 bg-[#e2e8f0] rounded-full overflow-hidden">
                          <div className="h-full bg-[#2563EB] rounded-full" style={{width:`${(p.registered/p.quota)*100}%`}} />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button onClick={() => showToast(`Detail program ${p.title}.`, 'info')} className="px-3 py-1.5 text-xs font-semibold text-[#2563EB] bg-[#e0f2fe] rounded-lg hover:bg-blue-200 transition-all">Detail</button>
                      <button onClick={() => showToast(`Edit program ${p.title} akan segera hadir.`, 'info')} className="px-3 py-1.5 text-xs font-semibold text-[#64748b] bg-[#f1f5f9] rounded-lg hover:bg-[#e2e8f0] transition-all">Edit</button>
                      <button onClick={() => showToast(`Status program ${p.title} diperbarui.`, 'success')} className="px-3 py-1.5 text-xs font-semibold text-[#F97316] bg-orange-50 rounded-lg hover:bg-orange-100 transition-all">{p.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan'}</button>
                      <button onClick={() => setShowDeleteConfirm({show:true, id:p.id, label:`program "${p.title}"`})} className="p-1.5 text-[#ef4444] hover:bg-red-50 rounded-lg transition-all"><X className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {adminTab === 'pendaftaran' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div><h1 className="text-2xl font-bold text-[#1a1a2e]">Verifikasi Pendaftaran</h1><p className="text-[#64748b] text-sm mt-0.5">Kelola dan verifikasi pendaftar program inkubasi.</p></div>
              <div className="flex gap-2">
                <select className="px-4 py-2 bg-white border border-[#e2e8f0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB]">
                  <option>Semua Status</option><option>Menunggu Verifikasi</option><option>Lolos Administrasi</option><option>Ditolak</option>
                </select>
              </div>
            </div>
            
            {registrations.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-10 text-center">
                <p className="text-[#64748b]">Belum ada data pendaftaran.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {registrations.map(reg => (
                  <div key={reg.id} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-[#1a1a2e]">{reg.applicantName || 'Nama Pengguna'}</h3>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${reg.status === 'Menunggu Verifikasi' ? 'bg-yellow-100 text-yellow-700' : reg.status === 'Diterima' ? 'bg-green-100 text-green-700' : reg.status === 'Ditolak' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                            {reg.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#2563EB] font-medium">{reg.programTitle}</p>
                        <p className="text-xs text-[#64748b] mt-1">ID: {reg.id} · Tgl Daftar: {reg.date}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                        <select 
                          value={reg.status} 
                          onChange={(e) => {
                            const newRegs = registrations.map(r => r.id === reg.id ? {...r, status: e.target.value} : r);
                            setRegistrations(newRegs);
                            showToast(`Status pendaftaran ${reg.id} diperbarui.`, 'success');
                          }}
                          className="px-3 py-1.5 text-xs font-semibold bg-[#f8fafc] border border-[#e2e8f0] rounded-lg text-[#1a1a2e] focus:outline-none"
                        >
                          <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
                          <option value="Sedang Direview">Sedang Direview</option>
                          <option value="Lolos Administrasi">Lolos Administrasi</option>
                          <option value="Dijadwalkan Interview">Dijadwalkan Interview</option>
                          <option value="Diterima">Diterima</option>
                          <option value="Ditolak">Ditolak</option>
                        </select>
                        <button onClick={() => showToast('Menampilkan detail data pendaftaran & dokumen.', 'info')} className="px-3 py-1.5 text-xs font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1d4ed8] transition-all">Detail</button>
                        <button onClick={() => showToast('Kirim catatan ke pendaftar', 'info')} className="px-3 py-1.5 text-xs font-semibold text-[#64748b] bg-[#f1f5f9] rounded-lg hover:bg-[#e2e8f0] transition-all">Beri Catatan</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Laporan */}
        {adminTab === 'laporan' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div><h1 className="text-2xl font-bold text-[#1a1a2e]">Laporan</h1><p className="text-[#64748b] text-sm mt-0.5">Statistik dan ringkasan data platform.</p></div>
              <div className="flex gap-2">
                <button onClick={() => showToast('Laporan PDF sedang diunduh...', 'success')} className="px-4 py-2.5 bg-[#ef4444] text-white font-semibold rounded-xl text-sm flex items-center gap-2 hover:bg-red-600 transition-all">
                  <FileText className="w-4 h-4" /> Unduh PDF
                </button>
                <button onClick={() => showToast('Laporan Excel sedang diunduh...', 'success')} className="px-4 py-2.5 bg-[#10b981] text-white font-semibold rounded-xl text-sm flex items-center gap-2 hover:bg-emerald-600 transition-all">
                  <BarChart3 className="w-4 h-4" /> Unduh Excel
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {[
                { label:'Total Pengguna', value:'247', icon:<Users className="w-6 h-6"/>, color:'from-[#2563EB] to-[#4776E6]' },
                { label:'Total Startup', value:'89', icon:<Rocket className="w-6 h-6"/>, color:'from-[#F97316] to-[#ea580c]' },
                { label:'Total UMKM', value:'64', icon:<Briefcase className="w-6 h-6"/>, color:'from-[#10b981] to-[#059669]' },
                { label:'Program Aktif', value:'5', icon:<Target className="w-6 h-6"/>, color:'from-[#7c3aed] to-[#6d28d9]' },
                { label:'Total Event', value:'12', icon:<Calendar className="w-6 h-6"/>, color:'from-[#0891b2] to-[#0e7490]' },
                { label:'Pengajuan Masuk', value:'34', icon:<FileText className="w-6 h-6"/>, color:'from-[#d97706] to-[#b45309]' },
              ].map((s,i) => (
                <div key={i} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm">
                  <div className={`w-11 h-11 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center text-white mb-3`}>{s.icon}</div>
                  <div className="text-2xl font-bold text-[#1a1a2e]">{s.value}</div>
                  <div className="text-sm text-[#475569]">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm">
              <h3 className="font-bold text-[#1a1a2e] mb-4">Pendaftaran Per Bulan (2026)</h3>
              <div className="space-y-3">
                {[
                  { month:'Januari', count:18 }, { month:'Februari', count:22 },
                  { month:'Maret', count:31 }, { month:'April', count:29 },
                  { month:'Mei', count:38 }, { month:'Juni', count:45 }, { month:'Juli', count:34 },
                ].map((m,i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm text-[#64748b] w-20 flex-shrink-0">{m.month}</span>
                    <div className="flex-1 h-3 bg-[#e2e8f0] rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#2563EB] to-[#4776E6] rounded-full" style={{width:`${(m.count/50)*100}%`}} />
                    </div>
                    <span className="text-sm font-bold text-[#1a1a2e] w-8 text-right">{m.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Pengaturan Sistem */}
        {adminTab === 'pengaturan-sistem' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8 max-w-2xl">
            <h1 className="text-2xl font-bold text-[#1a1a2e] mb-1">Pengaturan Sistem</h1>
            <p className="text-[#64748b] text-sm mb-6">Konfigurasi identitas dan sistem platform.</p>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm mb-4">
              <h3 className="font-bold text-[#1a1a2e] mb-4 flex items-center gap-2"><Building2 className="w-4 h-4 text-[#2563EB]" /> Identitas Platform</h3>
              <div className="space-y-4">
                {[
                  { label:'Nama Platform', value:'Solo Techno Incubator' },
                  { label:'Tagline', value:'Mengembangkan Startup dan UMKM yang Inovatif' },
                  { label:'Email Kontak', value:'info.solotechnopark@gmail.com' },
                  { label:'Nomor WhatsApp', value:'0857-4151-5573' },
                ].map((f,i) => (
                  <div key={i}>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">{f.label}</label>
                    <input defaultValue={f.value} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm" />
                  </div>
                ))}
                <button onClick={() => showToast('Identitas platform berhasil disimpan!', 'success')} className="w-full py-3 bg-[#2563EB] text-white font-bold rounded-xl text-sm hover:bg-[#1d4ed8] transition-all">Simpan Perubahan</button>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm mb-4">
              <h3 className="font-bold text-[#1a1a2e] mb-4 flex items-center gap-2"><Shield className="w-4 h-4 text-[#F97316]" /> Akun Administrator</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2.5 border-b border-[#f1f5f9]">
                  <div><p className="text-sm font-medium text-[#1a1a2e]">Email Admin</p><p className="text-xs text-[#64748b]">adminibt@gmail.com</p></div>
                  <button onClick={() => showToast('Edit email admin akan segera hadir.', 'info')} className="text-sm font-semibold text-[#2563EB] hover:underline">Edit</button>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <div><p className="text-sm font-medium text-[#1a1a2e]">Password Admin</p><p className="text-xs text-[#64748b]">Terakhir diubah: hari ini</p></div>
                  <button onClick={() => setShowChangePassword(true)} className="text-sm font-semibold text-[#2563EB] hover:underline">Ubah</button>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm">
              <h3 className="font-bold text-[#1a1a2e] mb-4 flex items-center gap-2"><Globe className="w-4 h-4 text-[#64748b]" /> Preferensi Sistem</h3>
              <div className="space-y-3">
                {[
                  { label:'Bahasa Default', options:['Bahasa Indonesia','English'] },
                  { label:'Zona Waktu', options:['WIB (UTC+7)','WITA (UTC+8)','WIT (UTC+9)'] },
                ].map((f,i) => (
                  <div key={i} className="flex items-center justify-between">
                    <p className="text-sm font-medium text-[#1a1a2e]">{f.label}</p>
                    <select onChange={() => showToast('Preferensi sistem diperbarui.', 'success')} className="text-sm border border-[#e2e8f0] rounded-lg px-3 py-1.5 bg-[#f8fafc] focus:outline-none focus:border-[#2563EB]">
                      {f.options.map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Content Management Tabs */}
        {['kelola-startup','kelola-mentor','kelola-event','kelola-produk','kelola-community','kelola-insight','kelola-testimoni','kelola-website'].includes(adminTab) && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-[#1a1a2e]">{currentAdminItem?.label || adminTab}</h1>
                <p className="text-[#64748b] text-sm mt-0.5">Kelola konten dan data untuk bagian ini.</p>
              </div>
              <button onClick={() => showToast(`Form tambah ${currentAdminItem?.label} akan segera hadir.`, 'info')} className="px-4 py-2.5 bg-[#2563EB] text-white font-semibold rounded-xl text-sm flex items-center gap-2 hover:bg-[#1d4ed8] transition-all flex-shrink-0">
                <Zap className="w-4 h-4" /> Tambah Baru
              </button>
            </div>
            <div className="space-y-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#e0f2fe] rounded-xl flex items-center justify-center text-[#2563EB]">
                      {currentAdminItem?.icon || <Settings className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="font-semibold text-[#1a1a2e] text-sm">Item {i} – {currentAdminItem?.label}</p>
                      <p className="text-xs text-[#64748b] mt-0.5">Dibuat: {2 + i} Juli 2026</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => showToast(`Edit item ${i} akan segera hadir.`, 'info')} className="px-3 py-1.5 text-xs font-semibold text-[#64748b] bg-[#f1f5f9] rounded-lg hover:bg-[#e2e8f0] transition-all">Edit</button>
                    <button onClick={() => showToast(`Item ${i} dipublikasikan.`, 'success')} className="px-3 py-1.5 text-xs font-semibold text-[#10b981] bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-all">Publish</button>
                    <button onClick={() => setShowDeleteConfirm({show:true, id:String(i), label:`item "${currentAdminItem?.label} ${i}"`})} className="p-1.5 text-[#ef4444] hover:bg-red-50 rounded-lg transition-all"><X className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modals */}
        <AnimatePresence>
          {toast.show && (
            <motion.div initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:40 }}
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
      </main>
    </div>
  );
}
