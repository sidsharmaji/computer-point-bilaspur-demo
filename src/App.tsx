import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  BatteryCharging,
  CheckCircle2,
  ChevronDown,
  Cpu,
  HardDrive,
  MapPin,
  Menu,
  MessageCircle,
  Monitor,
  Navigation,
  Printer,
  Server,
  ShieldCheck,
  Star,
  Wrench,
  X,
} from 'lucide-react';
import heroWorkshop from './assets/hero-workshop.jpg';
import customPc from './assets/custom-pc.jpg';
import laptopRepair from './assets/laptop-repair.jpg';
import studentDesk from './assets/student-desk.jpg';
import {
  FAQS,
  REVIEW_THEMES,
  SERVICES,
  SHOP_INFO,
  type Lang,
  type ServiceItem,
} from './data/shopData';
import { PcEstimator } from './components/PcEstimator';
import { RepairEstimator } from './components/RepairEstimator';
import { QuoteModal, type QuotePayload } from './components/QuoteModal';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  switch (icon) {
    case 'cpu':
      return <Cpu size={20} />;
    case 'wrench':
      return <Wrench size={20} />;
    case 'harddrive':
      return <HardDrive size={20} />;
    case 'printer':
      return <Printer size={20} />;
    case 'server':
      return <Server size={20} />;
    case 'battery':
      return <BatteryCharging size={20} />;
  }
}

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPayload, setModalPayload] = useState<QuotePayload | null>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openModal = (payload: QuotePayload) => {
    setModalPayload(payload);
    setModalOpen(true);
  };

  const openGeneralQuote = () => {
    openModal({
      kind: 'general',
      title: lang === 'en' ? 'Quick Quote / Inquiry' : 'त्वरित कोटेशन / पूछताछ',
      summary:
        lang === 'en'
          ? 'Inquiry: Sales, repair, printer/cartridge service, or inverter/UPS battery quote.'
          : 'पूछताछ: PC/लैपटॉप बिक्री, रिपेयर, प्रिंटर/कार्ट्रिज सर्विस या इन्वर्टर/UPS बैटरी रेट।',
    });
  };

  const navLinks = [
    { href: '#services', label: lang === 'en' ? 'Services' : 'सेवाएँ' },
    { href: '#pc-estimator', label: lang === 'en' ? 'PC Estimator' : 'PC एस्टीमेटर' },
    { href: '#repair', label: lang === 'en' ? 'Repair Desk' : 'रिपेयर डेस्क' },
    { href: '#reviews', label: lang === 'en' ? 'Reviews' : 'रिव्यूज़' },
    { href: '#faq', label: 'FAQ' },
    { href: '#location', label: lang === 'en' ? 'Visit' : 'पता' },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-root">
        {/* Solid State-Aware Sticky Header */}
        <header className={`site-header${stuck ? ' is-stuck' : ''}`}>
          <div className="container header-inner">
            <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
              <span className="brand-mark" aria-hidden="true">
                <Monitor size={19} />
              </span>
              <span className="brand-text">
                <span className="brand-name">{SHOP_INFO.name}</span>
                <span className="brand-sub">{SHOP_INFO.shortLocation[lang]}</span>
              </span>
            </a>

            <nav className="desktop-nav" aria-label="Primary navigation">
              {navLinks.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="header-actions">
              <div className="lang-toggle" role="group" aria-label="Language switcher">
                <button
                  type="button"
                  className={`lang-btn${lang === 'en' ? ' active' : ''}`}
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                >
                  EN
                </button>
                <button
                  type="button"
                  className={`lang-btn${lang === 'hi' ? ' active' : ''}`}
                  onClick={() => setLang('hi')}
                  aria-pressed={lang === 'hi'}
                >
                  हिं
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-sm hide-mobile"
                onClick={openGeneralQuote}
              >
                {lang === 'en' ? 'Get Quote' : 'कोटेशन लें'}
              </button>

              <button
                type="button"
                className="menu-btn"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={lang === 'en' ? 'Toggle menu' : 'मेनू खोलें'}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav id="mobile-nav" className="mobile-drawer" aria-label="Mobile navigation">
              {navLinks.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: 8, width: '100%' }}
                onClick={() => {
                  setMenuOpen(false);
                  openGeneralQuote();
                }}
              >
                {lang === 'en' ? 'Get Live Quote' : 'लाइव कोटेशन लें'}
              </button>
            </nav>
          )}
        </header>

        <main id="top">
          {/* Hero */}
          <section className="hero">
            <div className="container hero-grid">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <p className="eyebrow">
                  {SHOP_INFO.landmark[lang]} · 495006
                </p>
                <h1>
                  {lang === 'en'
                    ? 'Custom PCs, honest repairs, printers & power backup.'
                    : 'कस्टम PC, भरोसेमंद रिपेयर, प्रिंटर और पावर बैकअप।'}
                </h1>
                <p className="hero-lead">
                  {lang === 'en'
                    ? 'Trusted by New Sarkanda and Bilaspur residents, students, and local offices for fair pricing, polite guidance, and smooth warranty support—all under one roof.'
                    : 'न्यू सरकंडा और बिलासपुर के छात्रों, परिवारों और ऑफिसों का भरोसेमंद पता—सही दाम, विनम्र मार्गदर्शन और स्मूथ वारंटी सपोर्ट, सब एक ही छत के नीचे।'}
                </p>

                <div className="hero-cta">
                  <a href="#pc-estimator" className="btn btn-primary">
                    {lang === 'en' ? 'Build PC Estimate' : 'PC एस्टीमेट देखें'}
                  </a>
                  <a href="#repair" className="btn btn-outline-light">
                    {lang === 'en' ? 'Book Repair Check' : 'रिपेयर टिकट बनाएँ'}
                  </a>
                </div>

                <div className="hero-metrics">
                  <div>
                    <div className="metric-value tabular">
                      {SHOP_INFO.rating}
                      <span className="metric-star" aria-hidden="true">
                        ★
                      </span>
                    </div>
                    <div className="metric-label">
                      {lang === 'en'
                        ? `${SHOP_INFO.reviewCount} Justdial ratings`
                        : `${SHOP_INFO.reviewCount} Justdial रेटिंग्स`}
                    </div>
                  </div>
                  <div>
                    <div className="metric-value tabular">{SHOP_INFO.photoCount}</div>
                    <div className="metric-label">
                      {lang === 'en' ? 'Verified shop photos' : 'वेरिफ़ाइड शॉप फ़ोटो'}
                    </div>
                  </div>
                  <div>
                    <div className="metric-value">
                      {lang === 'en' ? '6-in-1' : '6 सेवाएँ'}
                    </div>
                    <div className="metric-label">
                      {lang === 'en' ? 'PC · Repair · Printer · UPS' : 'PC · रिपेयर · प्रिंटर · UPS'}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
              >
                <div className="hero-media">
                  <img
                    src={heroWorkshop}
                    alt={
                      lang === 'en'
                        ? 'Modern custom PC assembly and laptop diagnostic workbench'
                        : 'कस्टम PC असेंबली और लैपटॉप डायग्नोस्टिक वर्कबेंच'
                    }
                    loading="eager"
                  />
                </div>
                <div className="hero-caption">
                  <span>
                    {lang === 'en'
                      ? 'Sales · Diagnostics · Storage · Power Backup'
                      : 'सेल्स · डायग्नोस्टिक्स · स्टोरेज · पावर बैकअप'}
                  </span>
                  <span>{SHOP_INFO.shortLocation[lang]}</span>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Trust Strip */}
          <div className="trust-strip">
            <div className="container">
              <ul className="trust-list">
                <li className="trust-item">
                  <ShieldCheck size={18} className="trust-icon" />
                  <span>
                    {lang === 'en' ? 'Smooth Warranty Support' : 'स्मूथ वारंटी प्रक्रिया'}
                  </span>
                </li>
                <li className="trust-item">
                  <Cpu size={18} className="trust-icon" />
                  <span>
                    {lang === 'en' ? 'Custom Builds & Upgrades' : 'कस्टम बिल्ड व अपग्रेड'}
                  </span>
                </li>
                <li className="trust-item">
                  <BatteryCharging size={18} className="trust-icon" />
                  <span>
                    {lang === 'en' ? 'Fair Inverter / UPS Prices' : 'सही इन्वर्टर / UPS दाम'}
                  </span>
                </li>
                <li className="trust-item">
                  <Printer size={18} className="trust-icon" />
                  <span>
                    {lang === 'en' ? 'Printer & Server Parts' : 'प्रिंटर व सर्वर पार्ट्स'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Services Grid */}
          <section id="services" className="section">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow eyebrow-dark">
                  {lang === 'en' ? 'Sales & Service Capabilities' : 'बिक्री और सर्विस सुविधाएँ'}
                </span>
                <h2>
                  {lang === 'en'
                    ? 'Everything a Bilaspur desk, home, or office runs on.'
                    : 'बिलासपुर के घर, स्टूडेंट डेस्क और ऑफिस के लिए हर ज़रूरी सेवा।'}
                </h2>
                <p>
                  {lang === 'en'
                    ? 'Unlike single-brand showrooms, Computer Point diagnoses what you actually own and compares fair options across parts, repairs, printers, and power backup.'
                    : 'सिंगल-ब्रांड शोरूम से अलग, Computer Point आपके मौजूदा सिस्टम की सही जाँच करके पार्ट्स, रिपेयर, प्रिंटर और पावर बैकअप के बेहतर विकल्प देता है।'}
                </p>
              </div>

              <div className="services-grid">
                {SERVICES.map((svc) => (
                  <article key={svc.id} className="service-card">
                    <div className="service-icon" aria-hidden="true">
                      <ServiceIcon icon={svc.icon} />
                    </div>
                    <h3>{svc.title[lang]}</h3>
                    <p>{svc.summary[lang]}</p>
                    <ul className="service-bullets">
                      {svc.highlights.map((h) => (
                        <li key={h.en}>
                          <CheckCircle2 size={15} />
                          <span>{h[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Visual Showcase */}
          <section className="section section-white">
            <div className="container">
              <div className="showcase-grid">
                <article className="showcase-card">
                  <div className="showcase-img">
                    <img
                      src={customPc}
                      alt={
                        lang === 'en'
                          ? 'Clean matte-graphite and silver custom PC tower with tidy cabling'
                          : 'क्लीन केबलिंग के साथ कस्टम डेस्कटॉप PC टावर'
                      }
                      loading="eager"
                    />
                  </div>
                  <div className="showcase-body">
                    <span className="showcase-tag">
                      {lang === 'en' ? 'Custom Builds' : 'कस्टम बिल्ड्स'}
                    </span>
                    <h3>
                      {lang === 'en' ? 'Airflow & cable-tidy desktops' : 'शांत एयरफ़्लो और क्लीन डेस्कटॉप'}
                    </h3>
                    <p>
                      {lang === 'en'
                        ? 'Matched CPU, dual-channel RAM, NVMe speed, and reliable power supply.'
                        : 'बैलेंस्ड CPU, डुअल-चैनल RAM, तेज़ NVMe और भरोसेमंद पावर सप्लाई।'}
                    </p>
                  </div>
                </article>

                <article className="showcase-card">
                  <div className="showcase-img">
                    <img
                      src={laptopRepair}
                      alt={
                        lang === 'en'
                          ? 'Precision laptop NVMe SSD upgrade on anti-static mat'
                          : 'लैपटॉप NVMe SSD अपग्रेड और डायग्नोस्टिक जाँच'
                      }
                      loading="eager"
                    />
                  </div>
                  <div className="showcase-body">
                    <span className="showcase-tag">
                      {lang === 'en' ? 'Diagnostics & SSD' : 'डायग्नोस्टिक्स व SSD'}
                    </span>
                    <h3>
                      {lang === 'en' ? 'Speed up before replacing' : 'नया लेने से पहले अपग्रेड जाँचें'}
                    </h3>
                    <p>
                      {lang === 'en'
                        ? 'An NVMe SSD & RAM boost often transforms older laptops at a fraction of the cost.'
                        : 'कई बार SSD और RAM अपग्रेड से पुराना लैपटॉप कम खर्च में नए जैसा तेज़ चल जाता है।'}
                    </p>
                  </div>
                </article>

                <article className="showcase-card">
                  <div className="showcase-img">
                    <img
                      src={studentDesk}
                      alt={
                        lang === 'en'
                          ? 'Modern study desk with laptop, monitor, and compact printer'
                          : 'लैपटॉप, मॉनिटर और प्रिंटर के साथ मॉडर्न स्टडी सेटअप'
                      }
                      loading="eager"
                    />
                  </div>
                  <div className="showcase-body">
                    <span className="showcase-tag">
                      {lang === 'en' ? 'Home & Office Sets' : 'होम और ऑफिस सेटअप'}
                    </span>
                    <h3>
                      {lang === 'en' ? 'Monitors, printers & UPS together' : 'मॉनिटर, प्रिंटर और UPS एक साथ'}
                    </h3>
                    <p>
                      {lang === 'en'
                        ? 'Complete student, creator, and business desk kits matched to Bilaspur power needs.'
                        : 'स्टूडेंट, क्रिएटर और ऑफिस डेस्क के लिए मॉनिटर, प्रिंटर व पावर बैकअप का पूरा सेट।'}
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Interactive Custom PC Estimator */}
          <section id="pc-estimator" className="section">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow eyebrow-dark">
                  {lang === 'en' ? 'Interactive Tool' : 'इंटरैक्टिव टूल'}
                </span>
                <h2>
                  {lang === 'en'
                    ? 'Custom PC Build Estimator'
                    : 'कस्टम PC बिल्ड एस्टीमेटर'}
                </h2>
                <p>
                  {lang === 'en'
                    ? 'Pick your workload, budget tier, and desk add-ons to preview a balanced spec sheet—then send it straight to the shop for live stock pricing.'
                    : 'अपना काम, बजट और ज़रूरी ऐड-ऑन चुनें। यह टूल बैलेंस्ड स्पेसिफ़िकेशन और अनुमानित रेंज दिखाता है—लाइव रेट के लिए इसे सीधे दुकान को भेजें।'}
                </p>
              </div>

              <PcEstimator
                lang={lang}
                onRequestQuote={(title, summary) =>
                  openModal({ kind: 'pc', title, summary })
                }
              />
            </div>
          </section>

          {/* Quick Repair & Upgrade Estimator */}
          <section id="repair" className="section section-alt">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow eyebrow-dark">
                  {lang === 'en' ? 'Service Counter' : 'सर्विस काउंटर'}
                </span>
                <h2>
                  {lang === 'en'
                    ? 'Quick Repair & Upgrade Ticket'
                    : 'क्विक रिपेयर और अपग्रेड टिकट'}
                </h2>
                <p>
                  {lang === 'en'
                    ? 'Skip the back-and-forth calls. Select your device and issue below to generate a clean service ticket before walking in.'
                    : 'बार-बार कॉल करने की ज़रूरत नहीं। अपना डिवाइस और समस्या चुनकर दुकान आने से पहले साफ़ सर्विस टिकट बना लें।'}
                </p>
              </div>

              <RepairEstimator
                lang={lang}
                onCreateTicket={(title, summary) =>
                  openModal({ kind: 'repair', title, summary })
                }
              />
            </div>
          </section>

          {/* Reviews / Social Proof */}
          <section id="reviews" className="section section-white">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow eyebrow-dark">
                  {lang === 'en' ? 'Customer Reputation' : 'ग्राहकों का भरोसा'}
                </span>
                <h2>
                  {lang === 'en'
                    ? 'What New Sarkanda customers consistently highlight.'
                    : 'न्यू सरकंडा के ग्राहक बार-बार क्या सराहते हैं।'}
                </h2>
              </div>

              <div className="reviews-head-bar">
                <div className="rating-big tabular">
                  {SHOP_INFO.rating}
                  <Star size={24} fill="#c27803" color="#c27803" aria-hidden="true" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>
                    {lang === 'en'
                      ? `${SHOP_INFO.reviewCount} verified ratings on Justdial`
                      : `Justdial पर ${SHOP_INFO.reviewCount} रेटिंग्स`}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    {lang === 'en'
                      ? 'Themes summarized from public customer feedback — no fabricated quotes.'
                      : 'पब्लिक ग्राहक फ़ीडबैक का सार — कोई मनगढ़ंत नाम या रिव्यू नहीं।'}
                  </div>
                </div>
              </div>

              <div className="reviews-grid">
                {REVIEW_THEMES.map((rev) => (
                  <article key={rev.id} className="review-card">
                    <span className="review-tag">{rev.tag[lang]}</span>
                    <blockquote>“{rev.quote[lang]}”</blockquote>
                    <p className="review-source">{rev.source[lang]}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Native FAQ Accordion */}
          <section id="faq" className="section">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow eyebrow-dark">FAQ</span>
                <h2>
                  {lang === 'en'
                    ? 'Common questions before you visit.'
                    : 'दुकान आने से पहले आम सवाल।'}
                </h2>
              </div>

              <div className="faq-list">
                {FAQS.map((item) => (
                  <details key={item.id} className="faq-item">
                    <summary>
                      <span>{item.q[lang]}</span>
                      <ChevronDown className="faq-chevron" aria-hidden="true" />
                    </summary>
                    <div className="faq-answer">{item.a[lang]}</div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* Visit / Location */}
          <section id="location" className="section section-white">
            <div className="container location-grid">
              <div>
                <span className="eyebrow eyebrow-dark">
                  {lang === 'en' ? 'Visit the Counter' : 'दुकान पर पधारें'}
                </span>
                <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', marginBottom: 14 }}>
                  {lang === 'en'
                    ? 'Easy to find on Seepat Road, New Sarkanda.'
                    : 'सीपत रोड, न्यू सरकंडा में आसान लोकेशन।'}
                </h2>
                <p style={{ color: 'var(--ink-muted)', maxWidth: '50ch', marginBottom: 24 }}>
                  {lang === 'en'
                    ? 'Drop in near Exide Bakery for laptop checks, custom PC discussions, cartridge service, server part requests, or inverter/UPS battery quotes.'
                    : 'लैपटॉप चेकिंग, कस्टम PC चर्चा, कार्ट्रिज सर्विस, सर्वर पार्ट्स या इन्वर्टर/UPS बैटरी रेट के लिए एक्साइड बेकरी के पास मिलें।'}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  <a
                    href={SHOP_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <Navigation size={17} />
                    {lang === 'en' ? 'Open Google Maps' : 'Google Maps खोलें'}
                  </a>
                  <button type="button" className="btn btn-outline" onClick={openGeneralQuote}>
                    <MessageCircle size={17} />
                    {lang === 'en' ? 'Prepare WhatsApp Inquiry' : 'WhatsApp मैसेज बनाएँ'}
                  </button>
                </div>
              </div>

              <div className="location-card">
                <h3>{SHOP_INFO.name}</h3>
                <div className="location-detail">
                  <MapPin size={20} />
                  <div>
                    <div style={{ color: '#ffffff', fontWeight: 600 }}>
                      {SHOP_INFO.landmark[lang]}
                    </div>
                    <div>{SHOP_INFO.city[lang]}</div>
                  </div>
                </div>
                <div className="location-detail">
                  <Star size={20} />
                  <div>
                    <div style={{ color: '#ffffff', fontWeight: 600 }}>
                      {SHOP_INFO.rating}★ ({SHOP_INFO.reviewCount}{' '}
                      {lang === 'en' ? 'ratings' : 'रेटिंग्स'})
                    </div>
                    <div>
                      {lang === 'en'
                        ? 'Laptops · Custom PCs · Printers · Server Parts · UPS Batteries'
                        : 'लैपटॉप · कस्टम PC · प्रिंटर · सर्वर पार्ट्स · UPS बैटरी'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="container footer-bottom">
            <span>
              © {new Date().getFullYear()} {SHOP_INFO.name}, New Sarkanda, Bilaspur (CG)
            </span>
            <span>
              {lang === 'en'
                ? 'Concept demo built for Computer Point · Confirm live stock & pricing at shop.'
                : 'Computer Point के लिए कॉन्सेप्ट डेमो · लाइव स्टॉक व रेट दुकान पर कन्फ़र्म करें।'}
            </span>
          </div>
        </footer>

        <button type="button" className="fab-quote" onClick={openGeneralQuote}>
          <MessageCircle size={18} />
          <span>{lang === 'en' ? 'Quick Quote' : 'त्वरित कोटेशन'}</span>
        </button>

        <QuoteModal
          open={modalOpen}
          lang={lang}
          payload={modalPayload}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
