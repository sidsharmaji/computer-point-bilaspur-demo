import { useEffect, useRef, useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  SHOP_INFO,
  SHOP_WHATSAPP_NUMBER,
  type Lang,
} from '../data/shopData';

export interface QuotePayload {
  kind: 'pc' | 'repair' | 'general';
  title: string;
  summary: string;
}

interface QuoteModalProps {
  open: boolean;
  lang: Lang;
  payload: QuotePayload | null;
  onClose: () => void;
}

export function QuoteModal({ open, lang, payload, onClose }: QuoteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownTargetRef = useRef<EventTarget | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) {
      setCopied(false);
    }
  }, [open]);

  const fullMessage = (() => {
    const lines = [
      lang === 'en'
        ? `Hello ${SHOP_INFO.name} (New Sarkanda, Bilaspur),`
        : `नमस्ते ${SHOP_INFO.name} (न्यू सरकंडा, बिलासपुर),`,
      '',
      payload?.summary ??
        (lang === 'en'
          ? 'I would like to inquire about PC/laptop sales, repair, printer service, or UPS batteries.'
          : 'मुझे PC/लैपटॉप, रिपेयर, प्रिंटर सर्विस या UPS बैटरी के बारे में जानकारी चाहिए।'),
    ];
    if (name.trim()) {
      lines.push(lang === 'en' ? `Name: ${name.trim()}` : `नाम: ${name.trim()}`);
    }
    if (phone.trim()) {
      lines.push(lang === 'en' ? `Callback No.: ${phone.trim()}` : `नंबर: ${phone.trim()}`);
    }
    if (notes.trim()) {
      lines.push(lang === 'en' ? `Notes: ${notes.trim()}` : `अतिरिक्त जानकारी: ${notes.trim()}`);
    }
    lines.push(
      '',
      lang === 'en'
        ? 'Please share live stock availability and final quote.'
        : 'कृपया लाइव स्टॉक और फ़ाइनल रेट बताएँ।'
    );
    return lines.join('\n');
  })();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="cp-dialog"
      // Modern native light-dismiss with Safari fallback below
      closedby="any"
      aria-labelledby="cp-quote-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => onClose()}
      onPointerDown={(e) => {
        pointerDownTargetRef.current = e.target;
      }}
      onPointerUp={(e) => {
        // Fallback backdrop dismiss for browsers without closedby support
        if (
          e.target === dialogRef.current &&
          pointerDownTargetRef.current === dialogRef.current
        ) {
          onClose();
        }
        pointerDownTargetRef.current = null;
      }}
    >
      <div className="dialog-head">
        <h3 id="cp-quote-title">
          {payload?.title ?? (lang === 'en' ? 'Quick Quote / Ticket' : 'त्वरित कोटेशन / टिकट')}
        </h3>
        <button
          type="button"
          className="icon-close"
          onClick={onClose}
          aria-label={lang === 'en' ? 'Close modal' : 'बंद करें'}
        >
          <X size={18} />
        </button>
      </div>

      <div className="dialog-body">
        <div className="form-grid">
          <div className="field">
            <label htmlFor="cp-name">{lang === 'en' ? 'Your Name (optional)' : 'आपका नाम (वैकल्पिक)'}</label>
            <input
              id="cp-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === 'en' ? 'e.g. Rahul Verma' : 'जैसे: राहुल वर्मा'}
            />
          </div>
          <div className="field">
            <label htmlFor="cp-phone">
              {lang === 'en' ? 'Phone / WhatsApp Number (optional)' : 'फ़ोन / WhatsApp नंबर (वैकल्पिक)'}
            </label>
            <input
              id="cp-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 9XXXXXXXXX"
            />
          </div>
          <div className="field">
            <label htmlFor="cp-notes">
              {lang === 'en' ? 'Model or Extra Details (optional)' : 'मॉडल या अतिरिक्त विवरण (वैकल्पिक)'}
            </label>
            <textarea
              id="cp-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'e.g. HP Pavilion 15, need 512GB SSD upgrade'
                  : 'जैसे: HP लैपटॉप, 512GB SSD अपग्रेड चाहिए'
              }
            />
          </div>
        </div>

        <div className="field">
          <label>{lang === 'en' ? 'Formatted Inquiry Preview' : 'मैसेज प्रीव्यू'}</label>
          <div className="summary-box">{fullMessage}</div>
        </div>

        {!SHOP_WHATSAPP_NUMBER && (
          <p className="dialog-notice">
            {lang === 'en'
              ? 'Demo note: Replace SHOP_WHATSAPP_NUMBER with Computer Point’s live WhatsApp number before launch. Copy or share directly via WhatsApp below.'
              : 'डेमो नोट: लॉन्च से पहले SHOP_WHATSAPP_NUMBER में दुकान का असली WhatsApp नंबर जोड़ें। अभी आप मैसेज कॉपी या सीधे शेयर कर सकते हैं।'}
          </p>
        )}

        <div className="dialog-actions">
          <button type="button" className="btn btn-outline" onClick={handleCopy}>
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied
              ? lang === 'en'
                ? 'Copied'
                : 'कॉपी हो गया'
              : lang === 'en'
                ? 'Copy Summary'
                : 'सारांश कॉपी करें'}
          </button>
          <a
            href={buildWhatsAppUrl(fullMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={17} />
            {lang === 'en' ? 'Send on WhatsApp' : 'WhatsApp पर भेजें'}
          </a>
        </div>
      </div>
    </dialog>
  );
}
