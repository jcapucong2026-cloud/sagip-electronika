import React, { useState, useEffect } from 'react';
import { PageId, EWasteReport } from '../types';
import { getSavedReports, saveReport } from '../utils/storage';
import { apiSubmitReport, getStoredToken } from '../utils/api';
import { 
  Smartphone, 
  Laptop, 
  Headphones, 
  Battery, 
  Cpu, 
  Send, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  ShieldAlert, 
  FileText,
  ListOrdered,
  X,
  ExternalLink
} from 'lucide-react';

interface ReportPageProps {
  onNavigate: (page: PageId) => void;
}

export const ReportPage: React.FC<ReportPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    deviceName: '',
    category: '' as EWasteReport['category'] | '',
    quantity: '1',
    condition: '' as EWasteReport['condition'] | '',
    location: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReport, setSubmittedReport] = useState<EWasteReport | null>(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [reportsList, setReportsList] = useState<EWasteReport[]>([]);

  useEffect(() => {
    setReportsList(getSavedReports());
  }, [submittedReport]);

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!formData.deviceName.trim()) {
      errs.deviceName = 'Pakilagay ang pangalan o modelo ng kagamitan.';
    }

    if (!formData.category) {
      errs.category = 'Pumili ng angkop na kategorya.';
    }

    const qty = parseInt(formData.quantity, 10);
    if (!formData.quantity || isNaN(qty) || qty < 1) {
      errs.quantity = 'Kailangang hindi bababa sa 1 ang dami ng kagamitan.';
    } else if (qty > 100) {
      errs.quantity = 'Para sa bultong e-waste (higit 100 piraso), mangyaring makipag-ugnayan sa pamamagitan ng Contact form.';
    }

    if (!formData.condition) {
      errs.condition = 'Pumili ng kalagayan ng kagamitan.';
    }

    if (!formData.location.trim()) {
      errs.location = 'Pakilagay ang iyong lungsod o probinsya.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleClear = () => {
    setFormData({
      deviceName: '',
      category: '',
      quantity: '1',
      condition: '',
      location: '',
      notes: ''
    });
    setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      let created: EWasteReport;
      if (getStoredToken()) {
        created = await apiSubmitReport({
          deviceName: formData.deviceName.trim(),
          category: formData.category,
          quantity: parseInt(formData.quantity, 10),
          condition: formData.condition,
          location: formData.location.trim(),
          notes: formData.notes.trim()
        });
      } else {
        created = saveReport({
          deviceName: formData.deviceName.trim(),
          category: formData.category as EWasteReport['category'],
          quantity: parseInt(formData.quantity, 10),
          condition: formData.condition as EWasteReport['condition'],
          location: formData.location.trim(),
          notes: formData.notes.trim()
        });
      }

      setSubmittedReport(created);
      handleClear();
    } catch (err: any) {
      alert(err.message || 'Nabigo ang pagsusumite ng ulat.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCategoryLabel = (cat: EWasteReport['category']) => {
    switch (cat) {
      case 'smartphones':
        return 'Smartphones';
      case 'laptops':
        return 'Laptops / Kompyuter';
      case 'accessories':
        return 'Accessories / Cables';
      case 'batteries':
        return 'Batteries';
      case 'other':
        return 'Iba pang Elektroniko';
      default:
        return cat;
    }
  };

  const getConditionLabel = (c: EWasteReport['condition']) => {
    switch (c) {
      case 'functional':
        return 'Gumagana Pa (Functional)';
      case 'minor_damage':
        return 'Bahagyang May Sira (Minor Damage)';
      case 'non_functional':
        return 'Hindi Na Gumagana (Non-functional)';
      case 'scrap':
        return 'Sirang-sira / Basag (Scrap)';
      default:
        return c;
    }
  };

  return (
    <div className="flex flex-col min-h-screen py-10 px-4 sm:px-6 lg:px-8 bg-gray-50/60">
      <div className="max-w-6xl mx-auto w-full space-y-8">
        
        {/* Top Header bar with Prototype Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Pagsusumite ng Ulat ng E-Waste
            </h1>
            <p className="text-xs sm:text-sm text-gray-600">
              Ibahagi ang impormasyon ng iyong lumang electronics para sa tamang pagtatala at gabay sa disposal.
            </p>
          </div>

          <button
            onClick={() => setShowHistoryModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-gray-100 text-forest text-xs font-bold rounded-xl border border-gray-200 shadow-2xs transition-colors cursor-pointer self-start sm:self-auto"
          >
            <ListOrdered className="w-4 h-4 text-emerald-600" />
            <span>Tingnan ang Talaan ng Ulat ({reportsList.length})</span>
          </button>
        </div>

        {/* Main Card Grid (Left Green Sidebar + Right Form) */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Green Column (5 cols) matching UXPilot Page 6 */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#14532d] via-[#166534] to-[#15803d] text-white p-8 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                  Ligtas na Turn-over
                </span>
                <h2 className="text-3xl font-extrabold tracking-tight leading-snug">
                  Iulat ang Iyong Lumang Elektroniko
                </h2>
                <p className="text-sm text-emerald-100/90 leading-relaxed">
                  Tulungan kaming mapanatili ang kalinisan ng ating komunidad. Ibigay ang mga detalye ng iyong lumang gamit sa ibaba.
                </p>
              </div>

              {/* Category Quick Badges from design */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 border border-white/15">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-white">Smartphones</span>
                </div>

                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 border border-white/15">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                    <Laptop className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-white">Laptops & Computers</span>
                </div>

                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 border border-white/15">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-white">Accessories & Cables</span>
                </div>

                <div className="flex items-center gap-3.5 p-3 rounded-xl bg-white/10 border border-white/15">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                    <Battery className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-white">Batteries & Chargers</span>
                </div>
              </div>

            </div>

            {/* Crucial Disclaimer & Academic Note as mandated */}
            <div className="pt-6 border-t border-white/15 space-y-2 text-[11px] text-emerald-100/80 leading-relaxed">
              <p className="flex items-start gap-2">
                <Info className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                <span>
                  * Ang lahat ng impormasyon ay gagamitin lamang para sa layuning environmental recycling at academic research.
                </span>
              </p>
              <div className="p-3 bg-black/20 rounded-xl border border-white/10 text-[10px] text-emerald-200">
                <strong>Mahalagang Paunawa:</strong> Ang pagsusumite ng ulat ay <em>hindi garantiya</em> ng pisikal na pagkolekta, transportasyon, kabayaran, o agarang recycling ng gamit.
              </div>
            </div>

          </div>

          {/* Right Form Column (7 cols) */}
          <div className="lg:col-span-7 p-8 sm:p-10 space-y-6">
            
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              
              {/* Row 1: Pangalan ng Kagamitan & Kategorya */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Pangalan ng Kagamitan */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Pangalan ng Kagamitan *
                  </label>
                  <input
                    type="text"
                    value={formData.deviceName}
                    onChange={(e) => {
                      setFormData({ ...formData, deviceName: e.target.value });
                      if (errors.deviceName) setErrors({ ...errors, deviceName: '' });
                    }}
                    placeholder="Hal. iPhone 6, Samsung Laptop"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 ${
                      errors.deviceName 
                        ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30' 
                        : 'border-gray-200 focus:ring-emerald-500 focus:border-emerald-500'
                    }`}
                  />
                  {errors.deviceName && (
                    <p className="mt-1 text-xs text-rose-600 font-medium">{errors.deviceName}</p>
                  )}
                </div>

                {/* Kategorya ng Kagamitan */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Kategorya ng Kagamitan *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => {
                      setFormData({ ...formData, category: e.target.value as EWasteReport['category'] });
                      if (errors.category) setErrors({ ...errors, category: '' });
                    }}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 ${
                      errors.category 
                        ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30' 
                        : 'border-gray-200 focus:ring-emerald-500 focus:border-emerald-500'
                    }`}
                  >
                    <option value="">Pumili ng Kategorya</option>
                    <option value="smartphones">Smartphones</option>
                    <option value="laptops">Laptops</option>
                    <option value="accessories">Accessories</option>
                    <option value="batteries">Batteries</option>
                    <option value="other">Other electronic devices</option>
                  </select>
                  {errors.category && (
                    <p className="mt-1 text-xs text-rose-600 font-medium">{errors.category}</p>
                  )}
                </div>

              </div>

              {/* Row 2: Dami & Kalagayan */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Dami */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Dami (Bilang ng piraso) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={formData.quantity}
                    onChange={(e) => {
                      setFormData({ ...formData, quantity: e.target.value });
                      if (errors.quantity) setErrors({ ...errors, quantity: '' });
                    }}
                    placeholder="Hal. 1"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 ${
                      errors.quantity 
                        ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30' 
                        : 'border-gray-200 focus:ring-emerald-500 focus:border-emerald-500'
                    }`}
                  />
                  {errors.quantity && (
                    <p className="mt-1 text-xs text-rose-600 font-medium">{errors.quantity}</p>
                  )}
                </div>

                {/* Kalagayan ng Kagamitan */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Kalagayan ng Kagamitan *
                  </label>
                  <select
                    value={formData.condition}
                    onChange={(e) => {
                      setFormData({ ...formData, condition: e.target.value as EWasteReport['condition'] });
                      if (errors.condition) setErrors({ ...errors, condition: '' });
                    }}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 ${
                      errors.condition 
                        ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30' 
                        : 'border-gray-200 focus:ring-emerald-500 focus:border-emerald-500'
                    }`}
                  >
                    <option value="">Pumili ng Kalagayan</option>
                    <option value="functional">Gumagana Pa (Functional)</option>
                    <option value="minor_damage">May Bahagyang Sira (Minor damage)</option>
                    <option value="non_functional">Hindi Na Gumagana (Non-functional)</option>
                    <option value="scrap">Sirang-sira / Basag (Scrap)</option>
                  </select>
                  {errors.condition && (
                    <p className="mt-1 text-xs text-rose-600 font-medium">{errors.condition}</p>
                  )}
                </div>

              </div>

              {/* Row 3: Lokasyon / Lungsod */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Lokasyon / Lungsod *
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => {
                    setFormData({ ...formData, location: e.target.value });
                    if (errors.location) setErrors({ ...errors, location: '' });
                  }}
                  placeholder="Hal. Quezon City, Metro Manila o Lipa City, Batangas"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 ${
                    errors.location 
                      ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30' 
                      : 'border-gray-200 focus:ring-emerald-500 focus:border-emerald-500'
                  }`}
                />
                {errors.location && (
                  <p className="mt-1 text-xs text-rose-600 font-medium">{errors.location}</p>
                )}
              </div>

              {/* Karagdagang Tala */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Karagdagang Tala
                </label>
                <textarea
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Ilarawan ang kagamitan o kung paano ito nasira... (Hal. basag ang salamin, kailangan ng charger, atbp.)"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              {/* Action Buttons from design */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-forest hover:bg-forest-light active:bg-forest-dark text-white font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Isinusumite...' : 'Isumite ang Ulat'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  className="w-full sm:w-auto px-6 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm rounded-xl transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>I-clear ang Form</span>
                </button>
              </div>

            </form>

          </div>

        </div>

      </div>

      {/* Confirmation Modal when successfully submitted */}
      {submittedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-200 space-y-6">
            
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-forest flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900">
                Matagumpay na Naisumite ang Ulat!
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Ang iyong ulat ay opisyal na naitala sa SagipElectronika database para sa e-waste documentation.
              </p>
            </div>

            {/* Report Receipt Summary */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 text-xs space-y-2">
              <div className="flex justify-between items-center pb-2 border-b border-emerald-200/60">
                <span className="font-bold text-gray-500">Reference ID:</span>
                <span className="font-mono font-bold text-forest bg-white px-2 py-0.5 rounded border border-emerald-300">
                  {submittedReport.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Kagamitan:</span>
                <span className="font-semibold text-gray-900">{submittedReport.deviceName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Kategorya:</span>
                <span className="font-semibold text-gray-900">{getCategoryLabel(submittedReport.category)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Dami:</span>
                <span className="font-semibold text-gray-900">{submittedReport.quantity} piraso</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Kalagayan:</span>
                <span className="font-semibold text-gray-900">{getConditionLabel(submittedReport.condition)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Petsa ng Pagsusumite:</span>
                <span className="font-semibold text-gray-900">{submittedReport.dateSubmitted}</span>
              </div>
            </div>

            {/* Academic & Safety Advice */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 space-y-1.5">
              <div className="font-bold flex items-center gap-1.5 text-amber-800">
                <ShieldAlert className="w-4 h-4 text-amber-600" />
                <span>Mga Susunod na Hakbang:</span>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-amber-800/90 text-[11px]">
                <li>Siguraduhing tanggalin o i-factory reset ang lahat ng accounts bago i-recycle.</li>
                <li>Huwag sunugin o basagin ang kagamitan upang maiwasan ang toxic chemical leaks.</li>
                <li>Tingnan ang listahan ng <strong>Mga Sentro ng Pagtanggap</strong> para sa pinakamalapit na drop point.</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setSubmittedReport(null);
                  onNavigate('sentro');
                }}
                className="w-full py-3 bg-forest hover:bg-forest-light text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Tingnan ang Mga Sentro ng Pagtanggap
              </button>
              <button
                onClick={() => setSubmittedReport(null)}
                className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                Magsara
              </button>
            </div>

          </div>
        </div>
      )}

      {/* History / Prototype Records Drawer Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-gray-200 relative max-h-[85vh] flex flex-col">
            
            <div className="flex items-center justify-between pb-4 border-b border-gray-200">
              <div>
                <h3 className="text-xl font-extrabold text-gray-900">
                  Talaan ng mga Naiulat na E-Waste
                </h3>
                <p className="text-xs text-gray-500">
                  Prototype database view para sa academic tracking at demonstration.
                </p>
              </div>
              <button
                onClick={() => setShowHistoryModal(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto py-4 space-y-3 flex-1">
              {reportsList.length === 0 ? (
                <div className="text-center py-10 text-gray-400 text-sm">
                  Wala pang naiulat na kagamitan.
                </div>
              ) : (
                reportsList.map((r) => (
                  <div
                    key={r.id}
                    className="p-4 rounded-xl border border-gray-200 bg-white hover:border-emerald-300 transition-colors space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-forest bg-green-50 px-2 py-0.5 rounded border border-green-200">
                          {r.id}
                        </span>
                        <span className="font-bold text-gray-900 text-sm">
                          {r.deviceName}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 bg-emerald-100 text-forest font-semibold rounded-full text-[10px]">
                        {r.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-gray-600 pt-1">
                      <div>
                        <span className="text-gray-400 block text-[10px]">KATEGORYA</span>
                        <span className="font-medium text-gray-800">{getCategoryLabel(r.category)}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block text-[10px]">DAMI</span>
                        <span className="font-medium text-gray-800">{r.quantity} piraso</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block text-[10px]">KALAGAYAN</span>
                        <span className="font-medium text-gray-800">{getConditionLabel(r.condition)}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block text-[10px]">LOKASYON</span>
                        <span className="font-medium text-gray-800">{r.location || 'Metro Manila'}</span>
                      </div>
                    </div>

                    {r.notes && (
                      <div className="bg-gray-50 p-2 rounded text-gray-600 text-[11px] mt-1">
                        Tala: {r.notes}
                      </div>
                    )}

                    <div className="text-[10px] text-gray-400 pt-1">
                      Petsa: {r.dateSubmitted}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setShowHistoryModal(false)}
                className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl cursor-pointer"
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
