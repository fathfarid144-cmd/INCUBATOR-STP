import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Rocket, Users, TrendingUp, Target, Calendar, Zap, Globe, BookOpen, MessageSquare,
  Briefcase, GraduationCap, BarChart3, UserPlus, Shield, Box, Network,
  User, Settings, LogOut, FileText, Bell, Search, X, CheckCircle,
  Building2, Eye, Plus, Upload, Loader2
} from 'lucide-react';
import logoSoloTechno from '@/assets/logos/logo_ibt.png';
import {
  fetchUsers, fetchStats, deleteUser, deleteResource, createResource, updateResource,
  fetchResource, updatePassword, registerUser, getAuthHeaders,
} from './api';

type ToastState = { show: boolean; message: string; type: 'success' | 'error' | 'info' };
type DeleteConfirmState = { show: boolean; id: string | null; label: string; endpoint?: string; callback?: () => void };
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

// ── Content tab → API endpoint mapping ─────────────────────────────────────

const CONTENT_TAB_CONFIG: Record<string, { endpoint: string; fileField: string; nameField: string; fields: { name: string; label: string; type?: string; required?: boolean; selectKey?: string }[] }> = {
  'kelola-startup': {
    endpoint: 'tenants',
    fileField: 'logo',
    nameField: 'name',
    fields: [
      { name: 'name', label: 'Nama Tenant', required: true },
      { name: 'founder', label: 'Founder', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'phone', label: 'Telepon', required: true },
      { name: 'address', label: 'Alamat', required: true },
      { name: 'description', label: 'Deskripsi', type: 'textarea', required: true },
      { name: 'categoryId', label: 'Kategori Tenant', required: true, type: 'select', selectKey: 'tenantCategories' },
    ],
  },
  'kelola-mentor': {
    endpoint: 'mentors',
    fileField: 'photo',
    nameField: 'name',
    fields: [
      { name: 'name', label: 'Nama Mentor', required: true },
      { name: 'position', label: 'Posisi/Jabatan', required: true },
    ],
  },
  'kelola-event': {
    endpoint: 'events',
    fileField: 'image',
    nameField: 'name',
    fields: [
      { name: 'name', label: 'Nama Event', required: true },
      { name: 'category', label: 'Kategori', required: true },
      { name: 'date', label: 'Tanggal', type: 'datetime-local', required: true },
      { name: 'location', label: 'Lokasi', required: true },
      { name: 'participant', label: 'Peserta', required: true },
      { name: 'description', label: 'Deskripsi', type: 'textarea', required: true },
      { name: 'article', label: 'Artikel', type: 'textarea', required: true },
    ],
  },
  'kelola-produk': {
    endpoint: 'products',
    fileField: 'image',
    nameField: 'name',
    fields: [
      { name: 'name', label: 'Nama Produk', required: true },
      { name: 'description', label: 'Deskripsi', type: 'textarea', required: true },
      { name: 'categoryId', label: 'Kategori Produk', required: true, type: 'select', selectKey: 'productCategories' },
      { name: 'tenantId', label: 'Tenant', required: true, type: 'select', selectKey: 'tenants' },
    ],
  },
  'kelola-community': {
    endpoint: 'community',
    fileField: 'image',
    nameField: 'title',
    fields: [
      { name: 'title', label: 'Judul', required: true },
      { name: 'description', label: 'Deskripsi', type: 'textarea', required: true },
      { name: 'linkUrl', label: 'Link URL', required: true },
    ],
  },
  'kelola-insight': {
    endpoint: 'articles',
    fileField: 'image',
    nameField: 'title',
    fields: [
      { name: 'title', label: 'Judul Artikel', required: true },
      { name: 'category', label: 'Kategori', required: true },
      { name: 'content', label: 'Konten', type: 'textarea', required: true },
      { name: 'author', label: 'Penulis', required: true },
      { name: 'date', label: 'Tanggal', type: 'datetime-local', required: true },
    ],
  },
};

// ── Helper: format date ────────────────────────────────────────────────────

