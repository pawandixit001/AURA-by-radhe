import { ArrowRight } from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type PageRoute,
} from '../config/siteConfig';
import { ThemeImage } from '../components/ThemeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface PackagesPageProps {
  onNavigate: (route: PageRoute) => void;
}

const COMPARISON_ROWS = [
  { label: 'Ideal Scale', values: ['Intimate (30–80)', 'Mid-Size (80–200)', 'Grand (200–500)', 'Multi-Day (250–1000+)'] },
  { label: 'Concept & Moodboard', values: ['Curated Theme', 'Custom Palette', 'Bespoke Architecture', 'Full Art Direction'] },
  { label: 'Floral Styling', values: ['Seasonal Accents', 'Lush Backdrop', 'Statement Florals', 'Exotic & Imported'] },
  { label: 'Lighting Choreography', values: ['Warm Ambient', 'Accent Uplights', 'Designer Rigging', 'Cinematic Show'] },
  { label: 'Dedicated Manager', values: ['Day-of Lead', 'Planning Lead', 'Senior Director', 'Full Concierge Desk'] },
  { label: 'Hospitality & Travel', values: ['On Request', 'On Request', 'Hotel Advisory', 'Complete Logistics'] },
];

export function PackagesPage({ onNavigate }: PackagesPageProps) {
  return (
    <div className="bg-[#F8F4EC]">
      {/* 1. Full-Bleed Candlelit Banquet Hero */}
      <section className="relative bg-[#0B0B0B] text-[#F8F4EC] overflow-hidden border-b border-[#C6A15B]/45">
        <div className="absolute inset-0">
          <ThemeImage
            src="/images/packages_hero_banquet.jpg"
            alt="Candlelit royal wedding dinner setting with brass candelabras, white roses, and deep burgundy velvet napkins inside a sandstone palace courtyard"
            fallbackLabel="AURA by Radhe Packages"
            priority
            className="w-full h-full object-cover object-right opacity-95"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/85 to-[#0B0B0B]/18"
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
                Transparent Investment Tiers
              </p>
            </div>
            <h1 className="font-display text-[42px] leading-[48px] md:text-[62px] md:leading-[68px] font-semibold text-white tracking-[-0.5px] [text-wrap:balance]">
              Signature Celebration Packages
            </h1>
            <p className="font-display italic text-[19px] md:text-[22px] leading-[30px] text-[#FFEFD7]/95">
              Starting tiers crafted to be tailored precisely to your vision.
            </p>
            <p className="font-body text-[15px] md:text-[17px] leading-[28px] text-[#E6E2DC]/90 max-w-xl pt-1">
              Select a starting framework below. Every tier is customized around
              floral density, architectural staging, guest count, destination
              logistics, and bespoke luxury experiences.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Quiet Investment Standards Band */}
      <section
        aria-label="Investment highlights"
        className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/30"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#C6A15B]/25">
          {[
            { label: 'Starting Tiers', value: 'From ₹49,999' },
            { label: 'Bespoke Proposals', value: 'Above ₹50 Lakh+' },
            { label: 'Pricing Approach', value: 'Starting Prices Only' },
            { label: 'First Consultation', value: 'Complimentary' },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1 ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                {item.label}
              </span>
              <span className="font-display text-[21px] md:text-[24px] font-semibold text-white tabular-nums">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Architectural Package Cards */}
      <section className="py-20 md:py-28 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {SITE_CONFIG.packages.map((pkg, idx) => (
              <article
                key={pkg.id}
                className={`p-8 flex flex-col justify-between gap-8 border border-t-2 transition-shadow ${
                  pkg.featured
                    ? 'bg-[#0B0B0B] text-[#F8F4EC] border-[#C6A15B] border-t-[#C6A15B] shadow-[0_22px_52px_rgba(11,11,11,0.2)]'
                    : 'bg-white text-[#0B0B0B] border-[#E6DCD2] border-t-[#C6A15B] shadow-[0_10px_28px_rgba(11,11,11,0.04)]'
                }`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-label text-[10px] font-bold uppercase tracking-[0.14em] ${
                          pkg.featured ? 'text-[#C6A15B]' : 'text-[#775A1A]'
                        }`}
                      >
                        {pkg.featured ? 'Most Requested' : 'Starting Tier'}
                      </span>
                      <span className="font-display text-[16px] font-semibold text-[#C6A15B] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h2 className="font-display text-[32px] leading-[36px] font-semibold pt-1">
                      {pkg.name}
                    </h2>
                    <div className="pt-1">
                      <p className="font-display text-[34px] leading-none font-semibold tabular-nums text-[#C6A15B]">
                        {pkg.startingPrice}
                      </p>
                      <span
                        className={`font-label text-[10px] font-bold uppercase tracking-[0.12em] block mt-1.5 ${
                          pkg.featured ? 'text-[#C9C6C5]' : 'text-[#6A6763]'
                        }`}
                      >
                        Starting Price · Onwards
                      </span>
                    </div>
                    <p
                      className={`font-body text-[13px] leading-[21px] pt-1 ${
                        pkg.featured ? 'text-[#C9C6C5]' : 'text-[#474646]'
                      }`}
                    >
                      {pkg.idealFor}
                    </p>
                  </div>

                  <ul
                    className={`border-t divide-y ${
                      pkg.featured
                        ? 'border-[#33312F] divide-[#272523]'
                        : 'border-[#EFE8DF] divide-[#EFE8DF]'
                    }`}
                  >
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="py-2.5 flex items-start gap-2.5 text-[13.5px] leading-[20px]"
                      >
                        <span
                          className="w-1.5 h-1.5 rotate-45 bg-[#C6A15B] shrink-0 mt-2"
                          aria-hidden="true"
                        />
                        <span
                          className={
                            pkg.featured ? 'text-[#E5E2E1]' : 'text-[#0B0B0B]'
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppLink(pkg.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-4 py-3.5 font-label text-[11px] font-bold uppercase tracking-[0.1em] transition-colors ${
                    pkg.featured
                      ? 'bg-[#C6A15B] text-[#271900] hover:bg-[#FFEFD7]'
                      : 'bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/70 hover:bg-[#163626] hover:border-[#C6A15B]'
                  }`}
                >
                  <WhatsAppIcon
                    className={`w-4 h-4 ${
                      pkg.featured ? 'text-[#271900]' : 'text-[#C6A15B]'
                    }`}
                  />
                  <span>WhatsApp Free Quote</span>
                </a>
              </article>
            ))}
          </div>

          {/* Starting-Price Disclaimer */}
          <p className="font-body text-[13px] leading-[22px] text-[#5B5956] text-center border-t border-[#E6DCD2] pt-6 max-w-3xl mx-auto">
            * These are just starting prices. Please{' '}
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="font-semibold text-[#641C32] underline underline-offset-2 hover:text-[#3F0017] cursor-pointer"
            >
              contact us
            </button>{' '}
            or message us on{' '}
            <a
              href={getWhatsAppLink(
                'Hello AURA by Radhe, I would like to finalize the pricing for a wedding package.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#641C32] underline underline-offset-2 hover:text-[#3F0017]"
            >
              WhatsApp (+91 95698 62667)
            </a>{' '}
            to finalize your exact quote based on venue scale, guest count,
            floral volume, city or destination, and custom luxury add-ons.
          </p>
        </div>
      </section>

      {/* 4. Refined At-a-Glance Tier Comparison */}
      <section className="py-20 md:py-24 bg-white border-y border-[#E6DCD2]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                Tier Comparison
              </span>
              <h2 className="font-display text-[32px] md:text-[42px] leading-[38px] md:leading-[48px] font-semibold text-[#0B0B0B]">
                At-a-Glance Overview
              </h2>
            </div>
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#641C32]">
              Every Tier Fully Customizable
            </span>
          </div>

          <div className="overflow-x-auto border border-[#E6DCD2]">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0B0B0B] text-[#F8F4EC]">
                  <th className="py-4 px-6 font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                    Scope
                  </th>
                  {SITE_CONFIG.packages.map((pkg) => (
                    <th
                      key={pkg.id}
                      className={`py-4 px-5 font-display text-[20px] font-semibold ${
                        pkg.featured ? 'text-[#C6A15B]' : 'text-white'
                      }`}
                    >
                      {pkg.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE8DF]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-[#FAF8F4]/70 transition-colors">
                    <td className="py-4 px-6 font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#775A1A]">
                      {row.label}
                    </td>
                    {row.values.map((val, idx) => (
                      <td
                        key={`${row.label}-${idx}`}
                        className="py-4 px-5 font-body text-[14px] text-[#0B0B0B]"
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Bespoke ₹50 Lakh+ Custom Proposal Band */}
      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/45 p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-10 bg-[#C6A15B]" aria-hidden="true" />
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                  Bespoke Commission
                </span>
              </div>
              <h3 className="font-display text-[30px] md:text-[38px] leading-[36px] md:leading-[44px] font-semibold text-white">
                Need a Custom Proposal Above ₹50 Lakh+?
              </h3>
              <p className="font-body text-[14px] md:text-[15px] leading-[24px] text-[#C9C6C5]">
                Final investment depends on venue scale, guest count, exotic
                florals, artist bookings, aviation, and hospitality add-ons.
                Share your dates for a tailored private proposal.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors cursor-pointer"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={getWhatsAppLink(
                  'Hello AURA by Radhe, I would like to request a custom proposal above ₹50 Lakh+.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#C6A15B]/60 text-[#F8F4EC] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:border-[#C6A15B] hover:bg-[#163626] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
