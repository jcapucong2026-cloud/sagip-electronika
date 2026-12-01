import React, { useState, useEffect } from 'react';
import { PageId, EWasteReport, AppUser } from '../types';
import { apiGetReports, apiSubmitReport, setStoredSession } from '../utils/api';
import { 
  User, 
  Send, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  LogOut, 
  ArrowLeft, 
  Plus, 
  Smartphone, 
  Laptop, 
  Headphones, 
  Battery, 
  Sparkles, 
  X,
  Search,
  Filter,
  RefreshCw,
  ShieldCheck,
  Building2
} from 'lucide-react';

interface UserDashboardPageProps {
  user: AppUser;
  onNavigate: (page: PageId) => void;
  onLogout: () => void;
}

export const UserDashboardPage: React.FC<UserDashboardPageProps> = ({
  user,
  onNavigate,
  onLogout
}) => {
  const [reports, setReports] = useState<EWasteReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // New report modal state
  const [newReportModalOpen, setNewReportModalOpen] = useState(false);
  const [deviceName, setDeviceName] = useState('');
  const [category, setCategory] = useState('smartphones');
  const [quantity, setQuantity] = useState('1');
  const [condition, setCondition] = useState('minor_damage');
  const [location, setLocation] = useState('Quezon City');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Selected report for tracking timeline
  const [selectedReport, setSelectedReport] = useState<EWasteReport | null>(null);

  const loadUserReports = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiGetReports();
      setReports(data);
      if (data.length > 0 && !selectedReport) {
        setSelectedReport(data[0]);
      }
    } catch (err: any) {
      setError(err.message || 'Hindi ma-load ang iyong mga ulat.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUserReports();
  }, [user.id]);

  const handleSubmitNewReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deviceName.trim() || !location.trim()) return;

    setSubmitting(true);
    try {
      const created = await apiSubmitReport({
        deviceName: deviceName.trim(),
        category,
        quantity: parseInt(quantity, 10) || 1,
        condition,
        location: location.trim(),
        notes: notes.trim()
      });

      setReports([created, ...reports]);
      setSelectedReport(created);
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setNewReportModalOpen(false);
        setDeviceName('');
        setNotes('');
      }, 1200);
    } catch (err: any) {
      setError(err.message || 'Nabigo ang pagsusumite ng ulat.');
    } finally {
      setSubmitting(false);
    }
  };

  // Status badge styling
  const renderStatusBadge = (status: string) => {
    if (status === 'PROCESSED' || status === 'Nai-endorso') {
      return (
        <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-emerald-100 text-forest border border-emerald-300">
          PROCESSED
        </span>
      );
    }
    if (status === 'REJECTED') {
      return (
        <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          REJECTED
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-amber-100 text-amber-800 border border-amber-300">
        PENDING (Nasa Pagsusuri)
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      
      {/* Top Navigation Header for User Dashboard */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Left: Brand + Page Title */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('home')}
                className="flex items-center gap-2 text-forest font-extrabold text-lg tracking-tight cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-emerald-100 flex items-center justify-center overflow-hidden p-0.5 shadow-2xs">
                  <img
                    src="/assets/aistudio/SagipElectronika_Logo_cfe28a20.jpg"
                    alt="SagipElectronika Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span>SagipElectronika</span>
              </button>
              <span className="text-gray-300">/</span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                User Dashboard
              </span>
            </div>

            {/* Right: User Profile & Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('home')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:text-forest hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Bumalik sa Website</span>
              </button>

              <button
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Main Dashboard Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-8">
        
        {/* User Profile Banner */}
        <div className="bg-gradient-to-r from-[#14532D] via-[#166534] to-[#10B981] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <img
              src={user.picture || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
              alt={user.name}
              className="w-16 h-16 rounded-full border-2 border-white/60 shadow-md object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-1">
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200 text-[10px] font-bold uppercase tracking-wider border border-emerald-400/30">
                {user.roleLabel || 'Regular User'}
              </div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight">
                Mabuhay, {user.name}!
              </h1>
              <p className="text-xs text-emerald-100">
                {user.email} • Rehistradong Gumagamit mula noong {user.dateRegistered}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setNewReportModalOpen(true)}
              className="px-5 py-3 bg-white hover:bg-emerald-50 text-forest font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-2 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Magsumite ng Bagong Ulat</span>
            </button>
          </div>
        </div>

        {/* 3 Metric Cards for User */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
              Iyong mga Naisumiteng Ulat
            </span>
            <span className="text-3xl font-extrabold text-gray-900 tracking-tight block mt-1">
              {reports.length}
            </span>
            <span className="text-xs text-gray-500 block mt-0.5">
              Kabuuang electronic waste reports
            </span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
              Nasa Pagsusuri (Pending)
            </span>
            <span className="text-3xl font-extrabold text-amber-600 tracking-tight block mt-1">
              {reports.filter(r => r.status === 'PENDING').length}
            </span>
            <span className="text-xs text-gray-500 block mt-0.5">
              Hinihintay ang feedback ng recycling facility
            </span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
              Naproseso / Natanggap
            </span>
            <span className="text-3xl font-extrabold text-emerald-600 tracking-tight block mt-1">
              {reports.filter(r => r.status === 'PROCESSED').length}
            </span>
            <span className="text-xs text-gray-500 block mt-0.5">
              Ligtas na na-turn over para sa safe recycling
            </span>
          </div>
        </div>

        {/* Main 2-Column Split: Personal Reports List + Live Status Tracker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left: Aking mga Ulat (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Aking mga Ulat ng E-Waste
                </h2>
                <p className="text-xs text-gray-500">
                  Ipinapakita lamang ang mga ulat na pagmamay-ari ng iyong Google account.
                </p>
              </div>

              <button
                onClick={loadUserReports}
                className="p-2 text-gray-400 hover:text-forest hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
                title="I-refresh ang mga ulat"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {loading ? (
              <div className="py-12 text-center text-gray-400 text-xs">
                Kinukuha ang iyong mga ulat mula sa server...
              </div>
            ) : reports.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-forest flex items-center justify-center mx-auto">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-gray-700">
                  Wala ka pang naisusumiteng ulat
                </h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Mag-ambag sa kapaligiran sa pamamagitan ng pag-uulat ng iyong lumang cellphone, laptop, o baterya.
                </p>
                <button
                  onClick={() => setNewReportModalOpen(true)}
                  className="px-4 py-2 bg-forest text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Magsumite Ngayon</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {reports.map((report) => {
                  const isSelected = selectedReport?.id === report.id;
                  return (
                    <div
                      key={report.id}
                      onClick={() => setSelectedReport(report)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isSelected
                          ? 'border-forest bg-green-50/50 shadow-xs ring-1 ring-forest'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-forest bg-white px-2 py-0.5 rounded border border-green-200">
                            {report.id}
                          </span>
                          <span className="font-bold text-sm text-gray-900">
                            {report.deviceName}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 flex items-center gap-2">
                          <span>{report.quantity} piraso</span>
                          <span>•</span>
                          <span>{report.location}</span>
                          <span>•</span>
                          <span>{report.dateSubmitted}</span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        {renderStatusBadge(report.status)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Live Report Status Tracker (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xs space-y-6">
            <h3 className="text-lg font-bold text-gray-900">
              Live Status Tracker
            </h3>

            {selectedReport ? (
              <div className="space-y-6">
                
                {/* Report Header Card */}
                <div className="bg-emerald-50/60 rounded-2xl p-4 border border-emerald-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-forest">
                      {selectedReport.id}
                    </span>
                    {renderStatusBadge(selectedReport.status)}
                  </div>
                  <h4 className="text-base font-extrabold text-gray-900">
                    {selectedReport.deviceName}
                  </h4>
                  <div className="text-xs text-gray-600 grid grid-cols-2 gap-2 pt-1 border-t border-emerald-200/60">
                    <div>
                      <span className="text-gray-400 block text-[10px]">KATEGORYA</span>
                      <span className="font-semibold capitalize">{selectedReport.category}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[10px]">DAMI</span>
                      <span className="font-semibold">{selectedReport.quantity} piraso</span>
                    </div>
                  </div>
                </div>

                {/* Tracking Progress Steps */}
                <div className="space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block">
                    Hakbang ng Ulat:
                  </span>

                  {/* Step 1: Naitala */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-gray-900">
                        1. Naitala sa SagipElectronika Database
                      </h5>
                      <p className="text-[11px] text-gray-500">
                        Naiturn-in ang detalye ng e-waste. Petsa: {selectedReport.dateSubmitted}
                      </p>
                    </div>
                  </div>

                  {/* Step 2: Sinusuri */}
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      selectedReport.status === 'PROCESSED' || selectedReport.status === 'REJECTED'
                        ? 'bg-emerald-500 text-white'
                        : 'bg-amber-500 text-white'
                    }`}>
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-gray-900">
                        2. Sinusuri ng Administrator & Hub
                      </h5>
                      <p className="text-[11px] text-gray-500">
                        Inaayos ang lokasyon ng drop-off center at hazardous waste segregation.
                      </p>
                    </div>
                  </div>

                  {/* Step 3: Katapusan */}
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      selectedReport.status === 'PROCESSED'
                        ? 'bg-emerald-500 text-white'
                        : selectedReport.status === 'REJECTED'
                        ? 'bg-rose-500 text-white'
                        : 'bg-gray-200 text-gray-400'
                    }`}>
                      {selectedReport.status === 'REJECTED' ? (
                        <AlertTriangle className="w-5 h-5" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-gray-900">
                        3. {selectedReport.status === 'PROCESSED' ? 'Matagumpay na Naproseso' : selectedReport.status === 'REJECTED' ? 'Hindi Tinanggap (Rejected)' : 'Panghuling Turn-over'}
                      </h5>
                      <p className="text-[11px] text-gray-500">
                        {selectedReport.status === 'PROCESSED'
                          ? 'Nai-turnover na sa accredited e-waste recovery partner para sa eco-friendly recycling.'
                          : selectedReport.status === 'REJECTED'
                          ? 'Hindi natupad ang safety guidelines o hindi e-waste ang iniulat na gamit.'
                          : 'Hinihintay ang kumpirmasyon ng accredited collection center.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Additional Notes */}
                {selectedReport.notes && (
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 text-xs space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                      Tala sa Ulat:
                    </span>
                    <p className="text-gray-700 leading-relaxed">
                      {selectedReport.notes}
                    </p>
                  </div>
                )}

              </div>
            ) : (
              <div className="text-center py-10 text-gray-400 text-xs">
                Pumili ng ulat sa kaliwa upang masilip ang live tracking.
              </div>
            )}
          </div>

        </div>

      </main>

      {/* New Report Modal */}
      {newReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-gray-200 relative">
            <button
              onClick={() => setNewReportModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {submitSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-forest flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Matagumpay na Naisumite ang Ulat!
                </h3>
                <p className="text-xs text-gray-500">
                  Naidagdag na ang kagamitan sa iyong personal dashboard at handa na para sa pagsusuri.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitNewReport} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold text-gray-900">
                    Magsumite ng Ulat ng E-Waste
                  </h3>
                  <p className="text-xs text-gray-500">
                    Awtomatikong nakakabit sa iyong account: <strong>{user.name}</strong> ({user.email})
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Pangalan ng Kagamitan *
                  </label>
                  <input
                    type="text"
                    required
                    value={deviceName}
                    onChange={(e) => setDeviceName(e.target.value)}
                    placeholder="Hal. Samsung Galaxy Note 9, lumang laptop charger"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Kategorya
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="smartphones">Smartphones</option>
                      <option value="laptops">Laptops</option>
                      <option value="accessories">Accessories</option>
                      <option value="batteries">Batteries</option>
                      <option value="other">Iba pa</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Dami (piraso)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Kalagayan
                    </label>
                    <select
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="functional">Gumagana pa</option>
                      <option value="minor_damage">May kaunting sira</option>
                      <option value="non_functional">Hindi na gumagana</option>
                      <option value="scrap">Basag / Scrap</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Lungsod / Lokasyon *
                    </label>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Hal. Quezon City"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Karagdagang Tala (Opsyonal)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ilarawan ang kagamitan..."
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setNewReportModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                  >
                    Kanselahin
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 bg-forest hover:bg-forest-light text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Isinusumite...' : 'Isumite ang Ulat'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
