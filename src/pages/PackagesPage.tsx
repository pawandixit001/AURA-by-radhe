import { Check } from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type PageRoute,
} from '../config/siteConfig';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface PackagesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function PackagesPage({ onNavigate }: PackagesPageProps) {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/40 py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-4 max-w-3xl">
          <div className="h-[1px] w-16 bg-[#C6A15B]" aria-hidden="true" />
          <p className="font-label text-[12px] font-bold uppercase tracking-[0.12em] text-[#C6A15B]">
            Transparent Investment Tiers
          </p>
          <h1 className="font-display text-[38px] leading-[44px] md:text-[54px] md:leading-[60px] font-semibold text-white">
            Signature Celebration Packages
          </h1>
          <p className="font-body text-[16px] md:text-[18px] leading-[26px] text-[#C9C6C5]">
            Choose a starting tier tailored to your celebration scale. Every
            package can be customised with floral density, stage size, venues,
            and luxury experiences.
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {SITE_CONFIG.packages.map((pkg) => (
              <article
                key={pkg.id}
                className={`rounded-[4px] p-7 flex flex-col justify-between gap-6 border ${
                  pkg.featured
                    ? 'bg-[#0B0B0B] text-[#F8F4EC] border-[#C6A15B]'
                    : 'bg-white text-[#0B0B0B] border-[#D9C1C4]'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <span
                      className={`font-label text-[11px] font-bold uppercase tracking-[0.1em] ${
                        pkg.featured ? 'text-[#C6A15B]' : 'text-[#775A1A]'
                      }`}
                    >
                      {pkg.featured ? 'Most Requested · Starting Price' : 'Starting Price'}
                    </span>
                    <h2 className="font-display text-[32px] leading-[36px] font-semibold">
                      {pkg.name}
                    </h2>
                    <p className="font-display text-[34px] font-semibold tabular-nums text-[#C6A15B] pt-1">
                      {pkg.startingPrice}
                      <span
                        className={`font-body text-[12px] font-normal ml-1.5 ${
                          pkg.featured ? 'text-[#C9C6C5]' : 'text-[#6A6763]'
                        }`}
                      >
                        onwards
                      </span>
                    </p>
                    <p
                      className={`font-body text-[13px] leading-[20px] ${
                        pkg.featured ? 'text-[#C9C6C5]' : 'text-[#474646]'
                      }`}
                    >
                      {pkg.idealFor}
                    </p>
                  </div>

                  <div
                    className={`border-t pt-4 flex flex-col gap-2.5 ${
                      pkg.featured ? 'border-[#474646]' : 'border-[#E5E2E1]'
                    }`}
                  >
                    {pkg.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-2.5 text-[14px] leading-[20px]"
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.featured ? 'text-[#C6A15B]' : 'text-[#641C32]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            pkg.featured ? 'text-[#E5E2E1]' : 'text-[#0B0B0B]'
                          }
                        >
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={getWhatsAppLink(pkg.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[4px] font-label text-[12px] font-bold uppercase tracking-[0.08em] transition-colors ${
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

          <p className="font-body text-[13px] leading-[22px] text-[#5B5956] text-center border-t border-[#D9C1C4] pt-5 -mt-6">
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

          <div className="bg-white border border-[#D9C1C4] rounded-[4px] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="font-display text-[26px] font-semibold text-[#0B0B0B]">
                Need a Custom Proposal Above ₹50 Lakh+?
              </h3>
              <p className="font-body text-[14px] leading-[22px] text-[#474646] mt-1">
                Final investment depends on venue scale, guest count, exotic
                flowers, artist bookings, and travel concierge add-ons. Share
                your date for a tailored proposal.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-6 py-3 rounded-[4px] bg-[#641C32] text-white font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#3F0017] cursor-pointer shrink-0"
            >
              Request Custom Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
