import { ThemeImage } from './ThemeImage';

export function HeroBanner() {
  return (
    <div>
      <section className="relative bg-[#0B0B0B] text-[#F8F4EC] overflow-hidden border-b border-[#C6A15B]/45">
        <div className="absolute inset-0">
          <ThemeImage
            src="/images/themes_hero_mandap.jpg"
            alt="Architectural Indian royal wedding mandap at twilight with white orchids, deep burgundy velvet drapes, crystal chandeliers, and glowing brass lamps"
            fallbackLabel="AURA by Radhe Themes"
            priority
            className="w-full h-full object-cover object-center opacity-95"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/92 via-[#0B0B0B]/60 to-[#0B0B0B]/18"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/75 via-transparent to-[#0B0B0B]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 py-24 md:py-36 flex flex-col justify-center min-h-[460px] md:min-h-[540px]">
          <div className="max-w-2xl flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-14 bg-[#C6A15B]" aria-hidden="true" />
              <p className="font-label text-[11px] font-bold uppercase text-[#C6A15B] tracking-[0.22em]">
                AURA by Radhe <span aria-hidden="true" className="mx-1.5">·</span> Curated Theme Inspirations
              </p>
            </div>
            <h1 className="font-display text-[42px] leading-[48px] md:text-[62px] md:leading-[68px] font-semibold tracking-[-0.5px] text-white [text-wrap:balance]">
              Explore Our{' '}
              <em className="italic font-medium text-[#FFEFD7]">
                Signature Themes
              </em>
            </h1>
            <p className="font-display italic text-[19px] md:text-[22px] leading-[30px] text-[#FFEFD7]/95">
              Timeless aesthetics, tailored to your venue and story.
            </p>
            <p className="font-body text-[15px] md:text-[17px] leading-[28px] text-[#E6E2DC]/90 max-w-xl pt-1">
              Browse 26 curated decoration styles across five signature
              collections. Every concept is bespoke-styled around your date,
              architectural space, floral palette, and family vision.
            </p>
          </div>
        </div>
      </section>

      {/* Quiet Themes Credentials Strip */}
      <section
        aria-label="Theme collection overview"
        className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/30"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#C6A15B]/25">
          {[
            { label: 'Curated Collections', value: '5 Signature Editions' },
            { label: 'Design Library', value: '26 Unique Themes' },
            { label: 'Personalization', value: 'Custom Florals & Lighting' },
            { label: 'Production Reach', value: 'Kanpur & Worldwide' },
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
    </div>
  );
}
