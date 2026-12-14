import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Bookmark, Check, ImagePlus, Loader2, Search, Sparkles, X } from 'lucide-react';
import type { ThemeItem } from '../data/themes';
import {
  searchCatalogByKeywords,
  type SmartMatchItem,
} from '../utils/catalogSearch';

interface SmartThemeMatcherProps {
  themes: ThemeItem[];
  shortlistIds: string[];
  onSelectTheme: (theme: ThemeItem) => void;
  onToggleShortlist: (themeId: string) => void;
}

const SAMPLE_PROMPTS = [
  'Royal palace wedding with candlelights and deep maroon velvet',
  'Minimal ivory and champagne gold beach pheras',
  'Serene devotional Radha-Krishna floral kirtan setup',
  'European honeymoon yacht and romantic candlelight dinner',
];

export function SmartThemeMatcher({
  themes,
  shortlistIds,
  onSelectTheme,
  onToggleShortlist,
}: SmartThemeMatcherProps) {
  const [query, setQuery] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageMimeType, setImageMimeType] = useState<string>('image/jpeg');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [noticeMsg, setNoticeMsg] = useState('');
  const [matches, setMatches] = useState<SmartMatchItem[] | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file.');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setErrorMsg('Please upload an inspiration image smaller than 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        setImageMimeType(file.type || 'image/jpeg');
        setErrorMsg('');
      }
    };
    reader.readAsDataURL(file);
  };

  const runMatch = async (overrideQuery?: string) => {
    const activeQuery = (overrideQuery ?? query).trim();
    if (!activeQuery && !imagePreview) {
      setErrorMsg('Describe your event vision or upload an inspiration photo.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setNoticeMsg('');
    try {
      const response = await fetch('/api/smart-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: activeQuery,
          imageBase64: imagePreview || undefined,
          imageMimeType: imagePreview ? imageMimeType : undefined,
          limit: 6,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        if (activeQuery) {
          setMatches(searchCatalogByKeywords(activeQuery, 6));
          setNoticeMsg('Showing direct catalog matches across our themes and services.');
          return;
        }
        setErrorMsg('Photo matching is temporarily unavailable. Please describe your vision in words.');
        return;
      }

      const data = (await response.json()) as {
        matches?: SmartMatchItem[];
        error?: string;
        notice?: string;
      };

      if (!response.ok || !Array.isArray(data.matches)) {
        if (activeQuery) {
          setMatches(searchCatalogByKeywords(activeQuery, 6));
          setNoticeMsg('Showing direct catalog matches across our themes and services.');
          return;
        }
        setErrorMsg(
          data.error || 'Unable to find matches right now. Please try again.'
        );
        return;
      }
      setMatches(data.matches);
      if (data.notice) setNoticeMsg(data.notice);
    } catch {
      if (activeQuery) {
        setMatches(searchCatalogByKeywords(activeQuery, 6));
        setNoticeMsg('Showing direct catalog matches across our themes and services.');
        return;
      }
      setErrorMsg('Unable to connect right now. Please describe your vision in words and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runMatch();
  };

  const clearAll = () => {
    setQuery('');
    setImagePreview(null);
    setMatches(null);
    setErrorMsg('');
    setNoticeMsg('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/35 py-10 md:py-12">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="inline-flex items-center gap-2 font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Smart Style Match</span>
            </span>
            <h2 className="font-display text-[28px] leading-[34px] md:text-[34px] md:leading-[40px] font-semibold text-white">
              Find Your Signature Theme & Service
            </h2>
            <p className="font-body text-[14px] leading-[22px] text-[#C9C6C5]">
              Describe your celebration mood or attach an inspiration photo to rank the closest matches across all 26 themes and 13 services.
            </p>
          </div>
          {matches && (
            <button
              type="button"
              onClick={clearAll}
              className="self-start md:self-auto inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#C6A15B] hover:text-[#FFEFD7] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Results</span>
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#C6A15B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., Intimate royal candlelit sangeet with crystal chandeliers..."
                className="w-full pl-10 pr-4 py-3.5 rounded-[4px] bg-[#161515] border border-[#C6A15B]/40 text-[#F8F4EC] placeholder:text-[#96918B] font-body text-[14px] focus:border-[#C6A15B] outline-none"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                aria-label="Upload inspiration photo"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-[4px] bg-[#1C1B1B] border border-[#C6A15B]/40 text-[#F8F4EC] font-label text-[11px] font-bold uppercase tracking-[0.08em] hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors cursor-pointer"
              >
                <ImagePlus className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                <span className="hidden sm:inline">Photo</span>
              </button>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.09em] hover:bg-[#FFEFD7] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{loading ? 'Matching...' : 'Match'}</span>
              </button>
            </div>
          </div>

          {imagePreview && (
            <div className="inline-flex items-center gap-3 self-start px-3 py-2 rounded-[4px] bg-[#161515] border border-[#C6A15B]/35">
              <img
                src={imagePreview}
                alt="Inspiration preview"
                className="w-10 h-10 object-cover rounded-[2px]"
              />
              <span className="font-body text-[12px] text-[#E6E2DC]">
                Inspiration photo attached
              </span>
              <button
                type="button"
                onClick={() => {
                  setImagePreview(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                aria-label="Remove uploaded image"
                className="text-[#96918B] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="font-label text-[10px] font-bold uppercase tracking-[0.1em] text-[#96918B] mr-1">
              Try:
            </span>
            {SAMPLE_PROMPTS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setQuery(sample);
                  void runMatch(sample);
                }}
                className="px-3 py-1.5 rounded-[4px] border border-[#3A3838] bg-[#141313] font-body text-[12px] text-[#D9C1C4] hover:border-[#C6A15B] hover:text-[#FFEFD7] transition-colors cursor-pointer"
              >
                {sample}
              </button>
            ))}
          </div>

          {errorMsg && (
            <p role="alert" className="font-body text-[13px] text-[#F5B7B1] pt-1">
              {errorMsg}
            </p>
          )}
          {noticeMsg && !errorMsg && (
            <p className="font-body text-[12px] text-[#C9C6C5] pt-1">
              {noticeMsg}
            </p>
          )}
        </form>

        {matches && matches.length === 0 && (
          <div className="pt-4 border-t border-[#C6A15B]/25">
            <p className="font-body text-[14px] text-[#C9C6C5]">
              No direct matches found for that description. Try keywords like{' '}
              <span className="text-[#FFEFD7]">royal palace</span>,{' '}
              <span className="text-[#FFEFD7]">ivory beach</span>,{' '}
              <span className="text-[#FFEFD7]">floral kirtan</span>, or{' '}
              <span className="text-[#FFEFD7]">honeymoon yacht</span>.
            </p>
          </div>
        )}

        {matches && matches.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-4 border-t border-[#C6A15B]/25">
            {matches.map((item) => {
              const matchedTheme =
                item.type === 'theme'
                  ? themes.find((t) => t.id === item.id)
                  : undefined;
              const isShortlisted = matchedTheme
                ? shortlistIds.includes(matchedTheme.id)
                : false;

              return (
                <article
                  key={`${item.type}-${item.id}`}
                  className="bg-[#141313] border border-[#C6A15B]/30 rounded-[4px] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#1D1B1B]">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-2 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[10px] font-bold uppercase tracking-[0.1em] text-[#C6A15B]">
                        {item.type === 'theme' ? 'Signature Theme' : 'Curated Service'}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#FFEFD7] bg-[#2D2414] border border-[#C6A15B]/40 px-2 py-0.5 rounded-[3px]">
                        {item.matchPercent}% match
                      </span>
                    </div>
                    <h3 className="font-display text-[21px] leading-[26px] font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="font-body text-[13px] leading-[20px] text-[#C9C6C5] line-clamp-2 flex-1">
                      {item.description}
                    </p>
                    {matchedTheme && (
                      <div className="flex items-center gap-2 pt-3 border-t border-[#2E2C2C]">
                        <button
                          type="button"
                          onClick={() => onSelectTheme(matchedTheme)}
                          className="flex-1 px-3 py-2 rounded-[4px] bg-[#C6A15B] text-[#271900] font-label text-[10px] font-bold uppercase tracking-[0.09em] hover:bg-[#FFEFD7] transition-colors cursor-pointer"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleShortlist(matchedTheme.id)}
                          aria-label={
                            isShortlisted ? 'Remove from shortlist' : 'Add to shortlist'
                          }
                          className={`px-3 py-2 rounded-[4px] border font-label text-[10px] font-bold uppercase tracking-[0.08em] inline-flex items-center gap-1 cursor-pointer transition-colors ${
                            isShortlisted
                              ? 'border-[#C6A15B] bg-[#2D2414] text-[#FFEFD7]'
                              : 'border-[#3A3838] text-[#D9C1C4] hover:border-[#C6A15B]'
                          }`}
                        >
                          {isShortlisted ? (
                            <Check className="w-3.5 h-3.5 text-[#C6A15B]" aria-hidden="true" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>{isShortlisted ? 'Saved' : 'Save'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
