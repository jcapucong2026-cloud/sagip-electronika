import React from 'react';
import { PageId } from '../types';
import { MapPin, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (p: PageId) => {
    onNavigate(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-gray-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center overflow-hidden p-0.5 shadow-xs">
                <img
                  src="/assets/aistudio/SagipElectronika_Logo_cfe28a20.jpg"
                  alt="SagipElectronika Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                SagipElectronika
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Kami ay nakatuon sa responsableng pamamahala ng electronic waste sa Pilipinas para sa ikabubuti ng ating kalikasan at kalusugan.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 text-gray-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 text-gray-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="Twitter X"
              >
                𝕏
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 text-gray-300 hover:text-white flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="Instagram"
              >
                ig
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-4">
              Mabilis na Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('impormasyon')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Impormasyon sa E-Waste
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('magsumite')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Magsumite ng Ulat
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('sentro')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Mga Sentro ng Pagtanggap
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('tungkol')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Tungkol sa Amin
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-4">
              Makipag-ugnayan
            </h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Quezon City, Metro Manila, Philippines</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="mailto:info@sagipelectronika.ph"
                  className="hover:text-white transition-colors"
                >
                  info@sagipelectronika.ph
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>(02) 8888-1234 (Academic Prototype)</span>
              </div>
            </div>
          </div>

          {/* Academic Project Note & Compliance */}
          <div className="bg-slate-800/60 rounded-2xl p-5 border border-slate-700/60">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
              Akademikong Proyekto
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-3">
              Ang SagipElectronika ay binuo bilang pananaliksik sa teknolohiya at pamamahala ng e-waste sa Pilipinas. Ang mga ulat ay ginagamit para sa pagtatala at pag-aaral.
            </p>
            <div className="text-[11px] text-gray-500 border-t border-slate-700 pt-2">
              Walang opisyal na koneksyon o komersyal na pakikipagsosyo sa mga binanggit na institusyon.
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-3">
          <p>© 2024 SAGIPELECTRONIKA. KARAPATAN SA PAG-AARI.</p>
          <p className="text-center sm:text-right">
            Disenyo hango sa UXPilot UI Specifications • Lumang Elektroniko, Bagong Pag-asa.
          </p>
        </div>
      </div>
    </footer>
  );
};
