import image_OIP from '@/assets/logos/OIP.jpg';
import { useState, useEffect, useRef } from 'react';
import AdminDashboard from './AdminDashboard';
import UserDashboard from './UserDashboard';
import { loginUser, registerUser, getMe, fetchArticles, fetchEvents, fetchMentors, fetchTeams, fetchPartners, fetchTenants, fetchProducts, fetchCommunity } from './api';
import { motion, useScroll, AnimatePresence } from 'motion/react';
import {
  Rocket, Users, TrendingUp, Target, Lightbulb, Network, Calendar, ArrowRight, Star,
  CheckCircle, Award, Building2, Mail, Phone, MapPin, Linkedin, Twitter, Instagram,
  Youtube, Menu, X, ChevronRight, Briefcase, GraduationCap, DollarSign, MessageSquare,
  Zap, Globe, Code, Database, Sparkles, Clock, BookOpen, Send, Play, ExternalLink,
  Heart, Share2, Eye, TrendingDown, BarChart3, UserPlus, Shield, Handshake, Box,
  User, Settings, LogOut, FileText, Bell, Search, Filter, Check, ChevronLeft, ArrowLeft
} from 'lucide-react';

// Import Partner Logos
import logoBRIN from '@/assets/logos/logo_brin.png';
import logoKEMENKOPUKM from '@/assets/logos/logo_kemenkopukm.png';
import logoKemenperin from '@/assets/logos/logo_kemenperin.png';
import logoSetneg from '@/assets/logos/logo_setneg.png';
import logoKOMINFO from '@/assets/logos/logo_kominfo.png';
import logoRISTEKDIKTI from '@/assets/logos/logo_ristekdikti.png';
import logoUniversitas from '@/assets/logos/logo_universitas.png';
import logoASTPi from '@/assets/logos/logo_astpi.png';

// Import Tenant Logos
import logoKedaiMondi from '@/assets/logos/logo_kedaimondi.png';
import logoKonconeNganti from '@/assets/logos/logo_konconenganti.png';
import logoWedangBarokah from '@/assets/logos/logo_wedangbarokah.png';

// Import Hero Image
import heroImage from '@/assets/hero/gambar_home.png';

// Import Logo
import logoSoloTechno from '@/assets/logos/logo_ibt.png';
import startupBootcampImage from '@/assets/logos/startup_bootcamp.jpg';

// Import Mentor Photos
import mentorYohannes from '@/assets/mentors/mentor_yohannes.png';
import mentorSoekma from '@/assets/mentors/mentor_soekma.png';
import mentorMuhammad from '@/assets/mentors/mentor_muhammad.png';

// Import Team Photos
import photoYuziz     from '@/assets/team/team_yuziz.png';
import photoSusilo    from '@/assets/team/team_susilo.png';
import photoAbednego  from '@/assets/team/team_abednego.png';
import photoRidho     from '@/assets/team/team_ridho.png';
import photoPrasetyo  from '@/assets/team/team_prasetyo.png';
import photoVeronika  from '@/assets/team/team_veronika.png';
import photoBudiharto from '@/assets/team/team_budiharto.png';

const PROGRAM_CTA_ITEMS = [
  { 
    title: "Pelatihan Wirausaha Berkembang", 
    date: "10 Juli 2026 - 30 Juli 2026", 
    time: "09:00 - 15:00 WIB",
    quota: "100", 
    registered: 96,
    location: "Hybrid (Online & Offline)",
    icon: TrendingUp,
    color: "text-orange-100",
    urgency: "Hampir Penuh! Sisa 4 Kursi"
  },
  { 
    title: "Next Young Entrepreneur (NYE)", 
    date: "1 Agustus 2026 - 20 Agustus 2026", 
    time: "08:00 - 12:00 WIB",
    quota: "50", 
    registered: 42,
    location: "Online & Solo Technopark",
    icon: Rocket,
    color: "text-blue-100",
    urgency: "Sisa 8 Slot Bisnis!"
  },
  { 
    title: "Hilirisasi Inovasi", 
    date: "15 Agustus 2026 - 15 September 2026", 
    time: "10:00 - 16:00 WIB",
    quota: "30", 
    registered: 18,
    location: "Solo Technopark",
    icon: Lightbulb,
    color: "text-yellow-100",
    urgency: "Pendaftaran Ditutup Sebentar Lagi"
  },
  { 
    title: "Inkubasi Bisnis", 
    date: "1 September 2026 - 30 September 2026", 
    time: "09:00 - 16:00 WIB",
    quota: "20", 
    registered: 5,
    location: "Co-working Space STP",
    icon: Briefcase,
    color: "text-green-100",
    urgency: "Seleksi Ketat - Daftar Sekarang"
  },
  { 
    title: "Business Acceleration & Strategic Growth", 
    date: "15 September 2026 - 30 September 2026", 
    time: "Jadwal Menyesuaikan",
    quota: "10", 
    registered: 2,
    location: "Solo Technopark",
    icon: Zap,
    color: "text-purple-100",
    urgency: "Kesempatan Emas - Scale Up Bisnismu"
  }
];

