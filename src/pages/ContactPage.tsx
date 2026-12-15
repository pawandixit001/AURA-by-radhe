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
import { ThemeImage } from '../components/ThemeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { VenueLocatorMap } from '../components/VenueLocatorMap';

interface ContactPageProps {
  shortlistedThemes: ThemeItem[];
  onRemoveShortlist: (themeId: string) => void;
}

const CONSULTATION_STEPS = [
  {
    num: '01',
    title: 'Share Your Brief',
    detail: 'Tell us your preferred date, city, guest count, and vision.',
  },
  {
    num: '02',
    title: 'Direct Concierge Call',
    detail: 'Our Kanpur desk connects via WhatsApp or video call within 24 hours.',
  },
  {
    num: '03',
    title: 'Bespoke Proposal',
    detail: 'Receive a tailored concept moodboard and clear itemized estimate.',
  },
];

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
    <div className="bg-[#F8F4EC]">
      {/* 1. Full-Bleed Consultation Salon Hero */}
      <section className="relative bg-[#0B0B0B] text-[#F8F4EC] overflow-hidden border-b border-[#C6A15B]/45">
        <div className="absolute inset-0">
          <ThemeImage
            src="/images/contact_hero_salon.jpg"
            alt="Intimate heritage Indian consultation salon with dark walnut table, cream silk swatches, white garden roses, brass candles, and arched twilight shutters"
            fallbackLabel="AURA by Radhe Private Planning Desk"
            priority
            className="w-full h-full object-cover object-right opacity-95"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/82 to-[#0B0B0B]/15"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-[#0B0B0B]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 py-24 md:py-36 flex flex-col justify-center min-h-[460px] md:min-h-[540px]">
          <div className="max-w-2xl flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-14 bg-[#C6A15B]" aria-hidden="true" />
              <p className="font-label text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6A15B]">
                Private Planning Desk
              </p>
            </div>
            <h1 className="font-display text-[42px] leading-[48px] md:text-[62px] md:leading-[68px] font-semibold text-white tracking-[-0.5px] [text-wrap:balance]">
              Book Your Free Consultation
            </h1>
            <p className="font-display italic text-[19px] md:text-[22px] leading-[30px] text-[#FFEFD7]/95">
              Every remarkable celebration begins with a quiet conversation.
            </p>
            <p className="font-body text-[15px] md:text-[17px] leading-[28px] text-[#E6E2DC]/90 max-w-xl pt-1">
              Share your preferred date, city, and vision. Our Kanpur concierge
              will prepare a tailored proposal and connect with you directly on
              WhatsApp or video call.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Quiet Direct Desk Strip */}
      <section
        aria-label="Direct contact details"
        className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/30"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#C6A15B]/25">
          {[
            { label: 'Flagship Studio', value: 'Civil Lines, Kanpur' },
            { label: 'Direct Line', value: SITE_CONFIG.contact.phoneDisplay },
            { label: 'Response Time', value: 'Within 24 Hours' },
            { label: 'Global NRI Desk', value: 'India & Worldwide' },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1 ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                {item.label}
              </span>
              <span className="font-display text-[20px] md:text-[23px] font-semibold text-white tabular-nums">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Enquiry Form & Head Office */}
      <section className="py-20 md:py-28 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Architectural Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E6DCD2] border-t-2 border-t-[#C6A15B] shadow-[0_14px_38px_rgba(11,11,11,0.05)] p-7 md:p-12">
            {result ? (
              <div className="flex flex-col items-center text-center gap-5 py-6">
                <CheckCircle2
                  className="w-12 h-12 text-[#1B7A43]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[12px] tracking-[0.06em] text-[#775A1A] bg-[#FFEFD7] px-3.5 py-1 border border-[#C6A15B]/40">
                  Ref: {result.referenceId}
                </span>
                <h2 className="font-display text-[32px] font-semibold text-[#0B0B0B]">
                  Consultation Request Logged
                </h2>
                <p className="font-body text-[15px] leading-[24px] text-[#474646] max-w-md">
                  {result.message} Tap below to open WhatsApp with all your
                  submitted details ready to send.
                </p>
                <pre className="w-full max-w-md text-left font-body text-[13px] leading-[21px] text-[#0B0B0B] bg-[#FAF8F4] border border-[#E6DCD2] p-5 whitespace-pre-wrap">
                  {whatsappEnquiry}
                </pre>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={getWhatsAppLink(whatsappEnquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/75 font-label text-[11px] font-bold uppercase tracking-[0.1em] hover:bg-[#163626] hover:border-[#C6A15B] transition-colors"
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
                    className="px-5 py-3.5 border border-[#D9C1C4] font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B0B0B] hover:border-[#641C32] cursor-pointer"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="border-b border-[#EFE8DF] pb-4">
                  <span className="font-label text-[10px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                    Bespoke Enquiry
                  </span>
                  <h2 className="font-display text-[32px] leading-[38px] font-semibold text-[#0B0B0B] mt-1">
                    Event Consultation Form
                  </h2>
                  <p className="font-body text-[14px] text-[#5B5956] mt-1">
                    Submitting opens WhatsApp with your details so our planning
                    desk can respond immediately.
                  </p>
                </div>

                {shortlistedThemes.length > 0 && (
                  <div className="bg-[#FAF8F4] border border-[#E6DCD2] p-4 flex flex-col gap-2">
                    <span className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#775A1A]">
                      Included Shortlisted Themes ({shortlistedThemes.length})
                    </span>
                    <div className="flex flex-col divide-y divide-[#EFE8DF]">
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
                    className="flex items-start gap-2.5 p-3.5 bg-[#FFECEE] border border-[#BA1A1A]/40 text-[#BA1A1A] text-[14px]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#474646]">
                      Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="px-4 py-3 bg-[#FAF8F4] border border-[#E6DCD2] font-body text-[14px] text-[#0B0B0B] focus:border-[#C6A15B] focus:bg-white outline-none transition-colors"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#474646]">
                      Phone Number *
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="px-4 py-3 bg-[#FAF8F4] border border-[#E6DCD2] font-body text-[14px] text-[#0B0B0B] focus:border-[#C6A15B] focus:bg-white outline-none transition-colors"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#474646]">
                      Event Type *
                    </span>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="px-4 py-3 bg-[#FAF8F4] border border-[#E6DCD2] font-body text-[14px] text-[#0B0B0B] focus:border-[#C6A15B] focus:bg-white outline-none transition-colors"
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
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#474646]">
                      Event Date
                    </span>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="px-4 py-3 bg-[#FAF8F4] border border-[#E6DCD2] font-body text-[14px] text-[#0B0B0B] focus:border-[#C6A15B] focus:bg-white outline-none transition-colors"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#474646]">
                      City *
                    </span>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Kanpur, Lucknow..."
                      className="px-4 py-3 bg-[#FAF8F4] border border-[#E6DCD2] font-body text-[14px] text-[#0B0B0B] focus:border-[#C6A15B] focus:bg-white outline-none transition-colors"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#474646]">
                    Additional Notes (Optional)
                  </span>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share guest count, preferred venue, or luxury add-ons..."
                    className="px-4 py-3 bg-[#FAF8F4] border border-[#E6DCD2] font-body text-[14px] text-[#0B0B0B] focus:border-[#C6A15B] focus:bg-white outline-none resize-none transition-colors"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#EFE8DF]">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-7 py-3.5 bg-[#641C32] text-white font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#3F0017] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {submitting ? 'Submitting...' : 'Submit Consultation Request'}
                  </button>

                  <a
                    href={getWhatsAppLink(whatsappEnquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B0B0B] hover:text-[#1B7A43] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#1B7A43]" />
                    <span>Instant WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Location & Concierge Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/45 border-t-2 border-t-[#C6A15B] p-8 md:p-9 flex flex-col gap-6 shadow-[0_14px_38px_rgba(11,11,11,0.12)]">
              <div className="flex flex-col gap-1 border-b border-[#C6A15B]/25 pb-4">
                <span className="font-label text-[10px] font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
                  Flagship Studio
                </span>
                <h2 className="font-display text-[30px] leading-[36px] font-semibold text-white">
                  Kanpur Head Office
                </h2>
              </div>

              <div className="flex items-start gap-3.5">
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

              <div className="flex items-center gap-3.5">
                <Phone className="w-5 h-5 text-[#C6A15B] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneDisplay.replace(/\s+/g, '')}`}
                  className="font-body text-[15px] text-white hover:text-[#C6A15B] transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3.5">
                <Mail className="w-5 h-5 text-[#C6A15B] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-body text-[15px] text-white hover:text-[#C6A15B] transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>

              <p className="font-body text-[13px] leading-[20px] text-[#C9C6C5] border-t border-[#C6A15B]/25 pt-4">
                {SITE_CONFIG.contact.hours}
              </p>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#271900]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="bg-white border border-[#E6DCD2] border-t-2 border-t-[#C6A15B] p-7 flex flex-col gap-5">
              <div className="flex flex-col gap-1 border-b border-[#EFE8DF] pb-3">
                <span className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#775A1A]">
                  What Happens Next
                </span>
                <h3 className="font-display text-[24px] leading-[30px] font-semibold text-[#0B0B0B]">
                  Our Consultation Flow
                </h3>
              </div>
              <ol className="flex flex-col divide-y divide-[#EFE8DF]">
                {CONSULTATION_STEPS.map((step) => (
                  <li key={step.num} className="py-3 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span className="font-display text-[20px] font-semibold text-[#C6A15B] tabular-nums shrink-0 leading-[24px]">
                      {step.num}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-body text-[14px] font-semibold text-[#0B0B0B]">
                        {step.title}
                      </span>
                      <span className="font-body text-[13px] leading-[19px] text-[#5B5956]">
                        {step.detail}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-white border border-[#E6DCD2] border-t-2 border-t-[#C6A15B] p-7 flex flex-col gap-3">
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#775A1A]">
                Social Channels
              </span>
              <h3 className="font-display text-[24px] font-semibold text-[#0B0B0B]">
                Connect With {SITE_CONFIG.brandName}
              </h3>
              <div className="flex flex-wrap gap-5 pt-2 border-t border-[#EFE8DF] font-label text-[11px] font-bold uppercase tracking-[0.12em] text-[#641C32]">
                <a href={SITE_CONFIG.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#3F0017] transition-colors">Instagram</a>
                <a href={SITE_CONFIG.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-[#3F0017] transition-colors">Facebook</a>
                <a href={SITE_CONFIG.social.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-[#3F0017] transition-colors">YouTube</a>
                <a href={SITE_CONFIG.social.pinterest} target="_blank" rel="noopener noreferrer" className="hover:text-[#3F0017] transition-colors">Pinterest</a>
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
