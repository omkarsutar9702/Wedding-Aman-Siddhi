import { useState } from 'react';
import { CalendarPlus, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { COUPLE_PORTRAIT_SRC, type LocalizedContent } from '../data/content';
import type { Language, ThemeMode } from '../types';
import { HairlineFlourish, LotusCrest } from './OrnamentMotifs';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  content: LocalizedContent;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onPortraitClick: () => void;
  onSaveCalendar: () => void;
}

export function HeroSection({
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  content,
  isMusicPlaying,
  onToggleMusic,
  onPortraitClick,
  onSaveCalendar,
}: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <div id="top" className="relative z-20 bg-stationery">
      {/* Strict 3-zone top navigation bar */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-ivory/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-8">
          <a
            href="#top"
            className="font-display-switch text-xl font-semibold tracking-tight text-maroon-ink whitespace-nowrap shrink-0"
          >
            {content.brand}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm text-ink-muted"
          >
            <a href="#date" className="hover:text-maroon-ink transition-colors whitespace-nowrap shrink-0">
              {content.nav.date}
            </a>
            <a href="#celebration" className="hover:text-maroon-ink transition-colors whitespace-nowrap shrink-0">
              {content.nav.celebration}
            </a>
            <a href="#venue" className="hover:text-maroon-ink transition-colors whitespace-nowrap shrink-0">
              {content.nav.venue}
            </a>
          </nav>

          <button
            type="button"
            onClick={onSaveCalendar}
            className="inline-flex min-h-10 items-center justify-center rounded-md bg-maroon px-5 py-2 text-xs font-medium text-on-maroon transition-colors hover:bg-maroon-deep whitespace-nowrap shrink-0 cursor-pointer"
          >
            {content.nav.saveCalendar}
          </button>
        </div>
      </header>

      {/* Dedicated Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-8 sm:pt-10 sm:pb-24">
        {/* Quiet utility bar inside hero canvas for language, theme & wedding song */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-md border border-hairline bg-ivory-soft p-1"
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

            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={theme === 'dark'}
              className="inline-flex min-h-10 items-center gap-2 rounded-md border border-hairline bg-ivory-soft px-3.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-maroon-ink/40 hover:text-maroon-ink whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5 shrink-0 text-maroon-ink" aria-hidden="true" />
              )}
              <span>{theme === 'dark' ? content.controls.lightMode : content.controls.darkMode}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isMusicPlaying}
            className={`inline-flex min-h-10 items-center gap-2 rounded-md border px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isMusicPlaying
                ? 'border-maroon-ink/40 bg-maroon-soft text-maroon-ink'
                : 'border-hairline bg-ivory-soft text-ink-muted hover:border-maroon-ink/40 hover:text-maroon-ink'
            }`}
          >
            {isMusicPlaying ? (
              <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{isMusicPlaying ? content.controls.pauseMusic : content.controls.playMusic}</span>
            <span className="hidden sm:inline text-ink-subtle" aria-hidden="true">
              ·
            </span>
            <span className="hidden sm:inline font-normal text-ink-subtle">
              {content.controls.musicHint}
            </span>
          </button>
        </div>

        {/* Monumental Centered Couple Masthead */}
        <div className="mx-auto max-w-5xl text-center animate-gentle-fade">
          <div className="mb-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-maroon-ink">
            <span>{content.invocations.left}</span>
            <span aria-hidden="true" className="text-gold">·</span>
            <span className="font-medium">{content.invocations.center}</span>
            <span aria-hidden="true" className="text-gold">·</span>
            <span>{content.invocations.right}</span>
          </div>

          <div className="mb-4 flex justify-center">
            <LotusCrest className="h-10 w-16 text-maroon-ink" />
          </div>

          <p className="mb-4 text-sm text-ink-muted">{content.hero.eyebrow}</p>

          {/* Grand Monumental Names */}
          <h1
            className={`font-display-switch font-medium tracking-tight text-maroon-ink ${
              lang === 'mr'
                ? 'text-[clamp(3.3rem,9vw,7rem)] leading-[1.12]'
                : 'text-[clamp(3.75rem,10.5vw,8.25rem)] leading-[0.96]'
            }`}
          >
            <span className="block sm:inline-flex sm:items-baseline sm:gap-3">
              <span className="block sm:inline text-sm sm:text-base font-normal tracking-normal text-ink-muted font-sans mb-1 sm:mb-0">
                {content.hero.bridePrefix}
              </span>
              <span>{content.hero.brideName}</span>
            </span>

            <span
              className={`block font-normal italic text-gold ${
                lang === 'mr'
                  ? 'my-1 text-[clamp(2rem,4vw,3.1rem)]'
                  : 'my-1 sm:my-2 text-[clamp(2.4rem,4.8vw,3.8rem)]'
              }`}
            >
              {content.hero.connector}
            </span>

            <span className="block sm:inline-flex sm:items-baseline sm:gap-3">
              <span className="block sm:inline text-sm sm:text-base font-normal tracking-normal text-ink-muted font-sans mb-1 sm:mb-0">
                {content.hero.groomPrefix}
              </span>
              <span>{content.hero.groomName}</span>
            </span>
          </h1>
        </div>

        {/* Balanced Portrait & Blessing Spread */}
        <div className="mx-auto mt-12 grid max-w-4xl items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5 animate-portrait-reveal">
            <figure className="mx-auto w-full max-w-sm">
              <button
                type="button"
                onClick={onPortraitClick}
                className="group relative block w-full overflow-hidden rounded-t-[9rem] rounded-b-xl border border-hairline-strong bg-parchment p-2.5 text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                aria-label={content.hero.portraitCaption}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[8.25rem] rounded-b-lg bg-[#efe2cc] dark:bg-[#2d2320]">
                  {!portraitFailed ? (
                    <img
                      src={COUPLE_PORTRAIT_SRC}
                      alt={content.hero.portraitAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                      <LotusCrest className="h-12 w-16 text-maroon-ink" />
                      <p className="font-display-switch text-2xl text-maroon-ink">
                        {content.brand}
                      </p>
                      <p className="text-xs text-ink-muted">{content.hero.dateSummary}</p>
                    </div>
                  )}
                </div>
              </button>
              <figcaption className="mt-3 text-center text-xs text-ink-subtle">
                {content.hero.portraitCaption}
              </figcaption>
            </figure>
          </div>

          <div className="text-center md:col-span-7 md:text-left">
            <HairlineFlourish className="mb-6 w-full max-w-xs mx-auto md:mx-0 text-gold" />

            <blockquote className="space-y-2 font-display-switch text-xl sm:text-2xl italic leading-relaxed text-ink">
              <p>{content.hero.verseLine1}</p>
              <p>{content.hero.verseLine2}</p>
            </blockquote>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-ink-muted">
              {content.hero.invitationNote}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-sm font-medium text-ink md:justify-start">
              <span>{content.hero.dateSummary}</span>
              <span aria-hidden="true" className="text-gold">·</span>
              <span>{content.hero.venueSummary}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <button
                type="button"
                onClick={onSaveCalendar}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-maroon px-7 py-2.5 text-sm font-medium text-on-maroon transition-colors hover:bg-maroon-deep whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{content.hero.primaryCta}</span>
              </button>
              <a
                href="#celebration"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-hairline-strong bg-transparent px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:border-maroon-ink hover:text-maroon-ink whitespace-nowrap shrink-0"
              >
                {content.hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
