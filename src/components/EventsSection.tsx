import { MapPin } from 'lucide-react';
import type { LocalizedContent } from '../data/content';
import { CeremonyMotif } from './OrnamentMotifs';
import { RevealOnScroll } from './RevealOnScroll';

interface EventsSectionProps {
  content: LocalizedContent;
}

export function EventsSection({ content }: EventsSectionProps) {
  return (
    <section
      id="celebration"
      className="relative z-20 scroll-mt-16 border-t border-hairline bg-ivory-soft/75 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <h2 className="font-display-switch text-3xl sm:text-5xl font-medium text-maroon-ink">
            {content.events.sectionTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted">
            {content.events.sectionSubtitle}
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-10">
          {content.events.ceremonies.map((ceremony, idx) => (
            <RevealOnScroll key={ceremony.id} delayMs={idx * 120}>
              <article className="flex h-full flex-col rounded-xl border border-hairline bg-ivory p-8 sm:p-10 transition-transform duration-200 hover:-translate-y-0.5">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <CeremonyMotif
                    motif={ceremony.id === 'haldi' ? 'haldi' : 'saptapadi'}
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

                <p className="flex items-start gap-2 text-sm text-ink-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{ceremony.venueLine}</span>
                </p>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {ceremony.note}
                </p>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