function formatDate(d: string) {
  try {
    return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch { return d; }
}

function timeAgo(d: string) {
  const diff = Date.now() - new Date(d).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Baru saja';
  if (mins < 60) return `${mins} menit lalu`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} jam lalu`;
  const days = Math.floor(hrs / 24);
  return `${days} hari lalu`;
}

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

  // ── State ──────────────────────────────────────────────────────────────

  // Dashboard stats
  const [stats, setStats] = useState<any>(null);
  const [statsLoading, setStatsLoading] = useState(false);

  // Users
  const [users, setUsersState] = useState<any[]>([]);
  const [usersTotal, setUsersTotal] = useState(0);
  const [usersPage, setUsersPage] = useState(1);
  const [usersLoading, setUsersLoading] = useState(false);

  // Programs
  const [programs, setPrograms] = useState<any[]>([]);
  const [programsLoading, setProgramsLoading] = useState(false);

  // Content management data
  const [contentData, setContentData] = useState<any[]>([]);
  const [contentLoading, setContentLoading] = useState(false);

  // Create/Edit modal
  const [showFormModal, setShowFormModal] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [formData, setFormDataState] = useState<Record<string, string>>({});
  const [formFile, setFormFile] = useState<File | null>(null);
  const [formEditId, setFormEditId] = useState<number | null>(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formContext, setFormContext] = useState<string>('');

  // Add user modal
  const [showAddUser, setShowAddUser] = useState(false);
  const [addUserForm, setAddUserForm] = useState({ nama: '', email: '', password: '' });
  const [addUserLoading, setAddUserLoading] = useState(false);

  // Dropdown options for relational fields
  const [tenantCategories, setTenantCategoriesData] = useState<any[]>([]);
  const [productCategories, setProductCategoriesData] = useState<any[]>([]);
  const [allTenants, setAllTenants] = useState<any[]>([]);

  // Deleting
  const [deleting, setDeleting] = useState(false);

  // Change password form
  const [pwForm, setPwForm] = useState({ old: '', new: '', confirm: '' });
  const [pwLoading, setPwLoading] = useState(false);

  // ── Data Fetching ──────────────────────────────────────────────────────

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const data = await fetchStats();
      setStats(data);
    } catch (err: any) {
      console.error('Stats error:', err);
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const loadUsers = useCallback(async (page = 1) => {
    setUsersLoading(true);
    try {
      const result = await fetchUsers({ search: adminSearch, type: adminFilter, page, limit: 10 });
      setUsersState(result.data);
      setUsersTotal(result.total);
      setUsersPage(result.page);
    } catch (err: any) {
      console.error('Users error:', err);
    } finally {
      setUsersLoading(false);
    }
  }, [adminSearch, adminFilter]);

  const loadPrograms = useCallback(async () => {
    setProgramsLoading(true);
    try {
      const result = await fetchResource('programs');
      setPrograms(result.data);
    } catch (err: any) {
      console.error('Programs error:', err);
    } finally {
      setProgramsLoading(false);
    }
  }, []);

  const loadContentData = useCallback(async (tabId: string) => {
    const config = CONTENT_TAB_CONFIG[tabId];
    if (!config) return;
    setContentLoading(true);
    try {
      const result = await fetchResource(config.endpoint);
      setContentData(result.data);
    } catch (err: any) {
      console.error('Content error:', err);
    } finally {
      setContentLoading(false);
    }
  }, []);

  // ── Effects ────────────────────────────────────────────────────────────

  useEffect(() => {
    if (adminTab === 'dashboard') loadStats();
  }, [adminTab, loadStats]);

  useEffect(() => {
    if (adminTab === 'kelola-pengguna') loadUsers(1);
  }, [adminTab, loadUsers]);

  useEffect(() => {
    if (adminTab === 'kelola-program') loadPrograms();
  }, [adminTab, loadPrograms]);

  useEffect(() => {
    if (CONTENT_TAB_CONFIG[adminTab]) loadContentData(adminTab);
  }, [adminTab, loadContentData]);

  // Fetch dropdown data for relational selects (tenant categories, product categories, tenants)
  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        const [tc, pc, t] = await Promise.all([
          fetch('/api/tenant-categories', { headers: getAuthHeaders() }).then(r => r.json()),
          fetch('/api/product-categories', { headers: getAuthHeaders() }).then(r => r.json()),
          fetchResource('tenants'),
        ]);
        setTenantCategoriesData(Array.isArray(tc) ? tc : (tc.data ?? []));
        setProductCategoriesData(Array.isArray(pc) ? pc : (pc.data ?? []));
        setAllTenants(t.data ?? []);
      } catch (err) {
        console.error('Dropdown fetch error:', err);
      }
    };
    fetchDropdowns();
  }, []);

  // ── Handlers ───────────────────────────────────────────────────────────

  const handleLogout = () => {
    setShowLogoutConfirm(false);
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUserRole(null);
    setUserData(null);
    setCurrentView('main');
    setProfileForm(EMPTY_PROFILE);
  };

  const handleDeleteConfirm = async () => {
    if (!showDeleteConfirm.id) return;
    setDeleting(true);
    try {
      if (showDeleteConfirm.endpoint === 'users') {
        await deleteUser(showDeleteConfirm.id);
      } else if (showDeleteConfirm.endpoint) {
        await deleteResource(showDeleteConfirm.endpoint, showDeleteConfirm.id);
      }
      showToast('Data berhasil dihapus.', 'success');
      showDeleteConfirm.callback?.();
    } catch (err: any) {
      showToast(err.message || 'Gagal menghapus data.', 'error');
    } finally {
      setDeleting(false);
      setShowDeleteConfirm({ show: false, id: null, label: '' });
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.new !== pwForm.confirm) {
      showToast('Password baru tidak cocok.', 'error');
      return;
    }
    setPwLoading(true);
    try {
      await updatePassword(pwForm.old, pwForm.new);
      setShowChangePassword(false);
      setPwForm({ old: '', new: '', confirm: '' });
      showToast('Password berhasil diubah!', 'success');
    } catch (err: any) {
      showToast(err.message || 'Gagal mengubah password.', 'error');
    } finally {
      setPwLoading(false);
    }
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddUserLoading(true);
    try {
      await registerUser(addUserForm.nama, addUserForm.email, addUserForm.password);
      setShowAddUser(false);
      setAddUserForm({ nama: '', email: '', password: '' });
      showToast('Pengguna berhasil ditambahkan!', 'success');
      loadUsers(1);
    } catch (err: any) {
      showToast(err.message || 'Gagal menambah pengguna.', 'error');
    } finally {
      setAddUserLoading(false);
    }
  };

  // ── Content CRUD handlers ──────────────────────────────────────────────

  const openCreateModal = (tabId: string) => {
    const config = CONTENT_TAB_CONFIG[tabId];
    if (!config) return;
    setFormContext(tabId);
    setFormMode('create');
    setFormDataState({});
    setFormFile(null);
    setFormEditId(null);
    setShowFormModal(true);
  };

  const openEditModal = (tabId: string, item: any) => {
    const config = CONTENT_TAB_CONFIG[tabId];
    if (!config) return;
    setFormContext(tabId);
    setFormMode('edit');
    const data: Record<string, string> = {};
    config.fields.forEach(f => {
      let val = item[f.name];
      if (f.type === 'datetime-local' && val) {
        val = new Date(val).toISOString().slice(0, 16);
      }
      data[f.name] = val != null ? String(val) : '';
    });
    setFormDataState(data);
    setFormFile(null);
    setFormEditId(item.id);
    setShowFormModal(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const config = CONTENT_TAB_CONFIG[formContext];
    if (!config) return;

    setFormSubmitting(true);
    try {
      const fd = new FormData();
      config.fields.forEach(f => {
        if (formData[f.name] !== undefined) fd.append(f.name, formData[f.name]);
      });
      if (formFile) fd.append(config.fileField, formFile);

      if (formMode === 'create') {
        if (!formFile) {
          showToast(`File ${config.fileField} wajib diupload.`, 'error');
          setFormSubmitting(false);
          return;
        }
        await createResource(config.endpoint, fd);
        showToast('Data berhasil ditambahkan!', 'success');
      } else {
        await updateResource(config.endpoint, formEditId!, fd);
        showToast('Data berhasil diperbarui!', 'success');
      }

      setShowFormModal(false);
      loadContentData(formContext);
    } catch (err: any) {
      showToast(err.message || 'Gagal menyimpan data.', 'error');
    } finally {
      setFormSubmitting(false);
    }
  };

  // ── Program CRUD ───────────────────────────────────────────────────────

  const [showProgramModal, setShowProgramModal] = useState(false);
  const [programMode, setProgramMode] = useState<'create' | 'edit'>('create');
  const [programForm, setProgramForm] = useState<Record<string, string>>({});
  const [programFile, setProgramFile] = useState<File | null>(null);
  const [programEditId, setProgramEditId] = useState<number | null>(null);
  const [programSubmitting, setProgramSubmitting] = useState(false);

  const openCreateProgram = () => {
    setProgramMode('create');
    setProgramForm({});
    setProgramFile(null);
    setProgramEditId(null);
    setShowProgramModal(true);
  };

  const openEditProgram = (p: any) => {
    setProgramMode('edit');
    setProgramForm({
      name: p.name || '',
      description: p.description || '',
      category: p.category || '',
      duration: p.duration || '',
      benefit: p.benefit || '',
      features: p.features || '',
    });
    setProgramFile(null);
    setProgramEditId(p.id);
    setShowProgramModal(true);
  };

  const handleProgramSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProgramSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(programForm).forEach(([k, v]) => fd.append(k, v));
      if (programFile) fd.append('image', programFile);

      if (programMode === 'create') {
        if (!programFile) {
          showToast('Gambar wajib diupload.', 'error');
          setProgramSubmitting(false);
          return;
        }
        await createResource('programs', fd);
        showToast('Program berhasil ditambahkan!', 'success');
      } else {
        await updateResource('programs', programEditId!, fd);
        showToast('Program berhasil diperbarui!', 'success');
      }

      setShowProgramModal(false);
      loadPrograms();
    } catch (err: any) {
      showToast(err.message || 'Gagal menyimpan program.', 'error');
    } finally {
      setProgramSubmitting(false);
    }
  };

  // ── Render helpers ─────────────────────────────────────────────────────

  const totalPages = Math.ceil(usersTotal / 10);

  const getContentItemName = (item: any, tabId: string) => {
    const config = CONTENT_TAB_CONFIG[tabId];
    return config ? item[config.nameField] || `Item #${item.id}` : `Item #${item.id}`;
  };

  const getContentItemImage = (item: any, tabId: string) => {
    const config = CONTENT_TAB_CONFIG[tabId];
    if (!config) return null;
    const field = config.fileField;
    const val = item[field];
    if (!val) return null;
    return val.startsWith('http') ? val : `/${val}`;
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-[#e2e8f0] fixed top-0 left-0 h-screen z-40 shadow-sm">
        <div className="p-5 border-b border-[#e2e8f0]">
          <img src={logoSoloTechno} alt="Solo Techno Incubator" className="h-9 w-auto mb-4" />
          <div className="flex items-center gap-3 bg-gradient-to-r from-[#2563EB] to-[#4776E6] rounded-xl p-3">
            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 border border-white/30">
              {(userData?.name || userData?.nama || 'A').split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-bold truncate">{userData?.name || userData?.nama || 'Administrator'}</p>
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

        {/* ═══════════════ Dashboard Overview ═══════════════ */}
        {adminTab === 'dashboard' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl lg:text-3xl font-bold text-[#1a1a2e]">Dashboard Admin</h1>
                <span className="px-2.5 py-1 bg-[#F97316]/10 text-[#F97316] text-xs font-bold rounded-full border border-[#F97316]/20 flex items-center gap-1">
                  <Shield className="w-3 h-3" /> Administrator
                </span>
              </div>
              <p className="text-[#64748b] text-sm">Selamat datang, {userData?.name || userData?.nama}. Kelola seluruh aspek platform dari sini.</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Total Pengguna', value: stats?.totalUsers ?? '—', sub: `${stats?.totalArticles ?? 0} artikel`, icon: <Users className="w-6 h-6" />, color: 'from-[#2563EB] to-[#4776E6]' },
                { label: 'Program', value: stats?.totalPrograms ?? '—', sub: `${stats?.totalEvents ?? 0} event`, icon: <Rocket className="w-6 h-6" />, color: 'from-[#F97316] to-[#ea580c]' },
                { label: 'Startup & UMKM', value: stats?.totalTenants ?? '—', sub: `${stats?.totalProducts ?? 0} produk`, icon: <Briefcase className="w-6 h-6" />, color: 'from-[#10b981] to-[#059669]' },
                { label: 'Mentor & Partner', value: (stats?.totalMentors ?? 0) + (stats?.totalPartners ?? 0), sub: `${stats?.totalMentors ?? 0} mentor · ${stats?.totalPartners ?? 0} partner`, icon: <GraduationCap className="w-6 h-6" />, color: 'from-[#7c3aed] to-[#6d28d9]' },
              ].map((s, i) => (
                <div key={i} className="bg-white border border-[#e2e8f0] rounded-2xl p-5 shadow-sm">
                  <div className={`w-11 h-11 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center text-white mb-3`}>{s.icon}</div>
                  <div className="text-2xl font-bold text-[#1a1a2e]">{statsLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : s.value}</div>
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
                {stats?.recentUsers && stats.recentUsers.length > 0 ? (
                  stats.recentUsers.map((u: any, i: number) => (
                    <div key={i} className="flex items-center gap-3 py-3 border-b border-[#f1f5f9] last:border-0">
                      <div className="w-2 h-2 rounded-full flex-shrink-0 bg-[#2563EB]" />
                      <span className="text-sm text-[#475569] flex-1">Pengguna baru mendaftar: {u.nama}</span>
                      <span className="text-xs text-[#94a3b8] flex-shrink-0">{timeAgo(u.createdAt)}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-[#94a3b8] py-3">Belum ada aktivitas terkini.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════ Kelola Pengguna ═══════════════ */}
        {adminTab === 'kelola-pengguna' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div><h1 className="text-2xl font-bold text-[#1a1a2e]">Kelola Pengguna</h1><p className="text-[#64748b] text-sm mt-0.5">Manajemen seluruh akun pengguna terdaftar.</p></div>
              <button onClick={() => setShowAddUser(true)} className="px-4 py-2.5 bg-[#2563EB] text-white font-semibold rounded-xl text-sm flex items-center gap-2 hover:bg-[#1d4ed8] transition-all flex-shrink-0">
                <UserPlus className="w-4 h-4" /> Tambah Pengguna
              </button>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm mb-5">
              <div className="p-4 border-b border-[#e2e8f0] flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                  <input value={adminSearch} onChange={e => setAdminSearch(e.target.value)} placeholder="Cari nama atau email..."
                    onKeyDown={e => { if (e.key === 'Enter') loadUsers(1); }}
                    className="w-full pl-9 pr-4 py-2 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB]" />
                </div>
                <select value={adminFilter} onChange={e => { setAdminFilter(e.target.value); }} className="px-3 py-2 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl text-sm focus:outline-none focus:border-[#2563EB]">
                  <option>Semua</option><option>Admin</option><option>Client</option>
                </select>
                <button onClick={() => { setAdminSearch(''); setAdminFilter('Semua'); }} className="px-3 py-2 bg-[#f1f5f9] text-[#64748b] rounded-xl text-sm font-medium hover:bg-[#e2e8f0] transition-all">Reset</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-[#e2e8f0] bg-[#f8fafc]">
                    {['Pengguna','Role','Bergabung','Aksi'].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-bold text-[#64748b] uppercase tracking-wider">{h}</th>)}
                  </tr></thead>
                  <tbody className="divide-y divide-[#f1f5f9]">
                    {usersLoading ? (
                      <tr><td colSpan={4} className="px-4 py-8 text-center text-[#94a3b8]"><Loader2 className="w-5 h-5 animate-spin inline-block mr-2" />Memuat data...</td></tr>
                    ) : users.length === 0 ? (
                      <tr><td colSpan={4} className="px-4 py-8 text-center text-[#94a3b8]">Tidak ada pengguna ditemukan.</td></tr>
                    ) : (
                      users.map(u => (
                        <tr key={u.id} className="hover:bg-[#f8fafc] transition-colors">
                          <td className="px-4 py-3"><div className="font-semibold text-[#1a1a2e]">{u.nama}</div><div className="text-xs text-[#64748b]">{u.email}</div></td>
                          <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${u.role === 'admin' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>{u.role}</span></td>
                          <td className="px-4 py-3 text-[#64748b] text-xs">{formatDate(u.createdAt)}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1">
                              <button onClick={() => setShowDeleteConfirm({ show: true, id: String(u.id), label: `pengguna "${u.nama}"`, endpoint: 'users', callback: () => loadUsers(usersPage) })} className="p-1.5 text-[#ef4444] hover:bg-red-50 rounded-lg transition-all" title="Hapus"><X className="w-4 h-4" /></button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              <div className="px-4 py-3 border-t border-[#e2e8f0] flex items-center justify-between text-xs text-[#64748b]">
                <span>Menampilkan {users.length} dari {usersTotal} pengguna</span>
                <div className="flex items-center gap-1">
                  <button disabled={usersPage <= 1} onClick={() => loadUsers(usersPage - 1)} className="px-3 py-1.5 border border-[#e2e8f0] rounded-lg hover:bg-[#f1f5f9] transition-all disabled:opacity-40">← Prev</button>
                  <span className="px-3 py-1.5 bg-[#2563EB] text-white rounded-lg font-semibold">{usersPage}</span>
                  {totalPages > 1 && <span className="px-2 text-[#94a3b8]">/ {totalPages}</span>}
                  <button disabled={usersPage >= totalPages} onClick={() => loadUsers(usersPage + 1)} className="px-3 py-1.5 border border-[#e2e8f0] rounded-lg hover:bg-[#f1f5f9] transition-all disabled:opacity-40">Next →</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════ Kelola Program ═══════════════ */}
        {adminTab === 'kelola-program' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div><h1 className="text-2xl font-bold text-[#1a1a2e]">Kelola Program Inkubasi</h1><p className="text-[#64748b] text-sm mt-0.5">Tambah, edit, dan kelola status program.</p></div>
              <button onClick={openCreateProgram} className="px-4 py-2.5 bg-[#2563EB] text-white font-semibold rounded-xl text-sm flex items-center gap-2 hover:bg-[#1d4ed8] transition-all flex-shrink-0">
                <Rocket className="w-4 h-4" /> Tambah Program
              </button>
            </div>
            <div className="space-y-4">
              {programsLoading ? (
                <div className="bg-white rounded-2xl border border-[#e2e8f0] p-10 text-center"><Loader2 className="w-5 h-5 animate-spin inline-block mr-2" />Memuat data...</div>
              ) : programs.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#e2e8f0] p-10 text-center"><p className="text-[#64748b]">Belum ada program.</p></div>
              ) : (
                programs.map(p => (
                  <div key={p.id} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-[#1a1a2e]">{p.name}</h3>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">{p.category}</span>
                        </div>
                        <p className="text-xs text-[#64748b]">Durasi: {p.duration}</p>
                        <p className="text-xs text-[#94a3b8] mt-1 line-clamp-2">{p.description}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button onClick={() => openEditProgram(p)} className="px-3 py-1.5 text-xs font-semibold text-[#64748b] bg-[#f1f5f9] rounded-lg hover:bg-[#e2e8f0] transition-all">Edit</button>
                        <button onClick={() => setShowDeleteConfirm({ show: true, id: String(p.id), label: `program "${p.name}"`, endpoint: 'programs', callback: loadPrograms })} className="p-1.5 text-[#ef4444] hover:bg-red-50 rounded-lg transition-all"><X className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ═══════════════ Pendaftaran ═══════════════ */}
        {adminTab === 'pendaftaran' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div><h1 className="text-2xl font-bold text-[#1a1a2e]">Verifikasi Pendaftaran</h1><p className="text-[#64748b] text-sm mt-0.5">Kelola dan verifikasi pendaftar program inkubasi.</p></div>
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
                            const newRegs = registrations.map(r => r.id === reg.id ? { ...r, status: e.target.value } : r);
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
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ═══════════════ Laporan ═══════════════ */}
        {adminTab === 'laporan' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div><h1 className="text-2xl font-bold text-[#1a1a2e]">Laporan</h1><p className="text-[#64748b] text-sm mt-0.5">Statistik dan ringkasan data platform.</p></div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Total Pengguna', value: stats?.totalUsers ?? '—', icon: <Users className="w-6 h-6" />, color: 'from-[#2563EB] to-[#4776E6]' },
                { label: 'Total Tenant', value: stats?.totalTenants ?? '—', icon: <Briefcase className="w-6 h-6" />, color: 'from-[#F97316] to-[#ea580c]' },
                { label: 'Total Produk', value: stats?.totalProducts ?? '—', icon: <Box className="w-6 h-6" />, color: 'from-[#10b981] to-[#059669]' },
                { label: 'Program', value: stats?.totalPrograms ?? '—', icon: <Target className="w-6 h-6" />, color: 'from-[#7c3aed] to-[#6d28d9]' },
                { label: 'Total Event', value: stats?.totalEvents ?? '—', icon: <Calendar className="w-6 h-6" />, color: 'from-[#0891b2] to-[#0e7490]' },
                { label: 'Total Artikel', value: stats?.totalArticles ?? '—', icon: <FileText className="w-6 h-6" />, color: 'from-[#d97706] to-[#b45309]' },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm">
                  <div className={`w-11 h-11 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center text-white mb-3`}>{s.icon}</div>
                  <div className="text-2xl font-bold text-[#1a1a2e]">{statsLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : s.value}</div>
                  <div className="text-sm text-[#475569]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══════════════ Pengaturan Sistem ═══════════════ */}
        {adminTab === 'pengaturan-sistem' && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8 max-w-2xl">
            <h1 className="text-2xl font-bold text-[#1a1a2e] mb-1">Pengaturan Sistem</h1>
            <p className="text-[#64748b] text-sm mb-6">Konfigurasi identitas dan sistem platform.</p>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-6 shadow-sm mb-4">
              <h3 className="font-bold text-[#1a1a2e] mb-4 flex items-center gap-2"><Building2 className="w-4 h-4 text-[#2563EB]" /> Identitas Platform</h3>
              <div className="space-y-4">
                {[
                  { label: 'Nama Platform', value: 'Solo Techno Incubator' },
                  { label: 'Tagline', value: 'Mengembangkan Startup dan UMKM yang Inovatif' },
                  { label: 'Email Kontak', value: 'info.solotechnopark@gmail.com' },
                  { label: 'Nomor WhatsApp', value: '0857-4151-5573' },
                ].map((f, i) => (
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
                  <div><p className="text-sm font-medium text-[#1a1a2e]">Email Admin</p><p className="text-xs text-[#64748b]">{userData?.email || 'admin@ibt.com'}</p></div>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <div><p className="text-sm font-medium text-[#1a1a2e]">Password Admin</p><p className="text-xs text-[#64748b]">Klik untuk mengubah password</p></div>
                  <button onClick={() => setShowChangePassword(true)} className="text-sm font-semibold text-[#2563EB] hover:underline">Ubah</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════ Content Management Tabs ═══════════════ */}
        {Object.keys(CONTENT_TAB_CONFIG).includes(adminTab) && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-[#1a1a2e]">{currentAdminItem?.label || adminTab}</h1>
                <p className="text-[#64748b] text-sm mt-0.5">Kelola konten dan data untuk bagian ini.</p>
              </div>
              <button onClick={() => openCreateModal(adminTab)} className="px-4 py-2.5 bg-[#2563EB] text-white font-semibold rounded-xl text-sm flex items-center gap-2 hover:bg-[#1d4ed8] transition-all flex-shrink-0">
                <Plus className="w-4 h-4" /> Tambah Baru
              </button>
            </div>
            <div className="space-y-3">
              {contentLoading ? (
                <div className="bg-white rounded-2xl border border-[#e2e8f0] p-10 text-center"><Loader2 className="w-5 h-5 animate-spin inline-block mr-2" />Memuat data...</div>
              ) : contentData.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#e2e8f0] p-10 text-center"><p className="text-[#64748b]">Belum ada data. Klik "Tambah Baru" untuk menambahkan.</p></div>
              ) : (
                contentData.map(item => (
                  <div key={item.id} className="bg-white rounded-2xl border border-[#e2e8f0] p-5 shadow-sm flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {getContentItemImage(item, adminTab) ? (
                        <img src={getContentItemImage(item, adminTab)!} alt="" className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                      ) : (
                        <div className="w-12 h-12 bg-[#e0f2fe] rounded-xl flex items-center justify-center text-[#2563EB] flex-shrink-0">
                          {currentAdminItem?.icon || <Settings className="w-5 h-5" />}
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-[#1a1a2e] text-sm">{getContentItemName(item, adminTab)}</p>
                        <p className="text-xs text-[#64748b] mt-0.5">Dibuat: {formatDate(item.createdAt)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button onClick={() => openEditModal(adminTab, item)} className="px-3 py-1.5 text-xs font-semibold text-[#64748b] bg-[#f1f5f9] rounded-lg hover:bg-[#e2e8f0] transition-all">Edit</button>
                      <button onClick={() => setShowDeleteConfirm({ show: true, id: String(item.id), label: `"${getContentItemName(item, adminTab)}"`, endpoint: CONTENT_TAB_CONFIG[adminTab].endpoint, callback: () => loadContentData(adminTab) })} className="p-1.5 text-[#ef4444] hover:bg-red-50 rounded-lg transition-all"><X className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Static tabs (testimoni, website) */}
        {['kelola-testimoni', 'kelola-website'].includes(adminTab) && (
          <div className="p-6 lg:p-8 pt-24 lg:pt-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-[#1a1a2e]">{currentAdminItem?.label || adminTab}</h1>
                <p className="text-[#64748b] text-sm mt-0.5">Fitur ini sedang dalam pengembangan.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-10 text-center shadow-sm">
              <div className="w-16 h-16 bg-[#f0f9ff] rounded-full flex items-center justify-center mx-auto mb-4"><Zap className="w-8 h-8 text-[#2563EB]" /></div>
              <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">Segera Hadir</h3>
              <p className="text-[#64748b] text-sm">Fitur {currentAdminItem?.label} sedang dalam tahap pengembangan.</p>
            </div>
          </div>
        )}

        {/* ═══════════════ Modals ═══════════════ */}

        {/* Toast */}
        <AnimatePresence>
          {toast.show && (
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
              className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-semibold min-w-[260px] ${toast.type === 'success' ? 'bg-[#10b981]' : toast.type === 'error' ? 'bg-[#ef4444]' : 'bg-[#2563EB]'}`}
            >
              {toast.type === 'success' ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : toast.type === 'error' ? <X className="w-5 h-5 flex-shrink-0" /> : <Bell className="w-5 h-5 flex-shrink-0" />}
              {toast.message}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Logout Confirm */}
        <AnimatePresence>
          {showLogoutConfirm && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"><LogOut className="w-6 h-6 text-red-500" /></div>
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

        {/* Delete Confirm */}
        <AnimatePresence>
          {showDeleteConfirm.show && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"><X className="w-6 h-6 text-red-500" /></div>
                <h3 className="text-lg font-bold text-[#1a1a2e] text-center mb-2">Hapus {showDeleteConfirm.label}?</h3>
                <p className="text-[#64748b] text-sm text-center mb-6">Tindakan ini tidak dapat dibatalkan.</p>
                <div className="flex gap-3">
                  <button onClick={() => setShowDeleteConfirm({ show: false, id: null, label: '' })} className="flex-1 py-2.5 bg-[#f1f5f9] text-[#475569] font-semibold rounded-xl hover:bg-[#e2e8f0] transition-all text-sm">Batal</button>
                  <button onClick={handleDeleteConfirm} disabled={deleting} className="flex-1 py-2.5 bg-[#ef4444] text-white font-semibold rounded-xl hover:bg-red-600 transition-all text-sm flex items-center justify-center gap-2">
                    {deleting && <Loader2 className="w-4 h-4 animate-spin" />}Hapus
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Change Password */}
        <AnimatePresence>
          {showChangePassword && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4" onClick={() => setShowChangePassword(false)}>
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-bold text-[#1a1a2e]">Ubah Password</h3>
                  <button onClick={() => setShowChangePassword(false)} className="text-[#64748b] hover:text-[#1a1a2e]"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Password Lama</label>
                    <input type="password" required value={pwForm.old} onChange={e => setPwForm(p => ({ ...p, old: e.target.value }))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Password Baru</label>
                    <input type="password" required value={pwForm.new} onChange={e => setPwForm(p => ({ ...p, new: e.target.value }))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Konfirmasi Password Baru</label>
                    <input type="password" required value={pwForm.confirm} onChange={e => setPwForm(p => ({ ...p, confirm: e.target.value }))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm" />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setShowChangePassword(false)} className="flex-1 py-2.5 bg-[#f1f5f9] text-[#475569] font-semibold rounded-xl text-sm">Batal</button>
                    <button type="submit" disabled={pwLoading} className="flex-1 py-2.5 bg-[#2563EB] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2">
                      {pwLoading && <Loader2 className="w-4 h-4 animate-spin" />}Simpan
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add User Modal */}
        <AnimatePresence>
          {showAddUser && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4" onClick={() => setShowAddUser(false)}>
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-bold text-[#1a1a2e]">Tambah Pengguna</h3>
                  <button onClick={() => setShowAddUser(false)} className="text-[#64748b] hover:text-[#1a1a2e]"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleAddUser} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Nama Lengkap</label>
                    <input required value={addUserForm.nama} onChange={e => setAddUserForm(f => ({ ...f, nama: e.target.value }))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Email</label>
                    <input type="email" required value={addUserForm.email} onChange={e => setAddUserForm(f => ({ ...f, email: e.target.value }))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Password</label>
                    <input type="password" required minLength={6} value={addUserForm.password} onChange={e => setAddUserForm(f => ({ ...f, password: e.target.value }))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm" placeholder="Minimal 6 karakter, mengandung angka" />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setShowAddUser(false)} className="flex-1 py-2.5 bg-[#f1f5f9] text-[#475569] font-semibold rounded-xl text-sm">Batal</button>
                    <button type="submit" disabled={addUserLoading} className="flex-1 py-2.5 bg-[#2563EB] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2">
                      {addUserLoading && <Loader2 className="w-4 h-4 animate-spin" />}Tambah
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content Create/Edit Modal */}
        <AnimatePresence>
          {showFormModal && CONTENT_TAB_CONFIG[formContext] && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4" onClick={() => setShowFormModal(false)}>
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-bold text-[#1a1a2e]">{formMode === 'create' ? 'Tambah' : 'Edit'} {currentAdminItem?.label || ''}</h3>
                  <button onClick={() => setShowFormModal(false)} className="text-[#64748b] hover:text-[#1a1a2e]"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {CONTENT_TAB_CONFIG[formContext].fields.map(f => {
                    const selectOptions =
                      f.selectKey === 'tenantCategories' ? tenantCategories :
                      f.selectKey === 'productCategories' ? productCategories :
                      f.selectKey === 'tenants' ? allTenants : [];
                    return (
                      <div key={f.name}>
                        <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">{f.label}</label>
                        {f.type === 'textarea' ? (
                          <textarea required={f.required} value={formData[f.name] || ''} onChange={e => setFormDataState(d => ({ ...d, [f.name]: e.target.value }))} rows={3} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm resize-none" />
                        ) : f.type === 'select' ? (
                          <select
                            required={f.required}
                            value={formData[f.name] || ''}
                            onChange={e => setFormDataState(d => ({ ...d, [f.name]: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm"
                          >
                            <option value="">-- Pilih {f.label} --</option>
                            {selectOptions.map((opt: any) => (
                              <option key={opt.id} value={String(opt.id)}>{opt.name}</option>
                            ))}
                          </select>
                        ) : (
                          <input type={f.type || 'text'} required={f.required} value={formData[f.name] || ''} onChange={e => setFormDataState(d => ({ ...d, [f.name]: e.target.value }))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm" />
                        )}
                      </div>
                    );
                  })}
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">
                      {CONTENT_TAB_CONFIG[formContext].fileField === 'photo' ? 'Foto' : CONTENT_TAB_CONFIG[formContext].fileField === 'logo' ? 'Logo' : 'Gambar'}
                      {formMode === 'edit' && <span className="text-xs text-[#94a3b8] font-normal ml-2">(kosongkan jika tidak ingin mengubah)</span>}
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-2 px-4 py-2.5 bg-[#f0f9ff] border-2 border-dashed border-[#2563EB]/30 rounded-xl cursor-pointer hover:bg-[#e0f2fe] transition-all">
                        <Upload className="w-4 h-4 text-[#2563EB]" />
                        <span className="text-sm text-[#2563EB] font-medium">{formFile ? formFile.name : 'Pilih File'}</span>
                        <input type="file" accept="image/*" className="hidden" onChange={e => setFormFile(e.target.files?.[0] || null)} />
                      </label>
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setShowFormModal(false)} className="flex-1 py-2.5 bg-[#f1f5f9] text-[#475569] font-semibold rounded-xl text-sm">Batal</button>
                    <button type="submit" disabled={formSubmitting} className="flex-1 py-2.5 bg-[#2563EB] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2">
                      {formSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}{formMode === 'create' ? 'Tambah' : 'Simpan'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Program Create/Edit Modal */}
        <AnimatePresence>
          {showProgramModal && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4" onClick={() => setShowProgramModal(false)}>
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-lg font-bold text-[#1a1a2e]">{programMode === 'create' ? 'Tambah' : 'Edit'} Program</h3>
                  <button onClick={() => setShowProgramModal(false)} className="text-[#64748b] hover:text-[#1a1a2e]"><X className="w-5 h-5" /></button>
                </div>
                <form onSubmit={handleProgramSubmit} className="space-y-4">
                  {[
                    { name: 'name', label: 'Nama Program' },
                    { name: 'category', label: 'Kategori' },
                    { name: 'duration', label: 'Durasi' },
                    { name: 'benefit', label: 'Benefit' },
                    { name: 'features', label: 'Fitur' },
                  ].map(f => (
                    <div key={f.name}>
                      <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">{f.label}</label>
                      <input required value={programForm[f.name] || ''} onChange={e => setProgramForm(d => ({ ...d, [f.name]: e.target.value }))} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm" />
                    </div>
                  ))}
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Deskripsi</label>
                    <textarea required value={programForm.description || ''} onChange={e => setProgramForm(d => ({ ...d, description: e.target.value }))} rows={3} className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm resize-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">
                      Gambar {programMode === 'edit' && <span className="text-xs text-[#94a3b8] font-normal ml-2">(kosongkan jika tidak ingin mengubah)</span>}
                    </label>
                    <label className="flex items-center gap-2 px-4 py-2.5 bg-[#f0f9ff] border-2 border-dashed border-[#2563EB]/30 rounded-xl cursor-pointer hover:bg-[#e0f2fe] transition-all">
                      <Upload className="w-4 h-4 text-[#2563EB]" />
                      <span className="text-sm text-[#2563EB] font-medium">{programFile ? programFile.name : 'Pilih File'}</span>
                      <input type="file" accept="image/*" className="hidden" onChange={e => setProgramFile(e.target.files?.[0] || null)} />
                    </label>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setShowProgramModal(false)} className="flex-1 py-2.5 bg-[#f1f5f9] text-[#475569] font-semibold rounded-xl text-sm">Batal</button>
                    <button type="submit" disabled={programSubmitting} className="flex-1 py-2.5 bg-[#2563EB] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2">
                      {programSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}{programMode === 'create' ? 'Tambah' : 'Simpan'}
                    </button>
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
