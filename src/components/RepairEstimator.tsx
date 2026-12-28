import { useState } from 'react';
import { Wrench } from 'lucide-react';
import {
  DEVICE_OPTIONS,
  ISSUE_OPTIONS,
  type DeviceTypeId,
  type IssueTypeId,
  type Lang,
  type UrgencyId,
} from '../data/shopData';

interface RepairEstimatorProps {
  lang: Lang;
  onCreateTicket: (title: string, summary: string) => void;
}

export function RepairEstimator({ lang, onCreateTicket }: RepairEstimatorProps) {
  const [device, setDevice] = useState<DeviceTypeId>('laptop');
  const [issue, setIssue] = useState<IssueTypeId>('speed');
  const [urgency, setUrgency] = useState<UrgencyId>('normal');

  const deviceObj = DEVICE_OPTIONS.find((d) => d.id === device)!;
  const issueObj = ISSUE_OPTIONS.find((i) => i.id === issue)!;

  const urgencyLabel =
    urgency === 'urgent'
      ? lang === 'en'
        ? 'Priority / Urgent'
        : 'तत्काल / अर्जेंट'
      : lang === 'en'
        ? 'Standard Drop-off'
        : 'सामान्य समय';

  const handleSubmit = () => {
    const title =
      lang === 'en' ? 'Repair & Upgrade Ticket' : 'रिपेयर और अपग्रेड टिकट';
    const summary =
      lang === 'en'
        ? [
            `Inquiry: Repair / Upgrade Service`,
            `• Device: ${deviceObj.label.en}`,
            `• Issue: ${issueObj.label.en}`,
            `• Urgency: ${urgencyLabel}`,
            `• Est. Turnaround: ${issueObj.turnaround.en}`,
            `Please confirm inspection slot and approx. estimate.`,
          ].join('\n')
        : [
            `पूछताछ: रिपेयर / अपग्रेड सर्विस`,
            `• डिवाइस: ${deviceObj.label.hi}`,
            `• समस्या: ${issueObj.label.hi}`,
            `• प्राथमिकता: ${urgencyLabel}`,
            `• अनुमानित समय: ${issueObj.turnaround.hi}`,
            `कृपया जाँच का समय और अनुमानित खर्च बताएँ।`,
          ].join('\n');
    onCreateTicket(title, summary);
  };

  return (
    <div className="repair-card">
      <div style={{ display: 'grid', gap: 22 }}>
        <div className="est-step">
          <div className="est-label">
            <span className="est-num">1</span>
            <span>{lang === 'en' ? 'Select Device' : 'डिवाइस चुनें'}</span>
          </div>
          <div className="chip-group" role="radiogroup" aria-label="Device type">
            {DEVICE_OPTIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                role="radio"
                aria-checked={device === d.id}
                className={`chip-btn${device === d.id ? ' selected' : ''}`}
                onClick={() => setDevice(d.id)}
              >
                {d.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="est-step">
          <div className="est-label">
            <span className="est-num">2</span>
            <span>{lang === 'en' ? 'Issue or Upgrade Needed' : 'समस्या या अपग्रेड चुनें'}</span>
          </div>
          <div className="chip-group" role="radiogroup" aria-label="Issue type">
            {ISSUE_OPTIONS.map((i) => (
              <button
                key={i.id}
                type="button"
                role="radio"
                aria-checked={issue === i.id}
                className={`chip-btn${issue === i.id ? ' selected' : ''}`}
                onClick={() => setIssue(i.id)}
              >
                {i.label[lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="est-step">
          <div className="est-label">
            <span className="est-num">3</span>
            <span>{lang === 'en' ? 'Urgency' : 'कितनी जल्दी चाहिए?'}</span>
          </div>
          <div className="chip-group" role="radiogroup" aria-label="Urgency">
            <button
              type="button"
              role="radio"
              aria-checked={urgency === 'normal'}
              className={`chip-btn${urgency === 'normal' ? ' selected' : ''}`}
              onClick={() => setUrgency('normal')}
            >
              {lang === 'en' ? 'Standard Drop-off' : 'सामान्य समय'}
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={urgency === 'urgent'}
              className={`chip-btn${urgency === 'urgent' ? ' selected' : ''}`}
              onClick={() => setUrgency('urgent')}
            >
              {lang === 'en' ? 'Priority / Urgent' : 'तत्काल / अर्जेंट'}
            </button>
          </div>
        </div>
      </div>

      <aside className="repair-preview" aria-live="polite">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="service-icon" style={{ width: 36, height: 36 }}>
            <Wrench size={18} />
          </span>
          <h3>{lang === 'en' ? 'Pre-Filled Service Ticket' : 'तैयार सर्विस टिकट'}</h3>
        </div>

        <div className="preview-line">
          <span>{lang === 'en' ? 'Device' : 'डिवाइस'}</span>
          <span>{deviceObj.label[lang]}</span>
        </div>
        <div className="preview-line">
          <span>{lang === 'en' ? 'Service' : 'सर्विस'}</span>
          <span>{issueObj.label[lang]}</span>
        </div>
        <div className="preview-line">
          <span>{lang === 'en' ? 'Turnaround' : 'अनुमानित समय'}</span>
          <span>{issueObj.turnaround[lang]}</span>
        </div>
        <div className="preview-line" style={{ borderBottom: 0, paddingBottom: 0 }}>
          <span>{lang === 'en' ? 'Priority' : 'प्राथमिकता'}</span>
          <span>{urgencyLabel}</span>
        </div>

        <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{issueObj.note[lang]}</p>

        <button type="button" className="btn btn-dark" style={{ width: '100%' }} onClick={handleSubmit}>
          {lang === 'en' ? 'Open Repair Ticket' : 'रिपेयर टिकट खोलें'}
        </button>
      </aside>
    </div>
  );
}
