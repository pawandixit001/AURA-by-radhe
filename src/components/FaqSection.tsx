import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategory } from '../data/faqs';
import { getWhatsAppLink } from '../config/siteConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FaqSectionProps {
  background?: 'ivory' | 'white';
}

export function FaqSection({ background = 'ivory' }: FaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleFaqs = useMemo(
    () =>
      activeCategory === 'all'
        ? FAQ_ITEMS
        : FAQ_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleCategoryChange = (category: FaqCategory) => {
    setActiveCategory(category);
    const firstMatch =
      category === 'all'
        ? FAQ_ITEMS[0]
        : FAQ_ITEMS.find((item) => item.category === category);
    setOpenId(firstMatch ? firstMatch.id : null);
  };

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className={`py-16 md:py-24 border-t border-[#E6DCD2] ${
        background === 'white' ? 'bg-white' : 'bg-[#F8F4EC]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Intro Column */}
        <div className="lg:col-span-4 flex flex-col gap-5 lg:sticky lg:top-28">
          <div className="flex items-center gap-3">
            <div className="h-[1px] w-10 bg-[#C6A15B]" aria-hidden="true" />
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#775A1A]">
              Frequently Asked Questions
            </span>
          </div>

          <h2
            id="faq-heading"
            className="font-display text-[32px] md:text-[42px] leading-[38px] md:leading-[48px] font-semibold text-[#0B0B0B] [text-wrap:balance]"
          >
            Planning With Clarity &amp; Confidence
          </h2>

          <p className="font-body text-[15px] leading-[25px] text-[#474646]">
            Answers to common questions from families, corporate hosts, and NRI
            clients planning luxury weddings and destination celebrations across
            India and worldwide.
          </p>

          <div className="pt-2 border-t border-[#D9C1C4] flex flex-col gap-3">
            <p className="font-body text-[14px] text-[#474646]">
              Have a specific venue, date, or custom request in mind?
            </p>
            <a
              href={getWhatsAppLink(
                'Hello AURA by Radhe, I have a question regarding planning my upcoming celebration.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/75 font-label text-[11px] font-bold uppercase tracking-[0.1em] hover:bg-[#163626] hover:border-[#C6A15B] transition-colors w-fit"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
              <span>Ask Our Concierge</span>
            </a>
          </div>
        </div>

        {/* Right Filter Tabs + Accordion */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div
            className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-[#D9C1C4]"
            role="tablist"
            aria-label="FAQ Categories"
          >
            {FAQ_CATEGORIES.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`py-3.5 border-b-2 font-label text-[11px] font-bold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#641C32] text-[#641C32]'
                      : 'border-transparent text-[#6A6763] hover:text-[#0B0B0B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-[#D9C1C4] border-b border-[#D9C1C4]">
            {visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-1">
                  <h3>
                    <button
                      type="button"
                      onClick={() => handleToggle(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`panel-${faq.id}`}
                      id={`trigger-${faq.id}`}
                      className="w-full py-5 flex items-start justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#775A1A]">
                          {faq.categoryLabel}
                        </span>
                        <span
                          className={`font-display text-[21px] md:text-[23px] leading-[28px] font-semibold transition-colors ${
                            isOpen
                              ? 'text-[#641C32]'
                              : 'text-[#0B0B0B] group-hover:text-[#641C32]'
                          }`}
                        >
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 mt-4 text-[#C6A15B] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#641C32]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`trigger-${faq.id}`}
                      className="pb-6 pr-8"
                    >
                      <p className="font-body text-[15px] leading-[25px] text-[#474646]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
