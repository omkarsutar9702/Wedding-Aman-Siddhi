import { Copy, MapPin } from 'lucide-react';
import type { LocalizedContent } from '../data/content';
import { CeremonyMotif } from './OrnamentMotifs';
import { RevealOnScroll } from './RevealOnScroll';

interface EventsSectionProps {
  content: LocalizedContent;
  onNotify: (text: string, tone?: 'success' | 'error') => void;
}

export function EventsSection({ content, onNotify }: EventsSectionProps) {
  const handleCopy = async (text: string, successMsg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify(successMsg, 'success');
    } catch {
      onNotify(content.events.copyFailed, 'error');
    }
  };

  return (
    <section
      id="celebration"
      className="relative z-20 scroll-mt-16 border-t border-hairline bg-ivory-soft/75 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <h2 className="font-display-switch text-3xl sm:text-5xl font-medium text-maroon-ink">
            {content.events.sectionTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted">
            {content.events.sectionSubtitle}
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {content.events.ceremonies.map((ceremony, idx) => (
            <RevealOnScroll key={ceremony.id} delayMs={idx * 100}>
              <article className="flex h-full flex-col rounded-xl border border-hairline bg-ivory p-7 sm:p-8 transition-transform duration-200 hover:-translate-y-0.5">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <CeremonyMotif
                    motif={
                      ceremony.id === 'haldi'
                        ? 'haldi'
                        : ceremony.id === 'wedding'
                          ? 'saptapadi'
                          : 'pooja'
                    }
                    className="h-11 w-11 text-maroon-ink"
                  />
                  <span className="text-xs font-medium text-gold tabular-nums">
                    {ceremony.time}
                  </span>
                </div>

                <h3 className="font-display-switch text-2xl sm:text-3xl font-medium text-ink">
                  {ceremony.title}
                </h3>

                <div className="mt-3 space-y-1 text-sm text-ink">
                  <p className="font-medium tabular-nums">{ceremony.dayAndDate}</p>
                  {ceremony.tithi && (
                    <p className="text-xs text-maroon-ink">{ceremony.tithi}</p>
                  )}
                </div>

                <div className="my-5 h-px bg-hairline" aria-hidden="true" />

                <p className="flex items-start gap-2 text-sm leading-relaxed text-ink-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    {ceremony.venueLabel && (
                      <strong className="block font-medium text-ink mb-0.5">
                        {ceremony.venueLabel}
                      </strong>
                    )}
                    {ceremony.venueLine}
                  </span>
                </p>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {ceremony.note}
                </p>

                {ceremony.copyAddress && ceremony.copyLabel && ceremony.copiedToast && (
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => handleCopy(ceremony.copyAddress!, ceremony.copiedToast!)}
                      className="inline-flex min-h-9 items-center gap-2 rounded-md border border-hairline-strong bg-ivory-soft px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:border-maroon-ink hover:text-maroon-ink whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{ceremony.copyLabel}</span>
                    </button>
                  </div>
                )}
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
