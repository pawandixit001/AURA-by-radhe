import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl, type ThemeItem } from '../data/themes';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  shortlistedThemes: ThemeItem[];
  onRemoveShortlist: (themeId: string) => void;
}

export function ConsultationModal({
  isOpen,
  onClose,
  shortlistedThemes,
  onRemoveShortlist,
}: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Royal Wedding');
  const [eventDate, setEventDate] = useState('');
  const [city, setCity] = useState('Kanpur');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const themeSummary =
    shortlistedThemes.length > 0
      ? shortlistedThemes.map((t) => t.name).join(', ')
      : 'No specific theme shortlisted yet';

  const whatsappMessage = [
    'Hello AURA by Radhe, I would like to book a free consultation.',
    `Name: ${name.trim() || '-'}`,
    `Phone: ${phone.trim() || '-'}`,
    `Event: ${eventType}`,
    `Date: ${eventDate || 'Flexible'}`,
    `City: ${city.trim() || 'Kanpur'}`,
    `Shortlisted Themes: ${themeSummary}`,
    notes.trim() ? `Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Open WhatsApp synchronously inside the submit gesture
    const link = document.createElement('a');
    link.href = buildWhatsAppUrl(whatsappMessage);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.referrerPolicy = 'no-referrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setEventDate('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0B0B]/85 flex items-center justify-center p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#C6A15B] rounded-[4px] max-w-2xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        <div className="bg-[#0B0B0B] text-[#F8F4EC] px-6 md:px-8 py-4 flex items-center justify-between gap-4 border-b border-[#C6A15B]/40 shrink-0">
          <div className="flex flex-col">
            <span className="font-label text-[11px] font-bold uppercase text-[#C6A15B] tracking-[0.1em]">
              Private Planning Desk
            </span>
            <h2
              id="consultation-modal-title"
              className="font-display text-[24px] md:text-[28px] leading-[32px] font-semibold text-white"
            >
              Book Free Consultation
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close consultation form"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#474646] text-white hover:border-[#C6A15B] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 md:p-8 bg-[#F8F4EC] overflow-y-auto">
          {submitted ? (
            <div className="bg-white border border-[#D9C1C4] rounded-[4px] p-6 md:p-8 flex flex-col items-center text-center gap-4">
              <CheckCircle2
                className="w-10 h-10 text-[#1B7A43]"
                aria-hidden="true"
              />
              <h3 className="font-display text-[26px] font-semibold text-[#0B0B0B]">
                Consultation Request Prepared
              </h3>
              <p className="font-body text-[15px] leading-[24px] text-[#474646] max-w-md">
                Thank you, {name || 'Guest'}. Your details for a{' '}
                <strong className="text-[#0B0B0B]">{eventType}</strong> in{' '}
                <strong className="text-[#0B0B0B]">{city || 'Kanpur'}</strong>{' '}
                are ready to share with our Kanpur planning desk on WhatsApp.
              </p>
              <pre className="w-full text-left font-body text-[13px] leading-[20px] text-[#0B0B0B] bg-[#F8F4EC] border border-[#D9C1C4] rounded-[4px] p-4 whitespace-pre-wrap">
                {whatsappMessage}
              </pre>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/75 font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#163626] hover:border-[#C6A15B] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-5 py-2.5 rounded-[4px] border border-[#D9C1C4] bg-white text-[#0B0B0B] font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:border-[#641C32] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Shortlisted Themes Preview */}
              {shortlistedThemes.length > 0 && (
                <div className="bg-white border border-[#D9C1C4] rounded-[4px] p-4 flex flex-col gap-2.5">
                  <span className="font-label text-[11px] font-bold uppercase tracking-[0.08em] text-[#775A1A]">
                    Your Shortlisted Themes ({shortlistedThemes.length})
                  </span>
                  <div className="flex flex-col divide-y divide-[#E5E2E1]">
                    {shortlistedThemes.map((t) => (
                      <div
                        key={t.id}
                        className="py-2 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={t.imageUrl}
                            alt={t.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-8 object-cover rounded-[2px] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-body text-[14px] font-bold text-[#0B0B0B] truncate">
                              {t.name}
                            </p>
                            <p className="font-body text-[12px] text-[#474646] truncate">
                              {t.categoryLabel}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveShortlist(t.id)}
                          aria-label={`Remove ${t.name}`}
                          className="p-1.5 text-[#787776] hover:text-[#BA1A1A] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav & Meera Sharma"
                    className="px-3.5 py-2.5 bg-white border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                    Phone / WhatsApp
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="px-3.5 py-2.5 bg-white border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                    Event Type
                  </span>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="px-3.5 py-2.5 bg-white border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none"
                  >
                    <option>Royal Wedding</option>
                    <option>Engagement / Reception</option>
                    <option>Birthday Celebration</option>
                    <option>Anniversary</option>
                    <option>Bhajan Kirtan / Mandali</option>
                    <option>Corporate Event</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                    Preferred Date
                  </span>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="px-3.5 py-2.5 bg-white border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                    City / Destination
                  </span>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Kanpur, Udaipur..."
                    className="px-3.5 py-2.5 bg-white border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                  Vision &amp; Guest Count (Optional)
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share estimated guest count, preferred venue, or colour palette notes..."
                  className="px-3.5 py-2.5 bg-white border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none resize-none"
                />
              </label>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#D9C1C4]">
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center justify-center gap-2 text-[#0B0B0B] font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:text-[#1B7A43]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#1B7A43]" />
                  <span>Chat Directly on WhatsApp</span>
                </a>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-[4px] bg-[#641C32] text-white font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#3F0017] transition-colors cursor-pointer"
                >
                  Prepare Consultation Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
