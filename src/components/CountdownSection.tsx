import { useEffect, useState } from 'react';
import { WEDDING_TARGET_ISO, type LocalizedContent } from '../data/content';
import { RevealOnScroll } from './RevealOnScroll';

interface CountdownSectionProps {
  content: LocalizedContent;
}

interface CountdownParts {
  status: 'counting' | 'today' | 'passed';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeCountdown(targetIso: string): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (diff > 0) {
    const totalSeconds = Math.floor(diff / 1000);
    return {
      status: 'counting',
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    };
  }

  if (nowMs - targetMs < 86400 * 1000) {
    return { status: 'today', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return { status: 'passed', days: 0, hours: 0, minutes: 0, seconds: 0 };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function CountdownSection({ content }: CountdownSectionProps) {
  const [countdown, setCountdown] = useState<CountdownParts>(() => computeCountdown(WEDDING_TARGET_ISO));

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCountdown(computeCountdown(WEDDING_TARGET_ISO));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section
      id="countdown"
      aria-live="off"
      className="relative z-20 scroll-mt-16 border-t border-hairline bg-ivory py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8 text-center">
        <RevealOnScroll>
          <h2 className="font-display-switch text-3xl sm:text-5xl font-medium text-maroon-ink">
            {content.countdown.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-xs sm:text-sm text-ink-muted">
            {content.countdown.subheading}
          </p>

          {countdown.status === 'counting' ? (
            <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-hairline">
              {[
                { value: String(countdown.days), label: content.countdown.days },
                { value: padTwo(countdown.hours), label: content.countdown.hours },
                { value: padTwo(countdown.minutes), label: content.countdown.minutes },
                { value: padTwo(countdown.seconds), label: content.countdown.seconds },
              ].map((unit) => (
                <div key={unit.label} className="px-4 text-center">
                  <div className="font-display-switch text-5xl sm:text-6xl font-medium tabular-nums text-ink">
                    {unit.value}
                  </div>
                  <div className="mt-2 text-xs sm:text-sm text-ink-subtle">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mx-auto mt-10 max-w-xl font-display-switch text-2xl italic text-maroon-ink">
              {countdown.status === 'today'
                ? content.countdown.celebratingToday
                : content.countdown.happilyMarried}
            </p>
          )}
        </RevealOnScroll>
      </div>
    </section>
  );
}
