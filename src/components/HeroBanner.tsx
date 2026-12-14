export function HeroBanner() {
  return (
    <section className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/40 py-14 md:py-20">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12 flex flex-col gap-6">
        <div className="max-w-3xl flex flex-col gap-4">
          <div className="h-[1px] w-16 bg-[#C6A15B]" aria-hidden="true" />
          <p className="font-label text-[12px] font-bold uppercase text-[#C6A15B] tracking-[0.12em]">
            AURA by Radhe <span aria-hidden="true" className="mx-1.5">·</span> Curated Theme Inspirations
          </p>
          <h1 className="font-display text-[36px] leading-[42px] md:text-[56px] md:leading-[62px] font-semibold tracking-[-0.5px] text-white [text-wrap:balance]">
            Explore Our{' '}
            <em className="italic font-medium text-[#FFEFD7]">
              Signature Themes
            </em>
          </h1>
          <p className="font-body text-[16px] md:text-[18px] leading-[26px] md:leading-[28px] text-[#C9C6C5] max-w-2xl">
            Browse 26 curated decoration styles across five signature
            collections. Every concept is presented as a Theme Inspiration and
            customised to your venue, date, and family vision.
          </p>
          <p className="font-label text-[12px] font-bold uppercase text-[#C6A15B] tracking-[0.1em] pt-2">
            5 Collections <span aria-hidden="true" className="mx-1.5">·</span> 26 Theme Inspirations <span aria-hidden="true" className="mx-1.5">·</span> Customised in Kanpur &amp; Worldwide
          </p>
        </div>
      </div>
    </section>
  );
}
