import type { LocalizedContent } from '../data/content';
import { RevealOnScroll } from './RevealOnScroll';
import { ScratchDateCard } from './ScratchDateCard';

interface SaveDateSectionProps {
  content: LocalizedContent;
}

export function SaveDateSection({ content }: SaveDateSectionProps) {
  return (
    <section
      id="date"
      className="relative z-20 scroll-mt-16 border-t border-hairline bg-ivory-soft/75 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-8 text-center">
        <RevealOnScroll>
          <h2 className="font-display-switch text-3xl sm:text-5xl font-medium text-maroon-ink">
            {content.scratch.eyebrow}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-ink-muted">
            {content.scratch.sectionSubtitle}
          </p>

          <div className="mt-10">
            <ScratchDateCard content={content} showEyebrow={false} />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
