import { Check, MessageCircle } from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type PageRoute,
} from '../config/siteConfig';
import { ThemeImage } from '../components/ThemeImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/40 py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-4 max-w-3xl">
          <div className="h-[1px] w-16 bg-[#C6A15B]" aria-hidden="true" />
          <p className="font-label text-[12px] font-bold uppercase tracking-[0.12em] text-[#C6A15B]">
            About {SITE_CONFIG.brandName}
          </p>
          <h1 className="font-display text-[38px] leading-[44px] md:text-[54px] md:leading-[60px] font-semibold text-white">
            Royal Heritage Meets Five-Star Precision
          </h1>
          <p className="font-body text-[17px] leading-[27px] text-[#C9C6C5]">
            {SITE_CONFIG.tagline}
          </p>
        </div>
      </section>

      {/* Our Story & Vision */}
      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-[#775A1A]">
                Our Story
              </span>
              <h2 className="font-display text-[34px] font-semibold text-[#0B0B0B]">
                Built in Kanpur for Celebrations Across India &amp; Beyond
              </h2>
              <p className="font-body text-[16px] leading-[26px] text-[#474646]">
                {SITE_CONFIG.about.story}
              </p>
            </div>

            <div className="bg-white border border-[#D9C1C4] rounded-[4px] p-6 flex flex-col gap-2">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#641C32]">
                Our Vision
              </span>
              <p className="font-body text-[15px] leading-[24px] text-[#0B0B0B]">
                {SITE_CONFIG.about.vision}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:h-full rounded-[4px] overflow-hidden bg-[#0B0B0B] border border-[#D9C1C4]">
              <ThemeImage
                src={SITE_CONFIG.hero.secondaryImage}
                alt="Grand wedding stage designed by AURA by Radhe"
                fallbackLabel={SITE_CONFIG.brandName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="py-16 md:py-20 bg-white border-y border-[#D9C1C4]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-8">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-[#775A1A]">
              Our Promise
            </span>
            <h2 className="font-display text-[32px] md:text-[40px] font-semibold text-[#0B0B0B]">
              Calm, Discreet &amp; Complete Event Stewardship
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SITE_CONFIG.about.promise.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 p-5 bg-[#F8F4EC] border border-[#D9C1C4] rounded-[4px]"
              >
                <span className="w-6 h-6 rounded-full bg-[#641C32] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <p className="font-body text-[15px] leading-[24px] text-[#0B0B0B]">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
          <div className="flex flex-col gap-2 border-t-2 border-[#C6A15B] pt-5">
            <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-[#775A1A]">
              Our Team
            </span>
            <h2 className="font-display text-[32px] md:text-[40px] font-semibold text-[#0B0B0B]">
              Leadership &amp; Planning Concierge
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SITE_CONFIG.about.team.map((member) => (
              <div
                key={member.role}
                className="bg-white border border-[#D9C1C4] rounded-[4px] p-6 flex flex-col gap-2"
              >
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.08em] text-[#641C32]">
                  {member.role}
                </span>
                <h3 className="font-display text-[24px] font-semibold text-[#0B0B0B]">
                  {member.name}
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-[#474646]">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>

          {/* Service Areas */}
          <div className="bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/40 rounded-[4px] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#C6A15B]">
                Where We Serve
              </span>
              <h3 className="font-display text-[28px] font-semibold text-white">
                All India &amp; Global Destinations Worldwide
              </h3>
              <p className="font-body text-[14px] text-[#C9C6C5]">
                {SITE_CONFIG.contact.serviceAreas.join(' · ')}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="px-5 py-3 rounded-[4px] bg-[#C6A15B] text-[#271900] font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#FFEFD7] cursor-pointer"
              >
                Book Consultation
              </button>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#1B7A43] text-white font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:opacity-90"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
