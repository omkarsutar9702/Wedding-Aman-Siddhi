import { useState } from 'react';
import type { LocalizedContent } from '../data/content';
import type { Language } from '../types';
import { HairlineFlourish, LotusCrest } from './OrnamentMotifs';

interface InvitationEnvelopeProps {
  lang: Language;
  content: LocalizedContent;
  onChangeLang: (lang: Language) => void;
  onComplete: (withMusic: boolean) => void;
}

export function InvitationEnvelope({
  lang,
  content,
  onChangeLang,
  onComplete,
}: InvitationEnvelopeProps) {
  const [phase, setPhase] = useState<'sealed' | 'opening' | 'fading'>('sealed');

  const triggerOpen = (withMusic: boolean) => {
    if (phase !== 'sealed') return;
    setPhase('opening');
    window.setTimeout(() => setPhase('fading'), 950);
    window.setTimeout(() => onComplete(withMusic), 1450);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={content.envelope.eyebrow}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-stationery px-4 py-8 transition-opacity duration-500 ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Top quiet language switch on the envelope welcome screen */}
      <div
        role="group"
        aria-label="Language switcher"
        className="mb-8 inline-flex items-center rounded-md border border-hairline bg-ivory-soft p-1"
      >
        <button
          type="button"
          onClick={() => onChangeLang('en')}
          aria-pressed={lang === 'en'}
          className={`min-h-8 rounded px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            lang === 'en'
              ? 'bg-maroon text-on-maroon'
              : 'text-ink-muted hover:text-maroon-ink'
          }`}
        >
          English
        </button>
        <button
          type="button"
          onClick={() => onChangeLang('mr')}
          aria-pressed={lang === 'mr'}
          className={`min-h-8 rounded px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer font-devanagari ${
            lang === 'mr'
              ? 'bg-maroon text-on-maroon'
              : 'text-ink-muted hover:text-maroon-ink'
          }`}
        >
          मराठी
        </button>
      </div>

      {/* Subtle invocations */}
      <p className="mb-5 text-xs tracking-wide text-maroon-ink">
        {content.invocations.center}
      </p>

      {/* 3D Royal Envelope */}
      <div className="envelope-scene relative w-full max-w-[420px]">
        <div className="relative h-[265px] w-full sm:h-[285px]">
          {/* Envelope Back Body */}
          <div className="absolute inset-0 rounded-xl border border-hairline-strong bg-parchment shadow-[0_24px_60px_-24px_rgba(42,30,27,0.32)] dark:shadow-[0_28px_68px_-22px_rgba(0,0,0,0.72)]" />

          {/* Rising Inner Invitation Card */}
          <div
            className={`envelope-letter absolute inset-x-4 top-3 bottom-3 flex flex-col items-center justify-center rounded-lg border border-gold/45 bg-ivory px-6 text-center shadow-sm ${
              phase !== 'sealed' ? 'envelope-letter-risen' : 'opacity-95'
            }`}
          >
            <LotusCrest className="mb-2 h-7 w-11 text-maroon-ink" />
            <p className="text-[11px] text-gold">{content.envelope.eyebrow}</p>
            <p className="mt-1 font-display-switch text-4xl sm:text-[2.65rem] font-medium leading-tight text-maroon-ink">
              {content.envelope.headline}
            </p>
            <HairlineFlourish className="my-2.5 w-36 text-gold" />
            <p className="text-xs text-ink-muted tabular-nums">{content.envelope.dateHint}</p>
          </div>

          {/* Left & Right Envelope Pocket Triangles */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
            aria-hidden="true"
          >
            <svg viewBox="0 0 420 280" preserveAspectRatio="none" className="h-full w-full">
              {/* Left fold */}
              <polygon
                points="0,0 210,148 0,280"
                className="fill-ivory-soft stroke-hairline-strong"
                strokeWidth="1"
              />
              {/* Right fold */}
              <polygon
                points="420,0 210,148 420,280"
                className="fill-ivory-soft stroke-hairline-strong"
                strokeWidth="1"
              />
              {/* Bottom fold */}
              <polygon
                points="0,280 210,136 420,280"
                className="fill-parchment stroke-hairline-strong"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Top Hinged Flap (3D RotateX) */}
          <div
            className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 z-10 h-[58%] ${
              phase !== 'sealed' ? 'envelope-flap-open' : ''
            }`}
          >
            <svg viewBox="0 0 420 162" preserveAspectRatio="none" className="h-full w-full">
              <polygon
                points="0,0 420,0 210,158"
                className="fill-ivory-soft stroke-hairline-strong"
                strokeWidth="1.2"
              />
              <polygon
                points="14,6 406,6 210,144"
                fill="none"
                className="stroke-gold/35"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Embossed Wax Seal Button */}
          <button
            type="button"
            onClick={() => triggerOpen(true)}
            disabled={phase !== 'sealed'}
            aria-label={content.envelope.openWithMusic}
            className={`absolute top-[52%] left-1/2 z-20 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold/70 bg-maroon text-on-maroon transition-all duration-400 cursor-pointer focus-visible:outline-offset-4 ${
              phase === 'sealed'
                ? 'animate-seal-breath hover:bg-maroon-deep'
                : 'scale-75 opacity-0 pointer-events-none'
            }`}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/55 font-display-switch text-sm font-semibold tracking-wider">
              {content.envelope.sealText}
            </span>
          </button>
        </div>
      </div>

      {/* Action Hint Underneath */}
      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        {phase === 'sealed' ? (
          <>
            <button
              type="button"
              onClick={() => triggerOpen(true)}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-maroon px-7 py-2.5 text-sm font-medium text-on-maroon transition-colors hover:bg-maroon-deep cursor-pointer"
            >
              {content.envelope.openWithMusic}
            </button>
            <button
              type="button"
              onClick={() => triggerOpen(false)}
              className="text-xs text-ink-subtle underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-maroon-ink hover:decoration-maroon-ink cursor-pointer"
            >
              {content.envelope.openQuietly}
            </button>
          </>
        ) : (
          <p className="font-display-switch text-lg italic text-maroon-ink animate-gentle-fade">
            {content.envelope.openingLabel}
          </p>
        )}
      </div>
    </div>
  );
}
