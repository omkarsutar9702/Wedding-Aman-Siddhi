import { CalendarPlus, Copy, MapPin } from 'lucide-react';
import {
  VENUE_ADDRESS_COPY_EN,
  VENUE_ADDRESS_COPY_MR,
  type LocalizedContent,
} from '../data/content';
import type { Language } from '../types';
import { downloadWeddingCalendarIcs } from '../utils/storage';
import { HairlineFlourish } from './OrnamentMotifs';
import { RevealOnScroll } from './RevealOnScroll';

interface VenueSectionProps {
  lang: Language;
  content: LocalizedContent;
  onNotify: (text: string, tone?: 'success' | 'error') => void;
}

export function VenueSection({ lang, content, onNotify }: VenueSectionProps) {
  const venueCopyText = lang === 'mr' ? VENUE_ADDRESS_COPY_MR : VENUE_ADDRESS_COPY_EN;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(venueCopyText);
      onNotify(content.events.venueCopied, 'success');
    } catch {
      onNotify(content.events.copyFailed, 'error');
    }
  };

  const handleDownloadIcs = () => {
    downloadWeddingCalendarIcs();
    onNotify(content.events.calendarDownloaded, 'success');
  };

  return (
    <section
      id="venue"
      className="relative z-20 scroll-mt-16 border-t border-hairline bg-ivory py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-8 text-center">
        <RevealOnScroll>
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-hairline-strong bg-ivory-soft text-maroon-ink">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>

          <h2 className="font-display-switch text-3xl sm:text-5xl font-medium text-maroon-ink">
            {content.events.venueTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted">
            {content.events.venueSubtitle}
          </p>

          <HairlineFlourish className="my-8 w-full max-w-xs mx-auto text-gold" />

          <h3 className="font-display-switch text-3xl sm:text-4xl font-medium text-ink">
            {content.events.venueName}
          </h3>
          <p className="mt-3 text-base sm:text-lg text-ink-muted">
            {content.events.venueAddress}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-maroon px-6 py-2.5 text-sm font-medium text-on-maroon transition-colors hover:bg-maroon-deep whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{content.events.addToCalendar}</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-hairline-strong bg-ivory-soft px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:border-maroon-ink hover:text-maroon-ink whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{content.events.copyVenue}</span>
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
