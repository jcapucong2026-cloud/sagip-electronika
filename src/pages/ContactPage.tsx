import React, { useState } from 'react';
import { PageId } from '../types';
import { FAQS } from '../data/ewasteInfo';
import { saveContactMessage } from '../utils/storage';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle, 
  Users, 
  ChevronDown, 
  ChevronUp, 
  X 
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  // Volunteer Modal State
  const [volunteerModalOpen, setVolunteerModalOpen] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState({
    fullName: '',
    email: '',
    contactNo: '',
    city: '',
    roleInterest: 'community-advocate'
  });
  const [volunteerSuccess, setVolunteerSuccess] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = 'Kinakailangan ang iyong pangalan.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Kinakailangan ang iyong email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Mangyaring maglagay ng wastong email format (hal. user@domain.ph).';
    }
    if (!formData.subject.trim()) {
      errs.subject = 'Kinakailangan ang paksa ng iyong mensahe.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Pakisulat ang iyong mensahe (hindi bababa sa 10 titik).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      saveContactMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message
      });
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setErrors({});
    }, 600);
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volunteerForm.fullName || !volunteerForm.email) return;
    setVolunteerSuccess(true);
    setTimeout(() => {
      setVolunteerSuccess(false);
      setVolunteerModalOpen(false);
      setVolunteerForm({
        fullName: '',
        email: '',
        contactNo: '',
        city: '',
        roleInterest: 'community-advocate'
      });
    }, 2000);
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#14532d] to-[#166534] text-white py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-semibold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>Tanggapan at Suporta</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            May Tanong Ka? Makipag-ugnayan sa Amin.
          </h1>
          <p className="text-emerald-100 text-base sm:text-lg leading-relaxed text-balance">
            Nandito kami para tumulong. Kung mayroon kang katanungan tungkol sa e-waste o aming mga serbisyo, huwag mag-atubiling sumulat.
          </p>
        </div>
      </section>

      {/* Main 2-Column Section (Form + Contact Info) */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Form: Magpadala ng Mensahe (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-gray-200 shadow-xl space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                Magpadala ng Mensahe
              </h2>
              <p className="text-xs text-gray-500">
                Punan ang form sa ibaba at tutugon ang aming academic team sa loob ng 24–48 oras.
              </p>
            </div>

            {submitSuccess && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-forest flex items-start gap-3 animate-fadeIn">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-bold text-sm">
                    Matagumpay na Naipadala ang Iyong Mensahe!
                  </div>
                  <p className="text-xs text-emerald-950/80 leading-relaxed">
                    Salamat sa pagkontak sa SagipElectronika. Naitala na ang iyong mensahe sa aming database para sa kaukulang pag-aaral at tugon.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="text-xs font-bold text-forest underline cursor-pointer mt-1"
                  >
                    Magpadala muli ng mensahe
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Pangalan */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Pangalan *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    placeholder="Iyong Pangalan"
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 ${
                      errors.name 
                        ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30' 
                        : 'border-gray-200 focus:ring-emerald-500 focus:border-emerald-500'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-600 font-medium flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    placeholder="email@halimbawa.ph"
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 ${
                      errors.email 
                        ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30' 
                        : 'border-gray-200 focus:ring-emerald-500 focus:border-emerald-500'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-600 font-medium flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Paksa */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Paksa *
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => {
                    setFormData({ ...formData, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: '' });
                  }}
                  placeholder="Ano ang iyong paksa? (Hal. Tanong sa lumang laptop)"
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 ${
                    errors.subject 
                      ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30' 
                      : 'border-gray-200 focus:ring-emerald-500 focus:border-emerald-500'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              {/* Mensahe */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Mensahe *
                </label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: '' });
                  }}
                  placeholder="Isulat ang iyong mensahe dito..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 ${
                    errors.message 
                      ? 'border-rose-400 focus:ring-rose-400 bg-rose-50/30' 
                      : 'border-gray-200 focus:ring-emerald-500 focus:border-emerald-500'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-600 font-medium flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-forest hover:bg-forest-light active:bg-forest-dark text-white font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Ipinapadala...' : 'Ipadala ang Mensahe'}</span>
                </button>
              </div>

            </form>
          </div>

          {/* Right Column: Impormasyon sa Kontak & Volunteer (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact Details Card */}
            <div className="bg-white rounded-3xl p-7 border border-gray-200 shadow-md space-y-6">
              <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">
                Impormasyon sa Kontak
              </h3>

              <div className="space-y-4">
                
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-forest flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                      EMAIL
                    </span>
                    <a
                      href="mailto:info@sagipelectronika.ph"
                      className="text-sm font-semibold text-gray-800 hover:text-emerald-600 transition-colors"
                    >
                      info@sagipelectronika.ph
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-forest flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                      TELEPONO
                    </span>
                    <span className="text-sm font-semibold text-gray-800">
                      (02) 8888-1234
                    </span>
                    <span className="block text-[11px] text-gray-400">
                      Placeholder para sa Academic Research
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-forest flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                      OPISINA
                    </span>
                    <span className="text-sm font-semibold text-gray-800">
                      Quezon City, Metro Manila
                    </span>
                    <span className="block text-[11px] text-gray-400">
                      Philippines
                    </span>
                  </div>
                </div>

              </div>

              {/* Social links */}
              <div className="border-t border-gray-100 pt-5 space-y-2">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  SUNDAN KAMI
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-forest hover:text-white text-gray-700 flex items-center justify-center transition-colors text-xs font-bold"
                  >
                    f
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-forest hover:text-white text-gray-700 flex items-center justify-center transition-colors text-xs font-bold"
                  >
                    ig
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-forest hover:text-white text-gray-700 flex items-center justify-center transition-colors text-xs font-bold"
                  >
                    𝕏
                  </a>
                </div>
              </div>
            </div>

            {/* Maging Volunteer Card (Emerald Green Card from UXPilot design) */}
            <div className="bg-forest text-white rounded-3xl p-7 shadow-xl space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-extrabold text-white">
                Maging Volunteer
              </h3>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Maging bahagi ng aming information campaign sa iyong lokal na komunidad at tumulong magpalaganap ng kaalaman sa e-waste.
              </p>
              <div>
                <button
                  onClick={() => setVolunteerModalOpen(true)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  <span>Mag-apply Ngayon</span>
                  <span>→</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50/70 border-t border-gray-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              KADALASAN NA ITINATALA
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Mga Kadalasang Itinatanong (FAQ)
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = expandedFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    onClick={() => setExpandedFaq(isOpen ? null : index)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm text-gray-900 hover:text-forest cursor-pointer transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-forest shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-gray-600 leading-relaxed border-t border-gray-100 animate-fadeIn">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Volunteer Modal */}
      {volunteerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-gray-200 relative">
            <button
              onClick={() => setVolunteerModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {volunteerSuccess ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-forest flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  Salamat sa Pag-volunteer!
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Naitala na ang iyong aplikasyon. Makikipag-ugnayan kami sa iyong email para sa iskedyul ng e-waste educational workshop.
                </p>
              </div>
            ) : (
              <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-extrabold text-gray-900">
                    Maging SagipElectronika Volunteer
                  </h3>
                  <p className="text-xs text-gray-500">
                    Makibahagi sa campus o barangay information drives.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Buong Pangalan *
                  </label>
                  <input
                    type="text"
                    required
                    value={volunteerForm.fullName}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, fullName: e.target.value })}
                    placeholder="Juan Dela Cruz"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={volunteerForm.email}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                    placeholder="juan@halimbawa.ph"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Lungsod
                    </label>
                    <input
                      type="text"
                      value={volunteerForm.city}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, city: e.target.value })}
                      placeholder="Quezon City"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Telepono
                    </label>
                    <input
                      type="text"
                      value={volunteerForm.contactNo}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, contactNo: e.target.value })}
                      placeholder="0917-000-0000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setVolunteerModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                  >
                    Kanselahin
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-bold text-white bg-forest hover:bg-forest-light rounded-xl shadow-xs cursor-pointer"
                  >
                    Isumite ang Aplikasyon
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
