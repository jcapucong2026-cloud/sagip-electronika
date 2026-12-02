import React from 'react';
import { PageId } from '../types';
import { 
  Target, 
  Compass, 
  Eye, 
  ShieldCheck, 
  Coins, 
  RefreshCw, 
  GraduationCap, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Header Banner */}
      <section className="bg-emerald-50/70 border-b border-emerald-100 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100/80 text-forest text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Akademikong Inisyatibo</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-forest tracking-tight">
            Sama-sama para sa Mas Malinis na Kinabukasan.
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed text-balance">
            Alamin ang aming kuwento at ang aming dedikasyon sa pagligtas ng kalikasan mula sa banta ng electronic waste.
          </p>
        </div>
      </section>

      {/* Ang Aming Simula */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 aspect-4/3 bg-slate-100 relative group">
            <img
              src="/assets/aistudio/ewaste_facility_workers_1794034473988_716a657a.jpg"
              alt="Manggagawa sa e-waste recovery facility"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-white text-xs bg-black/50 backdrop-blur-xs p-3 rounded-xl border border-white/20">
              Pagbubukod at ligtas na demounting ng mga recycled circuit boards at materyales.
            </div>
          </div>

          <div className="space-y-6">
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              ANG AMING SIMULA
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-snug">
              Ano ang SagipElectronika?
            </h2>
            <div className="space-y-4 text-base text-gray-600 leading-relaxed">
              <p>
                Ang <strong className="text-forest">SagipElectronika</strong> ay nabuo mula sa pangangailangan para sa isang sentralisadong platform na tutugon sa lumalaking problema ng e-waste sa Pilipinas. Kami ay isang digital na inisyatibo na nag-uugnay sa mga household, estudyante, at komunidad sa mga tamang pasilidad para sa recycling.
              </p>
              <p>
                Naniniwala kami na sa pamamagitan ng tamang impormasyon at madaling access sa mga collection centers, mababawasan natin ang mapanganib na epekto ng teknolohiya sa ating lupa at tubig.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-xs text-forest space-y-1">
              <div className="font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Kahalagahan sa Pananaliksik</span>
              </div>
              <p className="leading-relaxed text-gray-700">
                Binuo ang platapormang ito bilang isang proyekto sa kolehiyo na nagpapakita kung paano makatutulong ang digital web tools sa pagtatala ng e-scrap volume sa mga lokal na komunidad.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3 Core Pillars (Forest Green Container) */}
      <section className="bg-forest text-white py-16 px-4 sm:px-6 lg:px-8 my-6 mx-4 sm:mx-8 rounded-3xl shadow-xl">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Layunin ng Proyekto */}
            <div className="bg-white/10 backdrop-blur-xs p-7 rounded-2xl border border-white/15 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Layunin ng Proyekto</h3>
                <p className="text-sm text-emerald-100/90 leading-relaxed">
                  Magbigay ng epektibong sistema para sa monitoring at pagkolekta ng electronic waste sa mga barangay at institusyon.
                </p>
              </div>
              <div className="text-[11px] font-semibold text-emerald-300 pt-2 border-t border-white/10 uppercase tracking-wider">
                Digital Monitoring
              </div>
            </div>

            {/* Aming Misyon */}
            <div className="bg-white/10 backdrop-blur-xs p-7 rounded-2xl border border-white/15 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Aming Misyon</h3>
                <p className="text-sm text-emerald-100/90 leading-relaxed">
                  Turuan ang bawat Pilipino tungkol sa responsableng disposal ng mga gadget upang maprotektahan ang kalusugan ng publiko.
                </p>
              </div>
              <div className="text-[11px] font-semibold text-emerald-300 pt-2 border-t border-white/10 uppercase tracking-wider">
                Edukasyon at Aksyon
              </div>
            </div>

            {/* Aming Bisyon */}
            <div className="bg-white/10 backdrop-blur-xs p-7 rounded-2xl border border-white/15 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Aming Bisyon</h3>
                <p className="text-sm text-emerald-100/90 leading-relaxed">
                  Isang Pilipinas na may zero-waste culture pagdating sa teknolohiya at may sapat na pasilidad para sa sustainable recycling.
                </p>
              </div>
              <div className="text-[11px] font-semibold text-emerald-300 pt-2 border-t border-white/10 uppercase tracking-wider">
                Luntiang Pilipinas
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bakit Mahalaga ang Responsableng Pamamahala ng E-Waste? */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            Bakit Mahalaga ang Responsableng Pamamahala ng E-Waste?
          </h2>
          <p className="text-sm text-gray-600">
            Ang pag-recycle ng electronics ay may direktang kabutihan sa tao, ekonomiya, at kalikasan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:border-emerald-300 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-forest flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              Proteksyon sa Kalusugan
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Pinipigilan nito ang pagkalat ng lead at mercury na nagdudulot ng malalang sakit sa mga bata at matatanda sa mga komunidad.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:border-emerald-300 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-forest flex items-center justify-center">
              <Coins className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              Resource Recovery
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Maraming mahahalagang metal (gaya ng ginto, pilak, at copper) ang maaaring makuha muli sa e-waste kaysa magmina ng bago sa ating mga kabundukan.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:border-emerald-300 transition-all space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-forest flex items-center justify-center">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              Sustainability
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Ito ang susi para sa isang "circular economy" kung saan ang mga lumang gamit ay nagiging raw materials para sa bagong teknolohiya.
            </p>
          </div>

        </div>

        {/* Final CTA Strip */}
        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base font-bold text-forest">
              Nais mo bang mag-ambag ng sirang gadget para sa pag-aaral?
            </h4>
            <p className="text-xs text-gray-600">
              Isumite ang detalye ng iyong gamit gamit ang aming online reporting form.
            </p>
          </div>
          <button
            onClick={() => onNavigate('magsumite')}
            className="px-6 py-3 rounded-xl bg-forest hover:bg-forest-light text-white font-bold text-xs uppercase tracking-wider shrink-0 transition-all cursor-pointer flex items-center gap-2"
          >
            <span>Iulat ang Kagamitan</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </section>

    </div>
  );
};
