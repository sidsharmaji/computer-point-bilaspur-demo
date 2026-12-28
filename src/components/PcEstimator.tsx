import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  BUDGET_TIERS,
  FORMAT_INR,
  PC_ADDONS,
  PC_BUILD_MATRIX,
  USE_CASES,
  type AddonId,
  type BudgetTierId,
  type Lang,
  type UseCaseId,
} from '../data/shopData';

interface PcEstimatorProps {
  lang: Lang;
  onRequestQuote: (title: string, summary: string) => void;
}

export function PcEstimator({ lang, onRequestQuote }: PcEstimatorProps) {
  const [useCase, setUseCase] = useState<UseCaseId>('coding');
  const [tier, setTier] = useState<BudgetTierId>('balanced');
  const [addons, setAddons] = useState<AddonId[]>(['ups']);

  const toggleAddon = (id: AddonId) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const baseBuild = PC_BUILD_MATRIX[useCase][tier];
  const selectedAddonItems = PC_ADDONS.filter((a) => addons.includes(a.id));

  const addonMin = selectedAddonItems.reduce((sum, a) => sum + a.min, 0);
  const addonMax = selectedAddonItems.reduce((sum, a) => sum + a.max, 0);
  const totalMin = baseBuild.min + addonMin;
  const totalMax = baseBuild.max + addonMax;

  const useCaseObj = USE_CASES.find((u) => u.id === useCase)!;
  const tierObj = BUDGET_TIERS.find((t) => t.id === tier)!;

  const handleOpenQuote = () => {
    const addonNames =
      selectedAddonItems.length > 0
        ? selectedAddonItems.map((a) => a.label[lang]).join(', ')
        : lang === 'en'
          ? 'Tower only'
          : 'सिर्फ़ टावर';

    const title =
      lang === 'en' ? 'Custom PC Quote Request' : 'कस्टम PC कोटेशन रिक्वेस्ट';

    const summary =
      lang === 'en'
        ? [
            `Inquiry: Custom PC Build (${tierObj.label.en} · ${useCaseObj.label.en})`,
            `Recommended: ${baseBuild.headline.en}`,
            `• CPU: ${baseBuild.cpu}`,
            `• RAM: ${baseBuild.ram}`,
            `• Storage: ${baseBuild.storage}`,
            `• Graphics: ${baseBuild.gpu}`,
            `• Power: ${baseBuild.psu}`,
            `• Add-ons: ${addonNames}`,
            `Approx. Estimate: ${FORMAT_INR(totalMin)} – ${FORMAT_INR(totalMax)} (confirm live stock & pricing at shop)`,
          ].join('\n')
        : [
            `पूछताछ: कस्टम PC बिल्ड (${tierObj.label.hi} · ${useCaseObj.label.hi})`,
            `सुझाया गया बिल्ड: ${baseBuild.headline.hi}`,
            `• CPU: ${baseBuild.cpu}`,
            `• RAM: ${baseBuild.ram}`,
            `• स्टोरेज: ${baseBuild.storage}`,
            `• ग्राफ़िक्स: ${baseBuild.gpu}`,
            `• पावर: ${baseBuild.psu}`,
            `• ऐड-ऑन: ${addonNames}`,
            `अनुमानित रेंज: ${FORMAT_INR(totalMin)} – ${FORMAT_INR(totalMax)} (लाइव स्टॉक और फ़ाइनल रेट दुकान पर कन्फ़र्म करें)`,
          ].join('\n');

    onRequestQuote(title, summary);
  };

  return (
    <div className="estimator-shell">
      <div>
        <div className="est-step">
          <div className="est-label">
            <span className="est-num">1</span>
            <span>{lang === 'en' ? 'Primary Use Case' : 'मुख्य उपयोग चुनें'}</span>
          </div>
          <div className="option-grid-2" role="radiogroup" aria-label="PC use case">
            {USE_CASES.map((u) => (
              <button
                key={u.id}
                type="button"
                role="radio"
                aria-checked={useCase === u.id}
                className={`choice-btn${useCase === u.id ? ' selected' : ''}`}
                onClick={() => setUseCase(u.id)}
              >
                <span className="choice-title">{u.label[lang]}</span>
                <span className="choice-sub">{u.sub[lang]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="est-step">
          <div className="est-label">
            <span className="est-num">2</span>
            <span>{lang === 'en' ? 'Budget Tier' : 'बजट स्तर चुनें'}</span>
          </div>
          <div className="option-grid-3" role="radiogroup" aria-label="Budget tier">
            {BUDGET_TIERS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={tier === t.id}
                className={`choice-btn${tier === t.id ? ' selected' : ''}`}
                onClick={() => setTier(t.id)}
              >
                <span className="choice-title">{t.label[lang]}</span>
                <span className="choice-sub">{t.note[lang]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="est-step">
          <div className="est-label">
            <span className="est-num">3</span>
            <span>{lang === 'en' ? 'Optional Add-ons' : 'ज़रूरी ऐड-ऑन (वैकल्पिक)'}</span>
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            {PC_ADDONS.map((addon) => {
              const active = addons.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  role="checkbox"
                  aria-checked={active}
                  className={`addon-row${active ? ' selected' : ''}`}
                  onClick={() => toggleAddon(addon.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 6,
                        display: 'grid',
                        placeItems: 'center',
                        background: active ? 'var(--accent)' : 'var(--surface)',
                        border: active ? '1px solid var(--accent)' : '1px solid var(--line-strong)',
                        color: '#ffffff',
                        flexShrink: 0,
                      }}
                    >
                      {active && <Check size={13} strokeWidth={3} />}
                    </span>
                    <div className="addon-meta">
                      <span className="choice-title">{addon.label[lang]}</span>
                      <span className="choice-sub">{addon.spec[lang]}</span>
                    </div>
                  </div>
                  <span className="addon-price tabular">
                    +{FORMAT_INR(addon.min)}–{FORMAT_INR(addon.max)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <aside className="summary-panel" aria-live="polite">
        <div>
          <p className="summary-kicker">
            {useCaseObj.label[lang]} · {tierObj.label[lang]}
          </p>
          <h3 style={{ marginTop: 6 }}>{baseBuild.headline[lang]}</h3>
        </div>

        <div>
          <div className="price-range tabular">
            {FORMAT_INR(totalMin)} – {FORMAT_INR(totalMax)}
          </div>
          <p className="price-note">
            {lang === 'en'
              ? 'Estimated approx. range — confirm live stock & pricing at shop.'
              : 'अनुमानित रेंज — लाइव स्टॉक और फ़ाइनल कीमत दुकान पर कन्फ़र्म करें।'}
          </p>
        </div>

        <dl className="spec-list">
          <div className="spec-row">
            <dt>{lang === 'en' ? 'Processor' : 'प्रोसेसर'}</dt>
            <dd>{baseBuild.cpu}</dd>
          </div>
          <div className="spec-row">
            <dt>RAM</dt>
            <dd>{baseBuild.ram}</dd>
          </div>
          <div className="spec-row">
            <dt>{lang === 'en' ? 'Storage' : 'स्टोरेज'}</dt>
            <dd>{baseBuild.storage}</dd>
          </div>
          <div className="spec-row">
            <dt>{lang === 'en' ? 'Graphics' : 'ग्राफ़िक्स'}</dt>
            <dd>{baseBuild.gpu}</dd>
          </div>
          <div className="spec-row">
            <dt>{lang === 'en' ? 'Power Supply' : 'पावर सप्लाई'}</dt>
            <dd>{baseBuild.psu}</dd>
          </div>
          <div className="spec-row">
            <dt>{lang === 'en' ? 'Add-ons' : 'ऐड-ऑन'}</dt>
            <dd>
              {selectedAddonItems.length > 0
                ? selectedAddonItems.map((a) => a.label[lang]).join(', ')
                : lang === 'en'
                  ? 'None (Tower only)'
                  : 'कोई नहीं (सिर्फ़ टावर)'}
            </dd>
          </div>
        </dl>

        <p style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>
          <strong style={{ color: '#ffffff' }}>
            {lang === 'en' ? 'Best for: ' : 'किसके लिए सही: '}
          </strong>
          {baseBuild.idealFor[lang]}
        </p>

        <button
          type="button"
          className="btn btn-primary"
          style={{ width: '100%', paddingBlock: 14 }}
          onClick={handleOpenQuote}
        >
          {lang === 'en' ? 'Get Live Quote on WhatsApp' : 'WhatsApp पर लाइव कोटेशन लें'}
          <ArrowRight size={17} />
        </button>
      </aside>
    </div>
  );
}
