import React, { useState } from 'react';
import { PageId, CollectionCenter } from '../types';
import { COLLECTION_CENTERS } from '../data/centers';
import { 
  Search, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  AlertCircle, 
  Send, 
  CheckCircle2, 
  Building2, 
  Filter, 
  Info,
  X,
  ExternalLink
} from 'lucide-react';

interface CentersPageProps {
  onNavigate: (page: PageId) => void;
}

export const CentersPage: React.FC<CentersPageProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [selectedCenter, setSelectedCenter] = useState<CollectionCenter | null>(null);

  // Suggest Center Modal State
  const [suggestModalOpen, setSuggestModalOpen] = useState(false);
  const [suggestForm, setSuggestForm] = useState({
    centerName: '',
    city: '',
    address: '',
    contact: '',
    acceptedItems: '',
    notes: ''
  });
  const [suggestSuccess, setSuggestSuccess] = useState(false);

  const filteredCenters = COLLECTION_CENTERS.filter((c) => {
    const matchesSearch = 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRegion = selectedRegion === 'all' || c.region === selectedRegion;
    const matchesVerified = onlyVerified ? c.status === 'BERIPIKADO' : true;

    return matchesSearch && matchesRegion && matchesVerified;
  });

  const verifiedCenters = filteredCenters.filter(c => c.status === 'BERIPIKADO');
  const pendingCenters = filteredCenters.filter(c => c.status === 'NAGHIHINTAY');

  const handleSuggestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!suggestForm.centerName || !suggestForm.city) return;
    setSuggestSuccess(true);
    setTimeout(() => {
      setSuggestForm({
        centerName: '',
        city: '',
        address: '',
        contact: '',
        acceptedItems: '',
        notes: ''
      });
      setSuggestSuccess(false);
      setSuggestModalOpen(false);
    }, 2200);
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#14532d] to-[#166534] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-semibold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>Direktoryo ng Pasilidad</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Saan Maaaring Dalhin ang Iyong E-Waste?
            </h1>
            <p className="text-emerald-100 text-base sm:text-lg leading-relaxed">
              Hanapin ang mga opisyal at beripikadong collection centers sa Pilipinas para sa ligtas na turnover ng iyong mga kagamitang elektroniko.
            </p>
          </div>

          {/* Quick Academic Disclaimer Pill */}
          <div className="bg-white/10 backdrop-blur-xs p-5 rounded-2xl border border-white/20 text-xs text-emerald-100 max-w-sm space-y-2">
            <div className="flex items-center gap-2 text-emerald-300 font-bold uppercase tracking-wider text-[11px]">
              <Info className="w-4 h-4" />
              <span>Paunawa sa Datos</span>
            </div>
            <p className="leading-relaxed">
              Ang listahang ito ay para sa pananaliksik at edukasyon. Ang mga pasilidad na nangangailangan ng beripikasyon ay may karampatang babala upang maprotektahan ang mga donor.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 w-full z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="I-type ang iyong lungsod o pasilidad..."
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm text-gray-800 placeholder-gray-400"
              />
            </div>

            {/* Region Dropdown */}
            <div className="md:col-span-4">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                Rehiyon
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm text-gray-800 bg-white"
              >
                <option value="all">Lahat ng Rehiyon</option>
                <option value="Metro Manila">Metro Manila</option>
                <option value="Calabarzon">Calabarzon</option>
                <option value="Central Luzon">Central Luzon</option>
                <option value="Visayas">Visayas</option>
                <option value="Mindanao">Mindanao</option>
              </select>
            </div>

            {/* Active Counter & Clear */}
            <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-4">
              <div className="text-xs font-semibold text-forest bg-green-50 px-3 py-1.5 rounded-lg border border-green-200">
                {filteredCenters.length} Sentrong Natagpuan
              </div>
            </div>
          </div>

          {/* Toggle for Verified Only */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
            <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700 select-none">
              <input
                type="checkbox"
                checked={onlyVerified}
                onChange={(e) => setOnlyVerified(e.target.checked)}
                className="w-4 h-4 rounded text-forest focus:ring-emerald-500 border-gray-300"
              />
              <span>IPAKITA LAMANG ANG BERIPIKADO</span>
            </label>

            {(searchTerm || selectedRegion !== 'all' || onlyVerified) && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedRegion('all');
                  setOnlyVerified(false);
                }}
                className="text-emerald-700 hover:underline font-semibold cursor-pointer"
              >
                I-reset ang filter
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section 1: Beripikadong Institusyon */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
                Beripikadong Institusyon
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-forest text-xs font-bold uppercase tracking-wider border border-emerald-300">
                BERIPIKADO
              </span>
            </div>
          </div>

          {verifiedCenters.length === 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 text-center text-sm text-gray-500">
              Walang tumutugmang beripikadong institusyon para sa iyong filter.
            </div>
          ) : (
            verifiedCenters.map((center) => (
              <div
                key={center.id}
                className="bg-white rounded-2xl border-2 border-emerald-500/30 p-6 sm:p-8 shadow-md hover:shadow-lg transition-all space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl bg-forest text-white flex items-center justify-center">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {center.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{center.address}</span>
                    </div>
                  </div>

                  <span className="self-start px-3 py-1 bg-emerald-50 text-forest font-bold text-xs rounded-full border border-emerald-200">
                    Researched Reference
                  </span>
                </div>

                {/* Accepted Categories */}
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Mga Tinatanggap na E-Waste:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {center.acceptedCategories.map((cat, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-100 text-gray-800 text-xs font-semibold rounded-lg"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Submission Process */}
                <div className="bg-green-50/70 rounded-xl p-4 border border-green-200 space-y-1.5 text-xs text-gray-700">
                  <div className="font-bold text-forest uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Proseso ng Pagsumite:</span>
                  </div>
                  <p className="leading-relaxed">
                    {center.processDetails}
                  </p>
                  {center.submissionSchedule && (
                    <p className="text-emerald-800 font-semibold pt-1">
                      Oras at Araw: {center.submissionSchedule}
                    </p>
                  )}
                </div>

                {/* Academic Context Notice */}
                <div className="flex items-start gap-2 text-xs text-gray-500 border-t border-gray-100 pt-3">
                  <Info className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                  <p className="italic">
                    Paalala: {center.notes}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Section 2: Sentro para sa Beripikasyon */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
                Sentro para sa Beripikasyon
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider border border-amber-300">
                NANGANGANGAILANGAN NG KUMPIRMASYON
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pendingCenters.length === 0 ? (
              <div className="col-span-2 bg-gray-50 border border-gray-200 rounded-2xl p-8 text-center text-sm text-gray-500">
                Walang mga sentro sa listahan para sa napiling filter.
              </div>
            ) : (
              pendingCenters.map((center) => (
                <div
                  key={center.id}
                  className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs hover:border-amber-300 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-gray-900">
                        {center.name}
                      </h3>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-amber-100 text-amber-800 rounded">
                        Verification Pending
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span>{center.address}</span>
                    </div>

                    <p className="text-xs text-gray-600 leading-relaxed">
                      {center.processDetails}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {center.acceptedCategories.map((c, i) => (
                        <span key={i} className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-3 text-[11px] text-amber-700 font-medium flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Nangangailangan ng kumpirmasyon bago mag-drop-off.</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Section 3: Callout banner - May alam ka bang collection center? */}
        <div className="bg-forest text-white rounded-3xl p-8 sm:p-10 text-center space-y-5 shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            May alam ka bang collection center?
          </h3>
          <p className="text-sm sm:text-base text-emerald-100 max-w-xl mx-auto leading-relaxed">
            Tulungan kaming mapalawak ang aming network. Ibahagi ang impormasyon sa amin upang ma-validate at maisama sa direktoryo.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setSuggestModalOpen(true)}
              className="px-7 py-3 rounded-xl bg-white hover:bg-emerald-50 text-forest font-bold text-sm shadow-md transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Ipadala ang Impormasyon</span>
            </button>
          </div>
        </div>

      </section>

      {/* Suggest Center Modal */}
      {suggestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-200 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSuggestModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {suggestSuccess ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-forest flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Salamat sa Impormasyon!
                </h3>
                <p className="text-sm text-gray-600 max-w-sm mx-auto">
                  Natanggap na ng aming academic research team ang iminungkahing pasilidad. Susuriin namin ang mga permit at kaligtasan nito bago idagdag sa opisyal na listahan.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSuggestSubmit} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold text-gray-900">
                    Magmungkahi ng Collection Center
                  </h3>
                  <p className="text-xs text-gray-500">
                    Ibahagi ang detalye ng e-waste collection center o barangay drop-point sa inyong lugar.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Pangalan ng Institusyon o Hub *
                  </label>
                  <input
                    type="text"
                    required
                    value={suggestForm.centerName}
                    onChange={(e) => setSuggestForm({ ...suggestForm, centerName: e.target.value })}
                    placeholder="Hal. Brgy. Commonwealth E-Drop Point"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Lungsod / Bayan *
                    </label>
                    <input
                      type="text"
                      required
                      value={suggestForm.city}
                      onChange={(e) => setSuggestForm({ ...suggestForm, city: e.target.value })}
                      placeholder="Hal. Quezon City"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Kontak / Telepono
                    </label>
                    <input
                      type="text"
                      value={suggestForm.contact}
                      onChange={(e) => setSuggestForm({ ...suggestForm, contact: e.target.value })}
                      placeholder="Hal. (02) 123-4567"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Kumpletong Lokasyon / Address
                  </label>
                  <input
                    type="text"
                    value={suggestForm.address}
                    onChange={(e) => setSuggestForm({ ...suggestForm, address: e.target.value })}
                    placeholder="Kalye, barangay, palatandaan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Mga Tinatanggap na Kagamitan
                  </label>
                  <input
                    type="text"
                    value={suggestForm.acceptedItems}
                    onChange={(e) => setSuggestForm({ ...suggestForm, acceptedItems: e.target.value })}
                    placeholder="Hal. Smartphones, Baterya, Laptops"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Karagdagang Impormasyon
                  </label>
                  <textarea
                    rows={2}
                    value={suggestForm.notes}
                    onChange={(e) => setSuggestForm({ ...suggestForm, notes: e.target.value })}
                    placeholder="Schedules, contact person, o operating hours..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setSuggestModalOpen(false)}
                    className="px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                  >
                    Kanselahin
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-bold text-white bg-forest hover:bg-forest-light rounded-xl shadow-xs cursor-pointer"
                  >
                    Isumite ang Suhestiyon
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
