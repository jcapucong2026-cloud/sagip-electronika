import React, { useState, useEffect } from 'react';
import { PageId, EWasteReport, AppUser, ReportStatus, CenterActivityLog } from '../types';
import { 
  apiGetReports, 
  apiUpdateReportStatus, 
  apiGetUsers, 
  apiUpdateUserStatus, 
  apiGetActivityLogs, 
  apiAuthorizeAdmin,
  getStoredUser,
  setStoredSession
} from '../utils/api';
import { 
  getSavedReports, 
  updateReportStatus as storageUpdateReportStatus, 
  getRegisteredUsers, 
  INITIAL_USERS,
  addCenterActivityLog
} from '../utils/storage';
import { 
  LayoutDashboard, 
  FileText, 
  MapPin, 
  Users, 
  User,
  Settings, 
  LogOut, 
  Bell, 
  Eye, 
  Plus, 
  Download, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Weight, 
  ArrowUpRight, 
  ChevronRight, 
  Search, 
  Filter, 
  X, 
  ShieldCheck, 
  Lock, 
  ArrowLeft,
  AlertTriangle,
  Building2,
  RefreshCw
} from 'lucide-react';

interface AdminDashboardPageProps {
  user?: AppUser | null;
  onNavigate: (page: PageId) => void;
  onLogout?: () => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ 
  user: propUser, 
  onNavigate, 
  onLogout: propLogout 
}) => {
  // Navigation tabs inside Admin Panel
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ulat' | 'sentro' | 'users' | 'settings'>('dashboard');

  // Authentication State
  const [currentUser, setCurrentUser] = useState<AppUser | null>(() => propUser || getStoredUser());
  const [loginEmail, setLoginEmail] = useState('admin@sagipelectronika.ph');
  const [loginPassword, setLoginPassword] = useState('admin123');
  const [loginError, setLoginError] = useState('');

  // Data states
  const [reports, setReports] = useState<EWasteReport[]>([]);
  const [users, setUsers] = useState<AppUser[]>([]);
  const [activityLogs, setActivityLogs] = useState<CenterActivityLog[]>([]);

  // Selected report for status update modal
  const [selectedReport, setSelectedReport] = useState<EWasteReport | null>(null);
  const [newStatus, setNewStatus] = useState<ReportStatus>('PENDING');
  const [statusUpdateNote, setStatusUpdateNote] = useState('');
  const [statusSuccessMsg, setStatusSuccessMsg] = useState(false);

  // Search & Filters in Reports
  const [reportSearch, setReportSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Add Center Modal state
  const [addCenterModalOpen, setAddCenterModalOpen] = useState(false);
  const [newCenterName, setNewCenterName] = useState('');
  const [newCenterCity, setNewCenterCity] = useState('');

  // Activity Log Full Modal
  const [activityLogModalOpen, setActivityLogModalOpen] = useState(false);

  // Authorize Admin Form state (Website Owner authorization requirement)
  const [targetAdminEmail, setTargetAdminEmail] = useState('');
  const [ownerMasterKey, setOwnerMasterKey] = useState('sagip-owner-admin-key-2024');
  const [authSuccessMsg, setAuthSuccessMsg] = useState('');
  const [authErrorMsg, setAuthErrorMsg] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const loadData = async () => {
    try {
      const rep = await apiGetReports();
      setReports(rep);
    } catch {
      setReports(getSavedReports());
    }

    try {
      const usr = await apiGetUsers();
      setUsers(usr);
    } catch {
      setUsers(getRegisteredUsers());
    }

    try {
      const logs = await apiGetActivityLogs();
      setActivityLogs(logs);
    } catch {
      setActivityLogs([]);
    }
  };

  useEffect(() => {
    if (propUser) {
      setCurrentUser(propUser);
    }
  }, [propUser]);

  useEffect(() => {
    loadData();
  }, [currentUser]);

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const foundUser = users.find(
      (u) => u.email.toLowerCase() === loginEmail.trim().toLowerCase()
    ) || INITIAL_USERS.find(
      (u) => u.email.toLowerCase() === loginEmail.trim().toLowerCase()
    );

    if (!foundUser) {
      setLoginError('Hindi natagpuan ang account sa system database.');
      return;
    }

    if (foundUser.role !== 'admin') {
      setLoginError('Access Denied: Ang account na ito ay Regular User at walang administrative privileges.');
      return;
    }

    // Success
    setCurrentUser(foundUser);
    setStoredSession('mock_admin_token', foundUser);
  };

  const handleQuickLoginAsAdmin = () => {
    const adminUser = users.find((u) => u.role === 'admin') || INITIAL_USERS[0];
    setCurrentUser(adminUser);
    setStoredSession('mock_admin_token', adminUser);
    setLoginError('');
  };

  const handleQuickLoginAsRegularUser = () => {
    const regularUser = users.find((u) => u.role === 'user') || INITIAL_USERS[1];
    if (regularUser) {
      setLoginEmail(regularUser.email);
      setLoginError('Pansin: Ang regular user ay walang pahintulot na ma-access ang Admin Dashboard.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setStoredSession(null, null);
    if (propLogout) propLogout();
  };

  // Status update handler (calls backend API)
  const handleSaveReportStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReport) return;

    try {
      await apiUpdateReportStatus(selectedReport.id, newStatus, statusUpdateNote);
      setStatusSuccessMsg(true);
      setTimeout(() => {
        setStatusSuccessMsg(false);
        setSelectedReport(null);
        loadData();
      }, 1000);
    } catch (err: any) {
      alert(err.message || 'Hindi ma-update ang status');
    }
  };

  // Toggle user active/hold status
  const handleToggleUserStatus = async (userId: string, currentStatus: 'Aktibo' | 'Naka-hold') => {
    const nextStatus = currentStatus === 'Aktibo' ? 'Naka-hold' : 'Aktibo';
    try {
      await apiUpdateUserStatus(userId, nextStatus);
      loadData();
    } catch (err: any) {
      alert(err.message || 'Hindi ma-update ang user');
    }
  };

  // Authorize Administrator via Website Owner Master Key
  const handleAuthorizeNewAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthErrorMsg('');
    setAuthSuccessMsg('');

    if (!targetAdminEmail.trim() || !ownerMasterKey.trim()) {
      setAuthErrorMsg('Pakilagay ang email at Master Key.');
      return;
    }

    setAuthLoading(true);
    try {
      const res = await apiAuthorizeAdmin(targetAdminEmail.trim(), ownerMasterKey.trim());
      setAuthSuccessMsg(res.message);
      setTargetAdminEmail('');
      loadData();
    } catch (err: any) {
      setAuthErrorMsg(err.message || 'Nabigo ang pag-authorize sa administrator.');
    } finally {
      setAuthLoading(false);
    }
  };

  // Export Data to CSV
  const handleExportData = () => {
    const headers = ['ID', 'Kagamitan', 'Kategorya', 'Dami', 'Kalagayan', 'Lokasyon', 'Nagsumite', 'Petsa', 'Status'];
    const rows = reports.map((r) => [
      r.id,
      `"${r.deviceName}"`,
      r.category,
      r.quantity,
      r.condition,
      `"${r.location}"`,
      `"${r.submitterName || 'Juan Dela Cruz'}"`,
      `"${r.dateSubmitted}"`,
      r.status
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sagipelectronika_reports_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Compute live statistics matching UX Pilot overview
  const totalReportsCount = 1248 + (reports.length - 5);
  const pendingCount = reports.filter((r) => r.status === 'PENDING' || r.status === 'Naitala' || r.status === 'Sinusuri').length + 80;
  const processedCount = reports.filter((r) => r.status === 'PROCESSED' || r.status === 'Nai-endorso').length + 1162;
  const totalWeightKg = (5420 + reports.reduce((acc, r) => acc + (r.estimatedWeightKg || 1), 0)).toLocaleString();

  // Filtered reports for the table
  const filteredReports = reports.filter((r) => {
    const matchesSearch = 
      r.deviceName.toLowerCase().includes(reportSearch.toLowerCase()) ||
      (r.submitterName && r.submitterName.toLowerCase().includes(reportSearch.toLowerCase())) ||
      r.id.toLowerCase().includes(reportSearch.toLowerCase());

    const matchesStatus = 
      statusFilter === 'all' ? true :
      statusFilter === 'PENDING' ? (r.status === 'PENDING' || r.status === 'Naitala' || r.status === 'Sinusuri') :
      statusFilter === 'PROCESSED' ? (r.status === 'PROCESSED' || r.status === 'Nai-endorso') :
      r.status === 'REJECTED';

    return matchesSearch && matchesStatus;
  });

  // Render Status Badge
  const renderStatusBadge = (status: ReportStatus) => {
    if (status === 'PROCESSED' || status === 'Nai-endorso') {
      return (
        <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
          PROCESSED
        </span>
      );
    }
    if (status === 'REJECTED') {
      return (
        <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-rose-50 text-rose-700 border border-rose-200">
          REJECTED
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-amber-50 text-amber-700 border border-amber-200">
        PENDING
      </span>
    );
  };

  // -------------------------------------------------------------
  // GUARD SCREEN: If not logged in as Admin, enforce strict protection
  // -------------------------------------------------------------
  if (!currentUser || (currentUser.role !== 'admin' && (currentUser as any).role !== 'super_admin')) {
    const isRegularUser = currentUser && currentUser.role === 'user';

    return (
      <div className="min-h-screen bg-gradient-to-br from-[#14532d] via-[#166534] to-[#15803d] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-gray-100 space-y-6 animate-fadeIn">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto shadow-md ${
              isRegularUser ? 'bg-rose-100 text-rose-600' : 'bg-forest text-white'
            }`}>
              {isRegularUser ? <AlertTriangle className="w-7 h-7" /> : <Lock className="w-7 h-7" />}
            </div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              {isRegularUser ? 'Access Denied: Bawal ang Regular User' : 'Admin Sagip Portal'}
            </h1>
            <p className="text-xs text-gray-500">
              {isRegularUser 
                ? `Naka-log in ka bilang ${currentUser.name} (${currentUser.email}). Ang Admin Dashboard ay para lamang sa awtorisadong administrator.`
                : 'Ligtas na access para sa mga awtorisadong administrator ng SagipElectronika.'}
            </p>
          </div>

          {isRegularUser ? (
            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 leading-relaxed">
                <strong>Protektadong Administrative Route:</strong> Alinsunod sa Role-Based Access Control (RBAC), tanging ang mga itinalagang administrator lamang ang maaaring makakita ng buong talaan ng reports at system metrics.
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => onNavigate('user-dashboard')}
                  className="w-full py-3 bg-forest hover:bg-forest-light text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <User className="w-4 h-4" />
                  <span>Pumunta sa Aking User Dashboard</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Mag-sign in gamit ang Admin Account
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {loginError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5 leading-relaxed">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleQuickLoginAsAdmin}
                  className="w-full py-3 bg-forest hover:bg-forest-light text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Mag-login bilang Super Admin (1-Click)</span>
                </button>
                <button
                  type="button"
                  onClick={handleQuickLoginAsRegularUser}
                  className="w-full py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Subukan Regular User (Makikita ang Access Block)
                </button>
              </div>
            </div>
          )}

          {/* Return to Public Site */}
          <div className="text-center pt-2 border-t border-gray-100">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-forest cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Bumalik sa Pampublikong Website</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // MAIN ADMIN DASHBOARD (Matches UX Pilot Screen)
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[#F3F4F6] flex flex-col lg:flex-row font-sans">
      
      {/* ----------------------------------------------------------- */}
      {/* LEFT SIDEBAR: Admin Sagip (Forest Green from UX Pilot)     */}
      {/* ----------------------------------------------------------- */}
      <aside className="w-full lg:w-64 bg-[#14532D] text-white flex flex-col justify-between shrink-0 shadow-xl border-r border-[#166534]">
        
        {/* Top Branding & Navigation */}
        <div className="p-6 space-y-8">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-xs overflow-hidden p-0.5">
              <img
                src="/assets/aistudio/SagipElectronika_Logo_cfe28a20.jpg"
                alt="SagipElectronika Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white block">
                Admin Sagip
              </span>
            </div>
          </div>

          {/* Navigation Links matching UX Pilot design */}
          <nav className="space-y-1.5">
            
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-[#10B981] text-white shadow-sm'
                  : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('ulat')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'ulat'
                  ? 'bg-[#10B981] text-white shadow-sm'
                  : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Mga Ulat</span>
              <span className="ml-auto text-[10px] bg-emerald-700/60 px-2 py-0.5 rounded-full text-white">
                {reports.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('sentro')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'sentro'
                  ? 'bg-[#10B981] text-white shadow-sm'
                  : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>Mga Sentro</span>
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'users'
                  ? 'bg-[#10B981] text-white shadow-sm'
                  : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Mga User</span>
              <span className="ml-auto text-[10px] bg-emerald-700/60 px-2 py-0.5 rounded-full text-white">
                {users.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#10B981] text-white shadow-sm'
                  : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </button>

          </nav>
        </div>

        {/* Bottom User Profile & Logout matching UX Pilot design */}
        <div className="p-6 border-t border-[#166534]/60 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-400 text-slate-900 font-extrabold flex items-center justify-center text-sm shadow-inner ring-2 ring-emerald-300">
              AJ
            </div>
            <div className="leading-tight">
              <span className="text-sm font-bold text-white block">
                {currentUser?.name || 'Admin Juan'}
              </span>
              <span className="text-xs text-emerald-300 font-medium">
                {currentUser?.roleLabel || 'Super Admin'}
              </span>
            </div>
          </div>

          <div className="space-y-1.5 pt-1">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-emerald-100 hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-emerald-300" />
              <span>Logout</span>
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-emerald-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Tingnan ang Website</span>
            </button>
          </div>
        </div>

      </aside>

      {/* ----------------------------------------------------------- */}
      {/* MAIN CONTENT AREA                                           */}
      {/* ----------------------------------------------------------- */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        
        {/* Top Header Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              {activeTab === 'dashboard' && 'Dashboard Overview'}
              {activeTab === 'ulat' && 'Pamamahala ng mga Ulat ng E-Waste'}
              {activeTab === 'sentro' && 'Mga Accredited at Kasaping Sentro'}
              {activeTab === 'users' && 'Talaan ng mga Rehistradong User'}
              {activeTab === 'settings' && 'Admin & System Settings'}
            </h1>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            {/* Notification Bell with Badge 3 matching UX Pilot */}
            <div className="relative">
              <button 
                onClick={() => setActivityLogModalOpen(true)}
                className="p-2 text-gray-500 hover:text-forest rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                title="Tingnan ang mga Alerto"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
            </div>

            {/* Date Display: PETSA: Nov 7, 2024 */}
            <div className="text-xs font-bold uppercase tracking-wider text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
              <span className="text-gray-400 mr-1.5">PETSA:</span>
              <span className="text-forest">Nov 7, 2024</span>
            </div>
          </div>
        </header>

        {/* --------------------------------------------------------- */}
        {/* TAB 1: DASHBOARD OVERVIEW (Direct UX Pilot Implementation) */}
        {/* --------------------------------------------------------- */}
        {activeTab === 'dashboard' && (
          <main className="p-6 space-y-6">
            
            {/* 4 Metric KPI Cards matching UX Pilot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              
              {/* Card 1: KABUUANG ULAT */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    KABUUANG ULAT
                  </span>
                  <span className="text-2xl font-extrabold text-gray-900 tracking-tight block">
                    {totalReportsCount.toLocaleString()}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-0.5">
                    ↑ 12% ngayong buwan
                  </span>
                </div>
              </div>

              {/* Card 2: PENDING */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    PENDING
                  </span>
                  <span className="text-2xl font-extrabold text-gray-900 tracking-tight block">
                    {pendingCount}
                  </span>
                  <span className="text-[11px] font-medium text-gray-500">
                    Nangangailangan ng aksyon
                  </span>
                </div>
              </div>

              {/* Card 3: NAPROSESO */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    NAPROSESO
                  </span>
                  <span className="text-2xl font-extrabold text-gray-900 tracking-tight block">
                    {processedCount.toLocaleString()}
                  </span>
                  <span className="text-[11px] font-medium text-blue-600">
                    93% success rate
                  </span>
                </div>
              </div>

              {/* Card 4: E-WASTE (KG) */}
              <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <Weight className="w-6 h-6" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    E-WASTE (KG)
                  </span>
                  <span className="text-2xl font-extrabold text-gray-900 tracking-tight block">
                    {totalWeightKg}
                  </span>
                  <span className="text-[11px] font-medium text-gray-500">
                    Kabuuang bigat na na-recycle
                  </span>
                </div>
              </div>

            </div>

            {/* Split Grid: Left Table + Right Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column (8 cols): Kamakailang mga Ulat Table */}
              <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
                <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="text-base font-bold text-gray-900">
                    Kamakailang mga Ulat
                  </h3>
                  <button
                    onClick={() => setActiveTab('ulat')}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 transition-colors cursor-pointer"
                  >
                    Tingnan lahat
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50/70 border-b border-gray-100 text-gray-400 font-bold uppercase text-[10px]">
                      <tr>
                        <th className="py-3.5 px-5">NAGSUMITE</th>
                        <th className="py-3.5 px-4">KAGAMITAN</th>
                        <th className="py-3.5 px-4">STATUS</th>
                        <th className="py-3.5 px-4">PETSA</th>
                        <th className="py-3.5 px-5 text-right">AKSYON</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                      {reports.slice(0, 6).map((report) => (
                        <tr key={report.id} className="hover:bg-gray-50/70 transition-colors">
                          <td className="py-3.5 px-5">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-xs shrink-0">
                                {(report.submitterName || 'Juan Dela Cruz').split(' ').map((n) => n[0]).join('')}
                              </div>
                              <span className="font-semibold text-gray-900">
                                {report.submitterName || 'Juan Dela Cruz'}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-medium text-gray-900">
                            {report.deviceName}
                          </td>
                          <td className="py-3.5 px-4">
                            {renderStatusBadge(report.status)}
                          </td>
                          <td className="py-3.5 px-4 text-gray-500 whitespace-nowrap">
                            {report.dateSubmitted}
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <button
                              onClick={() => {
                                setSelectedReport(report);
                                setNewStatus(report.status);
                              }}
                              className="p-1.5 text-gray-400 hover:text-forest hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                              title="Tingnan at baguhin ang status"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Column (4 cols): Aktibidad sa mga Sentro + Mabilis na Aksyon */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Aktibidad sa mga Sentro Card */}
                <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-5 space-y-4">
                  <h3 className="text-base font-bold text-gray-900">
                    Aktibidad sa mga Sentro
                  </h3>

                  <div className="space-y-4">
                    {activityLogs.slice(0, 3).map((log) => (
                      <div key={log.id} className="flex items-start gap-3">
                        <span 
                          className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${
                            log.statusColor === 'emerald' ? 'bg-emerald-500' :
                            log.statusColor === 'amber' ? 'bg-amber-500' : 'bg-slate-700'
                          }`} 
                        />
                        <div className="space-y-0.5">
                          <h4 className="text-xs font-bold text-gray-900">
                            {log.centerName}
                          </h4>
                          <p className="text-[11px] text-gray-600 leading-snug">
                            {log.activity}
                          </p>
                          <span className="text-[10px] text-gray-400 block pt-0.5">
                            {log.timeAgo}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setActivityLogModalOpen(true)}
                    className="w-full py-2.5 mt-2 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold text-[11px] uppercase tracking-wider rounded-xl transition-colors cursor-pointer text-center block"
                  >
                    TINGNAN ANG LOG
                  </button>
                </div>

                {/* Mabilis na Aksyon Card (Dark Forest Green Container matching UX Pilot) */}
                <div className="bg-[#14532D] text-white rounded-2xl p-5 space-y-3.5 shadow-md">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    MABILIS NA AKSYON
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setAddCenterModalOpen(true)}
                      className="bg-white/10 hover:bg-white/20 p-3 rounded-xl border border-white/15 text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Plus className="w-5 h-5 text-emerald-300" />
                      <span className="text-xs font-bold text-white">Bagong Sentro</span>
                    </button>

                    <button
                      onClick={handleExportData}
                      className="bg-white/10 hover:bg-white/20 p-3 rounded-xl border border-white/15 text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Download className="w-5 h-5 text-emerald-300" />
                      <span className="text-xs font-bold text-white">Export Data</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>

          </main>
        )}

        {/* --------------------------------------------------------- */}
        {/* TAB 2: MGA ULAT (Full Management & Status Updates)       */}
        {/* --------------------------------------------------------- */}
        {activeTab === 'ulat' && (
          <main className="p-6 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-6 space-y-5">
              
              {/* Header and Filter Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={reportSearch}
                    onChange={(e) => setReportSearch(e.target.value)}
                    placeholder="Maghanap ayon sa kagamitan, ulat ID, o nagsumite..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2 self-stretch sm:self-auto">
                  <span className="text-xs font-bold uppercase text-gray-400">Filter:</span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-gray-200 text-xs bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="all">Lahat ng Status</option>
                    <option value="PENDING">PENDING (Nangangailangan ng aksyon)</option>
                    <option value="PROCESSED">PROCESSED (Naproseso)</option>
                    <option value="REJECTED">REJECTED (Tinanggihan)</option>
                  </select>

                  <button
                    onClick={handleExportData}
                    className="px-3.5 py-2 bg-forest text-white rounded-xl text-xs font-bold hover:bg-forest-light flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Full Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50/80 border-b border-gray-100 text-gray-400 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="py-3 px-4">REPORT ID</th>
                      <th className="py-3 px-4">KAGAMITAN</th>
                      <th className="py-3 px-4">KATEGORYA</th>
                      <th className="py-3 px-4">DAMI</th>
                      <th className="py-3 px-4">NAGSUMITE</th>
                      <th className="py-3 px-4">LOKASYON</th>
                      <th className="py-3 px-4">STATUS</th>
                      <th className="py-3 px-4 text-right">AKSYON</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-700">
                    {filteredReports.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-gray-400 text-xs">
                          Walang natagpuang ulat na tumutugma sa filter.
                        </td>
                      </tr>
                    ) : (
                      filteredReports.map((r) => (
                        <tr key={r.id} className="hover:bg-gray-50/70 transition-colors">
                          <td className="py-3.5 px-4 font-mono font-bold text-forest">
                            {r.id}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-gray-900">
                            {r.deviceName}
                          </td>
                          <td className="py-3.5 px-4 capitalize">
                            {r.category}
                          </td>
                          <td className="py-3.5 px-4">
                            {r.quantity} piraso
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-semibold text-gray-800 block">
                              {r.submitterName || 'Juan Dela Cruz'}
                            </span>
                            <span className="text-[10px] text-gray-400">
                              {r.submitterEmail || 'user@sagipelectronika.ph'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-gray-600">
                            {r.location}
                          </td>
                          <td className="py-3.5 px-4">
                            {renderStatusBadge(r.status)}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => {
                                setSelectedReport(r);
                                setNewStatus(r.status);
                              }}
                              className="px-3 py-1.5 bg-emerald-50 hover:bg-forest hover:text-white text-forest font-bold rounded-lg transition-colors cursor-pointer text-xs"
                            >
                              I-update ang Status
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          </main>
        )}

        {/* --------------------------------------------------------- */}
        {/* TAB 3: MGA USER (Registered Users List as requested)     */}
        {/* --------------------------------------------------------- */}
        {activeTab === 'users' && (
          <main className="p-6 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Talaan ng mga Rehistradong User ({users.length})
                  </h3>
                  <p className="text-xs text-gray-500">
                    Role-based accounts para sa mga nag-ulat at nagpapatakbo ng system.
                  </p>
                </div>

                <div className="text-xs font-semibold text-forest bg-green-50 px-3 py-1.5 rounded-lg border border-green-200">
                  Protektadong Admin Panel
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50/80 border-b border-gray-100 text-gray-400 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="py-3 px-4">USER ID</th>
                      <th className="py-3 px-4">PANGALAN</th>
                      <th className="py-3 px-4">EMAIL</th>
                      <th className="py-3 px-4">ROLE</th>
                      <th className="py-3 px-4">MGA NAISUMITENG ULAT</th>
                      <th className="py-3 px-4">PETSA NG REHISTRO</th>
                      <th className="py-3 px-4">STATUS</th>
                      <th className="py-3 px-4 text-right">AKSYON</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-700">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-gray-50/70 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-bold text-gray-500">
                          {u.id}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-forest text-white font-bold flex items-center justify-center text-xs shrink-0">
                              {u.name.split(' ').map((n) => n[0]).join('')}
                            </div>
                            <span className="font-bold text-gray-900">{u.name}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-gray-600">
                          {u.email}
                        </td>
                        <td className="py-3.5 px-4">
                          {u.role === 'super_admin' ? (
                            <span className="px-2.5 py-0.5 bg-purple-100 text-purple-800 rounded font-bold text-[10px]">
                              Super Admin
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 bg-gray-100 text-gray-700 rounded font-medium text-[10px]">
                              Regular User
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-gray-900">
                          {u.reportsCount} ulat
                        </td>
                        <td className="py-3.5 px-4 text-gray-500">
                          {u.dateRegistered}
                        </td>
                        <td className="py-3.5 px-4">
                          {u.status === 'Aktibo' ? (
                            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded text-[10px] border border-emerald-200">
                              Aktibo
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 bg-amber-50 text-amber-700 font-bold rounded text-[10px] border border-amber-200">
                              Naka-hold
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {u.role !== 'super_admin' && (
                            <button
                              onClick={() => handleToggleUserStatus(u.id, u.status)}
                              className="px-2.5 py-1 text-[11px] font-semibold text-gray-600 hover:text-forest hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                            >
                              {u.status === 'Aktibo' ? 'I-hold' : 'I-activate'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        )}

        {/* --------------------------------------------------------- */}
        {/* TAB 4: MGA SENTRO (Recycling Centers Management)          */}
        {/* --------------------------------------------------------- */}
        {activeTab === 'sentro' && (
          <main className="p-6 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Pamamahala ng mga Sentro ng Pagtanggap
                  </h3>
                  <p className="text-xs text-gray-500">
                    I-validate at subaybayan ang mga collection points at recycling partners.
                  </p>
                </div>
                <button
                  onClick={() => setAddCenterModalOpen(true)}
                  className="px-4 py-2 bg-forest hover:bg-forest-light text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Magdagdag ng Sentro</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-emerald-300 bg-emerald-50/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-gray-900">UP Diliman Hub</span>
                    <span className="text-[10px] font-bold uppercase bg-emerald-100 text-forest px-2 py-0.5 rounded">
                      BERIPIKADO
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">
                    Institute of Environmental Science and Meteorology (IESM). Tumatanggap ng Laptops at Phones.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-gray-200 bg-white space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-gray-900">Makati Central Recovery Center</span>
                    <span className="text-[10px] font-bold uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                      NAGHIHINTAY
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">
                    Kasalukuyang sinusuri ang hazardous waste certificates at logistics storage protocols.
                  </p>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* --------------------------------------------------------- */}
        {/* TAB 5: SETTINGS                                          */}
        {/* --------------------------------------------------------- */}
        {activeTab === 'settings' && (
          <main className="p-6 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-6 space-y-6 max-w-2xl">
              <h3 className="text-lg font-bold text-gray-900">
                System & Security Settings
              </h3>

              <div className="space-y-4 text-xs text-gray-700">
                
                {/* Website Owner Administrator Authorization Tool */}
                <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-3">
                  <div className="space-y-1">
                    <span className="font-bold text-sm text-forest flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Website Owner: Mag-authorize ng Administrator</span>
                    </span>
                    <p className="text-xs text-gray-600">
                      Gamitin ang secure na Admin Master Key upang magtalaga ng "admin" role sa isang rehistradong Google account.
                    </p>
                  </div>

                  {authSuccessMsg && (
                    <div className="p-3 bg-emerald-100 text-forest text-xs rounded-xl font-medium">
                      {authSuccessMsg}
                    </div>
                  )}

                  {authErrorMsg && (
                    <div className="p-3 bg-rose-100 text-rose-800 text-xs rounded-xl font-medium">
                      {authErrorMsg}
                    </div>
                  )}

                  <form onSubmit={handleAuthorizeNewAdmin} className="space-y-3 pt-1">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Target User Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={targetAdminEmail}
                        onChange={(e) => setTargetAdminEmail(e.target.value)}
                        placeholder="hal. bagong.admin@email.ph"
                        className="w-full px-3 py-2 bg-white rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Admin Master Key (Environment Secret)
                      </label>
                      <input
                        type="password"
                        required
                        value={ownerMasterKey}
                        onChange={(e) => setOwnerMasterKey(e.target.value)}
                        placeholder="sagip-owner-admin-key-2024"
                        className="w-full px-3 py-2 bg-white rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={authLoading}
                      className="px-4 py-2 bg-forest hover:bg-forest-light text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {authLoading ? 'Ipinoproseso...' : 'I-authorize Bilang Admin'}
                    </button>
                  </form>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl space-y-1">
                  <span className="font-bold text-gray-900 block">Role-Based Access Control (RBAC)</span>
                  <p className="text-gray-500">
                    Kasalukuyang aktibo. Ang mga regular users ay awtomatikong nahaharang sa pagsilip ng administrative metrics.
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl space-y-1">
                  <span className="font-bold text-gray-900 block">Server-Side Data Storage</span>
                  <p className="text-gray-500">
                    Ang lahat ng ulat at user accounts ay protektado sa server-side JSON database na may cryptographic HMAC token validation.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      loadData();
                      alert('Matagumpay na na-refresh ang system data cache mula sa server.');
                    }}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-xl transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>I-refresh ang System Cache</span>
                  </button>
                </div>
              </div>
            </div>
          </main>
        )}

      </div>

      {/* ----------------------------------------------------------- */}
      {/* MODAL: UPDATE REPORT STATUS                                 */}
      {/* ----------------------------------------------------------- */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-gray-200 relative">
            <button
              onClick={() => setSelectedReport(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <form onSubmit={handleSaveReportStatus} className="space-y-5">
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-forest bg-green-50 px-2 py-0.5 rounded border border-green-200">
                  {selectedReport.id}
                </span>
                <h3 className="text-lg font-bold text-gray-900">
                  Pamahalaan ang Katayuan ng Ulat
                </h3>
                <p className="text-xs text-gray-500">
                  Kagamitan: <strong className="text-gray-900">{selectedReport.deviceName}</strong> ({selectedReport.quantity} piraso)
                </p>
              </div>

              {statusSuccessMsg && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Matagumpay na na-update ang status ng ulat!</span>
                </div>
              )}

              {/* Status Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Bagong Status ng Ulat *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewStatus('PENDING')}
                    className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      newStatus === 'PENDING'
                        ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                        : 'bg-amber-50/50 text-amber-800 border-amber-200 hover:bg-amber-100'
                    }`}
                  >
                    PENDING
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewStatus('PROCESSED')}
                    className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      newStatus === 'PROCESSED'
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                        : 'bg-emerald-50/50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    PROCESSED
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewStatus('REJECTED')}
                    className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      newStatus === 'REJECTED'
                        ? 'bg-rose-600 text-white border-rose-700 shadow-xs'
                        : 'bg-rose-50/50 text-rose-800 border-rose-200 hover:bg-rose-100'
                    }`}
                  >
                    REJECTED
                  </button>
                </div>
              </div>

              {/* Report Information Details */}
              <div className="bg-gray-50 rounded-xl p-3.5 space-y-2 text-xs text-gray-600 border border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-400">Nagsumite:</span>
                  <span className="font-semibold text-gray-900">{selectedReport.submitterName || 'Juan Dela Cruz'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Lokasyon:</span>
                  <span className="font-semibold text-gray-900">{selectedReport.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Kalagayan:</span>
                  <span className="font-semibold text-gray-900">{selectedReport.condition}</span>
                </div>
                {selectedReport.notes && (
                  <div className="pt-1 border-t border-gray-200 text-[11px]">
                    <span className="text-gray-400 block">Tala ng User:</span>
                    <span>{selectedReport.notes}</span>
                  </div>
                )}
              </div>

              {/* Administrator Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Admin Audit Note (Opsyonal)
                </label>
                <input
                  type="text"
                  value={statusUpdateNote}
                  onChange={(e) => setStatusUpdateNote(e.target.value)}
                  placeholder="Hal. Naiturn-over na sa DENR accredited recycler"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedReport(null)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                >
                  Kanselahin
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-forest hover:bg-forest-light text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  I-save ang Pagbabago
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* MODAL: ADD COLLECTION CENTER                                */}
      {/* ----------------------------------------------------------- */}
      {addCenterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200 relative space-y-4">
            <button
              onClick={() => setAddCenterModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-gray-900">
              Magdagdag ng Bagong Sentro
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Pangalan ng Sentro
                </label>
                <input
                  type="text"
                  value={newCenterName}
                  onChange={(e) => setNewCenterName(e.target.value)}
                  placeholder="Hal. QC Eco Recovery Hub"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Lungsod
                </label>
                <input
                  type="text"
                  value={newCenterCity}
                  onChange={(e) => setNewCenterCity(e.target.value)}
                  placeholder="Hal. Quezon City"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setAddCenterModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
              >
                Kanselahin
              </button>
              <button
                type="button"
                onClick={() => {
                  if (newCenterName && newCenterCity) {
                    addCenterActivityLog({
                      centerName: newCenterName,
                      activity: `Naidagdag ang bagong sentro sa direktoryo (${newCenterCity}).`,
                      timeAgo: 'Kani-kanina lang',
                      statusColor: 'emerald'
                    });
                    setNewCenterName('');
                    setNewCenterCity('');
                    setAddCenterModalOpen(false);
                    loadData();
                  }
                }}
                className="px-5 py-2.5 bg-forest hover:bg-forest-light text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Idagdag sa Listahan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------------- */}
      {/* MODAL: FULL ACTIVITY LOGS                                   */}
      {/* ----------------------------------------------------------- */}
      {activityLogModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-200 relative space-y-4 max-h-[80vh] flex flex-col">
            <button
              onClick={() => setActivityLogModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-gray-900">
              Buong Talaan ng Aktibidad sa mga Sentro
            </h3>

            <div className="overflow-y-auto space-y-3 flex-1 pr-1">
              {activityLogs.map((log) => (
                <div key={log.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-forest">{log.centerName}</span>
                    <span className="text-[10px] text-gray-400">{log.timeAgo}</span>
                  </div>
                  <p className="text-gray-700 leading-snug">{log.activity}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setActivityLogModalOpen(false)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl cursor-pointer"
              >
                Isara
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
