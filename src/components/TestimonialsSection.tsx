import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Star } from 'lucide-react';
import {
  TESTIMONIALS,
  TESTIMONIAL_FILTERS,
  type TestimonialCategory,
} from '../data/testimonials';
import { ThemeImage } from './ThemeImage';

export function TestimonialsSection() {
  const [activeFilter, setActiveFilter] = useState<TestimonialCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleStories = useMemo(
    () =>
      activeFilter === 'all'
        ? TESTIMONIALS
        : TESTIMONIALS.filter((t) => t.category === activeFilter),
    [activeFilter]
  );

  const safeIndex = activeIndex < visibleStories.length ? activeIndex : 0;
  const activeStory = visibleStories[safeIndex] || TESTIMONIALS[0];

  const handleFilterChange = (category: TestimonialCategory) => {
    setActiveFilter(category);
    setActiveIndex(0);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + visibleStories.length) % visibleStories.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % visibleStories.length);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-20 md:py-28 bg-[#0B0B0B] text-[#F8F4EC] border-y border-[#C6A15B]/35 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-t border-[#C6A15B]/55 pt-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
              Voices of Our Families
            </span>
            <h2
              id="testimonials-heading"
              className="font-display text-[34px] md:text-[46px] leading-[40px] md:leading-[52px] font-semibold text-white [text-wrap:balance]"
            >
              Celebrations Remembered Across Generations &amp; Continents
            </h2>
          </div>

          <div
            className="flex items-center gap-5 overflow-x-auto no-scrollbar border-b border-[#474646]/70"
            role="tablist"
            aria-label="Filter client stories"
          >
            {TESTIMONIAL_FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`py-3 border-b-2 font-label text-[11px] font-bold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#C6A15B] text-[#FFEFD7]'
                      : 'border-transparent text-[#9E9B96] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Immersive Featured Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-[#141414] border border-[#C6A15B]/30 overflow-hidden">
          <div className="lg:col-span-6 relative bg-[#0B0B0B] min-h-[300px] lg:min-h-[440px]">
            <ThemeImage
              src={activeStory.imageUrl}
              alt={`${activeStory.coupleOrFamily} wedding showcase`}
              fallbackLabel={activeStory.coupleOrFamily}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[#FFEFD7]">
                <MapPin className="w-4 h-4 text-[#C6A15B] shrink-0" aria-hidden="true" />
                <span className="font-body text-[13px] tracking-[0.02em]">
                  {activeStory.venue}
                </span>
              </div>
              <span className="font-body text-[13px] text-[#C6A15B] tabular-nums shrink-0">
                {activeStory.year}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 p-7 md:p-11 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
                  {activeStory.categoryLabel}
                </span>
                <div
                  className="flex items-center gap-1 text-[#C6A15B]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-3.5 h-3.5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <blockquote className="font-display italic text-[22px] md:text-[27px] leading-[33px] md:leading-[38px] text-[#F8F4EC] font-normal">
                “{activeStory.quote}”
              </blockquote>

              <p className="font-body text-[13px] leading-[20px] text-[#C6A15B]/95 border-t border-[#C6A15B]/25 pt-4">
                {activeStory.highlight}
              </p>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-[24px] font-semibold text-white leading-tight">
                  {activeStory.coupleOrFamily}
                </p>
                <p className="font-body text-[13px] text-[#B8B4AE] mt-0.5">
                  {activeStory.origin} · {activeStory.eventType}
                </p>
              </div>

              {visibleStories.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous client story"
                    className="w-10 h-10 flex items-center justify-center border border-[#C6A15B]/45 text-[#F8F4EC] hover:bg-[#C6A15B] hover:text-[#271900] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next client story"
                    className="w-10 h-10 flex items-center justify-center border border-[#C6A15B]/45 text-[#F8F4EC] hover:bg-[#C6A15B] hover:text-[#271900] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Story Selector Strip */}
        {visibleStories.length > 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {visibleStories.map((story, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`text-left p-4 border transition-colors cursor-pointer flex flex-col gap-1 ${
                    isActive
                      ? 'bg-[#1C1B1B] border-[#C6A15B]'
                      : 'bg-transparent border-[#3A3836] hover:border-[#C6A15B]/60'
                  }`}
                >
                  <span
                    className={`font-label text-[10px] font-bold uppercase tracking-[0.12em] ${
                      isActive ? 'text-[#C6A15B]' : 'text-[#8C8984]'
                    }`}
                  >
                    {story.year} · {story.category === 'nri' ? 'NRI Couple' : story.category === 'royal' ? 'Royal Family' : 'Destination'}
                  </span>
                  <span
                    className={`font-display text-[18px] leading-[22px] font-semibold ${
                      isActive ? 'text-white' : 'text-[#D6D2CB]'
                    }`}
                  >
                    {story.coupleOrFamily}
                  </span>
                  <span className="font-body text-[12px] text-[#9E9B96] truncate">
                    {story.origin}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
