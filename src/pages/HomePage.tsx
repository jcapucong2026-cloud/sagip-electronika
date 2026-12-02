import React from 'react';
import { PageId } from '../types';
import { 
  FileText, 
  MapPin, 
  AlertTriangle, 
  Droplets, 
  HeartPulse, 
  Globe2, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck,
  Send
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-[#14532d] via-[#166534] to-[#15803d] text-white pt-16 pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle patterned overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-semibold tracking-widest uppercase">
            <span>Lumang Elektroniko, Bagong Pag-asa.</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight max-w-4xl mx-auto text-balance">
            Bigyan ng Bagong Pag-asa ang Lumang Elektroniko.
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg lg:text-xl text-emerald-100/90 max-w-2xl mx-auto font-normal leading-relaxed text-balance">
            Tulungan nating protektahan ang kalikasan sa pamamagitan ng responsableng pagtatapon at pag-recycle ng mga sirang gadget at kagamitang elektroniko.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onNavigate('magsumite')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold text-sm tracking-wide shadow-lg hover:shadow-emerald-500/25 transition-all transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Magsumite ng Ulat</span>
            </button>
            <button
              onClick={() => onNavigate('impormasyon')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/25 backdrop-blur-xs transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Alamin ang E-Waste</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3 Elevated Feature Cards */}
      <section className="relative -mt-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-7 shadow-xl shadow-slate-200/50 border border-gray-100 flex flex-col justify-between hover:border-emerald-200 hover:-translate-y-1 transition-all group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-forest flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-forest transition-colors">
                Impormasyon sa E-Waste
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Alamin ang panganib ng mga kagamitang elektroniko sa kapaligiran at kung paano ito tamang i-manage.
              </p>
            </div>
            <button
              onClick={() => onNavigate('impormasyon')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-forest group-hover:text-emerald-600 cursor-pointer"
            >
              <span>Magbasa Nang Higit Pa</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-7 shadow-xl shadow-slate-200/50 border border-gray-100 flex flex-col justify-between hover:border-emerald-200 hover:-translate-y-1 transition-all group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-forest flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <Send className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-forest transition-colors">
                Pagsusumite ng Ulat
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Mayroon ka bang lumang gadget? Iulat ito sa amin para matulungan ka namin sa tamang proseso ng disposal.
              </p>
            </div>
            <button
              onClick={() => onNavigate('magsumite')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-forest group-hover:text-emerald-600 cursor-pointer"
            >
              <span>Iulat ang Kagamitan</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-7 shadow-xl shadow-slate-200/50 border border-gray-100 flex flex-col justify-between hover:border-emerald-200 hover:-translate-y-1 transition-all group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-forest flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-forest transition-colors">
                Mga Sentro ng Pagtanggap
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Hanapin ang pinakamalapit na collection centers sa iyong lugar para sa mabilis at ligtas na turn-over.
              </p>
            </div>
            <button
              onClick={() => onNavigate('sentro')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-forest group-hover:text-emerald-600 cursor-pointer"
            >
              <span>Tingnan ang Mapa</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

        </div>
      </section>

      {/* Introduction to SagipElectronika */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Visual Showcase with 100% Safe Recycling Badge */}
          <div className="relative group">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 aspect-4/3 bg-slate-100">
              <img
                src="/assets/aistudio/electronic_waste_pile_1794034474323_b8a45ec8.jpg"
                alt="Wastong pag-recycle ng electronic waste"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating 100% Safe Recycling Badge as in design */}
            <div className="absolute -bottom-5 -right-3 sm:right-6 bg-forest text-white px-5 py-4 rounded-2xl shadow-xl flex items-center gap-3 border-2 border-white">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/30 flex items-center justify-center text-emerald-300">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-2xl font-extrabold tracking-tight leading-none text-emerald-300">
                  100%
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-white">
                  Safe Recycling
                </span>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <div className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-600">
              Pagpapakilala
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-snug">
              Ano ang SagipElectronika?
            </h2>
            <p className="text-base text-gray-600 leading-relaxed">
              Ang <strong className="text-forest">SagipElectronika</strong> ay isang inisyatibo na naglalayong turuan at hikayatin ang bawat Pilipino na maging mapanuri sa kanilang e-waste. Mula sa mga lumang cellphone hanggang sa malalaking appliances, layunin naming magbigay ng solusyon para sa wastong pangangalaga ng mga ito.
            </p>

            <ul className="space-y-3.5 pt-2">
              <li className="flex items-center gap-3 text-sm font-medium text-gray-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Impormasyon tungkol sa e-waste toxicity.</span>
              </li>
              <li className="flex items-center gap-3 text-sm font-medium text-gray-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Ginhawa sa pag-uulat ng mga sirang gamit.</span>
              </li>
              <li className="flex items-center gap-3 text-sm font-medium text-gray-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Koneksyon sa mga lisensyadong recycler at collection points.</span>
              </li>
            </ul>

            <div className="pt-4">
              <button
                onClick={() => onNavigate('tungkol')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-forest hover:bg-forest-light text-white font-bold text-sm transition-colors shadow-sm cursor-pointer"
              >
                <span>Kilalanin Kami</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Environmental Awareness: Bakit kailangan nating kumilos ngayon? */}
      <section className="bg-gray-50/70 border-y border-gray-100 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Bakit kailangan nating kumilos ngayon?
            </h2>
            <p className="text-sm text-gray-600">
              Ang patuloy na pagdami ng e-waste ay nagdudulot ng malalang epekto sa kalikasan kung pababayaan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Toxic Chemicals */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-3 hover:border-emerald-300 transition-all">
              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Toxic Chemicals</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Ang e-waste ay naglalaman ng lead, mercury, at cadmium na nakalalason sa lupa.
              </p>
            </div>

            {/* Lason sa Tubig */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-3 hover:border-emerald-300 transition-all">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Lason sa Tubig</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Kapag hindi naitapon nang tama, ang kemikal ay napupunta sa ating pinagkukunan ng tubig.
              </p>
            </div>

            {/* Panganib sa Kalusugan */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-3 hover:border-emerald-300 transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Panganib sa Kalusugan</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Nagdudulot ito ng sakit sa baga at balat sa mga komunidad na malapit sa dumpsites.
              </p>
            </div>

            {/* Global Crisis */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-3 hover:border-emerald-300 transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Globe2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Global Crisis</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Milyun-milyong tonelada ng e-waste ang nalilikha bawat taon sa buong mundo.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="bg-gradient-to-r from-[#14532d] via-[#166534] to-[#10b981] text-white py-16 px-4 sm:px-6 lg:px-8 my-8 mx-4 sm:mx-8 rounded-3xl shadow-xl text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Maging Bahagi ng Solusyon.
          </h2>
          <p className="text-sm sm:text-base text-emerald-100 leading-relaxed max-w-xl mx-auto">
            Ang simpleng hakbang mo ngayon ay malaking ambag para sa mas malinis at mas luntiang Pilipinas bukas. Iulat ang iyong e-waste at makilahok sa ating misyon.
          </p>
          <div className="pt-3">
            <button
              onClick={() => onNavigate('magsumite')}
              className="px-8 py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-forest font-bold text-sm shadow-md transition-all transform active:scale-95 cursor-pointer"
            >
              Magsimula Na
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