function CtaCarousel({ onDaftar }: { onDaftar: () => void }) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = () => setCurrent(c => (c + 1) % PROGRAM_CTA_ITEMS.length);
  const prev = () => setCurrent(c => (c - 1 + PROGRAM_CTA_ITEMS.length) % PROGRAM_CTA_ITEMS.length);

  useEffect(() => {
    timerRef.current = setInterval(next, 4000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const item = PROGRAM_CTA_ITEMS[current];
  const Icon = item.icon;

  return (
    <section className="bg-gradient-to-r from-[#f97316] via-[#ea580c] to-[#c2410c] py-12 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="mb-4 bg-white/20 p-4 rounded-full backdrop-blur-sm border border-white/30 shadow-inner">
              <Icon className={`w-10 h-10 ${item.color}`} />
            </div>
            
            <div className="mb-2 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full animate-pulse border border-red-400 shadow-sm">
              {item.urgency}
            </div>

            <h3 className="text-2xl md:text-4xl font-bold text-white mb-6 tracking-tight">
              {item.title}
            </h3>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-8 bg-white/10 py-4 px-6 md:px-8 rounded-2xl backdrop-blur-md border border-white/20 shadow-lg">
              <div className="flex items-center gap-2 text-white font-medium">
                <Calendar className="w-5 h-5 opacity-90 text-yellow-200" />
                <span>{item.date}</span>
              </div>
              <div className="flex items-center gap-2 text-white font-medium">
                <Clock className="w-5 h-5 opacity-90 text-yellow-200" />
                <span>{item.time}</span>
              </div>
              <div className="flex items-center gap-2 text-white font-medium">
                <Users className="w-5 h-5 opacity-90 text-yellow-200" />
                <span>{item.registered} / {item.quota} Terdaftar</span>
              </div>
              <div className="flex items-center gap-2 text-white font-medium">
                <MapPin className="w-5 h-5 opacity-90 text-yellow-200" />
                <span>{item.location}</span>
              </div>
            </div>
            <button
              onClick={onDaftar}
              className="bg-white hover:bg-gray-100 text-[#ea580c] font-bold text-lg px-10 py-4 rounded-full transition-all flex items-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] hover:scale-105 group"
            >
              <Rocket className="w-5 h-5 text-[#ea580c] group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              Amankan Kursi Anda Sekarang!
            </button>
            <p className="mt-4 text-white/80 text-sm font-medium">
              *Progres profil Anda harus 100% untuk mendaftar.
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dot indicators + prev/next */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button onClick={prev} className="text-white/70 hover:text-white transition-colors p-2">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            {PROGRAM_CTA_ITEMS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-white w-6' : 'bg-white/40 hover:bg-white/60'}`}
              />
            ))}
          </div>
          <button onClick={next} className="text-white/70 hover:text-white transition-colors p-2">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}

const ALL_PRODUCTS = [
  {
    image: "https://images.unsplash.com/photo-1761515315375-1315503bb3ce?w=800&h=600&fit=crop",
    name: "Batik Sekar Jagad",
    tenantName: "Batik Sekar Jagad",
    tenantType: "UMKM",
    bidangUsaha: "Fashion",
    description: "Batik tulis dan cap khas Solo dengan motif Sekar Jagad menggunakan pewarna alami ramah lingkungan.",
    location: "Surakarta",
    website: "https://solotechnopark.id",
  },
  {
    image: image_OIP,
    name: "Serabi Notosuman Barokah",
    tenantName: "Serabi Notosuman Barokah",
    tenantType: "UMKM",
    bidangUsaha: "Kuliner",
    description: "Serabi dan jajanan tradisional khas Solo dengan resep turun-temurun, tersedia dalam berbagai varian rasa modern.",
    location: "Surakarta",
    website: "https://solotechnopark.id/tenant/wedang-barokah",
  },
  {
    image: "https://images.unsplash.com/photo-1624588057318-5f1b2eb81012?w=800&h=600&fit=crop",
    name: "Kerajinan Perak Laweyan",
    tenantName: "Kerajinan Perak Laweyan",
    tenantType: "UMKM",
    bidangUsaha: "Kerajinan",
    description: "Perhiasan dan aksesoris perak handmade dari pengrajin Kampung Batik Laweyan dengan teknik ukir tradisional.",
    location: "Surakarta",
    website: "https://solotechnopark.id",
  },
  {
    image: "https://images.unsplash.com/photo-1688962475803-010f5b756e5a?w=800&h=600&fit=crop",
    name: "Kedai Mondi",
    tenantName: "Kedai Mondi",
    tenantType: "UMKM",
    bidangUsaha: "Kuliner",
    description: "Kedai kopi dan minuman tradisional dengan konsep heritage, menyajikan wedang uwuh dan minuman herbal khas Solo.",
    location: "Surakarta",
    website: "https://solotechnopark.id/tenant/kedai-mondi",
  },
  {
    image: "https://images.unsplash.com/photo-1741176505800-caaa3a52631a?w=800&h=600&fit=crop",
    name: "Konveksi Batik Nusantara",
    tenantName: "Konveksi Batik Nusantara",
    tenantType: "UMKM",
    bidangUsaha: "Fashion",
    description: "Produksi seragam batik dan pakaian tradisional untuk institusi, korporasi, dan acara budaya.",
    location: "Surakarta",
    website: "https://solotechnopark.id",
  },
  {
    image: "https://images.unsplash.com/photo-1590695443280-ea42f641b98e?w=800&h=600&fit=crop",
    name: "Bakpia Solo Craft",
    tenantName: "Bakpia Solo Craft",
    tenantType: "UMKM",
    bidangUsaha: "Kuliner",
    description: "Oleh-oleh khas Solo berupa bakpia, jenang, dan camilan tradisional berbahan baku lokal pilihan.",
    location: "Surakarta",
    website: "https://solotechnopark.id",
  },
  {
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop",
    name: "CloudBisnis",
    tenantName: "CloudBisnis",
    tenantType: "Startup",
    bidangUsaha: "Teknologi Digital",
    description: "Platform SaaS untuk digitalisasi UMKM yang menyediakan sistem kasir (POS), manajemen inventori, pembukuan, serta analitik penjualan secara real-time.",
    location: "Surakarta",
    website: "https://solotechnopark.id",
  },
  {
    image: "https://images.unsplash.com/photo-1623076189461-f7706b741c04?w=800&h=600&fit=crop",
    name: "EduNexa",
    tenantName: "EduNexa",
    tenantType: "Startup",
    bidangUsaha: "Teknologi Digital",
    description: "Platform pembelajaran digital yang membantu sekolah, lembaga pelatihan, dan perusahaan mengelola kelas online, ujian, sertifikasi, serta monitoring perkembangan peserta.",
    location: "Surakarta",
    website: "https://edunexalearningcenter.com/",
  },
  {
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
    name: "Solo Creative Services",
    tenantName: "Solo Creative Services",
    tenantType: "Startup",
    bidangUsaha: "Jasa",
    description: "Jasa desain branding, produksi konten digital, dan strategi pemasaran khusus untuk UMKM dan startup lokal.",
    location: "Surakarta",
    website: "https://www.solocreativeservices.com/",
  },
  {
    image: "https://images.unsplash.com/photo-1631396326646-c06a935ff3a6?w=800&h=600&fit=crop",
    name: "Kerajinan Kayu Bengawan",
    tenantName: "Kerajinan Kayu Bengawan",
    tenantType: "UMKM",
    bidangUsaha: "Kerajinan",
    description: "Furnitur dan dekorasi rumah dari kayu jati dan mahoni pilihan dengan sentuhan desain kontemporer khas Solo.",
    location: "Surakarta",
    website: "https://solotechnopark.id",
  },
  {
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&h=600&fit=crop",
    name: "Koncone Ngemil",
    tenantName: "Koncone Ngemil",
    tenantType: "UMKM",
    bidangUsaha: "Kuliner",
    description: "Spesialis snack emping melinjo khas Indonesia. Terbuat dari biji melinjo pilihan, 100% asli tanpa campuran, diolah dengan bumbu rempah pilihan. Tersedia dalam 4 varian rasa: pedas manis, manis, asin, dan tawar. Tersertifikasi P-IRT & Halal MUI.",
    location: "Surakarta",
    website: "https://konconengemil.com/",
  },
  {
    image: "https://images.unsplash.com/photo-1674027392887-751d6396b710?w=800&h=600&fit=crop",
    name: "Nama Startup",
    tenantName: "Nama Startup",
    tenantType: "Startup",
    bidangUsaha: "Teknologi Digital",
    description: "Platform e-commerce produk kerajinan lokal Solo yang menghubungkan pengrajin dengan pembeli nasional dan global.",
    location: "Surakarta",
    website: "https://solotechnopark.id",
  },
];



export default function App() {
  const [userRole, setUserRole] = useState<'user' | 'admin' | null>(null);
  const [adminTab, setAdminTab] = useState<string>('dashboard');
  const [loginError, setLoginError] = useState<string>('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<any>(null);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const [showAllArticles, setShowAllArticles] = useState(false);
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareContent, setShareContent] = useState<any>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [productSearchQuery, setProductSearchQuery] = useState('');
  const [selectedTenantType, setSelectedTenantType] = useState<string>('Semua');
  const [selectedBidang, setSelectedBidang] = useState<string>('Semua');
  const [programTab, setProgramTab] = useState<'inkubasi' | 'pelatihan'>('inkubasi');
  const [showConsultModal, setShowConsultModal] = useState(false);
  const [showRegisterAccountModal, setShowRegisterAccountModal] = useState(false);
  const [currentView, setCurrentView] = useState<'main' | 'dashboard' | 'tenant-directory'>('main');
  const [selectedTenant, setSelectedTenant] = useState<any>(null);
  const [dashboardTab, setDashboardTab] = useState<string>('profil');
  const [showAuthGateModal, setShowAuthGateModal] = useState(false);
  const [pendingProgram, setPendingProgram] = useState<any>(null);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [profileForm, setProfileForm] = useState({
    fullName: '', email: '', whatsapp: '', userType: '',
    gender: '', birthDate: '', address: '', city: '', province: '', photoUploaded: false,
    businessName: '', foundedYear: '', sector: '', stage: '', teamSize: '', website: '',
    instagram: '', linkedinBusiness: '', businessDesc: '',
    logoUploaded: false, proposalUploaded: false, pitchDeckUploaded: false, nibUploaded: false, npwpUploaded: false,
  });
  const [registerError, setRegisterError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState<{ name: string; email: string } | null>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<{show: boolean; id: string | null; label: string}>({show: false, id: null, label: ''});
  const [toast, setToast] = useState<{show: boolean; message: string; type: 'success' | 'error' | 'info'}>({show: false, message: '', type: 'success'});
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [adminSearch, setAdminSearch] = useState('');
  const [adminFilter, setAdminFilter] = useState('Semua');
  const [registrations, setRegistrations] = useState<any[]>([]);
  const { scrollYProgress } = useScroll();

  // ── Dynamic data from API ──
  const [apiArticles, setApiArticles] = useState<any[]>([]);
  const [apiEvents, setApiEvents] = useState<any[]>([]);
  const [apiMentors, setApiMentors] = useState<any[]>([]);
  const [apiTeams, setApiTeams] = useState<any[]>([]);
  const [apiPartners, setApiPartners] = useState<any[]>([]);
  const [apiTenants, setApiTenants] = useState<any[]>([]);
  const [apiProducts, setApiProducts] = useState<any[]>([]);
  const [apiCommunity, setApiCommunity] = useState<any[]>([]);

  const handleTenantLogoClick = (tenantName: string, fallbackUrl: string) => {
    const productsToSearch = apiProducts.length > 0
      ? apiProducts.map((p: any) => ({
          image: p.image?.startsWith('http') ? p.image : `/${p.image}`,
          name: p.name,
          tenantName: p.tenant?.name || p.tenantName || p.name,
          tenantType: p.tenant?.category?.name || p.tenantType || 'UMKM',
          bidangUsaha: p.category?.name || p.bidangUsaha || 'Lainnya',
          description: p.description || '',
          location: p.location || 'Surakarta',
        }))
      : ALL_PRODUCTS;
    const foundProduct = productsToSearch.find(p => p.tenantName === tenantName);
    if (foundProduct) {
      setSelectedProduct({
        ...foundProduct,
        website: fallbackUrl
      });
    } else {
      window.open(fallbackUrl, '_blank');
    }
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast(t => ({ ...t, show: false })), 3000);
  };

  const calcProfileCompletion = () => {
    const p = profileForm;
    const base = [p.fullName, p.email, p.whatsapp, p.userType, p.gender, p.birthDate, p.address, p.city, p.province];
    const baseScore = base.filter(Boolean).length;
    const photoScore = p.photoUploaded ? 1 : 0;
    const docsScore = [p.logoUploaded, p.proposalUploaded, p.pitchDeckUploaded].filter(Boolean).length;
    const isBusinessType = p.userType === 'startup' || p.userType === 'umkm';
    const bizFields = isBusinessType ? [p.businessName, p.foundedYear, p.sector, p.stage, p.teamSize, p.businessDesc] : [];
    const bizScore = bizFields.filter(Boolean).length;
    const total = isBusinessType
      ? base.length + 1 + 3 + bizFields.length
      : base.length + 1 + 3;
    const filled = baseScore + photoScore + docsScore + bizScore;
    return Math.round((filled / total) * 100);
  };

  const handleDaftarProgram = (program?: any) => {
    if (program && (program.status === 'Penuh' || program.status === 'Ditutup' || (program.quota && program.registered >= program.quota))) {
      showToast('Pendaftaran untuk program ini sudah ditutup atau kuota penuh.', 'error');
      return;
    }
    if (!isLoggedIn) {
      setPendingProgram(program || null);
      setShowAuthGateModal(true);
    } else {
      if (program) {
        setSelectedProgram(program);
      } else {
        setSelectedProgram({ title: 'Program Inkubasi', status: 'Pendaftaran Dibuka' });
      }
      setCurrentView('dashboard');
      setDashboardTab('daftar-program');
      window.scrollTo(0, 0);
    }
  };

  // ── Auto-login: check JWT token on mount ──
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      getMe()
        .then((user) => {
          setUserData({
            name: user.nama,
            email: user.email,
            phone: '',
            registrationDate: new Date(user.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
          });
          setIsLoggedIn(true);
          setUserRole(user.role === 'admin' ? 'admin' : 'user');
        })
        .catch(() => {
          localStorage.removeItem('token');
        });
    }
  }, []);

  // ── Fetch all public data from API ──
  useEffect(() => {
    const load = async () => {
      try {
        const [articles, events, mentors, teams, partners, tenants, products, community] = await Promise.allSettled([
          fetch('/api/articles').then(r => r.json()),
          fetch('/api/events').then(r => r.json()),
          fetch('/api/mentors').then(r => r.json()),
          fetch('/api/teams').then(r => r.json()),
          fetch('/api/partners').then(r => r.json()),
          fetch('/api/tenants').then(r => r.json()),
          fetch('/api/products').then(r => r.json()),
          fetch('/api/community').then(r => r.json()),
        ]);

        if (articles.status === 'fulfilled' && articles.value?.data?.length) setApiArticles(articles.value.data);
        if (events.status === 'fulfilled' && events.value?.data?.length) setApiEvents(events.value.data);
        if (mentors.status === 'fulfilled' && mentors.value?.data?.length) setApiMentors(mentors.value.data);
        if (teams.status === 'fulfilled' && teams.value?.data?.length) setApiTeams(teams.value.data);
        if (partners.status === 'fulfilled' && partners.value?.data?.length) setApiPartners(partners.value.data);
        if (tenants.status === 'fulfilled' && tenants.value?.data?.length) setApiTenants(tenants.value.data);
        if (products.status === 'fulfilled' && products.value?.data?.length) setApiProducts(products.value.data);
        if (community.status === 'fulfilled' && community.value?.data?.length) setApiCommunity(community.value.data);

        // Log any failures for debugging
        [articles, events, mentors, teams, partners, tenants, products, community].forEach((r, i) => {
          const names = ['articles','events','mentors','teams','partners','tenants','products','community'];
          if (r.status === 'rejected') console.error(`[API] Failed to fetch ${names[i]}:`, r.reason);
        });
      } catch (err) {
        console.error('[API] Unexpected fetch error:', err);
      }
    };
    load();
  }, []);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Update active section based on scroll position
      const sections = ['home', 'about', 'program', 'event', 'mentor', 'partner', 'product', 'community', 'insight', 'testimoni', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!showProfileMenu) return;
    const close = (e: MouseEvent) => {
      const target = e.target as Element;
      if (!target.closest('[data-profile-dropdown]')) setShowProfileMenu(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [showProfileMenu]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const menuItems = [
    { name: 'Home', href: 'home' },
    { name: 'About', href: 'about' },
    { name: 'Program', href: 'program' },
    { name: 'Event', href: 'event' },
    { name: 'Mentor & Team', href: 'mentor' },
    { name: 'Partner & Tenant', href: 'partner' },
    { name: 'Product', href: 'product' },
    { name: 'Community', href: 'community' },
    { name: 'Insight', href: 'insight' },
    { name: 'Testimoni', href: 'testimoni' },
    { name: 'Contact', href: 'contact' },
  ];

  const trainingPrograms = [
    {
      icon: <Code className="w-10 h-10" />,
      title: "Remote Work - Level 1",
      description: "Pelatihan dasar remote work untuk meningkatkan produktivitas kerja jarak jauh",
      duration: "3 Hari (3 jam/hari)",
      features: ["Remote Tools", "Time Management", "Sertifikat Solo Technopark"],
      fullDescription: "Pelatihan Remote Work Level 1 mengajarkan fundamental bekerja jarak jauh dengan efektif. Cocok untuk pemula yang baru memulai remote work.",
      benefits: ["Tools & platform remote work", "Productivity tips", "Communication best practices", "Sertifikat Solo Technopark", "Praktik langsung"]
    },
    {
      icon: <Code className="w-10 h-10" />,
      title: "Remote Work - Level 2",
      description: "Pelatihan lanjutan remote work dengan fokus pada kolaborasi tim dan project management",
      duration: "5 Hari (3 jam/hari)",
      features: ["Team Collaboration", "Project Management", "Sertifikat Solo Technopark"],
      fullDescription: "Remote Work Level 2 adalah pelatihan advanced untuk meningkatkan kemampuan kolaborasi dan management dalam lingkungan remote.",
      benefits: ["Advanced remote tools", "Team management", "Async communication", "Sertifikat Solo Technopark", "Case studies"]
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Digital Marketing - Level 1",
      description: "Fundamental digital marketing: SEO, social media, dan content marketing",
      duration: "3 Hari (3 jam/hari)",
      features: ["SEO Basics", "Social Media", "Sertifikat Solo Technopark"],
      fullDescription: "Digital Marketing Level 1 mengajarkan dasar-dasar digital marketing yang essential untuk bisnis online.",
      benefits: ["SEO fundamentals", "Social media strategy", "Content creation", "Sertifikat Solo Technopark", "Hands-on practice"]
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Digital Marketing - Level 2",
      description: "Advanced digital marketing: paid ads, analytics, dan conversion optimization",
      duration: "5 Hari (3 jam/hari)",
      features: ["Paid Advertising", "Analytics", "Sertifikat Solo Technopark & BNSP"],
      fullDescription: "Digital Marketing Level 2 fokus pada strategi advanced seperti paid advertising, web analytics, dan conversion rate optimization.",
      benefits: ["Google Ads & Meta Ads", "Advanced analytics", "Conversion optimization", "Sertifikat Solo Technopark & BNSP", "Campaign management"]
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Cyber Security - Level 1",
      description: "Pengenalan keamanan siber: threat awareness dan best practices",
      duration: "3 Hari (3 jam/hari)",
      features: ["Security Basics", "Threat Prevention", "Sertifikat Solo Technopark"],
      fullDescription: "Cyber Security Level 1 memberikan pemahaman dasar tentang ancaman keamanan siber dan cara melindungi sistem.",
      benefits: ["Security fundamentals", "Common threats", "Protection methods", "Sertifikat Solo Technopark", "Practical labs"]
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Cyber Security - Level 2",
      description: "Advanced cyber security: penetration testing dan incident response",
      duration: "5 Hari (3 jam/hari)",
      features: ["Penetration Testing", "Incident Response", "Sertifikat BNSP International"],
      fullDescription: "Cyber Security Level 2 adalah pelatihan advanced yang mencakup penetration testing, ethical hacking, dan incident response.",
      benefits: ["Penetration testing", "Security auditing", "Incident handling", "Sertifikat BNSP International", "Real-world scenarios"]
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: "AI Fundamentals & Generative AI",
      description: "Dasar-dasar AI dan implementasi Generative AI untuk bisnis",
      duration: "2 Hari",
      features: ["AI Basics", "Generative AI", "Sertifikat Solo Technopark & BNSP"],
      fullDescription: "Pelatihan AI Fundamentals & Generative AI mengajarkan konsep dasar AI dan cara menggunakan tools Generative AI untuk meningkatkan produktivitas bisnis.",
      benefits: ["AI concepts", "ChatGPT & tools", "Business use cases", "Sertifikat Solo Technopark & BNSP", "Hands-on workshop"]
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: "Generative AI for Business",
      description: "Implementasi praktis Generative AI untuk berbagai fungsi bisnis",
      duration: "3 Hari",
      features: ["Business Implementation", "AI Tools", "Sertifikat Solo Technopark & BNSP"],
      fullDescription: "Pelatihan fokus pada implementasi Generative AI untuk meningkatkan efisiensi berbagai fungsi bisnis seperti marketing, customer service, dan operations.",
      benefits: ["AI for marketing", "AI for operations", "Tool implementation", "Sertifikat Solo Technopark & BNSP", "Business cases"]
    },
    {
      icon: <Database className="w-10 h-10" />,
      title: "AI for Digital Marketing",
      description: "Menggunakan AI untuk optimasi digital marketing campaign",
      duration: "2 Hari",
      features: ["AI Marketing Tools", "Campaign Optimization", "Sertifikat Solo Technopark & BNSP"],
      fullDescription: "Pelatihan AI for Digital Marketing mengajarkan cara menggunakan AI tools untuk meningkatkan efektivitas campaign digital marketing.",
      benefits: ["AI-powered marketing", "Automated campaigns", "Predictive analytics", "Sertifikat Solo Technopark & BNSP", "ROI optimization"]
    },
    {
      icon: <Network className="w-10 h-10" />,
      title: "Project Management - Level 1",
      description: "Fundamental project management: planning, execution, dan monitoring",
      duration: "3 Hari (3 jam/hari)",
      features: ["PM Basics", "Planning & Execution", "Sertifikat Solo Technopark"],
      fullDescription: "Project Management Level 1 mengajarkan dasar-dasar manajemen proyek dengan metodologi modern.",
      benefits: ["PM fundamentals", "Project planning", "Team coordination", "Sertifikat Solo Technopark", "PM tools"]
    },
    {
      icon: <Network className="w-10 h-10" />,
      title: "Project Management - Level 2",
      description: "Advanced project management dengan fokus pada agile dan scrum",
      duration: "5 Hari (3 jam/hari)",
      features: ["Agile & Scrum", "Advanced PM", "Sertifikat Solo Technopark & BNSP"],
      fullDescription: "Project Management Level 2 fokus pada metodologi advanced seperti Agile, Scrum, dan modern project management practices.",
      benefits: ["Agile methodology", "Scrum framework", "Sprint planning", "Sertifikat Solo Technopark & BNSP", "Certification prep"]
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Leadership - Level 1",
      description: "Fundamental kepemimpinan: communication, delegation, dan team building",
      duration: "3 Hari (3 jam/hari)",
      features: ["Leadership Basics", "Team Building", "Sertifikat Solo Technopark"],
      fullDescription: "Leadership Level 1 mengembangkan kemampuan kepemimpinan dasar yang essential untuk manager dan team leader.",
      benefits: ["Leadership skills", "Communication", "Delegation", "Sertifikat Solo Technopark", "Case studies"]
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Leadership - Level 2",
      description: "Advanced leadership: strategic thinking, change management, dan organizational development",
      duration: "5 Hari (3 jam/hari)",
      features: ["Strategic Leadership", "Change Management", "Sertifikat Solo Technopark"],
      fullDescription: "Leadership Level 2 adalah pelatihan advanced untuk senior leader yang ingin mengembangkan strategic leadership skills.",
      benefits: ["Strategic thinking", "Change leadership", "Organizational development", "Sertifikat Solo Technopark", "Executive coaching"]
    },
    {
      icon: <DollarSign className="w-10 h-10" />,
      title: "Financial Management",
      description: "Manajemen keuangan bisnis: budgeting, cash flow, dan financial planning",
      duration: "5 Hari (3 jam/hari)",
      features: ["Financial Planning", "Budgeting", "Sertifikat Solo Technopark"],
      fullDescription: "Financial Management mengajarkan cara mengelola keuangan bisnis dengan efektif, dari budgeting hingga financial reporting.",
      benefits: ["Financial fundamentals", "Budgeting & forecasting", "Cash flow management", "Sertifikat Solo Technopark", "Financial modeling"]
    },
    {
      icon: <BookOpen className="w-10 h-10" />,
      title: "Webinar Tematik",
      description: "Webinar bulanan dengan tema beragam sesuai tren bisnis dan teknologi terkini",
      duration: "1 Hari (1-2 jam)",
      features: ["Expert Speaker", "Latest Trends", "Sertifikat Solo Technopark"],
      fullDescription: "Webinar Tematik adalah series webinar bulanan yang menghadirkan expert untuk membahas topik-topik terkini di dunia bisnis dan teknologi.",
      benefits: ["Expert insights", "Networking", "Q&A session", "Sertifikat Solo Technopark", "Recording access"]
    }
  ];

  const programs = [
    {
      icon: <Rocket className="w-10 h-10" />,
      title: "Next Young Entrepreneur (NYE)",
      description: "Program 1 bulan untuk entrepreneur muda yang ingin memulai perjalanan bisnis mereka dengan pendampingan intensif",
      duration: "1 Bulan",
      features: ["Mentoring Intensif", "Business Plan", "Sertifikat Solo Technopark"],
      fullDescription: "Next Young Entrepreneur (NYE) adalah program khusus untuk entrepreneur muda yang baru memulai perjalanan bisnis. Program 1 bulan ini memberikan pemahaman dasar tentang entrepreneurship, business planning, dan execution.",
      benefits: ["Mentoring dari praktisi berpengalaman", "Pembuatan business plan", "Sertifikat dari Solo Technopark", "Networking dengan sesama entrepreneur", "Akses ke workspace"]
    },
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: "Hilirisasi Inovasi",
      description: "Program 4 bulan untuk mengubah inovasi dan hasil riset menjadi produk komersial yang siap pasar",
      duration: "4 Bulan",
      features: ["Commercialization Support", "Market Validation", "Sertifikat Solo Technopark"],
      fullDescription: "Program Hilirisasi Inovasi membantu researcher dan innovator untuk mengubah hasil riset atau inovasi mereka menjadi produk yang memiliki nilai komersial. Program 4 bulan ini fokus pada validasi pasar dan strategi komersialisasi.",
      benefits: ["Product commercialization strategy", "Market research & validation", "Business model development", "Sertifikat Solo Technopark", "Pitching preparation"]
    },
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: "Inkubasi Bisnis",
      description: "Program inkubasi komprehensif 6 bulan untuk mengembangkan bisnis dari tahap awal hingga siap scale",
      duration: "6 Bulan",
      features: ["Weekly Mentoring", "Workspace 24/7", "Sertifikat Solo Technopark"],
      fullDescription: "Program Inkubasi Bisnis adalah program flagship kami selama 6 bulan yang dirancang untuk membantu startup berkembang dari tahap awal hingga siap untuk scale. Termasuk mentoring intensif, akses workspace, dan dukungan komprehensif.",
      benefits: ["Mentoring mingguan dari expert", "Akses workspace 24/7", "Legal & business consultation", "Investor networking", "Sertifikat Solo Technopark"]
    },
    {
      icon: <TrendingUp className="w-10 h-10" />,
      title: "Pelatihan Wirausaha Berkembang",
      description: "Program 3 bulan untuk wirausaha existing yang ingin mengembangkan dan scaling bisnis mereka ke level selanjutnya",
      duration: "3 Bulan",
      features: ["Growth Strategy", "Scale-up Support", "Sertifikat Solo Technopark"],
      fullDescription: "Pelatihan Wirausaha Berkembang ditujukan untuk wirausaha yang sudah memiliki bisnis dan ingin mengembangkannya ke tahap selanjutnya. Program 3 bulan ini fokus pada strategi pertumbuhan dan scaling.",
      benefits: ["Growth strategy planning", "Operational excellence", "Marketing & sales optimization", "Financial management", "Sertifikat Solo Technopark"]
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Business Acceleration & Strategic Growth",
      description: "Program akselerasi 6-12 bulan untuk startup yang sudah PMF dan siap scale ke pasar yang lebih luas",
      duration: "6-12 Bulan",
      features: ["Acceleration Program", "Strategic Partnership", "Sertifikat Solo Technopark"],
      fullDescription: "Business Acceleration & Strategic Growth adalah program akselerasi untuk startup yang sudah menemukan product-market fit dan siap untuk rapid growth. Program 6-12 bulan ini memberikan support strategis untuk scaling.",
      benefits: ["Strategic growth planning", "Investor introduction", "Partnership facilitation", "Scale-up mentoring", "Sertifikat Solo Technopark"]
    }
  ];

  const testimonials = [
    {
      name: "Andi Wijaya",
      role: "Founder & CEO",
      company: "TechFlow Indonesia",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      rating: 5,
      text: "Program inkubasi di Solo Techno Incubator sangat membantu kami mengembangkan startup dari ide hingga MVP. Mentoring yang diberikan sangat aplikatif dan networkingnya luar biasa!"
    },
    {
      name: "Sarah Permata",
      role: "Co-Founder",
      company: "EduKita",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      rating: 5,
      text: "Saya sangat terbantu dengan program mentoring dan akses ke investor. Dalam 6 bulan, kami berhasil mendapatkan seed funding dan mengembangkan tim."
    },
    {
      name: "Budi Santoso",
      role: "Founder",
      company: "AgriTech Solutions",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      rating: 5,
      text: "Fasilitas workspace 24/7 dan komunitas founder yang supportif membuat journey kami di Solo Techno Incubator sangat menyenangkan dan produktif."
    },
    {
      name: "Lisa Kurniawan",
      role: "CEO",
      company: "HealthTrack",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      rating: 5,
      text: "Workshop teknologi dan business development yang rutin sangat membantu kami meningkatkan skill tim dan mempercepat product development."
    },
    {
      name: "Rudi Hartono",
      role: "Founder",
      company: "LogistiQ",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      rating: 5,
      text: "Demo day yang diselenggarakan memberikan exposure yang luar biasa. Kami berkesempatan pitching ke 50+ investor dan berhasil closing Series A."
    },
    {
      name: "Diana Putri",
      role: "Co-Founder",
      company: "FinanceAI",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
      rating: 5,
      text: "Legal support dan business consultation yang diberikan sangat membantu kami dalam compliance dan structuring perusahaan dengan benar."
    }
  ];

  const allArticles = [
    {
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
      category: "AI & Technology",
      title: "Cara Mengintegrasikan AI ke Produk Startup Anda",
      excerpt: "Panduan praktis implementasi AI untuk meningkatkan value proposition",
      author: "Sarah Wijaya",
      date: "25 Mei 2026",
      readTime: "5 min",
      views: "1.2K",
      content: "Artificial Intelligence (AI) telah menjadi game-changer dalam dunia startup. Artikel ini membahas cara praktis untuk mengintegrasikan AI ke dalam produk startup Anda, mulai dari pemilihan use case yang tepat, pemilihan tools dan platform, hingga implementasi yang efektif. Kami juga membahas best practices dan common pitfalls yang harus dihindari."
    },
    {
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop",
      category: "Fundraising",
      title: "10 Kesalahan Founder Saat Pitching ke Investor",
      excerpt: "Lessons learned dari 100+ pitch session di Solo Techno Incubator",
      author: "Budi Santoso",
      date: "20 Mei 2026",
      readTime: "7 min",
      views: "2.5K",
      content: "Berdasarkan pengalaman dari 100+ pitch session di Solo Techno Incubator, kami mengidentifikasi 10 kesalahan paling umum yang dilakukan founder saat pitching ke investor. Artikel ini memberikan insight mendalam tentang cara menghindari kesalahan tersebut dan tips untuk membuat pitch yang compelling."
    },
    {
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&h=600&fit=crop",
      category: "Product",
      title: "MVP vs Full Product: Mana yang Tepat?",
      excerpt: "Strategi product development efisien untuk early-stage startup",
      author: "Andi Kurniawan",
      date: "15 Mei 2026",
      readTime: "6 min",
      views: "1.8K",
      content: "Memilih antara MVP (Minimum Viable Product) dan full product adalah keputusan krusial untuk early-stage startup. Artikel ini membahas pro-cons masing-masing approach, kapan harus menggunakan MVP, dan bagaimana cara build MVP yang efektif dengan resource yang terbatas."
    },
    {
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      category: "Business Model",
      title: "Cara Memvalidasi Business Model Sebelum Scale",
      excerpt: "Framework validasi business model untuk startup B2B dan B2C",
      author: "Lisa Permata",
      date: "10 Mei 2026",
      readTime: "8 min",
      views: "1.5K",
      content: "Validasi business model adalah langkah penting sebelum scaling. Artikel ini memberikan framework lengkap untuk memvalidasi business model, termasuk metrics yang harus ditrack, metodologi customer validation, dan cara pivot jika diperlukan."
    },
    {
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=600&fit=crop",
      category: "Marketing",
      title: "Growth Hacking untuk Startup dengan Budget Terbatas",
      excerpt: "Strategi marketing efektif tanpa burning cash",
      author: "Rudi Hartono",
      date: "5 Mei 2026",
      readTime: "6 min",
      views: "2.1K",
      content: "Growth hacking adalah kunci untuk startup dengan budget marketing yang terbatas. Artikel ini membahas berbagai strategi growth hacking yang telah terbukti efektif, dari content marketing, viral loops, hingga community building."
    },
    {
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
      category: "Team Building",
      title: "Cara Merekrut Talent Terbaik untuk Startup",
      excerpt: "Tips hiring dan retention untuk early-stage startup",
      author: "Diana Putri",
      date: "1 Mei 2026",
      readTime: "7 min",
      views: "1.6K",
      content: "Merekrut talent terbaik adalah challenge terbesar untuk startup. Artikel ini memberikan tips praktis untuk hiring strategy, dari job posting yang menarik, interview process yang efektif, hingga retention strategy untuk keep top talent."
    }
  ];

  const profileCompletion = calcProfileCompletion();
  const isBusinessType = profileForm.userType === 'startup' || profileForm.userType === 'umkm';

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'profil', label: 'Profil Saya', icon: <User className="w-5 h-5" /> },
    { id: 'program', label: 'Program Saya', icon: <Rocket className="w-5 h-5" /> },
    { id: 'Komunitas', label: 'Komunitas Saya', icon: <FileText className="w-5 h-5" /> },
    { id: 'event', label: 'Event Saya', icon: <Calendar className="w-5 h-5" /> },
    { id: 'pengaturan', label: 'Pengaturan Akun', icon: <Settings className="w-5 h-5" /> },
  ];

  // ── RBAC guard: user tries to reach admin dashboard ──
  if ((currentView as string) === 'admin-dashboard' && userRole !== 'admin') {
    setCurrentView('dashboard');
    return null;
  }

  // ── ADMIN DASHBOARD ──
  if ((currentView as string) === 'admin-dashboard' && userRole === 'admin') {
    return <AdminDashboard
      adminTab={adminTab} setAdminTab={setAdminTab}
      userData={userData} setCurrentView={setCurrentView as any}
      showLogoutConfirm={showLogoutConfirm} setShowLogoutConfirm={setShowLogoutConfirm}
      showDeleteConfirm={showDeleteConfirm} setShowDeleteConfirm={setShowDeleteConfirm}
      toast={toast} showToast={showToast}
      showChangePassword={showChangePassword} setShowChangePassword={setShowChangePassword}
      adminSearch={adminSearch} setAdminSearch={setAdminSearch}
      adminFilter={adminFilter} setAdminFilter={setAdminFilter}
      setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} setUserData={setUserData}
      setProfileForm={setProfileForm as any}
      registrations={registrations} setRegistrations={setRegistrations}
    />;
  }

  if (currentView === 'dashboard') return <UserDashboard
    dashboardTab={dashboardTab} setDashboardTab={setDashboardTab}
    profileForm={profileForm} setProfileForm={setProfileForm}
    userData={userData} setCurrentView={setCurrentView}
    showSaveSuccess={showSaveSuccess} setShowSaveSuccess={setShowSaveSuccess}
    showLogoutConfirm={showLogoutConfirm} setShowLogoutConfirm={setShowLogoutConfirm}
    showDeleteConfirm={showDeleteConfirm} setShowDeleteConfirm={setShowDeleteConfirm}
    toast={toast} showToast={showToast}
    showChangePassword={showChangePassword} setShowChangePassword={setShowChangePassword}
    setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} setUserData={setUserData}
    profileCompletion={calcProfileCompletion()} scrollToSection={scrollToSection}
    selectedProgram={selectedProgram} registrations={registrations} setRegistrations={setRegistrations}
  />;

  // ── TENANT DIRECTORY PAGE ──
  if ((currentView as string) === 'tenant-directory') {
    const tenants = apiTenants.length > 0 ? apiTenants : [];
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0066cc] to-[#4776E6] py-16 px-6 text-center">
          <button
            onClick={() => { setCurrentView('main'); window.scrollTo(0, 0); }}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
          </button>
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">Profil <span className="text-[#FBD786]">Tenant</span></h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Startup dan UMKM binaan Solo Techno Incubator yang telah berkembang dan berinovasi
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
            <span className="text-white font-bold text-lg">{tenants.length}</span>
            <span className="text-white/80 text-sm">Tenant Terdaftar</span>
          </div>
        </div>

        {/* Grid */}
        <div className="max-w-[1400px] mx-auto px-6 py-12">
          {tenants.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-20 h-20 bg-[#f1f5f9] rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 className="w-10 h-10 text-[#94a3b8]" />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1a2e] mb-3">Belum ada tenant</h3>
              <p className="text-[#64748b]">Data tenant akan muncul di sini setelah ditambahkan oleh admin.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {tenants.map((t: any, index: number) => (
                <motion.div
                  key={t.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelectedTenant(t)}
                  className="group bg-white border-2 border-[#e2e8f0] hover:border-[#0066cc] rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl cursor-pointer flex flex-col"
                >
                  {/* Logo / image */}
                  <div className="relative h-48 bg-gradient-to-br from-[#e0f2fe] to-[#f0f9ff] flex items-center justify-center overflow-hidden flex-shrink-0">
                    {t.logo ? (
                      <img
                        src={t.logo.startsWith('http') ? t.logo : `/${t.logo}`}
                        alt={t.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    ) : (
                      <Building2 className="w-16 h-16 text-[#0066cc]/30" />
                    )}
                    {/* Category badge */}
                    {t.category?.name && (
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 bg-[#0066cc] text-white text-xs font-bold rounded-full">
                          {t.category.name}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-[#1a1a2e] mb-1 leading-snug">{t.name}</h3>
                    <p className="text-[#64748b] text-sm mb-3 line-clamp-2 flex-1">{t.description || 'Tenant binaan Solo Techno Incubator'}</p>
                    <div className="flex items-center gap-2 text-xs text-[#94a3b8] mb-4">
                      <User className="w-3.5 h-3.5" />
                      <span>{t.founder || '-'}</span>
                    </div>
                    <button className="w-full py-2.5 bg-[#f0f9ff] hover:bg-[#0066cc] text-[#0066cc] hover:text-white border-2 border-[#0066cc]/20 hover:border-[#0066cc] rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 group/btn">
                      Lihat Detail
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Tenant Detail Modal */}
        <AnimatePresence>
          {selectedTenant && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
              onClick={() => setSelectedTenant(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              >
                {/* Modal header image */}
                <div className="relative h-64 bg-gradient-to-br from-[#0066cc] to-[#4776E6] flex items-center justify-center">
                  {selectedTenant.logo ? (
                    <img
                      src={selectedTenant.logo.startsWith('http') ? selectedTenant.logo : `/${selectedTenant.logo}`}
                      alt={selectedTenant.name}
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  ) : (
                    <Building2 className="w-20 h-20 text-white/40" />
                  )}
                  <button
                    onClick={() => setSelectedTenant(null)}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-[#1a1a2e] hover:bg-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  {selectedTenant.category?.name && (
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 bg-[#0066cc] text-white rounded-full text-xs font-bold">
                        {selectedTenant.category.name}
                      </span>
                    </div>
                  )}
                </div>

                {/* Modal body */}
                <div className="p-8">
                  <h2 className="text-3xl font-bold text-[#1a1a2e] mb-2">{selectedTenant.name}</h2>
                  <p className="text-[#64748b] leading-relaxed mb-6">{selectedTenant.description || '-'}</p>

                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    {[
                      { label: 'Founder', value: selectedTenant.founder, icon: <User className="w-4 h-4" /> },
                      { label: 'Email', value: selectedTenant.email, icon: <Globe className="w-4 h-4" /> },
                      { label: 'Telepon', value: selectedTenant.phone, icon: <Phone className="w-4 h-4" /> },
                      { label: 'Alamat', value: selectedTenant.address, icon: <MapPin className="w-4 h-4" /> },
                    ].map((item, i) => (
                      item.value ? (
                        <div key={i} className="flex items-start gap-3 p-4 bg-[#f8fafc] rounded-2xl">
                          <div className="w-8 h-8 bg-[#e0f2fe] rounded-lg flex items-center justify-center text-[#0066cc] flex-shrink-0">
                            {item.icon}
                          </div>
                          <div>
                            <p className="text-xs text-[#94a3b8] font-medium mb-0.5">{item.label}</p>
                            <p className="text-sm font-semibold text-[#1a1a2e]">{item.value}</p>
                          </div>
                        </div>
                      ) : null
                    ))}
                  </div>

                  {selectedTenant.testimonial && (
                    <div className="p-4 bg-[#fff7ed] border border-[#fed7aa] rounded-2xl mb-6">
                      <p className="text-sm text-[#92400e] italic">"{selectedTenant.testimonial}"</p>
                    </div>
                  )}

                  {selectedTenant.products?.length > 0 && (
                    <div>
                      <h4 className="font-bold text-[#1a1a2e] mb-3">Produk ({selectedTenant.products.length})</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedTenant.products.map((p: any, i: number) => (
                          <span key={i} className="px-3 py-1.5 bg-[#e0f2fe] text-[#0066cc] text-sm font-medium rounded-full">
                            {p.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0066cc] via-[#f97316] to-[#0066cc] origin-left z-[100]"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-2xl shadow-lg'
            : 'bg-white/80 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              className="cursor-pointer mr-8"
              whileHover={{ scale: 1.02 }}
              onClick={() => scrollToSection('home')}
            >
              <img src={logoSoloTechno} alt="Solo Techno Incubator" className="h-10 w-auto" />
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-1">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => scrollToSection(item.href)}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeSection === item.href
                      ? 'text-[#0066cc] bg-[#e0f2fe]'
                      : 'text-[#64748b] hover:text-[#0066cc] hover:bg-[#f8fafc]'
                  }`}
                >
                  {item.name}
                </motion.button>
              ))}
            </div>

            {/* CTA Buttons / Profile Menu */}
            <div className="hidden lg:flex items-center gap-3">
              {!isLoggedIn ? (
                <>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowLoginModal(true)}
                    className="px-5 py-2.5 text-[#0066cc] font-medium rounded-lg hover:bg-[#f0f9ff] transition-all"
                  >
                    Login
                  </motion.button>
                </>
              ) : (
                <div className="relative" data-profile-dropdown>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border transition-all ${userRole === 'admin' ? 'bg-[#1e293b] hover:bg-[#0f172a] border-[#334155]' : 'bg-[#f0f9ff] hover:bg-[#e0f2fe] border-[#bfdbfe]'}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 ${userRole === 'admin' ? 'bg-gradient-to-br from-[#f97316] to-[#ea580c]' : 'bg-gradient-to-br from-[#0066cc] to-[#4776E6]'}`}>
                      {(userRole === 'admin' ? userData?.name : (profileForm.fullName || userData?.name) || 'JD').split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
                    </div>
                    <div className="text-left hidden xl:block">
                      <div className={`text-xs font-bold leading-tight ${userRole === 'admin' ? 'text-white' : 'text-[#1a1a2e]'}`}>{userRole === 'admin' ? userData?.name : (profileForm.fullName || userData?.name || 'Pengguna')}</div>
                      {userRole === 'admin' ? (
                        <span className="text-[10px] font-bold text-[#fb923c] leading-tight flex items-center gap-0.5">
                          <Shield className="w-2.5 h-2.5" />
                          Administrator
                        </span>
                      ) : (
                        <div className="text-[10px] text-[#64748b] capitalize leading-tight">{profileForm.userType || 'Anggota'}</div>
                      )}
                    </div>
                    <ChevronRight className={`w-3.5 h-3.5 text-[#64748b] transition-transform flex-shrink-0 ${showProfileMenu ? 'rotate-90' : ''}`} />
                  </motion.button>

                  <AnimatePresence>
                  {showProfileMenu && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-[#e2e8f0] overflow-hidden z-50"
                    >
                      {/* Identity header */}
                      <div className={`px-4 py-4 ${userRole === 'admin' ? 'bg-gradient-to-br from-[#1e293b] to-[#0f172a]' : 'bg-gradient-to-br from-[#0066cc] to-[#4776E6]'}`}>
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-bold text-white text-base border-2 border-white/30 flex-shrink-0">
                            {(userRole === 'admin' ? userData?.name : (profileForm.fullName || userData?.name) || 'JD').split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-white text-sm truncate">{userRole === 'admin' ? userData?.name : (profileForm.fullName || userData?.name || 'Pengguna')}</div>
                            <div className="text-xs text-white/70 truncate">{userRole === 'admin' ? userData?.email : (profileForm.email || userData?.email || '')}</div>
                            {userRole === 'admin' ? (
                              <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#f97316]/30 text-[#fb923c]">
                                <Shield className="w-2.5 h-2.5" />
                                Administrator
                              </span>
                            ) : (
                              <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                profileForm.userType === 'startup' ? 'bg-blue-300/30 text-white' :
                                profileForm.userType === 'umkm' ? 'bg-orange-300/30 text-white' :
                                'bg-white/20 text-white'
                              }`}>
                                {profileForm.userType ? profileForm.userType.charAt(0).toUpperCase() + profileForm.userType.slice(1) : 'Anggota'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Menu items — role-aware */}
                      <div className="p-2">
                        {userRole === 'admin' ? (
                          <>
                            {[
                              { icon: <BarChart3 className="w-4 h-4" />, label: 'Dashboard Admin', color: 'text-[#0066cc]', bg: 'bg-[#e0f2fe]', action: () => { setCurrentView('admin-dashboard' as any); setAdminTab('dashboard'); setShowProfileMenu(false); window.scrollTo(0,0); } },
                              { icon: <Users className="w-4 h-4" />, label: 'Kelola Pengguna', color: 'text-[#f97316]', bg: 'bg-[#fff7ed]', action: () => { setCurrentView('admin-dashboard' as any); setAdminTab('kelola-pengguna'); setShowProfileMenu(false); window.scrollTo(0,0); } },
                              { icon: <Rocket className="w-4 h-4" />, label: 'Kelola Program', color: 'text-[#7c3aed]', bg: 'bg-[#f3e8ff]', action: () => { setCurrentView('admin-dashboard' as any); setAdminTab('kelola-program'); setShowProfileMenu(false); window.scrollTo(0,0); } },
                              { icon: <Settings className="w-4 h-4" />, label: 'Pengaturan Sistem', color: 'text-[#64748b]', bg: 'bg-[#f1f5f9]', action: () => { setCurrentView('admin-dashboard' as any); setAdminTab('pengaturan-sistem'); setShowProfileMenu(false); window.scrollTo(0,0); } },
                            ].map((item, i) => (
                              <button key={i} onClick={item.action} className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-[#f8fafc] rounded-xl transition-all text-left group">
                                <div className={`w-7 h-7 ${item.bg} rounded-lg flex items-center justify-center flex-shrink-0 ${item.color}`}>{item.icon}</div>
                                <span className="text-sm font-medium text-[#1a1a2e] group-hover:text-[#0066cc] transition-colors">{item.label}</span>
                                <ChevronRight className="w-3.5 h-3.5 text-[#cbd5e1] ml-auto" />
                              </button>
                            ))}
                          </>
                        ) : (
                          <>
                            {[
                              { icon: <BarChart3 className="w-4 h-4" />, label: 'Dashboard', tab: 'dashboard', color: 'text-[#0066cc]', bg: 'bg-[#e0f2fe]' },
                              { icon: <User className="w-4 h-4" />, label: 'Profil Saya', tab: 'profil', color: 'text-[#0066cc]', bg: 'bg-[#e0f2fe]' },
                              { icon: <Rocket className="w-4 h-4" />, label: 'Program Saya', tab: 'program', color: 'text-[#f97316]', bg: 'bg-[#fff7ed]' },
                              { icon: <FileText className="w-4 h-4" />, label: 'Pengajuan Saya', tab: 'pengajuan', color: 'text-[#7c3aed]', bg: 'bg-[#f3e8ff]' },
                              { icon: <Settings className="w-4 h-4" />, label: 'Pengaturan Akun', tab: 'pengaturan', color: 'text-[#64748b]', bg: 'bg-[#f1f5f9]' },
                            ].map((item) => (
                              <button key={item.tab} onClick={() => { setCurrentView('dashboard'); setDashboardTab(item.tab); setShowProfileMenu(false); window.scrollTo(0, 0); }} className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-[#f8fafc] rounded-xl transition-all text-left group">
                                <div className={`w-7 h-7 ${item.bg} rounded-lg flex items-center justify-center flex-shrink-0 ${item.color}`}>{item.icon}</div>
                                <span className="text-sm font-medium text-[#1a1a2e] group-hover:text-[#0066cc] transition-colors">{item.label}</span>
                                <ChevronRight className="w-3.5 h-3.5 text-[#cbd5e1] ml-auto group-hover:text-[#0066cc] transition-colors" />
                              </button>
                            ))}
                          </>
                        )}

                        <div className="border-t border-[#f1f5f9] my-1.5 mx-1"></div>

                        <button
                          onClick={() => { setShowProfileMenu(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                          className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-[#f8fafc] rounded-xl transition-all text-left group"
                        >
                          <div className="w-7 h-7 bg-[#f1f5f9] rounded-lg flex items-center justify-center flex-shrink-0">
                            <Globe className="w-4 h-4 text-[#64748b]" />
                          </div>
                          <span className="text-sm font-medium text-[#475569] group-hover:text-[#0066cc] transition-colors">Kunjungi Website</span>
                        </button>

                        <button
                          onClick={() => { setShowProfileMenu(false); setShowLogoutConfirm(true); }}
                          className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-red-50 rounded-xl transition-all text-left"
                        >
                          <div className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                            <LogOut className="w-4 h-4 text-[#ef4444]" />
                          </div>
                          <span className="text-sm font-medium text-[#ef4444]">Logout</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-[#1a1a2e] p-2 hover:bg-[#f8fafc] rounded-lg"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="lg:hidden border-t border-[#e2e8f0] py-4"
            >
              <div className="flex flex-col gap-2">
                {menuItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="px-4 py-2.5 text-[#64748b] hover:text-[#0066cc] hover:bg-[#f8fafc] rounded-lg transition-all text-left"
                  >
                    {item.name}
                  </button>
                ))}
                <div className="flex flex-col gap-2 mt-4 px-4">
                  {!isLoggedIn ? (
                    <>
                      <button
                        onClick={() => {
                          setShowLoginModal(true);
                          setIsMenuOpen(false);
                        }}
                        className="px-6 py-2.5 text-[#0066cc] border-2 border-[#0066cc] font-medium rounded-lg"
                      >
                        Login
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-[#0066cc] to-[#4776E6] rounded-xl text-white mb-2">
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold text-sm border border-white/30 flex-shrink-0">
                          {(profileForm.fullName || userData?.name || 'JD').split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-sm truncate">{profileForm.fullName || userData?.name || 'Pengguna'}</div>
                          <div className="text-xs text-white/80 truncate">{profileForm.email || userData?.email || ''}</div>
                        </div>
                      </div>
                      {userRole === 'admin' ? (
                        [
                          { icon: <BarChart3 className="w-4 h-4" />, label: 'Dashboard Admin', action: () => { setCurrentView('admin-dashboard' as any); setAdminTab('dashboard'); setIsMenuOpen(false); window.scrollTo(0,0); } },
                          { icon: <Users className="w-4 h-4" />, label: 'Kelola Pengguna', action: () => { setCurrentView('admin-dashboard' as any); setAdminTab('kelola-pengguna'); setIsMenuOpen(false); window.scrollTo(0,0); } },
                          { icon: <Rocket className="w-4 h-4" />, label: 'Kelola Program', action: () => { setCurrentView('admin-dashboard' as any); setAdminTab('kelola-program'); setIsMenuOpen(false); window.scrollTo(0,0); } },
                          { icon: <Settings className="w-4 h-4" />, label: 'Pengaturan Sistem', action: () => { setCurrentView('admin-dashboard' as any); setAdminTab('pengaturan-sistem'); setIsMenuOpen(false); window.scrollTo(0,0); } },
                        ].map((item, i) => (
                          <button key={i} onClick={item.action} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#f0f9ff] rounded-xl transition-all text-left">
                            <span className="text-[#f97316]">{item.icon}</span>
                            <span className="text-sm font-medium text-[#1a1a2e]">{item.label}</span>
                            <ChevronRight className="w-4 h-4 text-[#cbd5e1] ml-auto" />
                          </button>
                        ))
                      ) : (
                        [
                          { icon: <BarChart3 className="w-4 h-4" />, label: 'Dashboard', tab: 'dashboard' },
                          { icon: <User className="w-4 h-4" />, label: 'Profil Saya', tab: 'profil' },
                          { icon: <Rocket className="w-4 h-4" />, label: 'Program Saya', tab: 'program' },
                          { icon: <FileText className="w-4 h-4" />, label: 'Pengajuan Saya', tab: 'pengajuan' },
                          { icon: <Settings className="w-4 h-4" />, label: 'Pengaturan Akun', tab: 'pengaturan' },
                        ].map((item) => (
                          <button key={item.tab} onClick={() => { setCurrentView('dashboard'); setDashboardTab(item.tab); setIsMenuOpen(false); window.scrollTo(0, 0); }} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#f0f9ff] rounded-xl transition-all text-left">
                            <span className="text-[#0066cc]">{item.icon}</span>
                            <span className="text-sm font-medium text-[#1a1a2e]">{item.label}</span>
                            <ChevronRight className="w-4 h-4 text-[#cbd5e1] ml-auto" />
                          </button>
                        ))
                      )}
                      <div className="border-t border-[#e2e8f0] my-2"></div>
                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#f8fafc] rounded-xl transition-all text-left"
                      >
                        <Globe className="w-4 h-4 text-[#64748b]" />
                        <span className="text-sm font-medium text-[#475569]">Kunjungi Website</span>
                      </button>
                      <button
                        onClick={() => { setIsMenuOpen(false); setShowLogoutConfirm(true); }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 rounded-xl transition-all text-left"
                      >
                        <LogOut className="w-4 h-4 text-[#ef4444]" />
                        <span className="text-sm font-medium text-[#ef4444]">Logout</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0066cc] via-[#4776E6] to-[#8E54E9]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        </div>

        <div className="relative z-10 max-w-[1300px] mx-auto px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-10 items-center min-h-[calc(100vh-160px)]">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1.5 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full text-white text-xs font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Batch 2026 Dibuka
                </span>
                <span className="px-3 py-1.5 bg-[#f97316] rounded-full text-white text-xs font-semibold">
                  Kuota Terbatas
                </span>
                <span className="px-3 py-1.5 bg-white text-[#0066cc] rounded-full text-xs font-semibold flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Ditutup 30 Juni
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">Kembangkan Bisnis Anda Lebih Cepat Bersama Kami</h1>

              <p className="text-base text-white/90 mb-6 leading-relaxed max-w-lg">Ikuti Program Inkubasi kami dan dapatkan bimbingan, akses jaringan, serta peluang untuk membawa Bisnis Anda ke Level berikutnya.</p>

              <div className="flex flex-col sm:flex-row gap-4 mb-7">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleDaftarProgram()}
                  className="px-8 py-4 bg-[#f97316] text-white font-bold rounded-2xl shadow-xl hover:bg-[#ea580c] transition-all flex items-center justify-center gap-2"
                >
                  Daftar Program Sekarang
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.open('https://www.youtube.com/@SolotechnoIncubator', '_blank')}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                  <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
                    <Play className="w-3 h-3 fill-white ml-0.5" />
                  </div>
                  Tonton Video
                </motion.button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { icon: <Rocket className="w-8 h-8" />, value: "150+", label: "Startup Dibina" },
                  { icon: <TrendingUp className="w-8 h-8" />, value: "85%", label: "Success Rate" },
                  { icon: <BarChart3 className="w-8 h-8" />, value: "$5M+", label: "Total Funding Raised" },
                  { icon: <GraduationCap className="w-8 h-8" />, value: "50+", label: "Mentor & Team" }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 bg-white/10 backdrop-blur-lg border-2 border-white/20 rounded-2xl flex items-center justify-center text-white mb-3 mx-auto">
                      {stat.icon}
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-white/80 leading-tight">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                  <img
                    src={heroImage}
                    alt="Solo Techno Incubator Meeting"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gradient-to-br from-[#f97316] to-[#ea580c] rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute -top-6 -left-6 w-40 h-40 bg-gradient-to-br from-[#0066cc] to-[#4776E6] rounded-full opacity-20 blur-3xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4"><span className="text-[#0066cc]">Tentang Kami</span></h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 relative">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white"
            >
              <h3 className="text-2xl lg:text-3xl font-bold text-[#1a1a2e] mb-6 text-center">Visi</h3>
              <div className="text-[#1a1a2e] leading-relaxed text-center lg:text-justify">
                <p>Menjadi pusat inkubator pengembangan bisnis, teknologi, dan kewirausahaan yang <span className="font-bold">unggul (superior)</span>, mandiri, serta berkelanjutan dalam menciptakan perusahaan <span className="font-bold">berbasis teknologi</span> yang kuat dan berdaya saing pada tahun 2034.</p>
              </div>
            </motion.div>

            {/* Divider */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-[#e2e8f0] transform -translate-x-1/2"></div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white"
            >
              <h3 className="text-2xl lg:text-3xl font-bold text-[#1a1a2e] mb-6 text-center">Misi</h3>
              <div className="text-[#1a1a2e] leading-relaxed space-y-4">
                <div className="flex gap-3">
                  <span className="font-bold text-lg">•</span>
                  <p className="flex-1 text-justify"><span className="font-bold">Mengintegrasikan</span> dan menjembatani potensi sumber daya lokal, yaitu akademisi, institusi bisnis, institusi pemerintah, dan komunitas (A, B, G, C).</p>
                </div>
                <div className="flex gap-3">
                  <span className="font-bold text-lg">•</span>
                  <p className="flex-1 text-justify"><span className="font-bold">Mendorong </span>pengembangan UMKM/IKM berbasis teknologi serta bisnis rintisan melalui penyelenggaraan program inkubasi bisnis yang didukung oleh pendampingan teknis dan nonteknis.</p>
                </div>
                <div className="flex gap-3">
                  <span className="font-bold text-lg">•</span>
                  <p className="flex-1 text-justify"><span className="font-bold">Mengembangkan </span>jaringan bisnis dan kewirausahaan untuk mendukung pertumbuhan perusahaan rintisan.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cara Bergabung Section */}
      <section className="py-16 px-6 lg:px-8 bg-gradient-to-br from-[#f8fafc] to-white">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
              Cara Bergabung
            </h2>
            <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
              Proses pendaftaran yang mudah dan transparan
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 bg-[#0066cc] rounded-full flex items-center justify-center mx-auto shadow-xl">
                  <FileText className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  1
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1a1a2e] mb-3">Daftar Online</h3>
              <p className="text-[#64748b] text-sm leading-relaxed">
                Isi formulir pendaftaran dan submit proposal ide bisnis Anda melalui website
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 bg-[#0066cc] rounded-full flex items-center justify-center mx-auto shadow-xl">
                  <BookOpen className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  2
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1a1a2e] mb-3">Seleksi Administrasi</h3>
              <p className="text-[#64748b] text-sm leading-relaxed">
                Tim kami akan review proposal dan kelengkapan dokumen dalam 3-5 hari kerja
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 bg-[#0066cc] rounded-full flex items-center justify-center mx-auto shadow-xl">
                  <Users className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  3
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1a1a2e] mb-3">Interview & Pitching</h3>
              <p className="text-[#64748b] text-sm leading-relaxed">Presentasikan ide Anda di depan Tim Ahli dan tunjukkan potensi bisnis</p>
            </motion.div>

            {/* Step 4 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <div className="relative inline-block mb-6">
                <div className="w-24 h-24 bg-[#0066cc] rounded-full flex items-center justify-center mx-auto shadow-xl">
                  <Rocket className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  4
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1a1a2e] mb-3">Mulai Program</h3>
              <p className="text-[#64748b] text-sm leading-relaxed">Selamat! Mulai perjalanan bisnis Anda bersama mentor dan komunitas kami</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => handleDaftarProgram()}
              className="px-8 py-4 bg-[#f97316] hover:bg-[#ea580c] text-white font-bold rounded-xl transition-all flex items-center gap-2 mx-auto shadow-xl"
            >
              Mulai Proses Pendaftaran
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Program Section */}
      <section id="program" className="py-16 px-6 lg:px-8 bg-gradient-to-br from-[#0066cc] to-[#4776E6]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Program Kami
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Berbagai program yang dirancang untuk mendukung pertumbuhan startup dan peningkatan skill di setiap tahapan
            </p>

            {/* Program Tabs */}
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setProgramTab('inkubasi')}
                className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                  programTab === 'inkubasi'
                    ? 'bg-white text-[#0066cc] shadow-xl'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Program Inkubasi
              </button>
              <button
                onClick={() => setProgramTab('pelatihan')}
                className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                  programTab === 'pelatihan'
                    ? 'bg-white text-[#0066cc] shadow-xl'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Program Pelatihan
              </button>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(() => {
              const displayedPrograms = programTab === 'inkubasi' ? programs : trainingPrograms;
              return displayedPrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/30 rounded-3xl p-8 transition-all duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#f97316] to-[#ea580c] rounded-2xl flex items-center justify-center text-white mb-6">
                  {program.icon}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">{program.title}</h3>
                  <span className="px-3 py-1 bg-[#f97316] text-white text-xs font-bold rounded-full">BERBAYAR</span>
                </div>

                <p className="text-white/70 mb-6 leading-relaxed">{program.description}</p>

                <div className="flex items-center gap-2 mb-6 text-white/60 text-sm">
                  <Clock className="w-4 h-4" />
                  <span>Durasi: {program.duration}</span>
                </div>

                <div className="space-y-2 mb-6">
                  {program.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-white/70 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#10b981]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedProgram(program)}
                  className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  Lihat Detail
                  <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
              ));
            })()}
          </div>
        </div>
      </section>

      {/* Login Modal */}
      <AnimatePresence>
        {showLoginModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => { setShowLoginModal(false); setLoginError(''); }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="grid md:grid-cols-2">
                {/* Left Side - Image */}
                <div className="hidden md:block relative bg-gradient-to-br from-[#1a1a2e] via-[#2d2d4a] to-[#1a1a2e] p-12">
                  <button
                    onClick={() => setShowLoginModal(false)}
                    className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="h-full flex flex-col justify-center">
                    <div className="mb-8">
                      <div className="mb-6 bg-white p-3 rounded-xl inline-block">
                        <img src={logoSoloTechno} alt="Solo Techno Incubator" className="h-10 w-auto" />
                      </div>
                      <h2 className="text-3xl font-bold text-white mb-4">
                        Selamat Datang Kembali!
                      </h2>
                      <p className="text-white/70 leading-relaxed">
                        Login untuk mengakses dashboard, program inkubasi, dan berbagai fitur eksklusif lainnya.
                      </p>
                    </div>

                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                        alt="Team Collaboration"
                        className="rounded-2xl shadow-2xl"
                      />
                      <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-[#0066cc] to-[#4776E6] rounded-2xl opacity-20 blur-2xl"></div>
                    </div>

                    <div className="mt-8 space-y-4">
                      <div className="flex items-center gap-3 text-white/80">
                        <CheckCircle className="w-5 h-5 text-[#10b981]" />
                        <span className="text-sm">Akses ke 6+ Program Inkubasi</span>
                      </div>
                      <div className="flex items-center gap-3 text-white/80">
                        <CheckCircle className="w-5 h-5 text-[#10b981]" />
                        <span className="text-sm">Networking dengan 200+ Founders</span>
                      </div>
                      <div className="flex items-center gap-3 text-white/80">
                        <CheckCircle className="w-5 h-5 text-[#10b981]" />
                        <span className="text-sm">Mentoring dari Expert</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side - Form */}
                <div className="p-8 md:p-12">
                  <button
                    onClick={() => setShowLoginModal(false)}
                    className="md:hidden absolute top-4 right-4 text-[#64748b] hover:text-[#1a1a2e] transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="mb-8">
                    <div className="mb-6 md:hidden">
                      <img src={logoSoloTechno} alt="Solo Techno Incubator" className="h-10 w-auto" />
                    </div>

                    <h3 className="text-3xl font-bold text-[#1a1a2e] mb-2">Masuk</h3>
                    <p className="text-[#64748b]">
                      Belum punya akun?{' '}
                      <button
                        onClick={() => {
                          setShowLoginModal(false);
                          setShowRegisterAccountModal(true);
                        }}
                        className="text-[#0066cc] font-semibold hover:underline"
                      >
                        Daftar di sini
                      </button>
                    </p>
                  </div>

                  <form
                    className="space-y-5"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const formData = new FormData(e.currentTarget);
                      const emailVal = (formData.get('email') as string).trim().toLowerCase();
                      const passwordVal = formData.get('password') as string;
                      setLoginError('');
                      if (!emailVal || !passwordVal) return;
                      setLoginLoading(true);

                      try {
                        const { token, user } = await loginUser(emailVal, passwordVal);
                        localStorage.setItem('token', token);

                        setUserData({
                          name: user.nama,
                          email: user.email,
                          phone: '',
                          registrationDate: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                        });

                        if (user.role === 'admin') {
                          setUserRole('admin');
                          setIsLoggedIn(true);
                          setShowLoginModal(false);
                          setCurrentView('admin-dashboard' as any);
                          setAdminTab('dashboard');
                        } else {
                          setProfileForm(p => ({ ...p, fullName: user.nama, email: user.email }));
                          setUserRole('user');
                          setIsLoggedIn(true);
                          setShowLoginModal(false);
                          setLoginError('');
                          setCurrentView('dashboard');
                          setDashboardTab('dashboard');
                        }
                        window.scrollTo(0, 0);
                      } catch (err: any) {
                        setLoginError(err.message || 'Email atau password yang Anda masukkan salah.');
                      } finally {
                        setLoginLoading(false);
                      }
                    }}
                  >
                    <div>
                      <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                        <input
                          type="email"
                          name="email"
                          required
                          className="w-full pl-12 pr-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Password</label>
                      <div className="relative">
                        <Shield className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                        <input
                          type="password"
                          name="password"
                          required
                          className="w-full pl-12 pr-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                          placeholder="••••••••"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-[#0066cc] border-[#e2e8f0] rounded focus:ring-[#0066cc]" />
                        <span className="text-sm text-[#64748b]">Ingat saya</span>
                      </label>
                      <button type="button" className="text-sm text-[#0066cc] font-semibold hover:underline">
                        Lupa password?
                      </button>
                    </div>

                    <AnimatePresence>
                      {loginError && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          className="flex items-start gap-2.5 px-4 py-3 bg-red-50 border border-red-200 rounded-xl"
                        >
                          <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-red-700 font-medium">{loginError}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full px-8 py-4 bg-gradient-to-r from-[#1a1a2e] via-[#2d2d4a] to-[#1a1a2e] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <User className="w-5 h-5" />
                      Masuk
                    </motion.button>

                    <div className="relative my-6">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-[#e2e8f0]"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-white text-[#64748b]">Atau masuk dengan</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* Google login button removed */}
                      {/* LinkedIn login button removed */}
                    </div>
                  </form>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Register Account Modal */}
      <AnimatePresence>
        {showRegisterAccountModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => { setShowRegisterAccountModal(false); setRegisterError(''); setRegisterSuccess(null); }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              {/* ── SUCCESS SCREEN ── */}
              {registerSuccess ? (
                <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a1a2e] mb-2">Akun Berhasil Dibuat!</h3>
                  <p className="text-[#64748b] mb-1">Selamat datang, <strong>{registerSuccess.name}</strong>!</p>
                  <p className="text-[#64748b] text-sm mb-8">Akun dengan email <strong>{registerSuccess.email}</strong> telah berhasil didaftarkan. Silakan masuk untuk mengakses dashboard Anda.</p>
                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
                    <button
                      onClick={() => {
                        setShowRegisterAccountModal(false);
                        setRegisterSuccess(null);
                        setRegisterError('');
                        setTimeout(() => setShowLoginModal(true), 200);
                      }}
                      className="flex-1 py-3.5 bg-gradient-to-r from-[#2563EB] to-[#4776E6] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <User className="w-4 h-4" />
                      Masuk Sekarang
                    </button>
                    <button
                      onClick={() => { setShowRegisterAccountModal(false); setRegisterSuccess(null); }}
                      className="flex-1 py-3.5 bg-[#f1f5f9] text-[#475569] font-semibold rounded-xl hover:bg-[#e2e8f0] transition-all"
                    >
                      Nanti
                    </button>
                  </div>
                </div>
              ) : (
              <div className="grid md:grid-cols-2">
                {/* Left Side */}
                <div className="hidden md:block relative bg-gradient-to-br from-[#1a1a2e] via-[#2d2d4a] to-[#1a1a2e] p-12">
                  <button
                    onClick={() => { setShowRegisterAccountModal(false); setRegisterError(''); }}
                    className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  <div className="h-full flex flex-col justify-center">
                    <div className="mb-8">
                      <div className="mb-6 bg-white p-3 rounded-xl inline-block">
                        <img src={logoSoloTechno} alt="Solo Techno Incubator" className="h-10 w-auto" />
                      </div>
                      <h2 className="text-3xl font-bold text-white mb-4">Bergabung Bersama Kami!</h2>
                      <p className="text-white/70 leading-relaxed">Buat akun untuk mengakses seluruh layanan Solo Techno Incubator: program inkubasi, mentoring, pengembangan bisnis, jejaring startup & UMKM, serta berbagai peluang kolaborasi.</p>
                    </div>
                    <div className="relative mb-8">
                      <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop" alt="Kolaborasi" className="rounded-2xl shadow-2xl w-full object-cover h-40" />
                    </div>
                    <div className="space-y-3">
                      {['Akses ke Program Inkubasi','Pendampingan Mentor Profesional','Jejaring Startup & UMKM','Peluang Pendanaan dan Kemitraan','Dashboard Peserta untuk memantau perkembangan'].map((benefit, i) => (
                        <div key={i} className="flex items-center gap-3 text-white/80">
                          <div className="w-5 h-5 rounded-full bg-[#10b981] flex items-center justify-center flex-shrink-0"><Check className="w-3 h-3 text-white" /></div>
                          <span className="text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side - Form */}
                <div className="p-8 md:p-10">
                  <button
                    onClick={() => { setShowRegisterAccountModal(false); setRegisterError(''); }}
                    className="md:hidden absolute top-4 right-4 text-[#64748b] hover:text-[#1a1a2e] transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  <div className="mb-6">
                    <div className="mb-4 md:hidden">
                      <img src={logoSoloTechno} alt="Solo Techno Incubator" className="h-10 w-auto" />
                    </div>
                    <h3 className="text-3xl font-bold text-[#1a1a2e] mb-2">Daftar Akun</h3>
                    <p className="text-[#64748b]">
                      Sudah memiliki akun?{' '}
                      <button
                        onClick={() => { setShowRegisterAccountModal(false); setRegisterError(''); setShowLoginModal(true); }}
                        className="text-[#0066cc] font-semibold hover:underline"
                      >
                        Masuk di sini
                      </button>
                    </p>
                  </div>

                  <form
                    className="space-y-4"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setRegisterError('');
                      const fd = new FormData(e.currentTarget);
                      const fullName  = (fd.get('fullName') as string).trim();
                      const email     = (fd.get('email') as string).trim().toLowerCase();
                      const whatsapp  = (fd.get('whatsapp') as string).trim();
                      const userType  = fd.get('userType') as string;
                      const password  = fd.get('password') as string;
                      const confirm   = fd.get('confirmPassword') as string;

                      // Validate password strength
                      const hasLetter = /[a-zA-Z]/.test(password);
                      const hasNumber = /[0-9]/.test(password);
                      if (password.length < 8 || !hasLetter || !hasNumber) {
                        setRegisterError('Password harus terdiri dari minimal 8 karakter dan mengandung huruf serta angka.');
                        return;
                      }
                      if (password !== confirm) {
                        setRegisterError('Konfirmasi password tidak sesuai.');
                        return;
                      }

                      setRegisterLoading(true);
                      try {
                        await registerUser(fullName, email, password);
                        setRegisterSuccess({ name: fullName, email });
                      } catch (err: any) {
                        setRegisterError(err.message || 'Registrasi gagal. Silakan coba lagi.');
                      } finally {
                        setRegisterLoading(false);
                      }
                    }}
                  >
                    {/* Nama Lengkap */}
                    <div>
                      <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Nama Lengkap <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                        <input type="text" name="fullName" required className="w-full pl-12 pr-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors" placeholder="John Doe" />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Email <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                        <input type="email" name="email" required className="w-full pl-12 pr-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors" placeholder="john@example.com" />
                      </div>
                    </div>

                    {/* Nomor WhatsApp */}
                    <div>
                      <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Nomor WhatsApp <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                        <input type="tel" name="whatsapp" required className="w-full pl-12 pr-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors" placeholder="+62 812 3456 7890" />
                      </div>
                    </div>

                    {/* Jenis Pengguna */}
                    <div>
                      <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Jenis Pengguna <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                        <select name="userType" required className="w-full pl-12 pr-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors appearance-none">
                          <option value="">Pilih jenis pengguna</option>
                          <option value="startup">Startup</option>
                          <option value="umkm">UMKM</option>
                          <option value="mahasiswa">Mahasiswa</option>
                          <option value="peneliti">Peneliti</option>
                          <option value="umum">Umum</option>
                        </select>
                      </div>
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Password <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                        <input type="password" name="password" required className="w-full pl-12 pr-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors" placeholder="Min. 8 karakter, huruf & angka" />
                      </div>
                    </div>

                    {/* Konfirmasi Password */}
                    <div>
                      <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Konfirmasi Password <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" />
                        <input type="password" name="confirmPassword" required className="w-full pl-12 pr-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors" placeholder="Ulangi password Anda" />
                      </div>
                    </div>

                    {/* Validation error */}
                    <AnimatePresence>
                      {registerError && (
                        <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                          className="flex items-start gap-2.5 px-4 py-3 bg-red-50 border border-red-200 rounded-xl"
                        >
                          <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-red-700 font-medium">{registerError}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Terms */}
                    <div className="flex items-start gap-3">
                      <input type="checkbox" id="agreeTerms" required className="mt-1 w-4 h-4 text-[#0066cc] border-[#e2e8f0] rounded focus:ring-[#0066cc] flex-shrink-0" />
                      <label htmlFor="agreeTerms" className="text-sm text-[#64748b] cursor-pointer leading-snug">
                        Saya menyetujui <span className="text-[#0066cc] font-semibold cursor-pointer">Syarat &amp; Ketentuan</span> serta <span className="text-[#0066cc] font-semibold cursor-pointer">Kebijakan Privasi</span>
                      </label>
                    </div>

                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
                      className="w-full px-8 py-4 bg-gradient-to-r from-[#1a1a2e] via-[#2d2d4a] to-[#1a1a2e] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <UserPlus className="w-5 h-5" />
                      Daftar Akun
                    </motion.button>

                    <div className="relative my-4">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-[#e2e8f0]"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-white text-[#64748b]">Atau daftar menggunakan</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* Google login button removed */}
                      {/* LinkedIn login button removed */}
                    </div>
                  </form>
                </div>
              </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Registration Modal */}
      <AnimatePresence>
        {showRegistrationModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setShowRegistrationModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-[#1a1a2e]">Daftar Program Inkubasi</h3>
                <button
                  onClick={() => setShowRegistrationModal(false)}
                  className="text-[#64748b] hover:text-[#1a1a2e] transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <p className="text-[#64748b] mb-6">
                Isi form di bawah ini untuk mendaftar program inkubasi Batch 2026
              </p>

              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                setUserData({
                  name: formData.get('name'),
                  email: formData.get('email'),
                  phone: formData.get('phone'),
                  startupName: formData.get('startupName'),
                  stage: formData.get('stage'),
                  description: formData.get('description'),
                  registrationDate: new Date().toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })
                });
                setUserRole('user');
                setIsLoggedIn(true);
                setShowRegistrationModal(false);
                setCurrentView('dashboard');
                setDashboardTab('profil');
                window.scrollTo(0, 0);
              }}>
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Telepon</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                    placeholder="+62 812 3456 7890"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Nama Startup</label>
                  <input
                    type="text"
                    name="startupName"
                    required
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                    placeholder="TechFlow Indonesia"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Stage Startup</label>
                  <select name="stage" required className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors">
                    <option>Idea Stage</option>
                    <option>MVP Stage</option>
                    <option>Early Stage</option>
                    <option>Growth Stage</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Deskripsi Singkat</label>
                  <textarea
                    rows={3}
                    name="description"
                    required
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors resize-none"
                    placeholder="Ceritakan tentang startup Anda..."
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#f97316] to-[#ea580c] text-white font-bold rounded-xl shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Kirim Pendaftaran
                  <Send className="w-5 h-5" />
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Consultation Modal */}
      <AnimatePresence>
        {showConsultModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setShowConsultModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#1a1a2e] mb-1">Konsultasi Gratis</h3>
                  <p className="text-sm text-[#64748b]">Diskusikan ide bisnis Anda dengan expert kami</p>
                </div>
                <button
                  onClick={() => setShowConsultModal(false)}
                  className="text-[#64748b] hover:text-[#1a1a2e] transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                alert('Terima kasih! Tim kami akan menghubungi Anda dalam 1x24 jam.');
                setShowConsultModal(false);
              }}>
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Nomor WhatsApp</label>
                  <input
                    type="tel"
                    name="whatsapp"
                    required
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                    placeholder="+62 812 3456 7890"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Topik Konsultasi</label>
                  <select
                    name="topic"
                    required
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                  >
                    <option value="">Pilih topik konsultasi</option>
                    <option>Business Model & Strategy</option>
                    <option>Product Development</option>
                    <option>Fundraising & Investment</option>
                    <option>Marketing & Growth</option>
                    <option>Legal & Compliance</option>
                    <option>Program Inkubasi</option>
                    <option>Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Ceritakan Tentang Bisnis/Ide Anda</label>
                  <textarea
                    rows={4}
                    name="message"
                    required
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors resize-none"
                    placeholder="Jelaskan singkat tentang bisnis atau ide yang ingin Anda konsultasikan..."
                  ></textarea>
                </div>

                <div className="bg-[#f0f9ff] border-2 border-[#0066cc]/20 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0066cc] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-[#1a1a2e] font-semibold mb-1">Gratis & Tanpa Kewajiban</p>
                      <p className="text-xs text-[#64748b]">
                        Sesi konsultasi 30-45 menit dengan expert kami. Tidak ada biaya atau kewajiban untuk bergabung dengan program.
                      </p>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#0066cc] to-[#4776E6] text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Jadwalkan Konsultasi
                  <Calendar className="w-5 h-5" />
                </motion.button>

                <p className="text-center text-xs text-[#64748b]">
                  Tim kami akan menghubungi Anda dalam 1x24 jam untuk mengatur jadwal konsultasi
                </p>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Program Detail Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedProgram(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#f97316] to-[#ea580c] rounded-2xl flex items-center justify-center text-white">
                    {selectedProgram.icon}
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-[#1a1a2e]">{selectedProgram.title}</h3>
                    <p className="text-[#64748b]">Durasi: {selectedProgram.duration}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProgram(null)}
                  className="text-[#64748b] hover:text-[#1a1a2e] transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-bold text-[#1a1a2e] mb-3">Deskripsi Program</h4>
                  <p className="text-[#64748b] leading-relaxed">{selectedProgram.fullDescription}</p>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-[#1a1a2e] mb-3">Yang Akan Anda Dapatkan</h4>
                  <div className="space-y-2">
                    {selectedProgram.benefits.map((benefit: string, index: number) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                        <span className="text-[#64748b]">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-[#1a1a2e] mb-3">Fitur Program</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedProgram.features.map((feature: string, index: number) => (
                      <div key={index} className="px-4 py-3 bg-[#f0f9ff] text-[#0066cc] rounded-xl text-sm font-medium">
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    const prog = selectedProgram;
                    setSelectedProgram(null);
                    handleDaftarProgram(prog);
                  }}
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#f97316] to-[#ea580c] text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2"
                >
                  Daftar Program Ini
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && shareContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-md w-full"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-[#1a1a2e]">Bagikan Artikel</h3>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="text-[#64748b] hover:text-[#1a1a2e] transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <p className="text-[#64748b] mb-6">Pilih platform untuk membagikan artikel ini</p>

              <div className="grid grid-cols-2 gap-4">
                {/* WhatsApp */}
                <button
                  onClick={() => {
                    const text = encodeURIComponent(`${shareContent.title}\n\n${shareContent.text}\n\n`);
                    const url = encodeURIComponent(shareContent.url);
                    window.open(`https://wa.me/?text=${text}${url}`, '_blank');
                    setShowShareModal(false);
                  }}
                  className="flex flex-col items-center gap-3 p-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 rounded-xl transition-all"
                >
                  <MessageSquare className="w-8 h-8 text-[#25D366]" />
                  <span className="font-semibold text-[#1a1a2e]">WhatsApp</span>
                </button>

                {/* Facebook */}
                <button
                  onClick={() => {
                    const url = encodeURIComponent(shareContent.url);
                    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
                    setShowShareModal(false);
                  }}
                  className="flex flex-col items-center gap-3 p-4 bg-[#1877F2]/10 hover:bg-[#1877F2]/20 rounded-xl transition-all"
                >
                  <svg className="w-8 h-8 text-[#1877F2]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span className="font-semibold text-[#1a1a2e]">Facebook</span>
                </button>

                {/* Twitter/X */}
                <button
                  onClick={() => {
                    const text = encodeURIComponent(shareContent.title);
                    const url = encodeURIComponent(shareContent.url);
                    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
                    setShowShareModal(false);
                  }}
                  className="flex flex-col items-center gap-3 p-4 bg-[#1DA1F2]/10 hover:bg-[#1DA1F2]/20 rounded-xl transition-all"
                >
                  <Twitter className="w-8 h-8 text-[#1DA1F2]" />
                  <span className="font-semibold text-[#1a1a2e]">Twitter</span>
                </button>

                {/* LinkedIn */}
                <button
                  onClick={() => {
                    const url = encodeURIComponent(shareContent.url);
                    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
                    setShowShareModal(false);
                  }}
                  className="flex flex-col items-center gap-3 p-4 bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 rounded-xl transition-all"
                >
                  <Linkedin className="w-8 h-8 text-[#0A66C2]" />
                  <span className="font-semibold text-[#1a1a2e]">LinkedIn</span>
                </button>

                {/* Telegram */}
                <button
                  onClick={() => {
                    const text = encodeURIComponent(shareContent.title);
                    const url = encodeURIComponent(shareContent.url);
                    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank');
                    setShowShareModal(false);
                  }}
                  className="flex flex-col items-center gap-3 p-4 bg-[#0088cc]/10 hover:bg-[#0088cc]/20 rounded-xl transition-all"
                >
                  <Send className="w-8 h-8 text-[#0088cc]" />
                  <span className="font-semibold text-[#1a1a2e]">Telegram</span>
                </button>

                {/* Copy Link */}
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(shareContent.url).then(() => {
                      alert('Link berhasil disalin ke clipboard!');
                      setShowShareModal(false);
                    });
                  }}
                  className="flex flex-col items-center gap-3 p-4 bg-[#64748b]/10 hover:bg-[#64748b]/20 rounded-xl transition-all"
                >
                  <Globe className="w-8 h-8 text-[#64748b]" />
                  <span className="font-semibold text-[#1a1a2e]">Copy Link</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auth Gate Modal */}
      <AnimatePresence>
        {showAuthGateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4"
            onClick={() => setShowAuthGateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#0066cc] to-[#4776E6] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#1a1a2e] mb-3">Akun Diperlukan</h3>
                <p className="text-[#64748b] leading-relaxed">
                  Untuk mengikuti Program Solo Techno Incubator, Anda perlu memiliki akun terlebih dahulu. Silakan daftar akun atau masuk jika sudah memiliki akun.
                </p>
              </div>

              {pendingProgram && (
                <div className="bg-[#f0f9ff] border border-[#0066cc]/20 rounded-xl p-4 mb-6 flex items-start gap-3">
                  <Rocket className="w-5 h-5 text-[#0066cc] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#1a1a2e]">Program yang dituju:</p>
                    <p className="text-sm text-[#0066cc] font-medium">{pendingProgram.title}</p>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowAuthGateModal(false);
                    setShowRegisterAccountModal(true);
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-[#1a1a2e] to-[#2d2d4a] text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                >
                  <UserPlus className="w-5 h-5" />
                  Daftar Akun
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowAuthGateModal(false);
                    setShowLoginModal(true);
                  }}
                  className="w-full py-3.5 bg-white border-2 border-[#0066cc] text-[#0066cc] font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-[#f0f9ff] transition-all"
                >
                  <User className="w-5 h-5" />
                  Masuk
                </motion.button>
                <button
                  onClick={() => setShowAuthGateModal(false)}
                  className="text-sm text-[#64748b] hover:text-[#1a1a2e] transition-colors text-center mt-1"
                >
                  Lanjutkan tanpa akun
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-64">
                 <img
                  src={selectedProduct.image || image_OIP}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-[#1a1a2e] hover:bg-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-[#0066cc] text-white rounded-full text-xs font-bold">
                    {selectedProduct.category || selectedProduct.bidangUsaha}
                  </span>
                  <span className="px-3 py-1 bg-[#10b981] text-white rounded-full text-xs font-bold">
                    {selectedProduct.metrics || selectedProduct.tenantType}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-[#1a1a2e] mb-2">{selectedProduct.name}</h2>
                    <p className="text-[#64748b]">{selectedProduct.description}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-[#1a1a2e] mb-3">Tentang Produk / Layanan</h4>
                    <p className="text-[#64748b] leading-relaxed">{selectedProduct.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-[#e2e8f0]">
                    <div>
                      <p className="text-sm text-[#64748b] mb-1">Nama Tenant</p>
                      <p className="font-semibold text-[#1a1a2e]">{selectedProduct.tenantName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#64748b] mb-1">Jenis Tenant</p>
                      <p className="font-semibold text-[#1a1a2e]">{selectedProduct.tenantType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#64748b] mb-1">Bidang Usaha</p>
                      <p className="font-semibold text-[#1a1a2e]">{selectedProduct.bidangUsaha}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#64748b] mb-1">Lokasi</p>
                      <p className="font-semibold text-[#1a1a2e]">{selectedProduct.location}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-6">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => window.open(selectedProduct.website, '_blank')}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-[#0066cc] to-[#4776E6] text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2"
                    >
                      <Globe className="w-5 h-5" />
                      Kunjungi Website
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setShareContent({
                          title: selectedProduct.name,
                          text: selectedProduct.description,
                          url: selectedProduct.website
                        });
                        setSelectedProduct(null);
                        setShowShareModal(true);
                      }}
                      className="px-6 py-3 bg-[#f0f9ff] text-[#0066cc] font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-[#e0f2fe] transition-colors"
                    >
                      <Share2 className="w-5 h-5" />
                      Bagikan
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Article Detail Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-64">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-[#1a1a2e] hover:bg-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-[#0066cc] text-white rounded-full text-xs font-bold">
                    {selectedArticle.category}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <h2 className="text-3xl font-bold text-[#1a1a2e] mb-4">{selectedArticle.title}</h2>

                <div className="flex items-center gap-6 text-sm text-[#64748b] mb-6 pb-6 border-b border-[#e2e8f0]">
                  <span>{selectedArticle.author}</span>
                  <span>{selectedArticle.date}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{selectedArticle.readTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{selectedArticle.views}</span>
                  </div>
                </div>

                <div className="prose prose-lg max-w-none">
                  <p className="text-[#64748b] leading-relaxed mb-6">{selectedArticle.content}</p>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-[#e2e8f0]">
                  <button
                    onClick={() => {
                      // Toggle like functionality (you can add state to track if liked)
                      alert('Terima kasih sudah menyukai artikel ini!');
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-[#f0f9ff] text-[#0066cc] rounded-lg hover:bg-[#e0f2fe] transition-colors"
                  >
                    <Heart className="w-5 h-5" />
                    <span className="font-medium">Suka</span>
                  </button>
                  <button
                    onClick={() => {
                      setShareContent({
                        title: selectedArticle.title,
                        text: selectedArticle.excerpt,
                        url: window.location.href
                      });
                      setShowShareModal(true);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-[#f0f9ff] text-[#0066cc] rounded-lg hover:bg-[#e0f2fe] transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                    <span className="font-medium">Bagikan</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Event Section */}
      <section id="event" className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            
            <h2 className="text-4xl lg:text-6xl font-bold mb-6"> <span className="text-[#f97316]">Event & Kegiatan </span><span className="text-[#0066cc]">Kami</span></h2>
            <p className="text-xl text-[#64748b] max-w-3xl mx-auto">
              Berbagai acara dan kegiatan untuk networking, learning, dan collaboration
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(apiEvents.length > 0
              ? apiEvents.map((e: any) => ({
                  image: e.image?.startsWith('http') ? e.image : `/${e.image}`,
                  title: e.name || e.title,
                  date: e.date || new Date(e.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
                  location: e.location || 'Solo Technopark',
                  description: e.description || '',
                  attendees: e.participant ? `${e.participant}+` : '50+',
                }))
              : [
                  { image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop", title: "Demo Day 2026", date: "15 Juni 2026", location: "Solo Technopark", description: "Acara pitching startup ke 100+ investor dan corporate partners untuk mencari funding dan partnership", attendees: "150+" },
                  { image: startupBootcampImage, title: "Startup Bootcamp", date: "1-3 Juli 2026", location: "Solo Technopark", description: "Workshop intensif 3 hari tentang product development, marketing, dan fundraising", attendees: "80+" },
                  { image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop", title: "Founder Meetup", date: "20 Juni 2026", location: "Solo Technopark", description: "Networking session bulanan dengan fellow founders untuk sharing pengalaman dan kolaborasi", attendees: "60+" },
                  { image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&h=600&fit=crop", title: "Workshop Digital Marketing", date: "25 Juni 2026", location: "Solo Technopark", description: "Pelatihan intensif digital marketing untuk startup: SEO, social media, dan content strategy", attendees: "50+" },
                  { image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop", title: "Tech Talk: AI & Automation", date: "5 Juli 2026", location: "Online & Hybrid", description: "Webinar series tentang implementasi AI dan automation untuk efisiensi bisnis startup", attendees: "100+" },
                  { image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=600&fit=crop", title: "Business Model Canvas Workshop", date: "10 Juli 2026", location: "Solo Technopark", description: "Workshop hands-on untuk merancang dan validasi business model canvas startup Anda", attendees: "40+" },
                  { image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&h=600&fit=crop", title: "Investor Speed Dating", date: "18 Juli 2026", location: "Solo Technopark", description: "Kesempatan bertemu langsung dengan 20+ angel investors dalam format speed dating", attendees: "30+" },
                  { image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop", title: "Product Development Masterclass", date: "25 Juli 2026", location: "Solo Technopark", description: "Masterclass dari product expert tentang cara membangun produk yang disukai user", attendees: "70+" },
                  { image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop", title: "Financial Management for Startup", date: "2 Agustus 2026", location: "Solo Technopark", description: "Workshop keuangan untuk founder: budgeting, cash flow, dan financial planning", attendees: "45+" },
                  { image: "https://images.unsplash.com/photo-1558403194-611308249627?w=800&h=600&fit=crop", title: "Legal Clinic Startup", date: "8 Agustus 2026", location: "Solo Technopark", description: "Konsultasi gratis legal untuk startup: pendirian PT, HAKI, dan perjanjian bisnis", attendees: "35+" },
                  { image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&h=600&fit=crop", title: "Cyber Security for Business", date: "15 Agustus 2026", location: "Solo Technopark", description: "Workshop cyber security: cara melindungi data dan sistem bisnis dari ancaman", attendees: "55+" },
                  { image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=600&fit=crop", title: "Coworking Day", date: "Setiap Hari Kerja", location: "Solo Technopark", description: "Akses workspace gratis untuk startup alumni inkubasi dengan fasilitas lengkap", attendees: "Open" },
                ]
            ).map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group bg-white border-2 border-[#e2e8f0] hover:border-[#0066cc] rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 px-4 py-2 bg-[#f97316] text-white rounded-full text-sm font-bold">
                    {event.attendees} Peserta
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2 text-[#64748b] text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#64748b] text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a1a2e] mb-3">{event.title}</h3>
                  <p className="text-[#64748b] mb-6">{event.description}</p>
                  <button
                    onClick={() => handleDaftarProgram()}
                    className="px-6 py-3 bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-xl transition-all flex items-center gap-2"
                  >
                    Daftar Event Ini
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentor & Team Section */}
      <section id="mentor" className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          {/* Mentor Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-[#0066cc]">Mentor</span>{' '}
              <span className="text-[#f97316]">Dengan Kompetensi Tinggi</span>
            </h2>
            <p className="text-lg text-[#1a1a2e] max-w-4xl mx-auto leading-relaxed">
              Kami menawarkan mentor yang berpengalaman dan terbaik di bidangnya, membantu peserta inkubasi dalam mengembangkan strategi bisnis dan mengatasi tantangan
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-20">
            {(apiMentors.length > 0
              ? apiMentors.map((m: any) => ({
                  name: m.name,
                  role: m.position || 'Mentor',
                  image: m.photo?.startsWith('http') ? m.photo : `/${m.photo}`,
                }))
              : [
                  { name: "Yohannes Widya Santoso", role: "Mentor Solocom", image: mentorYohannes },
                  { name: "Soekma Agus Sulistyo", role: "Mentor Solocom", image: mentorSoekma },
                  { name: "Muhammad Said", role: "Mentor Solocom", image: mentorMuhammad }
                ]
            ).map((mentor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative inline-block mb-6">
                  <div className="w-48 h-48 rounded-full overflow-hidden border-8 border-[#e0f2fe] mx-auto shadow-xl">
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#1a1a2e] mb-2">{mentor.name}</h3>
                <p className="text-[#64748b]">{mentor.role}</p>
              </motion.div>
            ))}
          </div>

          {/* Team Section - Org Chart */}
          <div className="bg-gradient-to-br from-[#0066cc] to-[#4776E6] rounded-3xl p-10 lg:p-16 overflow-hidden">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-2">
                <span className="text-white">Tim SDM</span>{' '}
                <span className="text-[#f97316]">Inkubator</span>
              </h2>
              <p className="text-white/70 text-base tracking-widest uppercase">Struktur Organisasi</p>
            </motion.div>

            <div className="flex flex-col items-center">

              {/* Reusable avatar */}
              {[
                { photo: photoYuziz,    label: "Kepala Inkubator Bisnis dan Teknologi Solo Technopark", name: "Yuziz Cahyantoro, NS. S.T., M.T.", border: "border-white",        labelBorder: "border-white/30",        delay: 0   },
                { photo: photoSusilo,   label: "Manager Dukungan Bisnis Pelayanan dan Pengembangan",    name: "Susilo Budi Arianto",              border: "border-white/70",     labelBorder: "border-white/30",        delay: 0.1 },
                { photo: photoAbednego, label: "Kepala Divisi Inkubator Bisnis dan Teknologi Solo Technopark", name: "Abednego Danu Setyawan",   border: "border-[#f97316]",    labelBorder: "border-[#f97316]/60",    delay: 0.2 },
              ].map((person, idx) => (
                <div key={idx} className="flex flex-col items-center w-full">
                  <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: person.delay }} className="flex flex-col items-center">
                    <div className={`w-24 h-24 rounded-full overflow-hidden border-4 ${person.border} shadow-xl flex-shrink-0 bg-white`}>
                      <img src={person.photo} alt={person.name} className="w-full h-full object-cover object-[center_10%] scale-[1.15]" />
                    </div>
                    <div className={`mt-3 bg-white/20 border ${person.labelBorder} rounded-xl px-5 py-2.5 text-center w-72`}>
                      <p className="text-white/65 text-[11px] leading-snug mb-1 text-[#ffa939e3]">{person.label}</p>
                      <p className="text-white font-bold text-sm">{person.name}</p>
                    </div>
                  </motion.div>
                  {idx < 2 && <div className="w-px h-8 bg-white/35" />}
                </div>
              ))}

              {/* Vertical stem to staff rail */}
              <div className="w-px h-8 bg-white/35" />

              {/* Staff row */}
              <div className="w-full max-w-3xl">
                <div className="relative flex items-start justify-around">
                  <div className="absolute top-0 left-[12.5%] right-[12.5%] h-px bg-white/35" />
                  {[
                    { photo: photoRidho,     name: "Ridho Adi Prabowo", role: "Staf Pelatihan dan Konsultasi"    },
                    { photo: photoPrasetyo,  name: "Prasetyo Okmana",   role: "Staf Pengembangan Jaringan Usaha" },
                    { photo: photoVeronika,  name: "Veronika Reni",     role: "Staf Administrasi dan Keuangan"   },
                    { photo: photoBudiharto, name: "Budiharto",          role: "Staf Layanan Teknologi"           },
                  ].map((s, idx) => (
                    <motion.div key={idx} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + idx * 0.08 }} className="flex flex-col items-center">
                      <div className="w-px h-8 bg-white/35" />
                      <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#FBD786]/80 shadow-md flex-shrink-0 bg-white">
                        <img src={s.photo} alt={s.name} className="w-full h-full object-cover object-[center_10%] scale-[1.15]" />
                      </div>
                      <div className="mt-2 bg-[#FBD786]/15 border border-[#FBD786]/40 rounded-xl px-2 py-2 text-center w-[130px]">
                        <p className="text-[#FBD786] text-[10px] leading-tight mb-1">{s.role}</p>
                        <p className="text-white font-bold text-[11px] leading-tight">{s.name}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Partner & Tenant Section */}
      <section id="partner" className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-4xl lg:text-6xl font-bold mb-6"><span className="text-[#f97316]">Mitra Kami</span></h2>
            <p className="text-lg text-[#1a1a2e] max-w-4xl mx-auto leading-relaxed">
              Kami bekerja sama dengan berbagai mitra untuk membangun ekosistem bisnis yang kuat, memperkenalkan peserta inkubasi kepada mitra bisnis baru, dan membantu mitra menemukan peluang bisnis baru
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 items-center">
            {(apiPartners.length > 0
              ? apiPartners.map((p: any) => ({
                  logo: p.logo?.startsWith('http') ? p.logo : `/${p.logo}`,
                  alt: p.name,
                }))
              : [
                  { logo: logoBRIN, alt: "BRIN" },
                  { logo: logoKEMENKOPUKM, alt: "KEMENKOPUKM" },
                  { logo: logoKemenperin, alt: "Kementerian Perindustrian" },
                  { logo: logoSetneg, alt: "Kementerian Sekretariat Negara" },
                  { logo: logoKOMINFO, alt: "KOMINFO" },
                  { logo: logoRISTEKDIKTI, alt: "RISTEKDIKTI" },
                  { logo: logoUniversitas, alt: "Universitas Partner" },
                  { logo: logoASTPi, alt: "ASTPI" },
                ]
            ).map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl border-2 border-[#e2e8f0] hover:border-[#0066cc] transition-all duration-300 hover:shadow-lg"
              >
                <div className="h-24 flex items-center justify-center mb-3">
                  <img src={partner.logo} alt={partner.alt} className="h-full w-auto object-contain" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tenant Section */}
          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-[#0066cc] to-[#4776E6] rounded-3xl p-12 text-center"
            >
              <h3 className="text-3xl lg:text-5xl font-bold mb-6"><span className="text-white">Profil Tenant</span></h3>
              <p className="text-lg text-white/90 max-w-4xl mx-auto mb-12 leading-relaxed">
                Kami menciptakan lingkungan yang kolaboratif dan inklusif, dengan menyediakan kesempatan bagi peserta inkubasi untuk berkolaborasi, berbagi ide dan pengalaman, serta membangun jaringan bisnis yang kuat.
              </p>

              <div className="flex flex-wrap justify-center gap-8 mb-10 max-w-3xl mx-auto">
                {(apiTenants.length > 0
                  ? apiTenants.map((t: any) => ({
                      logo: t.logo?.startsWith('http') ? t.logo : `/${t.logo}`,
                      alt: t.name,
                      tenantName: t.name,
                      websiteUrl: t.website || '#',
                    }))
                  : [
                      { logo: logoKedaiMondi, alt: "Kedai Mondi", tenantName: "Kedai Mondi", websiteUrl: "https://solotechnopark.id/tenant/kedai-mondi" },
                      { logo: logoKonconeNganti, alt: "Koncone Ngemil", tenantName: "Koncone Ngemil", websiteUrl: "https://konconengemil.com/" },
                      { logo: logoWedangBarokah, alt: "Wedang Empon-Empon Barokah", tenantName: "Wedang Barokah", websiteUrl: "https://solotechnopark.id/tenant/wedang-barokah" },
                    ]
                ).map((tenant, index) => (
                  <motion.div
                    key={index}
                    onClick={() => handleTenantLogoClick(tenant.tenantName, tenant.websiteUrl)}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center justify-center p-6 bg-white rounded-2xl transition-all duration-300 hover:shadow-2xl w-52 cursor-pointer"
                  >
                    <div className="w-40 h-40 flex items-center justify-center">
                      <img src={tenant.logo} alt={tenant.alt} className="max-w-full max-h-full object-contain" />
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { setCurrentView('tenant-directory' as any); window.scrollTo(0, 0); }}
                className="px-8 py-3 bg-white text-[#0066cc] font-bold rounded-xl hover:bg-white/90 transition-all shadow-lg"
              >Lihat Selengkapnya</motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product/Portfolio Section */}
      <section id="product" className="py-16 px-6 lg:px-8 bg-gradient-to-br from-[#f8fafc] to-white">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="text-[#f97316]">Produk & Portofolio </span>
              <span className="text-[#0066cc]">Tenant</span>
            </h2>
            <p className="text-xl text-[#64748b] max-w-3xl mx-auto">
              Startup dan UMKM binaan Solo Techno Incubator yang telah berkembang dan berinovasi
            </p>
          </motion.div>

          {/* Search and Filter Section */}
          <div className="mb-8 space-y-4">
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
              <input
                type="text"
                placeholder="Cari produk, tenant, atau bidang usaha..."
                value={productSearchQuery}
                onChange={(e) => setProductSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border-2 border-[#e2e8f0] rounded-2xl focus:border-[#0066cc] focus:outline-none transition-colors text-[#1a1a2e] placeholder-[#94a3b8] shadow-sm"
              />
            </div>

            {/* Jenis Tenant Filter */}
            <div className="flex flex-col items-center gap-2">
              <p className="text-xs font-semibold text-[#64748b] uppercase tracking-widest">Jenis Tenant</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Semua', 'Startup', 'UMKM'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedTenantType(type)}
                    className={`px-5 py-2 rounded-full font-semibold text-sm transition-all ${
                      selectedTenantType === type
                        ? 'bg-[#0066cc] text-white shadow-md'
                        : 'bg-white text-[#64748b] border-2 border-[#e2e8f0] hover:border-[#0066cc] hover:text-[#0066cc]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Bidang Usaha Filter */}
            <div className="flex flex-col items-center gap-2">
              <p className="text-xs font-semibold text-[#64748b] uppercase tracking-widest">Bidang Usaha</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Semua', 'Fashion', 'Kuliner', 'Kerajinan', 'Jasa', 'Teknologi Digital'].map((bidang) => (
                  <button
                    key={bidang}
                    onClick={() => setSelectedBidang(bidang)}
                    className={`px-5 py-2 rounded-full font-semibold text-sm transition-all ${
                      selectedBidang === bidang
                        ? 'bg-[#f97316] text-white shadow-md'
                        : 'bg-white text-[#64748b] border-2 border-[#e2e8f0] hover:border-[#f97316] hover:text-[#f97316]'
                    }`}
                  >
                    {bidang}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(() => {
              const allProducts = apiProducts.length > 0
                ? apiProducts.map((p: any) => ({
                    image: p.image?.startsWith('http') ? p.image : `/${p.image}`,
                    name: p.name,
                    tenantName: p.tenant?.name || p.tenantName || p.name,
                    tenantType: p.tenant?.category?.name || p.tenantType || 'UMKM',
                    bidangUsaha: p.category?.name || p.bidangUsaha || 'Lainnya',
                    description: p.description || '',
                    location: p.location || 'Surakarta',
                  }))
                : ALL_PRODUCTS;

              const filteredProducts = allProducts.filter((p) => {
                const q = productSearchQuery.toLowerCase();
                const matchSearch = q === '' ||
                  p.name.toLowerCase().includes(q) ||
                  p.tenantName.toLowerCase().includes(q) ||
                  p.bidangUsaha.toLowerCase().includes(q) ||
                  p.description.toLowerCase().includes(q);
                const matchType = selectedTenantType === 'Semua' || p.tenantType === selectedTenantType;
                const matchBidang = selectedBidang === 'Semua' || p.bidangUsaha === selectedBidang;
                return matchSearch && matchType && matchBidang;
              });

              const bidangColorMap: Record<string, string> = {
                'Fashion': 'bg-pink-100 text-pink-700',
                'Kuliner': 'bg-amber-100 text-amber-700',
                'Kerajinan': 'bg-emerald-100 text-emerald-700',
                'Jasa': 'bg-purple-100 text-purple-700',
                'Teknologi Digital': 'bg-blue-100 text-blue-700',
              };

              return filteredProducts.length > 0 ? filteredProducts.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  whileHover={{ y: -6 }}
                  className="group bg-white border-2 border-[#e2e8f0] hover:border-[#0066cc] rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full backdrop-blur-sm ${product.tenantType === 'Startup' ? 'bg-[#0066cc] text-white' : 'bg-[#f97316] text-white'}`}>
                        {product.tenantType}
                      </span>
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${bidangColorMap[product.bidangUsaha] || 'bg-gray-100 text-gray-700'}`}>
                        {product.bidangUsaha}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-[#1a1a2e] mb-1 leading-snug">{product.name}</h3>
                    <p className="text-[#64748b] text-sm mb-3 line-clamp-2 flex-1">{product.description}</p>
                    <div className="flex items-center gap-3 text-xs text-[#64748b] mb-4">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-[#0066cc]" />
                        {product.tenantName}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#f97316]" />
                        {product.location}
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="w-full py-2.5 bg-[#f0f9ff] hover:bg-[#0066cc] text-[#0066cc] hover:text-white border-2 border-[#0066cc]/20 hover:border-[#0066cc] rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 group/btn"
                    >
                      Lihat Detail
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-full text-center py-16">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-[#f1f5f9] rounded-full mb-6">
                    <Box className="w-10 h-10 text-[#64748b]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a1a2e] mb-3">Tenant Tidak Ditemukan</h3>
                  <p className="text-[#64748b] mb-6 max-w-sm mx-auto">
                    Tidak ada tenant yang sesuai dengan filter yang dipilih. Coba ubah kriteria pencarian Anda.
                  </p>
                  <button
                    onClick={() => {
                      setProductSearchQuery('');
                      setSelectedTenantType('Semua');
                      setSelectedBidang('Semua');
                    }}
                    className="px-6 py-3 bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-xl transition-all"
                  >
                    Reset Filter
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="text-[#f97316]">Bergabung dengan</span>{' '}
              <span className="text-[#0066cc]">Komunitas</span>
            </h2>
            <p className="text-xl text-[#64748b] max-w-3xl mx-auto mb-4">Berjejaring dan berkolaborasi dengan 200+ startup & UMKM</p>
            <div className="flex justify-center gap-6 text-sm text-[#64748b]">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#0066cc]" />
                <span><strong className="text-[#1a1a2e]">200+</strong> Founders Aktif</span>
              </div>
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-[#f97316]" />
                <span><strong className="text-[#1a1a2e]">50+</strong> Startup Alumni</span>
              </div>
              <div className="flex items-center gap-2">
                <Network className="w-5 h-5 text-[#10b981]" />
                <span><strong className="text-[#1a1a2e]">100+</strong> Event per Tahun</span>
              </div>
            </div>
          </motion.div>

          {/* Community Activities */}
          <div className="grid md:grid-cols-2 gap-8">
            {(apiCommunity.length > 0
              ? apiCommunity.map((c: any) => ({
                  image: c.image?.startsWith('http') ? c.image : `/${c.image}`,
                  title: c.title,
                  description: c.description || '',
                  features: ['Komunitas', 'Jejaring bisnis'],
                  linkUrl: c.linkUrl || '#',
                }))
              : [
                  { image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=600&fit=crop", title: "Komunitas UMKM berkembang", description: "Komunitas yang menjadi wadah bagi pelaku UMKM untuk belajar, berjejaring, dan mengembangkan usaha melalui kolaborasi, inovasi, serta meningkatkan kompetensi bisnis", features: ["24/7 akses", "Jejaring bisnis", "Pengalaman"] },
                  { image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=600&fit=crop", title: "Inovate Solo Hub", description: "Komunitas yang berfokus pada pengembangan inovasi, teknologi, dan kewirausahaan melalui kolaborasi antara start up, pelaku bisnis, UMKM, akademisi, dan industri", features: ["24/7 access", "Kemajuan bisnis", "Relasi", "Sharing pengalaman"] },
                  { image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop", title: "NextGen Solo Community", description: "Komunitas yang mendukung pengembangan start up, pelaku UMKM, dan wirausaha muda melalui kolaborasi, inovasi, serta peningkatan kapasitas bisnis", features: ["24/7 akses", "Sinergi", "Jejaring bisnis"] },
                  { image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=600&fit=crop", title: "Solo Creative City Network Community", description: "Jejaring komunitas ekonomi kreatif di Kota Surakarta yang berfokus pada pengembangan inovasi, kolaborasi, dan kewirausahaan melalui sinergi antara komunitas pelaku usaha.", features: ["24/7 akses", "Jejaring bisnis", "Peluang bisnis", "Produktivitas"] },
                ]
            ).map((community, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white border-2 border-[#e2e8f0] hover:border-[#0066cc] rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={community.image}
                    alt={community.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-[#1a1a2e] mb-3">{community.title}</h3>
                  <p className="text-[#64748b] mb-6 leading-relaxed">{community.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {community.features.map((feature, i) => (
                      <span key={i} className="px-3 py-1 bg-[#e0f2fe] text-[#0066cc] text-xs font-semibold rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => handleDaftarProgram()}
                    className="w-full px-6 py-3 bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    Bergabung Komunitas
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Insight Section */}
      <section id="insight" className="py-16 px-6 lg:px-8 bg-[#f8fafc]">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="px-4 py-2 bg-[#e0f2fe] text-[#0066cc] rounded-full text-sm font-semibold mb-4 inline-block">
              Insights & Articles
            </span>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="text-[#f97316]">Insight & Artikel</span>{' '}
              <span className="text-[#0066cc]">Terbaru</span>
            </h2>
            <p className="text-xl text-[#64748b] max-w-3xl mx-auto">Tips, strategi, dan insight tentang ekosistem bisnis</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
            {(() => {
              const articlesData = apiArticles.length > 0
                ? apiArticles.map((a: any) => ({
                    image: a.image?.startsWith('http') ? a.image : `/${a.image}`,
                    category: a.category || 'Artikel',
                    title: a.title,
                    excerpt: a.excerpt || a.description || '',
                    author: a.author || 'Admin',
                    date: a.date || new Date(a.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
                    readTime: a.readTime || '5 min',
                    views: a.views || '0',
                    content: a.content || a.description || '',
                  }))
                : allArticles;
              return (showAllArticles ? articlesData : articlesData.slice(0, 3)).map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group bg-white border-2 border-[#e2e8f0] hover:border-[#0066cc] rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl cursor-pointer"
                onClick={() => setSelectedArticle(article)}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#0066cc] text-white rounded-full text-xs font-bold">
                    {article.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1a1a2e] mb-3 line-clamp-2">{article.title}</h3>
                  <p className="text-[#64748b] mb-4 line-clamp-2">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-[#64748b] mb-4">
                    <span>{article.author}</span>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span>{article.views}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#e2e8f0]">
                    <span className="text-xs text-[#64748b]">{article.date}</span>
                    <button className="flex items-center gap-2 text-[#0066cc] hover:text-[#0052a3] font-semibold transition-colors text-sm">
                      Baca Selengkapnya
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ));
            })()}
          </div>

          {!showAllArticles && (
            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAllArticles(true)}
                className="px-10 py-4 bg-[#0066cc] hover:bg-[#0052a3] text-white font-bold rounded-xl transition-all flex items-center gap-2 mx-auto"
              >
                Lihat Semua Artikel
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          )}
        </div>
      </section>

      {/* Testimoni Section */}
      <section id="testimoni" className="py-16 px-6 lg:px-8 bg-gradient-to-br from-[#f8fafc] to-white">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="px-4 py-2 bg-[#e0f2fe] text-[#0066cc] rounded-full text-sm font-semibold mb-4 inline-block">
              Testimonials
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="text-[#f97316]">Testimoni Alumni</span>{' '}
              <span className="text-[#0066cc]">& Cerita Suksesnya</span>
            </h2>
            <p className="text-xl text-[#64748b] max-w-3xl mx-auto">
              Apa kata mereka yang telah bergabung dengan program inkubasi kami
            </p>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border-2 border-[#e2e8f0] hover:border-[#0066cc] rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-[#e0f2fe]"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-[#1a1a2e]">{testimonial.name}</h4>
                    <p className="text-sm text-[#64748b]">{testimonial.role}</p>
                    <p className="text-sm font-semibold text-[#0066cc]">{testimonial.company}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#f97316] text-[#f97316]" />
                  ))}
                </div>

                <p className="text-[#64748b] leading-relaxed italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>

          {/* Testimonial Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-gradient-to-br from-[#0066cc] to-[#4776E6] rounded-3xl p-8 lg:p-12">
              <h3 className="text-3xl font-bold text-white mb-4 text-center">Bagikan Pengalaman Anda</h3>
              <p className="text-white/90 text-center mb-8">
                Sudah mengikuti program kami? Bagikan testimoni Anda untuk menginspirasi founder lainnya
              </p>

              <form
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!isLoggedIn) {
                    setShowLoginModal(true);
                  } else {
                    // Submit testimonial logic here
                    alert('Testimoni berhasil dikirim! Terima kasih atas feedback Anda.');
                    e.currentTarget.reset();
                  }
                }}
              >
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-lg border-2 border-white/20 text-white placeholder-white/60 rounded-xl focus:border-white focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Role / Posisi</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-lg border-2 border-white/20 text-white placeholder-white/60 rounded-xl focus:border-white focus:outline-none transition-colors"
                    placeholder="Founder & CEO"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Nama Startup/Perusahaan</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-lg border-2 border-white/20 text-white placeholder-white/60 rounded-xl focus:border-white focus:outline-none transition-colors"
                    placeholder="TechFlow Indonesia"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all"
                      >
                        <Star className="w-6 h-6 text-white" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Testimoni Anda</label>
                  <textarea
                    rows={5}
                    required
                    className="w-full px-4 py-3 bg-white/10 backdrop-blur-lg border-2 border-white/20 text-white placeholder-white/60 rounded-xl focus:border-white focus:outline-none transition-colors resize-none"
                    placeholder="Ceritakan pengalaman Anda mengikuti program inkubasi di Solo Techno Incubator..."
                  ></textarea>
                </div>

                {!isLoggedIn && (
                  <div className="bg-[#f97316]/20 border-2 border-[#f97316]/40 rounded-xl p-4 flex items-start gap-3">
                    <Shield className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-white">
                      <span className="font-semibold">Login diperlukan untuk submit testimoni.</span> Anda akan diarahkan ke halaman login saat klik tombol submit.
                    </p>
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#FBD786] via-[#f97316] to-[#ea580c] text-white font-bold rounded-xl shadow-2xl hover:shadow-orange-500/50 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Kirim Testimoni
                  <Send className="w-5 h-5" />
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="px-4 py-2 bg-[#e0f2fe] text-[#0066cc] rounded-full text-sm font-semibold mb-4 inline-block">
              Contact Us
            </span>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="text-[#f97316]">Hubungi</span>{' '}
              <span className="text-[#0066cc]">Kami</span>
            </h2>
            <p className="text-xl text-[#64748b] max-w-3xl mx-auto">
              Ada pertanyaan? Tim kami siap membantu Anda
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-[#0066cc] to-[#4776E6] rounded-3xl p-12 text-white">
                <h3 className="text-3xl font-bold mb-8">Informasi Kontak</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/10 backdrop-blur-lg rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Alamat</div>
                      <div className="text-white/80">
                        Solo Technopark<br />
                        Jl. Ki Hajar Dewantara No. 19<br />
                        Surakarta, Jawa Tengah 57126
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/10 backdrop-blur-lg rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Email</div>
                      <a href="mailto:info.solotechnopark@gmail.com" className="text-white/80 hover:text-white transition-colors">
                        info.solotechnopark@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/10 backdrop-blur-lg rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Telepon</div>
                      <a href="tel:0271666628" className="text-white/80 hover:text-white transition-colors">
                        0271666628
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-12">
                  <div className="font-semibold mb-4">Follow Us</div>
                  <div className="flex gap-4">
                    {[
                      { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/company/solo-technopark/" },
                      { icon: <Twitter className="w-5 h-5" />, href: "https://x.com/Soloincubator" },
                      { icon: <Instagram className="w-5 h-5" />, href: "https://www.instagram.com/solotechnoincubator/" },
                      { icon: <Youtube className="w-5 h-5" />, href: "https://www.youtube.com/channel/UCqtTWpV2tExmQ1pQQLILd2Q" }
                    ].map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-white/10 backdrop-blur-lg hover:bg-white/20 rounded-xl flex items-center justify-center transition-all duration-200"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Nama Lengkap</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Telepon</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors"
                    placeholder="+62 812 3456 7890"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-2">Pesan</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#0066cc] focus:outline-none transition-colors resize-none"
                    placeholder="Tulis pesan Anda di sini..."
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#f97316] to-[#ea580c] text-white font-bold rounded-xl shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Kirim Pesan
                  <Send className="w-5 h-5" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Profile section removed — now exclusively in Dashboard */}
      {false && (
        <section id="profil" className="py-16 px-4 sm:px-6 lg:px-8 bg-[#f1f5f9]">
          <div className="max-w-2xl mx-auto">

            {/* ── Header Identity ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-sm border border-[#e2e8f0] p-8 mb-5 flex flex-col sm:flex-row items-center gap-6"
            >
              <div className="relative flex-shrink-0">
                <div className="w-24 h-24 bg-gradient-to-br from-[#2563EB] to-[#4776E6] rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-lg">
                  {profileForm.fullName
                    ? profileForm.fullName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
                    : userData.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) || 'U'}
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#10b981] rounded-full border-2 border-white flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              </div>
              <div className="text-center sm:text-left">
                <h2 className="text-xl font-bold text-[#1a1a2e] mb-0.5">
                  {profileForm.fullName || userData.name || 'Pengguna'}
                </h2>
                <p className="text-sm text-[#64748b] mb-2">{profileForm.email || userData.email || '-'}</p>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                  profileForm.userType === 'startup' ? 'bg-blue-100 text-blue-700' :
                  profileForm.userType === 'umkm' ? 'bg-orange-100 text-orange-700' :
                  profileForm.userType === 'mahasiswa' ? 'bg-green-100 text-green-700' :
                  profileForm.userType === 'peneliti' ? 'bg-purple-100 text-purple-700' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {profileForm.userType === 'startup' ? 'Startup' :
                   profileForm.userType === 'umkm' ? 'UMKM' :
                   profileForm.userType === 'mahasiswa' ? 'Mahasiswa' :
                   profileForm.userType === 'peneliti' ? 'Mentor / Peneliti' :
                   profileForm.userType ? profileForm.userType.charAt(0).toUpperCase() + profileForm.userType.slice(1) :
                   'Umum'}
                </span>
              </div>
            </motion.div>

            {/* ── Informasi Akun Card ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="bg-white rounded-3xl shadow-sm border border-[#e2e8f0] p-6 sm:p-8 mb-5"
            >
              <h3 className="text-base font-bold text-[#1a1a2e] mb-5 flex items-center gap-2">
                <div className="w-7 h-7 bg-[#e0f2fe] rounded-lg flex items-center justify-center">
                  <Settings className="w-3.5 h-3.5 text-[#2563EB]" />
                </div>
                Informasi Akun
              </h3>

              <div className="space-y-4">
                {/* Foto Profil */}
                <div className="flex items-center gap-4 p-4 bg-[#f8fafc] rounded-xl border border-[#e2e8f0]">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#4776E6] rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0">
                    {profileForm.fullName
                      ? profileForm.fullName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
                      : 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#64748b] mb-1">Foto Profil</p>
                    <label className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg cursor-pointer text-xs font-semibold transition-all ${
                      profileForm.photoUploaded
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'bg-[#e0f2fe] text-[#2563EB] hover:bg-blue-100'
                    }`}>
                      <input type="file" accept="image/*" className="hidden" onChange={() => setProfileForm(p => ({ ...p, photoUploaded: true }))} />
                      {profileForm.photoUploaded ? <><CheckCircle className="w-3.5 h-3.5" /> Foto Terunggah</> : 'Ganti Foto'}
                    </label>
                  </div>
                </div>

                {/* Nama Lengkap */}
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Nama Lengkap</label>
                  <input
                    type="text"
                    value={profileForm.fullName}
                    onChange={(e) => setProfileForm(p => ({ ...p, fullName: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none transition-colors text-sm"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Email</label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm(p => ({ ...p, email: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none transition-colors text-sm"
                    placeholder="email@contoh.com"
                  />
                </div>

                {/* WhatsApp */}
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Nomor WhatsApp</label>
                  <input
                    type="tel"
                    value={profileForm.whatsapp}
                    onChange={(e) => setProfileForm(p => ({ ...p, whatsapp: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none transition-colors text-sm"
                    placeholder="+62 812 3456 7890"
                  />
                </div>

                {/* Jenis Pengguna */}
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Jenis Pengguna</label>
                  <select
                    value={profileForm.userType}
                    onChange={(e) => setProfileForm(p => ({ ...p, userType: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none transition-colors text-sm"
                  >
                    <option value="">Pilih jenis pengguna</option>
                    <option value="startup">Startup</option>
                    <option value="umkm">UMKM</option>
                    <option value="mahasiswa">Mahasiswa</option>
                    <option value="peneliti">Mentor / Peneliti</option>
                    <option value="investor">Investor</option>
                    <option value="umum">Umum</option>
                  </select>
                </div>

                {/* Nama Startup/UMKM - conditional */}
                {(profileForm.userType === 'startup' || profileForm.userType === 'umkm') && (
                  <div>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">
                      Nama {profileForm.userType === 'startup' ? 'Startup' : 'UMKM'}
                      <span className="text-xs font-normal text-[#64748b] ml-1">(opsional)</span>
                    </label>
                    <input
                      type="text"
                      value={profileForm.businessName}
                      onChange={(e) => setProfileForm(p => ({ ...p, businessName: e.target.value }))}
                      className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none transition-colors text-sm"
                      placeholder={`Nama ${profileForm.userType === 'startup' ? 'startup' : 'usaha'} Anda`}
                    />
                  </div>
                )}

                {/* Kota/Kabupaten */}
                <div>
                  <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">Kota / Kabupaten</label>
                  <input
                    type="text"
                    value={profileForm.city}
                    onChange={(e) => setProfileForm(p => ({ ...p, city: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none transition-colors text-sm"
                    placeholder="Surakarta"
                  />
                </div>
              </div>

              {/* Save success */}
              <AnimatePresence>
                {showSaveSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="mt-4 flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-200 rounded-xl"
                  >
                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    <p className="text-sm text-green-800 font-semibold">Perubahan berhasil disimpan!</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowSaveSuccess(true);
                    setTimeout(() => setShowSaveSuccess(false), 3500);
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-[#2563EB] to-[#4776E6] text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Check className="w-4 h-4" />
                  Simpan Perubahan
                </motion.button>
                <button className="sm:w-44 py-3 bg-[#f1f5f9] text-[#475569] font-semibold rounded-xl hover:bg-[#e2e8f0] transition-all text-sm flex items-center justify-center gap-2 border border-[#e2e8f0]">
                  <Shield className="w-4 h-4" />
                  Ubah Password
                </button>
              </div>
            </motion.div>

            {/* ── Akun Saya ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl shadow-sm border border-[#e2e8f0] p-6 sm:p-8 mb-5"
            >
              <h3 className="text-base font-bold text-[#1a1a2e] mb-4 flex items-center gap-2">
                <div className="w-7 h-7 bg-[#fff7ed] rounded-lg flex items-center justify-center">
                  <User className="w-3.5 h-3.5 text-[#F97316]" />
                </div>
                Akun Saya
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-3 border-b border-[#f1f5f9]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#e0f2fe] rounded-lg flex items-center justify-center">
                      <Rocket className="w-4 h-4 text-[#2563EB]" />
                    </div>
                    <span className="text-sm font-medium text-[#475569]">Program yang Diikuti</span>
                  </div>
                  <span className="text-sm font-bold text-[#1a1a2e] bg-[#f1f5f9] px-3 py-1 rounded-full">0 Program</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#f1f5f9]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#dcfce7] rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-[#16a34a]" />
                    </div>
                    <span className="text-sm font-medium text-[#475569]">Status Akun</span>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 bg-green-100 text-green-700 rounded-full">Aktif</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#f3e8ff] rounded-lg flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-[#7c3aed]" />
                    </div>
                    <span className="text-sm font-medium text-[#475569]">Tanggal Bergabung</span>
                  </div>
                  <span className="text-sm font-semibold text-[#1a1a2e]">{userData.registrationDate || 'Juli 2026'}</span>
                </div>
              </div>
            </motion.div>

            {/* ── Logout ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <button
                onClick={() => {
                  localStorage.removeItem('token');
                  setIsLoggedIn(false);
                  setUserRole(null);
                  setUserData(null);
                  setProfileForm({ fullName: '', email: '', whatsapp: '', userType: '', gender: '', birthDate: '', address: '', city: '', province: '', photoUploaded: false, businessName: '', foundedYear: '', sector: '', stage: '', teamSize: '', website: '', instagram: '', linkedinBusiness: '', businessDesc: '', logoUploaded: false, proposalUploaded: false, pitchDeckUploaded: false, nibUploaded: false, npwpUploaded: false });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3.5 bg-white border-2 border-red-200 text-red-600 font-bold rounded-2xl hover:bg-red-50 hover:border-red-300 transition-all flex items-center justify-center gap-2 text-sm shadow-sm"
              >
                <LogOut className="w-4 h-4" />
                Keluar dari Akun
              </button>
            </motion.div>

          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-12 px-6 lg:px-8 bg-gradient-to-br from-[#0066cc] via-[#4776E6] to-[#8E54E9] relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

        <div className="max-w-[1200px] mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-2xl p-8 lg:p-10"
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Left Content */}
              <div>
                <span className="inline-block px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white rounded-full text-xs font-semibold mb-4 flex items-center gap-2">
                  <Rocket className="w-3 h-3" />
                  Mulai Journey Anda Sekarang
                </span>

                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">Siap Memulai Perjalanan Bisnis Anda?</h2>

                <p className="text-base text-white/90 mb-6 leading-relaxed">Bergabunglah dengan program inkubasi terbaik dan wujudkan impian bisnis Anda bersama ekosistem bisnis yang solid.</p>

                {/* Benefits List */}
                <div className="space-y-2.5 mb-6">
                  {[
                    'Mentoring Intensif dari Expert',
                    'Akses Workspace & Fasilitas 24/7',
                    'Networking dengan 200+ Founders',
                    'Legal & Business Consultation',
                    'Investor Networking & Funding Support'
                  ].map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-2.5"
                    >
                      <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-[#0066cc]" />
                      </div>
                      <span className="text-white text-sm font-medium">{benefit}</span>
                    </motion.div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleDaftarProgram()}
                    className="px-6 py-3 bg-white text-[#0066cc] font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 text-sm"
                  >
                    Daftar Program Sekarang
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowConsultModal(true)}
                    className="px-6 py-3 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Konsultasi Gratis
                  </motion.button>
                </div>
              </div>

              {/* Right Stats */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: '150+', label: 'Startup Dibina' },
                  { value: '85%', label: 'Success Rate' },
                  { value: '$5M+', label: 'Total Funding' },
                  { value: '50+', label: 'Expert Mentors' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center"
                  >
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-white/80">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom Features (Removed) */}
          </motion.div>
        </div>
      </section>

      {/* Dynamic Urgency CTA Banner */}
      <CtaCarousel onDaftar={handleDaftarProgram} />

      {/* Footer */}
      <footer className="bg-[#4776E6] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Logo & Tagline */}
            <div>
              <div className="mb-4 bg-white p-2 rounded-lg inline-block">
                <img src={logoSoloTechno} alt="Solo Techno Incubator" className="h-8 w-auto" />
              </div>
              <p className="text-white text-sm leading-relaxed">
                Mengembangkan Startup dan UMKM yang tangguh, inovatif & berdaya saing
              </p>
            </div>

            {/* Our Social Media */}
            <div>
              <h4 className="font-bold mb-4 text-lg">Our Social Media</h4>
              <div className="space-y-2.5">
                <a href="https://www.instagram.com/solotechnoincubator/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-white hover:text-white/80 transition-colors">
                  <Instagram className="w-5 h-5" />
                  <span className="text-sm">Instagram</span>
                </a>
                <a href="https://www.youtube.com/channel/UCqtTWpV2tExmQ1pQQLILd2Q" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-white hover:text-white/80 transition-colors">
                  <Youtube className="w-5 h-5" />
                  <span className="text-sm">Youtube</span>
                </a>
                <a href="https://www.tiktok.com/@solotechnoincubator?lang=id-ID" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-white hover:text-white/80 transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                  <span className="text-sm">Tiktok</span>
                </a>
                <a href="https://x.com/Soloincubator" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-white hover:text-white/80 transition-colors">
                  <Twitter className="w-5 h-5" />
                  <span className="text-sm">Twitter</span>
                </a>
                <a href="https://www.linkedin.com/company/solo-technopark/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-white hover:text-white/80 transition-colors">
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm">LinkedIn</span>
                </a>
                <a href="https://web.facebook.com/profile.php?id=100080288423574" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-white hover:text-white/80 transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span className="text-sm">Facebook</span>
                </a>
              </div>
            </div>

            {/* Contact Us */}
            <div>
              <h4 className="font-bold mb-4 text-lg">Contact Us</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <Building2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Gedung Solo Trade Center</p>
                    <p className="text-sm text-white/90 leading-relaxed">
                      Jl. Ki Hajar Dewantara No. 19 Jebres, Kec. Jebres, Kota Surakarta
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <a href="tel:0271666628" className="text-sm hover:text-white/80 transition-colors">
                    0271666628
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-5 h-5 flex-shrink-0" />
                  <a href="https://wa.me/6285741515573" className="text-sm hover:text-white/80 transition-colors">
                    0857-4151-5573
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <a href="mailto:info.solotechnopark@gmail.com" className="text-sm hover:text-white/80 transition-colors break-all">
                    info.solotechnopark@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Find Us - Map */}
            <div>
              <h4 className="font-bold mb-4 text-lg">Find Us</h4>
              <div className="relative rounded-xl overflow-hidden h-56 group">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.0573!2d110.8243!3d-7.5560!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMzMnMjEuNiJTIDExMMKwNDknMjcuNSJF!5e0!3m2!1sen!2sid!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                ></iframe>
                <a
                  href="https://maps.app.goo.gl/tiAmVnYqeEB8vmHU9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-2 right-2 px-3 py-1.5 bg-white text-[#4776E6] rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-white/90 transition-colors shadow-lg"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Buka di Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-[#e5e7eb] text-[#64748b] py-4 px-6 lg:px-8">
          <div className="max-w-[1400px] mx-auto text-center">
            <p className="text-xs mb-1">
              © 2026 Solo Technopark | All rights reserved.
            </p>
            <p className="text-xs">
              Designed & Developed by IT Solo Technopark
            </p>
          </div>
        </div>
      </footer>

      {/* ── MAIN WEBSITE MODALS ── */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-semibold min-w-[260px] ${
              toast.type === 'success' ? 'bg-[#10b981]' : toast.type === 'error' ? 'bg-[#ef4444]' : 'bg-[#2563EB]'
            }`}
          >
            {toast.type === 'success' ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : toast.type === 'error' ? <X className="w-5 h-5 flex-shrink-0" /> : <Bell className="w-5 h-5 flex-shrink-0" />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4"
          >
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl"
            >
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogOut className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-[#1a1a2e] text-center mb-2">Keluar dari Akun?</h3>
              <p className="text-[#64748b] text-sm text-center mb-6">Anda akan keluar dari sesi ini. Pastikan semua perubahan sudah disimpan.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 py-2.5 bg-[#f1f5f9] text-[#475569] font-semibold rounded-xl hover:bg-[#e2e8f0] transition-all text-sm">Batal</button>
                <button onClick={() => { setShowLogoutConfirm(false); localStorage.removeItem('token'); setIsLoggedIn(false); setUserRole(null); setUserData(null); setCurrentView('main'); setProfileForm({ fullName: '', email: '', whatsapp: '', userType: '', gender: '', birthDate: '', address: '', city: '', province: '', photoUploaded: false, businessName: '', foundedYear: '', sector: '', stage: '', teamSize: '', website: '', instagram: '', linkedinBusiness: '', businessDesc: '', logoUploaded: false, proposalUploaded: false, pitchDeckUploaded: false, nibUploaded: false, npwpUploaded: false }); }}
                  className="flex-1 py-2.5 bg-[#ef4444] text-white font-semibold rounded-xl hover:bg-red-600 transition-all text-sm">Logout</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showChangePassword && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4"
            onClick={() => setShowChangePassword(false)}
          >
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-[#1a1a2e]">Ubah Password</h3>
                <button onClick={() => setShowChangePassword(false)} className="text-[#64748b] hover:text-[#1a1a2e]"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={e => { e.preventDefault(); setShowChangePassword(false); showToast('Password berhasil diubah!', 'success'); }} className="space-y-4">
                {[{label:'Password Lama', name:'old'},{label:'Password Baru', name:'new'},{label:'Konfirmasi Password Baru', name:'confirm'}].map(f => (
                  <div key={f.name}>
                    <label className="block text-sm font-semibold text-[#1a1a2e] mb-1.5">{f.label}</label>
                    <input type="password" name={f.name} required className="w-full px-4 py-2.5 bg-[#f8fafc] border-2 border-[#e2e8f0] rounded-xl focus:border-[#2563EB] focus:outline-none text-sm" />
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
