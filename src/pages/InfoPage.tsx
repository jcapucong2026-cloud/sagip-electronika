import React from 'react';
import { PageId } from '../types';
import { 
  Tv, 
  Smartphone, 
  Laptop, 
  BatteryCharging, 
  PlugZap, 
  AlertOctagon, 
  TreePine, 
  Stethoscope, 
  Flame, 
  ArrowRight, 
  CheckCircle, 
  Recycle, 
  HelpCircle,
  FileCheck2
} from 'lucide-react';
import { EWASTE_EXAMPLES } from '../data/ewasteInfo';

interface InfoPageProps {
  onNavigate: (page: PageId) => void;
}

export const InfoPage: React.FC<InfoPageProps> = ({ onNavigate }) => {
  const getExampleIcon = (id: string) => {
    switch (id) {
      case 'tv':
        return <Tv className="w-8 h-8 text-emerald-600" />;
      case 'phones':
        return <Smartphone className="w-8 h-8 text-emerald-600" />;
      case 'laptops':
        return <Laptop className="w-8 h-8 text-emerald-600" />;
      case 'batteries':
        return <BatteryCharging className="w-8 h-8 text-emerald-600" />;
      case 'appliances':
        return <PlugZap className="w-8 h-8 text-emerald-600" />;
      default:
        return <Recycle className="w-8 h-8 text-emerald-600" />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Header Banner */}
      <section className="bg-emerald-50/70 border-b border-emerald-100 py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100/80 text-forest text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Edukasyon at Kamalayan</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-forest tracking-tight">
            Alamin ang Tungkol sa E-Waste.
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed text-balance">
            Ang kaalaman ay ang unang hakbang sa pagprotekta sa ating kapaligiran. Tuklasin kung ano ang e-waste at bakit mahalaga ang tamang disposal nito.
          </p>
        </div>
      </section>

      {/* Section 1: Ano ang E-Waste? */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Ano ang E-Waste?
            </h2>
            <div className="space-y-4 text-base text-gray-600 leading-relaxed">
              <p>
                Ang <strong className="text-forest">Electronic Waste</strong> o <strong className="text-forest">E-Waste</strong> ay tumutukoy sa mga itinapon, sirang, o hindi na ginagamit na mga kagamitang elektroniko. Ito ay kinabibilangan ng anumang gamit na may plug, cord, o baterya.
              </p>
              <p>
                Sa mabilis na pag-unlad ng teknolohiya, mas marami tayong nagagawang e-waste, na kung hindi maayos na mapamamahalaan, ay nagiging malaking banta sa kalusugan at kalikasan.
              </p>
            </div>
            <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100">
              <h4 className="text-sm font-bold text-forest mb-1.5 flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-emerald-600" />
                <span>Alam mo ba?</span>
              </h4>
              <p className="text-xs text-emerald-950/80 leading-relaxed">
                Ayon sa United Nations Global E-waste Monitor, higit 62 bilyong kilo ng electronic waste ang nalilikha bawat taon, at mas mababa sa 23% lamang nito ang naitatala at nare-recycle nang ligtas.
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 aspect-4/3 bg-slate-100 relative group">
            <img
              src="/assets/aistudio/electronic_waste_pile_1794034474323_b8a45ec8.jpg"
              alt="Halimbawa ng mga itinapong electronic devices"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Bakit ito mapanganib? (Green container matching design) */}
      <section className="bg-forest text-white py-16 px-4 sm:px-6 lg:px-8 my-6 mx-4 sm:mx-8 rounded-3xl shadow-xl">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Bakit ito mapanganib?
            </h2>
            <p className="text-sm text-emerald-100">
              Nagtataglay ang mga sirang electronics ng mapanganib na kemikal at mabibigat na metal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 1 */}
            <div className="bg-white/10 backdrop-blur-xs p-6 rounded-2xl border border-white/15 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                <AlertOctagon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Mapanganib na Kemikal</h3>
              <p className="text-sm text-emerald-100/90 leading-relaxed">
                Naglalaman ang e-waste ng lead, mercury, cadmium, at beryllium na nakalalason kapag napunta sa lupa.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white/10 backdrop-blur-xs p-6 rounded-2xl border border-white/15 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                <TreePine className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Pagkasira ng Ecosystem</h3>
              <p className="text-sm text-emerald-100/90 leading-relaxed">
                Ang mga kemikal na ito ay pumapatay sa mga halaman at hayop, at sumisira sa balanseng ekolohikal.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white/10 backdrop-blur-xs p-6 rounded-2xl border border-white/15 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                <Stethoscope className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Epekto sa Kalusugan</h3>
              <p className="text-sm text-emerald-100/90 leading-relaxed">
                Maaari itong magdulot ng pinsala sa nervous system, kidney, at respiratory organs ng tao.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white/10 backdrop-blur-xs p-6 rounded-2xl border border-white/15 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/30 text-emerald-300 flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Global Warming</h3>
              <p className="text-sm text-emerald-100/90 leading-relaxed">
                Ang maling paraan ng pagtatapon gaya ng pagsunog ay naglalabas ng greenhouse gases at dioxins sa hangin.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Section 3: Ano ang mga halimbawa nito? (5 cards from design) */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            Ano ang mga halimbawa nito?
          </h2>
          <p className="text-sm text-gray-600">
            Karaniwang matatagpuan ang e-waste sa ating mga tahanan at opisina.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {EWASTE_EXAMPLES.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all text-center flex flex-col items-center justify-between group"
            >
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  {getExampleIcon(item.id)}
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 group-hover:text-forest transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-xs text-gray-400 font-medium block mt-1">
                    {item.subLabel}
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 w-full text-[11px] text-gray-500">
                Panganib: <span className="font-semibold text-forest">{item.dangerLevel}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Paano ito pangalagaan at itapon nang tama? */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* 3 Step Guides (Left 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Paano ito pangalagaan at itapon nang tama?
            </h2>

            <div className="space-y-4">
              
              <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-xs flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-forest text-white font-extrabold flex items-center justify-center shrink-0">
                  1
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-gray-900">
                    Huwag itapon sa ordinaryong basura
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Ang e-waste ay kailangang ihiwalay sa nabubulok at hindi nabubulok na basura. Huwag itong ihalo sa regular na basurahan ng komunidad.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-xs flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-forest text-white font-extrabold flex items-center justify-center shrink-0">
                  2
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-gray-900">
                    Gamitin ang mga Collection Center
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Dalhin ang iyong mga gamit sa mga accredited centers para sa ligtas na recycling at tamang demounting ng mga piyesa.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-xs flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-forest text-white font-extrabold flex items-center justify-center shrink-0">
                  3
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-gray-900">
                    Iulat sa SagipElectronika
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Gamitin ang aming form para makuha ang gabay sa wastong disposal at makatulong sa e-waste data mapping.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Card: Maging Responsable */}
          <div className="lg:col-span-5 bg-gradient-to-br from-emerald-50 to-green-100/70 rounded-3xl p-8 border border-emerald-200/60 flex flex-col justify-between text-center items-center shadow-xs">
            <div className="space-y-4 my-auto">
              <div className="w-16 h-16 rounded-2xl bg-forest text-white flex items-center justify-center mx-auto shadow-md">
                <Recycle className="w-9 h-9 animate-spin-slow" />
              </div>
              <h3 className="text-2xl font-extrabold text-forest">
                Maging Responsable
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed max-w-sm mx-auto">
                Ang bawat gadget na iyong nire-recycle ay nagliligtas sa ating kalikasan at nagpoprotekta sa kapwa Pilipino.
              </p>
            </div>

            <div className="w-full pt-6">
              <button
                onClick={() => onNavigate('magsumite')}
                className="w-full py-3.5 px-6 rounded-xl bg-forest hover:bg-forest-light text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Isumite ang Ulat Ngayon</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
