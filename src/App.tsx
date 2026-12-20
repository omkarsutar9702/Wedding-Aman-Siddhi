import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { FloatingMusicControl } from './components/FloatingMusicControl';
import { FloatingPetals } from './components/FloatingPetals';
import { GuestbookSection } from './components/GuestbookSection';
import { HeroSection } from './components/HeroSection';
import { InvitationEnvelope } from './components/InvitationEnvelope';
import { LotusCrest } from './components/OrnamentMotifs';
import { RsvpSection } from './components/RsvpSection';
import { SaveDateSection } from './components/SaveDateSection';
import { VenueSection } from './components/VenueSection';
import { CONTENT, COUPLE_PORTRAIT_SRC } from './data/content';
import type { GuestWish, Language, RsvpEntry, ThemeMode, ToastMessage } from './types';
import {
  loadLanguage,
  loadRsvps,
  loadTheme,
  loadWishes,
  saveLanguage,
  saveRsvps,
  saveTheme,
  saveWishes,
} from './utils/storage';

const WEDDING_SONG_SRC = '/assets/aistudio/wedding_song_a4353abe.mpeg';

export default function App() {
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [rsvps, setRsvps] = useState<RsvpEntry[]>(() => loadRsvps());
  const [wishes, setWishes] = useState<GuestWish[]>(() => loadWishes());
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [isPortraitOpen, setIsPortraitOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const content = CONTENT[lang];

  // Sync <html lang> attribute with selected language
  useEffect(() => {
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';
  }, [lang]);

  // Sync .dark class on <html> with selected theme
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Lock body scroll while sealed envelope intro is visible
  useEffect(() => {
    document.body.style.overflow = envelopeOpen ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [envelopeOpen]);

  // Close portrait viewer on Escape key
  useEffect(() => {
    if (!isPortraitOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPortraitOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isPortraitOpen]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (fadeTimerRef.current !== null) window.clearInterval(fadeTimerRef.current);
    };
  }, []);

  const notify = useCallback((text: string, tone: 'success' | 'error' = 'success') => {
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3400);
  }, []);

  const clearFadeTimer = () => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  };

  const playWeddingSong = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFadeTimer();
    try {
      audio.volume = 0.05;
      await audio.play();
      setIsMusicPlaying(true);

      // Gentle fade-in to target volume
      const target = volume;
      fadeTimerRef.current = window.setInterval(() => {
        if (!audioRef.current) {
          clearFadeTimer();
          return;
        }
        const next = Math.min(target, audioRef.current.volume + 0.05);
        audioRef.current.volume = next;
        if (next >= target) {
          clearFadeTimer();
        }
      }, 65);
    } catch {
      setIsMusicPlaying(false);
      notify(content.controls.musicError, 'error');
    }
  }, [content.controls.musicError, notify, volume]);

  const pauseWeddingSong = useCallback(() => {
    const audio = audioRef.current;
    clearFadeTimer();
    if (!audio) return;
    fadeTimerRef.current = window.setInterval(() => {
      if (!audioRef.current) {
        clearFadeTimer();
        return;
      }
      const next = Math.max(0, audioRef.current.volume - 0.08);
      audioRef.current.volume = next;
      if (next <= 0.01) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
        clearFadeTimer();
      }
    }, 45);
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (isMusicPlaying) {
      pauseWeddingSong();
    } else {
      playWeddingSong();
    }
  }, [isMusicPlaying, pauseWeddingSong, playWeddingSong]);

  const handleVolumeChange = useCallback((nextVolume: number) => {
    setVolume(nextVolume);
    clearFadeTimer();
    if (audioRef.current) {
      audioRef.current.volume = nextVolume;
    }
  }, []);

  const handleEnvelopeComplete = useCallback(
    (withMusic: boolean) => {
      setEnvelopeOpen(true);
      if (withMusic) {
        playWeddingSong();
      }
    },
    [playWeddingSong]
  );

  const handleReplayEnvelope = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setEnvelopeOpen(false);
  }, []);

  const handleChangeLang = useCallback((nextLang: Language) => {
    setLang(nextLang);
    saveLanguage(nextLang);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      saveTheme(next);
      return next;
    });
  }, []);

  const handleAddRsvp = useCallback((entry: RsvpEntry) => {
    setRsvps((prev) => {
      const next = [entry, ...prev];
      saveRsvps(next);
      return next;
    });
  }, []);

  const handleRemoveRsvp = useCallback(
    (id: string) => {
      setRsvps((prev) => {
        const next = prev.filter((item) => item.id !== id);
        saveRsvps(next);
        return next;
      });
      notify(content.rsvp.removedToast, 'success');
    },
    [content.rsvp.removedToast, notify]
  );

  const handleAddWish = useCallback((wish: GuestWish) => {
    setWishes((prev) => {
      const next = [wish, ...prev];
      saveWishes(next);
      return next;
    });
  }, []);

  const handleRemoveWish = useCallback(
    (id: string) => {
      setWishes((prev) => {
        const next = prev.filter((item) => item.id !== id);
        saveWishes(next);
        return next;
      });
      notify(content.guestbook.removedToast, 'success');
    },
    [content.guestbook.removedToast, notify]
  );

  return (
    <div className={lang === 'mr' ? 'lang-mr min-h-screen bg-ivory text-ink' : 'min-h-screen bg-ivory text-ink'}>
      {/* Uploaded Marathi wedding song audio element */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
      >
        <source src={WEDDING_SONG_SRC} type="audio/mpeg" />
        <source src={WEDDING_SONG_SRC} />
      </audio>

      {/* Gentle drifting floral petals visible after envelope opens */}
      {envelopeOpen && <FloatingPetals />}

      <main>
        {/* 1. Hero — Monumental Siddhi & Aman */}
        <HeroSection
          lang={lang}
          onChangeLang={handleChangeLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          content={content}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={handleToggleMusic}
          onPortraitClick={() => setIsPortraitOpen(true)}
        />

        {/* 2. Save the Date — Scratch-to-Reveal */}
        <SaveDateSection content={content} />

        {/* 3. Shubh Muhurat Countdown */}
        <CountdownSection content={content} />

        {/* 4. Celebration Schedule (Haldi & Wedding Muhurat) */}
        <EventsSection content={content} />

        {/* 5. Wedding Venue (Swapnapurti Resort, Karjat West) */}
        <VenueSection lang={lang} content={content} onNotify={notify} />

        {/* 6. RSVP */}
        <RsvpSection
          content={content}
          rsvps={rsvps}
          onAddRsvp={handleAddRsvp}
          onRemoveRsvp={handleRemoveRsvp}
          onNotify={notify}
        />

        {/* 7. Guest Book */}
        <GuestbookSection
          content={content}
          wishes={wishes}
          onAddWish={handleAddWish}
          onRemoveWish={handleRemoveWish}
          onNotify={notify}
        />
      </main>

      <footer className="relative z-20 border-t border-hairline bg-ivory-soft/75 py-12 text-center">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 px-4 sm:px-8">
          <LotusCrest className="h-8 w-12 text-maroon-ink/85" />
          <p className="font-display-switch text-lg text-maroon-ink">{content.footer.line1}</p>
          <p className="text-xs text-ink-muted">{content.footer.line2}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-5 text-xs text-ink-subtle">
            <button
              type="button"
              onClick={handleReplayEnvelope}
              className="inline-flex items-center gap-1.5 underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-maroon-ink hover:decoration-maroon-ink cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>{content.envelope.replay}</span>
            </button>
            <a
              href="#top"
              className="underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-maroon-ink hover:decoration-maroon-ink"
            >
              {content.footer.backToTop}
            </a>
          </div>
        </div>
      </footer>

      {envelopeOpen && (
        <FloatingMusicControl
          content={content}
          isPlaying={isMusicPlaying}
          volume={volume}
          onToggle={handleToggleMusic}
          onVolumeChange={handleVolumeChange}
        />
      )}

      {!envelopeOpen && (
        <InvitationEnvelope
          lang={lang}
          content={content}
          onChangeLang={handleChangeLang}
          onComplete={handleEnvelopeComplete}
        />
      )}

      {isPortraitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={content.hero.portraitCaption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120d0c]/92 p-4 backdrop-blur-sm"
          onClick={() => setIsPortraitOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsPortraitOpen(false)}
            aria-label={content.controls.closeViewer}
            className="absolute top-4 right-4 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#fbf8f3]/25 bg-[#1a1312]/80 text-[#fbf8f3] transition-colors hover:bg-maroon cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            className="flex max-h-[90vh] max-w-2xl flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={COUPLE_PORTRAIT_SRC}
              alt={content.hero.portraitAlt}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto rounded-lg object-contain"
            />
            <p className="font-display-switch text-xl text-[#fbf8f3]">
              {content.hero.portraitCaption}
            </p>
          </div>
        </div>
      )}

      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className={`fixed bottom-4 left-4 z-40 max-w-sm rounded-md border px-4 py-2.5 text-xs font-medium shadow-sm animate-gentle-fade ${
            toast.tone === 'error'
              ? 'border-maroon-ink/40 bg-maroon-soft text-maroon-ink'
              : 'border-hairline-strong bg-ivory text-ink'
          }`}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}
