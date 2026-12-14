import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Trash2,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppLink } from '../config/siteConfig';
import type { ThemeItem } from '../data/themes';
import { FaqSection } from '../components/FaqSection';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { VenueLocatorMap } from '../components/VenueLocatorMap';

interface ContactPageProps {
  shortlistedThemes: ThemeItem[];
  onRemoveShortlist: (themeId: string) => void;
}

export function ContactPage({
  shortlistedThemes,
  onRemoveShortlist,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Royal Wedding');
  const [eventDate, setEventDate] = useState('');
  const [city, setCity] = useState('Kanpur');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const themeNames = shortlistedThemes.map((t) => t.name).join(', ');

  const buildWhatsAppEnquiry = (referenceId?: string) => {
    const lines = [
      `Hello ${SITE_CONFIG.brandName}, I would like to book a free consultation.`,
      `Name: ${name.trim() || '-'}`,
      `Phone: ${phone.trim() || '-'}`,
      `Event: ${eventType}`,
      `Date: ${eventDate || 'Flexible'}`,
      `City: ${city.trim() || 'Kanpur'}`,
    ];
    if (notes.trim()) {
      lines.push(`Notes: ${notes.trim()}`);
    }
    if (themeNames) {
      lines.push(`Shortlisted Themes: ${themeNames}`);
    }
    if (referenceId) {
      lines.push(`Reference: ${referenceId}`);
    }
    return lines.join('\n');
  };

  const whatsappEnquiry = buildWhatsAppEnquiry(result?.referenceId);

  const triggerWhatsAppOpen = (message: string) => {
    const url = getWhatsAppLink(message);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.referrerPolicy = 'no-referrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (digits.length < 8 || digits.length > 15) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!city.trim()) {
      setErrorMsg('Please enter your preferred city.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phone: phone.trim(),
          eventType,
          eventDate: eventDate || 'Flexible',
          city: city.trim(),
          notes: notes.trim(),
          shortlistedThemes: shortlistedThemes.map((t) => t.id),
        }),
      });

      const data = (await response.json()) as {
        referenceId?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.referenceId) {
        setErrorMsg(
          data.error ||
            'Could not save your enquiry right now. Please reach us directly on WhatsApp.'
        );
        return;
      }

      setResult({
        referenceId: data.referenceId,
        message:
          data.message ||
          'Your consultation request has been logged with our Kanpur desk.',
      });

      // Automatically open WhatsApp with every submitted inquiry detail
      triggerWhatsAppOpen(buildWhatsAppEnquiry(data.referenceId));
    } catch {
      setErrorMsg(
        'Network error while submitting the form. Please try again or message us on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/40 py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-4 max-w-3xl">
          <div className="h-[1px] w-16 bg-[#C6A15B]" aria-hidden="true" />
          <p className="font-label text-[12px] font-bold uppercase tracking-[0.12em] text-[#C6A15B]">
            Private Planning Desk
          </p>
          <h1 className="font-display text-[38px] leading-[44px] md:text-[54px] md:leading-[60px] font-semibold text-white">
            Book Your Free Consultation
          </h1>
          <p className="font-body text-[16px] md:text-[18px] leading-[26px] text-[#C9C6C5]">
            Share your event date, city, and vision. Our Kanpur concierge will
            prepare a bespoke consultation and theme proposal.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Consultation Form */}
          <div className="lg:col-span-7 bg-white border border-[#D9C1C4] rounded-[4px] p-6 md:p-10">
            {result ? (
              <div className="flex flex-col items-center text-center gap-4 py-6">
                <CheckCircle2
                  className="w-12 h-12 text-[#1B7A43]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[13px] text-[#775A1A] bg-[#FFEFD7] px-3 py-1 rounded-[4px]">
                  Ref: {result.referenceId}
                </span>
                <h2 className="font-display text-[30px] font-semibold text-[#0B0B0B]">
                  Consultation Request Logged
                </h2>
                <p className="font-body text-[15px] leading-[24px] text-[#474646] max-w-md">
                  {result.message} Tap below to open WhatsApp with all your
                  submitted details ready to send.
                </p>
                <pre className="w-full max-w-md text-left font-body text-[13px] leading-[20px] text-[#0B0B0B] bg-[#F8F4EC] border border-[#D9C1C4] rounded-[4px] p-4 whitespace-pre-wrap">
                  {whatsappEnquiry}
                </pre>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={getWhatsAppLink(whatsappEnquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/75 font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#163626] hover:border-[#C6A15B] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
                    <span>Open WhatsApp With All Details</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setResult(null);
                      setName('');
                      setPhone('');
                      setEventDate('');
                      setNotes('');
                    }}
                    className="px-5 py-3 rounded-[4px] border border-[#D9C1C4] font-label text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B0B0B] hover:border-[#641C32] cursor-pointer"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <h2 className="font-display text-[28px] font-semibold text-[#0B0B0B]">
                    Event Enquiry Form
                  </h2>
                  <p className="font-body text-[14px] text-[#474646] mt-1">
                    All fields marked are used solely to prepare your
                    consultation.
                  </p>
                </div>

                {shortlistedThemes.length > 0 && (
                  <div className="bg-[#F8F4EC] border border-[#D9C1C4] rounded-[4px] p-4 flex flex-col gap-2">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.08em] text-[#775A1A]">
                      Included Shortlisted Themes ({shortlistedThemes.length})
                    </span>
                    <div className="flex flex-col divide-y divide-[#D9C1C4]">
                      {shortlistedThemes.map((t) => (
                        <div
                          key={t.id}
                          className="py-2 flex items-center justify-between gap-2"
                        >
                          <span className="font-body text-[14px] text-[#0B0B0B]">
                            {t.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveShortlist(t.id)}
                            aria-label={`Remove ${t.name}`}
                            className="p-1 text-[#787776] hover:text-[#BA1A1A] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-[4px] bg-[#FFECEE] border border-[#BA1A1A]/40 text-[#BA1A1A] text-[14px]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                      Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="px-3.5 py-2.5 bg-[#F8F4EC] border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                      Phone Number *
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="px-3.5 py-2.5 bg-[#F8F4EC] border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                      Event Type *
                    </span>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="px-3.5 py-2.5 bg-[#F8F4EC] border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none"
                    >
                      <option>Royal Wedding</option>
                      <option>Engagement / Reception</option>
                      <option>Birthday Party</option>
                      <option>Anniversary Celebration</option>
                      <option>Bhajan Kirtan / Mandali</option>
                      <option>Corporate Event</option>
                      <option>Baby Shower</option>
                      <option>Luxury Travel / Honeymoon</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                      Event Date
                    </span>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="px-3.5 py-2.5 bg-[#F8F4EC] border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                      City *
                    </span>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Kanpur, Lucknow..."
                      className="px-3.5 py-2.5 bg-[#F8F4EC] border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-bold uppercase tracking-[0.06em] text-[#474646]">
                    Additional Notes (Optional)
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share guest count, preferred venue, or luxury add-ons..."
                    className="px-3.5 py-2.5 bg-[#F8F4EC] border border-[#D9C1C4] rounded-[4px] font-body text-[14px] text-[#0B0B0B] focus:border-[#641C32] outline-none resize-none"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#D9C1C4]">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 rounded-[4px] bg-[#641C32] text-white font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#3F0017] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {submitting ? 'Submitting...' : 'Submit Consultation Request'}
                  </button>

                  <a
                    href={getWhatsAppLink(whatsappEnquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-label text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B0B0B] hover:text-[#1B7A43] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#1B7A43]" />
                    <span>Instant WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Location & Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/40 rounded-[4px] p-7 flex flex-col gap-5">
              <h2 className="font-display text-[28px] font-semibold text-[#C6A15B]">
                Kanpur Head Office
              </h2>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C6A15B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-body text-[15px] text-white">
                    {SITE_CONFIG.contact.addressLine}
                  </p>
                  <p className="font-body text-[14px] text-[#C9C6C5]">
                    {SITE_CONFIG.contact.cityState}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#C6A15B] shrink-0" aria-hidden="true" />
                <p className="font-body text-[15px] text-white">
                  {SITE_CONFIG.contact.phoneDisplay}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#C6A15B] shrink-0" aria-hidden="true" />
                <p className="font-body text-[15px] text-white">
                  {SITE_CONFIG.contact.email}
                </p>
              </div>

              <p className="font-body text-[13px] text-[#C9C6C5] border-t border-[#474646] pt-4">
                {SITE_CONFIG.contact.hours}
              </p>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[4px] bg-[#163626] text-[#F8F4EC] border border-[#C6A15B]/75 font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#1E5C3A] hover:border-[#FFEFD7] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="bg-white border border-[#D9C1C4] rounded-[4px] p-6 flex flex-col gap-3">
              <h3 className="font-display text-[22px] font-semibold text-[#0B0B0B]">
                Connect With Us
              </h3>
              <p className="font-body text-[13px] text-[#474646]">
                Social media link placeholders — update URLs in{' '}
                <code className="font-mono text-[12px] bg-[#F8F4EC] px-1.5 py-0.5 rounded">
                  src/config/siteConfig.ts
                </code>
                .
              </p>
              <div className="flex flex-wrap gap-4 pt-1 font-label text-[12px] font-bold uppercase tracking-[0.08em] text-[#641C32]">
                <a href={SITE_CONFIG.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#3F0017]">Instagram</a>
                <a href={SITE_CONFIG.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-[#3F0017]">Facebook</a>
                <a href={SITE_CONFIG.social.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-[#3F0017]">YouTube</a>
                <a href={SITE_CONFIG.social.pinterest} target="_blank" rel="noopener noreferrer" className="hover:text-[#3F0017]">Pinterest</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VenueLocatorMap />

      <FaqSection background="white" />
    </div>
  );
}
