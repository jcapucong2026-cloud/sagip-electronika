export interface EWasteHazard {
  id: string;
  title: string;
  description: string;
  iconName: string;
  chemicalDetail?: string;
}

export interface EWasteExample {
  id: string;
  title: string;
  subLabel: string;
  description: string;
  dangerLevel: 'Mataas' | 'Katamtaman' | 'Napakataas';
  materialsContained: string[];
}

export const EWASTE_HAZARDS: EWasteHazard[] = [
  {
    id: 'toxic-chemicals',
    title: 'Mapanganib na Kemikal',
    description: 'Naglalaman ang e-waste ng lead, mercury, cadmium, at beryllium na nakalalason kapag napunta sa lupa.',
    iconName: 'AlertTriangle',
    chemicalDetail: 'Lead (Pb), Mercury (Hg), Cadmium (Cd)'
  },
  {
    id: 'water-poisoning',
    title: 'Lason sa Tubig',
    description: 'Kapag hindi naitapon nang tama, ang mga heavy metals ay tumatagos sa groundwater na ating pinagkukunan ng inuming tubig.',
    iconName: 'Droplet',
    chemicalDetail: 'Leachate contamination sa aquifers'
  },
  {
    id: 'health-risks',
    title: 'Panganib sa Kalusugan',
    description: 'Maaari itong magdulot ng pinsala sa nervous system, kidney, baga, at balat lalo na sa mga bata at manggagawa sa dumpsite.',
    iconName: 'Activity',
    chemicalDetail: 'Neurotoxicity at organ damage'
  },
  {
    id: 'global-crisis',
    title: 'Pagkasira ng Kapaligiran at Global Warming',
    description: 'Ang maling pagsusunog ng e-waste ay naglalabas ng nakamamatay na dioxins at furan na nagpapalala ng climate change.',
    iconName: 'Globe',
    chemicalDetail: 'Dioxins, Greenhouse gases'
  }
];

export const EWASTE_EXAMPLES: EWasteExample[] = [
  {
    id: 'tv',
    title: 'Lumang Telebisyon',
    subLabel: 'CRT, LED, LCD TV',
    description: 'Nagtataglay ng leaded glass sa CRT screens at phosphorus coatings na mapanganib mabasag.',
    dangerLevel: 'Napakataas',
    materialsContained: ['Lead glass', 'Phosphor', 'Copper', 'Flame retardants']
  },
  {
    id: 'phones',
    title: 'Mga Mobile Phone',
    subLabel: 'Smartphones at lumang handsets',
    description: 'Mabilis palitan taon-taon; naglalaman ng mahahalagang ginto ngunit may toxic cobalt at lithium sa baterya.',
    dangerLevel: 'Mataas',
    materialsContained: ['Lithium', 'Cobalt', 'Gold', 'Silver', 'Rare Earths']
  },
  {
    id: 'laptops',
    title: 'Sirang Laptop',
    subLabel: 'Notebooks, Tablets, Computers',
    description: 'May mercury sa lumang backlights, lead sa circuit boards, at mabibigat na plastic casings.',
    dangerLevel: 'Mataas',
    materialsContained: ['Mercury', 'Arsenic', 'Lead solder', 'Aluminum']
  },
  {
    id: 'batteries',
    title: 'Baterya at Charger',
    subLabel: 'Powerbanks, adapters, Li-ion',
    description: 'Maaaring sumabog o magliyab kapag nabutas at naglalabas ng acidic fluids sa basurahan.',
    dangerLevel: 'Napakataas',
    materialsContained: ['Cadmium', 'Nickel', 'Lithium', 'Acidic electrolytes']
  },
  {
    id: 'appliances',
    title: 'Sirang Appliances',
    subLabel: 'Electric fan, plantsa, microwave',
    description: 'Malalaking metal motors, copper wiring, at refrigerants na sumisira sa ozone layer kung walang tamang handling.',
    dangerLevel: 'Katamtaman',
    materialsContained: ['Copper', 'Compressor oils', 'CFC/HCFC', 'Steel']
  }
];

export const SAFE_HANDLING_STEPS = [
  {
    step: 1,
    title: 'Huwag itapon sa ordinaryong basura',
    description: 'Ang e-waste ay kailangang ihiwalay sa nabubulok at ordinaryong hindi nabubulok na basura. Huwag kailanman sunugin o durugin.',
  },
  {
    step: 2,
    title: 'Gamitin ang mga Collection Center',
    description: 'Dalhin ang iyong mga gamit sa mga accredited o rehistradong e-waste drop-off centers para sa ligtas at maayos na pamamahala.',
  },
  {
    step: 3,
    title: 'Iulat sa SagipElectronika',
    description: 'Gamitin ang aming form para makuha ang gabay sa tamang talaan ng disposal at matulungan ang pananaliksik sa e-waste sa bansa.',
  }
];

export const FAQS = [
  {
    question: 'Libre ba ang pagsumite ng e-waste?',
    answer: 'Oo, ang karamihan sa mga accredited collection centers ay tumatanggap ng lumang electronics nang walang bayad para sa ligtas na turnover at recycling.'
  },
  {
    question: 'Paano kung malayo ako sa isang collection center?',
    answer: 'Maaari mong gamitin ang aming reporting form. Susubukan naming gabayan ka at isama ang tala sa datos para sa mga susunod na outreach o e-waste collection drive sa inyong lokalidad.'
  },
  {
    question: 'Ligtas ba ang aking data sa mga nire-recycle na gadget?',
    answer: 'Mahalagang i-factory reset at i-delete ang lahat ng personal data, accounts, at photos bago ibigay ang gadget. Alisin din ang SD card at SIM card bago ito i-turn over.'
  },
  {
    question: 'Kukunin ba ng SagipElectronika ang aking gamit sa bahay?',
    answer: 'Ang SagipElectronika ay isang pang-akademikong inisyatibo at informational platform. Ang pagsumite ng ulat ay para sa pagtatala at rekomendasyon; hindi ito garantiya ng pisikal na pickup, transportasyon, o kabayaran.'
  },
  {
    question: 'Ano ang pinagkaiba ng e-waste sa ordinaryong scrap metal?',
    answer: 'Ang e-waste ay may halong mga mapanganib na kemikal gaya ng lead, cadmium, at mercury na nangangailangan ng lisensyadong hazardous waste treatment pasilidad, hindi tulad ng karaniwang bakal.'
  }
];
