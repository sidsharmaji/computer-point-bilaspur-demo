export type Lang = 'en' | 'hi';

export interface BiText {
  en: string;
  hi: string;
}

/**
 * Intentionally left empty until the shop owner confirms their direct WhatsApp number.
 * When empty, quote links open wa.me/?text=... so the message is ready to send to any contact,
 * and Copy Summary lets visitors copy the formatted ticket cleanly.
 */
export const SHOP_WHATSAPP_NUMBER = '';

export const SHOP_INFO = {
  name: 'Computer Point',
  landmark: {
    en: 'Seepat Road, New Sarkanda, Near Exide Bakery',
    hi: 'सीपत रोड, न्यू सरकंडा, एक्साइड बेकरी के पास',
  },
  city: {
    en: 'Bilaspur, Chhattisgarh 495006',
    hi: 'बिलासपुर, छत्तीसगढ़ 495006',
  },
  shortLocation: {
    en: 'New Sarkanda · Bilaspur',
    hi: 'न्यू सरकंडा · बिलासपुर',
  },
  rating: '4.9',
  reviewCount: '415+',
  photoCount: '84',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Computer+Point+Near+Exide+Bakery+New+Sarkanda+Bilaspur',
};

export function buildWhatsAppUrl(message: string): string {
  const digits = SHOP_WHATSAPP_NUMBER.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return digits ? `https://wa.me/${digits}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

export interface ServiceItem {
  id: string;
  icon: 'cpu' | 'wrench' | 'printer' | 'server' | 'battery' | 'harddrive';
  title: BiText;
  summary: BiText;
  highlights: BiText[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'sales-custom-pc',
    icon: 'cpu',
    title: {
      en: 'Custom PC & Laptop Sales',
      hi: 'कस्टम PC और लैपटॉप सेल्स',
    },
    summary: {
      en: 'Balanced desktops, student ultrabooks, and creator rigs assembled for real workloads—without unnecessary upsells.',
      hi: 'पढ़ाई, ऑफिस, गेमिंग या एडिटिंग—आपकी असली ज़रूरत के हिसाब से बैलेंस्ड डेस्कटॉप और लैपटॉप।',
    },
    highlights: [
      { en: 'Office, coding & editing builds', hi: 'ऑफिस, कोडिंग व एडिटिंग बिल्ड' },
      { en: 'Clean cabling & thermal check', hi: 'क्लीन केबलिंग और थर्मल चेक' },
      { en: 'Warranty paperwork guidance', hi: 'वारंटी प्रक्रिया में पूरा सहयोग' },
    ],
  },
  {
    id: 'laptop-desktop-repair',
    icon: 'wrench',
    title: {
      en: 'Laptop, CPU & Mouse Repair',
      hi: 'लैपटॉप, CPU और माउस रिपेयर',
    },
    summary: {
      en: 'Honest fault diagnosis before replacement. Slow boot fixes, OS setup, keyboard/display checks, and accessory servicing.',
      hi: 'पार्ट बदलने से पहले सही जाँच। स्लो लैपटॉप, विंडोज़ सेटअप, कीबोर्ड/स्क्रीन और एक्सेसरी रिपेयर।',
    },
    highlights: [
      { en: 'Same-day diagnostic check', hi: 'सेम-डे डायग्नोस्टिक जाँच' },
      { en: 'RAM & NVMe SSD speed boost', hi: 'RAM और NVMe SSD स्पीड अपग्रेड' },
      { en: 'Peripheral & mouse repair', hi: 'माउस और पेरिफेरल रिपेयर' },
    ],
  },
  {
    id: 'storage-recovery',
    icon: 'harddrive',
    title: {
      en: 'Hard Disk & Storage Upgrades',
      hi: 'हार्ड डिस्क और स्टोरेज अपग्रेड',
    },
    summary: {
      en: 'Seagate hard disk troubleshooting, health checks, and fast SSD cloning so important files stay safe.',
      hi: 'Seagate हार्ड डिस्क रिपेयर, हेल्थ चेक और सुरक्षित SSD क्लोनिंग ताकि ज़रूरी डेटा सेफ़ रहे।',
    },
    highlights: [
      { en: 'SSD migration without data loss', hi: 'डेटा लॉस के बिना SSD अपग्रेड' },
      { en: 'Internal & external HDD support', hi: 'इंटरनल व एक्सटर्नल HDD सपोर्ट' },
      { en: 'Backup drive planning', hi: 'बैकअप ड्राइव की सही सलाह' },
    ],
  },
  {
    id: 'printer-cartridge',
    icon: 'printer',
    title: {
      en: 'Printer & Cartridge Service',
      hi: 'प्रिंटर और कार्ट्रिज सर्विस',
    },
    summary: {
      en: 'Reliable upkeep for home, student, coaching, and office printers—paper jams, toner issues, and cartridge refilling.',
      hi: 'घर, स्टूडेंट, कोचिंग और ऑफिस प्रिंटर के लिए पेपर जैम, टोनर और कार्ट्रिज रिपेयर/सर्विस।',
    },
    highlights: [
      { en: 'Cartridge repair & refilling', hi: 'कार्ट्रिज रिपेयर और रिफिलिंग' },
      { en: 'Roller, pickup & print-head fixes', hi: 'रोलर और प्रिंट क्वालिटी सुधार' },
      { en: 'New printer setup support', hi: 'नए प्रिंटर का सेटअप सपोर्ट' },
    ],
  },
  {
    id: 'server-corporate',
    icon: 'server',
    title: {
      en: 'Server Parts & Office Support',
      hi: 'सर्वर पार्ट्स और ऑफिस सपोर्ट',
    },
    summary: {
      en: 'Practical component sourcing and repairs for local offices, labs, coaching centres, and small businesses around Bilaspur.',
      hi: 'बिलासपुर के ऑफिस, लैब, कोचिंग और व्यापारियों के लिए सर्वर पार्ट्स और बल्क सिस्टम सपोर्ट।',
    },
    highlights: [
      { en: 'Server part sourcing & replacement', hi: 'सर्वर पार्ट्स सोर्सिंग व रिप्लेसमेंट' },
      { en: 'Multi-PC office troubleshooting', hi: 'मल्टी-PC ऑफिस ट्रबलशूटिंग' },
      { en: 'Priority business inquiries', hi: 'बिज़नेस और स्कूल लैब को प्राथमिकता' },
    ],
  },
  {
    id: 'ups-inverter-battery',
    icon: 'battery',
    title: {
      en: 'UPS, Inverter & Battery Desk',
      hi: 'UPS, इन्वर्टर और बैटरी सपोर्ट',
    },
    summary: {
      en: 'Fair, competitive pricing on inverter, desktop UPS, and backup batteries—highly praised by New Sarkanda customers.',
      hi: 'सही और किफ़ायती दाम पर इन्वर्टर, डेस्कटॉप UPS और बैकअप बैटरी—ग्राहकों द्वारा सबसे ज़्यादा सराही गई सेवा।',
    },
    highlights: [
      { en: 'Inverter & home backup guidance', hi: 'इन्वर्टर और होम बैकअप गाइडेंस' },
      { en: 'PC UPS load-matching check', hi: 'PC के हिसाब से सही UPS चयन' },
      { en: 'Transparent pricing & warranty', hi: 'पारदर्शी दाम और स्मूथ वारंटी' },
    ],
  },
];

// ── Custom PC Build Estimator Data ──

export type UseCaseId = 'study' | 'coding' | 'gaming' | 'editing';
export type BudgetTierId = 'value' | 'balanced' | 'pro';
export type AddonId = 'monitor' | 'printer' | 'ups';

export interface UseCaseOption {
  id: UseCaseId;
  label: BiText;
  sub: BiText;
}

export const USE_CASES: UseCaseOption[] = [
  {
    id: 'study',
    label: { en: 'Study & Office', hi: 'पढ़ाई और ऑफिस' },
    sub: { en: 'Classes, Excel, Tally, Browsing', hi: 'क्लासेस, Excel, Tally, ब्राउज़िंग' },
  },
  {
    id: 'coding',
    label: { en: 'Coding & Design', hi: 'कोडिंग और डिज़ाइन' },
    sub: { en: 'VS Code, Docker, Figma, Multitasking', hi: 'VS Code, Figma, मल्टीटास्किंग' },
  },
  {
    id: 'gaming',
    label: { en: 'Gaming (1080p / 1440p)', hi: 'गेमिंग (1080p / 1440p)' },
    sub: { en: 'Smooth FPS, esports & AAA titles', hi: 'स्मूथ FPS और मॉडर्न गेम्स' },
  },
  {
    id: 'editing',
    label: { en: 'Video Editing & CAD', hi: 'वीडियो एडिटिंग और CAD' },
    sub: { en: 'Premiere, Blender, 3D rendering', hi: 'Premiere, Blender, 3D रेंडरिंग' },
  },
];

export interface TierOption {
  id: BudgetTierId;
  label: BiText;
  note: BiText;
}

export const BUDGET_TIERS: TierOption[] = [
  {
    id: 'value',
    label: { en: 'Value', hi: 'वैल्यू' },
    note: { en: 'Smart essentials', hi: 'किफ़ायती शुरुआत' },
  },
  {
    id: 'balanced',
    label: { en: 'Balanced', hi: 'बैलेंस्ड' },
    note: { en: 'Best all-rounder', hi: 'सबसे बेहतर संतुलन' },
  },
  {
    id: 'pro',
    label: { en: 'Pro', hi: 'प्रो' },
    note: { en: 'Heavy headroom', hi: 'हाई परफॉर्मेंस' },
  },
];

export interface AddonOption {
  id: AddonId;
  label: BiText;
  min: number;
  max: number;
  spec: BiText;
}

export const PC_ADDONS: AddonOption[] = [
  {
    id: 'monitor',
    label: { en: '22"–24" IPS Monitor', hi: '22"–24" IPS मॉनिटर' },
    min: 7500,
    max: 11500,
    spec: { en: 'Full HD anti-glare panel', hi: 'Full HD एंटी-ग्लेयर पैनल' },
  },
  {
    id: 'printer',
    label: { en: 'Home / Office Printer', hi: 'होम / ऑफिस प्रिंटर' },
    min: 5500,
    max: 13500,
    spec: { en: 'Ink-tank or monochrome laser', hi: 'इंक-टैंक या लेज़र प्रिंटर' },
  },
  {
    id: 'ups',
    label: { en: 'Desktop UPS Backup', hi: 'डेस्कटॉप UPS बैकअप' },
    min: 2400,
    max: 5200,
    spec: { en: 'Safe power-cut protection', hi: 'पावर-कट से सुरक्षित बैकअप' },
  },
];

export interface BuildSpec {
  min: number;
  max: number;
  headline: BiText;
  cpu: string;
  ram: string;
  storage: string;
  gpu: string;
  psu: string;
  idealFor: BiText;
}

export const PC_BUILD_MATRIX: Record<UseCaseId, Record<BudgetTierId, BuildSpec>> = {
  study: {
    value: {
      min: 24000,
      max: 29000,
      headline: { en: 'Essential Daily Tower', hi: 'रोज़मर्रा के काम का PC' },
      cpu: 'Intel Core i3 (12th Gen) / Ryzen 3',
      ram: '8 GB DDR4',
      storage: '512 GB NVMe SSD',
      gpu: 'Integrated Graphics',
      psu: '450W Reliable PSU',
      idealFor: { en: 'Browsing, online classes, Tally & Word', hi: 'ऑनलाइन क्लास, Tally और ऑफिस काम' },
    },
    balanced: {
      min: 33000,
      max: 39000,
      headline: { en: 'Smooth Multitask Desk PC', hi: 'स्मूथ मल्टीटास्किंग डेस्कटॉप' },
      cpu: 'Intel Core i5 (12th Gen) / Ryzen 5',
      ram: '16 GB DDR4',
      storage: '512 GB NVMe SSD',
      gpu: 'Integrated Graphics',
      psu: '450W–500W 80+ PSU',
      idealFor: { en: 'Heavy Excel, accounting & 20+ browser tabs', hi: 'बड़ी Excel फ़ाइलें, अकाउंटिंग व 20+ टैब्स' },
    },
    pro: {
      min: 45000,
      max: 53000,
      headline: { en: 'Future-Proof Office Workstation', hi: 'फ्यूचर-प्रूफ ऑफिस वर्कस्टेशन' },
      cpu: 'Intel Core i5 (13th/14th Gen) / Ryzen 5 7000',
      ram: '16 GB DDR5',
      storage: '1 TB NVMe Gen4 SSD',
      gpu: 'Integrated Dual-Display Graphics',
      psu: '550W 80+ Bronze',
      idealFor: { en: 'Long-term office hubs, shops & coaching desks', hi: 'ऑफिस, दुकान व कोचिंग के लिए लंबा साथ' },
    },
  },
  coding: {
    value: {
      min: 36000,
      max: 43000,
      headline: { en: 'Dev Starter Build', hi: 'डेवलपर स्टार्टर बिल्ड' },
      cpu: 'Intel Core i5 (12th Gen) / Ryzen 5 5600G',
      ram: '16 GB DDR4',
      storage: '512 GB NVMe SSD',
      gpu: 'Integrated Graphics',
      psu: '500W 80+ PSU',
      idealFor: { en: 'Web dev, Python, VS Code & Canva', hi: 'वेब डेव, Python, VS Code और Canva' },
    },
    balanced: {
      min: 52000,
      max: 62000,
      headline: { en: 'Creator & Dev Sweet Spot', hi: 'क्रिएटर व कोडिंग स्वीट स्पॉट' },
      cpu: 'Core i5-13400 / Ryzen 5 7600',
      ram: '16–32 GB DDR5',
      storage: '1 TB NVMe Gen4 SSD',
      gpu: 'Optional Entry GPU / High iGPU',
      psu: '550W 80+ Bronze',
      idealFor: { en: 'Android Studio, Docker, Figma & light edits', hi: 'Android Studio, Docker, Figma और लाइट एडिटिंग' },
    },
    pro: {
      min: 78000,
      max: 92000,
      headline: { en: 'Full-Stack Studio Rig', hi: 'फुल-स्टैक स्टूडियो सिस्टम' },
      cpu: 'Core i7 / Ryzen 7 (Multi-Core)',
      ram: '32 GB DDR5',
      storage: '1 TB NVMe + 1 TB HDD Backup',
      gpu: 'RTX 4060 8 GB / Equivalent',
      psu: '650W 80+ Bronze',
      idealFor: { en: 'Local AI tests, VMs, 4K UI & heavy compiling', hi: 'लोकल AI, VMs और हेवी कम्पाइलिंग' },
    },
  },
  gaming: {
    value: {
      min: 48000,
      max: 57000,
      headline: { en: 'Esports 1080p Entry Rig', hi: 'ई-स्पोर्ट्स 1080p एंट्री रिग' },
      cpu: 'Core i3-12100F / Ryzen 5 5500',
      ram: '16 GB DDR4',
      storage: '512 GB NVMe SSD',
      gpu: 'RX 6500 XT / RTX 3050 Class',
      psu: '550W 80+ Bronze',
      idealFor: { en: 'Valorant, GTA V, CS2 at crisp 1080p', hi: '1080p पर Valorant, GTA V और CS2' },
    },
    balanced: {
      min: 72000,
      max: 86000,
      headline: { en: 'High-FPS 1080p Gaming Build', hi: 'हाई-FPS 1080p गेमिंग बिल्ड' },
      cpu: 'Core i5-12400F / Ryzen 5 5600',
      ram: '16 GB DDR4 (Dual Channel)',
      storage: '1 TB NVMe Gen4 SSD',
      gpu: 'RTX 4060 8 GB / RX 7600 Class',
      psu: '650W 80+ Bronze',
      idealFor: { en: 'Modern AAA titles, streaming & high refresh', hi: 'मॉडर्न AAA गेम्स और स्ट्रीमिंग' },
    },
    pro: {
      min: 112000,
      max: 135000,
      headline: { en: '1440p Airflow Tower', hi: '1440p एयरफ़्लो गेमिंग टावर' },
      cpu: 'Core i5-14600K / Ryzen 5 7600X',
      ram: '32 GB DDR5',
      storage: '1 TB Gen4 NVMe SSD',
      gpu: 'RTX 4070 / RX 7800 XT Class',
      psu: '750W 80+ Gold',
      idealFor: { en: 'Ultra 1440p gaming, dual-monitor streaming', hi: 'अल्ट्रा 1440p गेमिंग और क्रिएटर वर्क' },
    },
  },
  editing: {
    value: {
      min: 55000,
      max: 66000,
      headline: { en: '1080p Creator Starter', hi: '1080p क्रिएटर स्टार्टर' },
      cpu: 'Core i5-12400 / Ryzen 5 5600',
      ram: '16 GB DDR4',
      storage: '1 TB NVMe SSD',
      gpu: 'RTX 3050 / 3060 Class',
      psu: '550W 80+ Bronze',
      idealFor: { en: 'Reels, YouTube 1080p, Photoshop & CorelDraw', hi: 'रील्स, YouTube 1080p, Photoshop व CorelDraw' },
    },
    balanced: {
      min: 86000,
      max: 102000,
      headline: { en: '4K Timeline Workstation', hi: '4K टाइमलाइन वर्कस्टेशन' },
      cpu: 'Core i5-13600K / Ryzen 7 7700',
      ram: '32 GB DDR5',
      storage: '1 TB NVMe + 2 TB HDD Archive',
      gpu: 'RTX 4060 / 4060 Ti Class',
      psu: '650W 80+ Bronze',
      idealFor: { en: 'Premiere Pro, DaVinci Resolve & AutoCAD', hi: 'Premiere Pro, DaVinci और AutoCAD' },
    },
    pro: {
      min: 132000,
      max: 158000,
      headline: { en: 'Studio Render & CAD Beast', hi: 'स्टूडियो रेंडर और CAD सिस्टम' },
      cpu: 'Core i7-14700K / Ryzen 9 7900',
      ram: '64 GB DDR5',
      storage: '2 TB Gen4 NVMe + 2 TB HDD',
      gpu: 'RTX 4070 Super / Ti Class',
      psu: '850W 80+ Gold',
      idealFor: { en: 'Blender 3D, After Effects & architectural CAD', hi: 'Blender 3D, After Effects और आर्किटेक्चर CAD' },
    },
  },
};

// ── Repair & Upgrade Estimator Data ──

export type DeviceTypeId = 'laptop' | 'desktop' | 'printer' | 'server' | 'ups';
export type IssueTypeId = 'speed' | 'screen' | 'power' | 'cartridge' | 'os';
export type UrgencyId = 'normal' | 'urgent';

export interface DeviceOption {
  id: DeviceTypeId;
  label: BiText;
}

export const DEVICE_OPTIONS: DeviceOption[] = [
  { id: 'laptop', label: { en: 'Laptop', hi: 'लैपटॉप' } },
  { id: 'desktop', label: { en: 'Desktop / CPU', hi: 'डेस्कटॉप / CPU' } },
  { id: 'printer', label: { en: 'Printer', hi: 'प्रिंटर' } },
  { id: 'server', label: { en: 'Server / Office PC', hi: 'सर्वर / ऑफिस PC' } },
  { id: 'ups', label: { en: 'Inverter / UPS Battery', hi: 'इन्वर्टर / UPS बैटरी' } },
];

export interface IssueOption {
  id: IssueTypeId;
  label: BiText;
  turnaround: BiText;
  note: BiText;
}

export const ISSUE_OPTIONS: IssueOption[] = [
  {
    id: 'speed',
    label: { en: 'Slow PC · SSD / RAM Upgrade', hi: 'स्लो सिस्टम · SSD / RAM अपग्रेड' },
    turnaround: { en: 'Usually same day', hi: 'आमतौर पर सेम-डे' },
    note: { en: 'Approx. part + fitment check on arrival', hi: 'पार्ट और फिटिंग की जाँच के बाद फ़ाइनल रेट' },
  },
  {
    id: 'screen',
    label: { en: 'Screen / Keyboard / Mouse', hi: 'स्क्रीन / कीबोर्ड / माउस' },
    turnaround: { en: 'Same day to 24–48 hrs', hi: 'सेम-डे से 24–48 घंटे' },
    note: { en: 'Depends on exact model & panel stock', hi: 'मॉडल और पार्ट स्टॉक पर निर्भर' },
  },
  {
    id: 'power',
    label: { en: 'No Power / Battery / Backup', hi: 'पावर ऑन नहीं / बैटरी / बैकअप' },
    turnaround: { en: 'Diagnosis first', hi: 'पहले सही जाँच' },
    note: { en: 'SMPS, battery health or board inspection', hi: 'SMPS, बैटरी हेल्थ या बोर्ड चेकिंग' },
  },
  {
    id: 'cartridge',
    label: { en: 'Cartridge / Paper Jam / Print Quality', hi: 'कार्ट्रिज / पेपर जैम / प्रिंट समस्या' },
    turnaround: { en: 'Usually 2–4 hrs', hi: 'आमतौर पर 2–4 घंटे' },
    note: { en: 'Toner, drum, roller or refilling check', hi: 'टोनर, ड्रम, रोलर या रिफिलिंग जाँच' },
  },
  {
    id: 'os',
    label: { en: 'Windows Setup / Virus / Data Check', hi: 'विंडोज़ सेटअप / वायरस / डेटा जाँच' },
    turnaround: { en: 'Usually same day', hi: 'आमतौर पर सेम-डे' },
    note: { en: 'Safe backup advice before formatting', hi: 'फ़ॉर्मेट से पहले डेटा बैकअप की सलाह' },
  },
];

// ── Verified Public Review Themes (No Fabricated Reviewer Names) ──

export interface ReviewTheme {
  id: string;
  tag: BiText;
  quote: BiText;
  source: BiText;
}

export const REVIEW_THEMES: ReviewTheme[] = [
  {
    id: 'staff-support',
    tag: { en: 'Staff & Guidance', hi: 'स्टाफ और मार्गदर्शन' },
    quote: {
      en: 'Polite, helpful staff who listen carefully and explain every option without rushing you into an expensive purchase.',
      hi: 'विनम्र और मददगार स्टाफ जो हर सवाल आराम से सुनते हैं और बिना ज़रूरी खर्च बढ़ाए सही विकल्प समझाते हैं।',
    },
    source: { en: 'Summary of Justdial customer feedback', hi: 'Justdial ग्राहक फ़ीडबैक का सार' },
  },
  {
    id: 'battery-pricing',
    tag: { en: 'Fair Pricing', hi: 'सही और किफ़ायती दाम' },
    quote: {
      en: 'Highly rated across New Sarkanda for fair, competitive prices on inverter, UPS, and backup batteries.',
      hi: 'न्यू सरकंडा में इन्वर्टर, UPS और बैकअप बैटरी के किफ़ायती व सही दामों के लिए ग्राहकों द्वारा सराहा गया।',
    },
    source: { en: 'Summary of Justdial customer feedback', hi: 'Justdial ग्राहक फ़ीडबैक का सार' },
  },
  {
    id: 'warranty-process',
    tag: { en: 'Warranty & After-Sales', hi: 'वारंटी और सर्विस' },
    quote: {
      en: 'Customers highlight a smooth, clear warranty experience and steady post-purchase support with no dislikes listed.',
      hi: 'स्मूथ वारंटी प्रक्रिया और ख़रीद के बाद भी लगातार सहयोग—ग्राहकों ने सेवा पर पूरा भरोसा जताया है।',
    },
    source: { en: '4.9★ across 415+ ratings', hi: '415+ रेटिंग्स में 4.9★' },
  },
];

// ── Native FAQ Items ──

export interface FaqItem {
  id: string;
  q: BiText;
  a: BiText;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-price',
    q: {
      en: 'Are the Custom PC Estimator prices exact?',
      hi: 'क्या कस्टम PC एस्टीमेटर के दाम फ़ाइनल हैं?',
    },
    a: {
      en: 'Component prices (RAM, SSD, GPU) move weekly in the Indian market. Use the estimator to pick the right performance tier, then share your summary on WhatsApp or visit us in New Sarkanda for live stock and exact billing.',
      hi: 'भारतीय बाज़ार में RAM, SSD और ग्राफ़िक्स कार्ड के दाम हर हफ़्ते बदलते रहते हैं। यह एस्टीमेटर सही कॉन्फ़िगरेशन चुनने के लिए अनुमानित रेंज दिखाता है—फ़ाइनल और लाइव स्टॉक रेट के लिए WhatsApp करें या दुकान पर मिलें।',
    },
  },
  {
    id: 'faq-data',
    q: {
      en: 'Will my personal files stay safe during an SSD upgrade or repair?',
      hi: 'क्या SSD अपग्रेड या रिपेयर के दौरान मेरा डेटा सुरक्षित रहेगा?',
    },
    a: {
      en: 'Yes, we inspect your drive health first and discuss cloning or backup options before reinstalling Windows or replacing storage.',
      hi: 'हाँ, हम पहले आपकी ड्राइव की स्थिति चेक करते हैं और किसी भी फ़ॉर्मेट या बदलाव से पहले डेटा बैकअप या क्लोनिंग की सलाह देते हैं।',
    },
  },
  {
    id: 'faq-printer-ups',
    q: {
      en: 'Do you handle both office printers and inverter/UPS batteries?',
      hi: 'क्या यहाँ प्रिंटर/कार्ट्रिज और इन्वर्टर/UPS बैटरी दोनों का काम होता है?',
    },
    a: {
      en: 'Yes. Along with laptop/desktop sales and repairs, Computer Point supports printer and cartridge servicing, server parts, and inverter/UPS backup batteries.',
      hi: 'जी हाँ। लैपटॉप और डेस्कटॉप के साथ यहाँ प्रिंटर व कार्ट्रिज रिपेयर, सर्वर पार्ट्स और इन्वर्टर/UPS बैटरी की पूरी सुविधा उपलब्ध है।',
    },
  },
  {
    id: 'faq-location',
    q: {
      en: 'Where exactly is Computer Point in Bilaspur?',
      hi: 'बिलासपुर में Computer Point की सही लोकेशन क्या है?',
    },
    a: {
      en: 'We are located on Seepat Road, New Sarkanda, Near Exide Bakery, Bilaspur, Chhattisgarh 495006. Tap "Directions" to open the exact map search.',
      hi: 'दुकान सीपत रोड, न्यू सरकंडा, एक्साइड बेकरी के पास, बिलासपुर (छत्तीसगढ़) 495006 में स्थित है। मैप खोलने के लिए "Directions" बटन दबाएँ।',
    },
  },
  {
    id: 'faq-warranty',
    q: {
      en: 'How does warranty claiming work on new systems and batteries?',
      hi: 'नए सिस्टम और बैटरी पर वारंटी क्लेम कैसे होता है?',
    },
    a: {
      en: 'Bring your purchase invoice and serial number. Our staff guides you smoothly through brand warranty verification so there is zero confusion.',
      hi: 'अपना बिल और सीरियल नंबर लेकर आएँ—हमारा स्टाफ ब्रांड वारंटी की पूरी प्रक्रिया को सरल और साफ़ तरीके से पूरा कराने में मदद करता है।',
    },
  },
];

export const FORMAT_INR = (val: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(val);
