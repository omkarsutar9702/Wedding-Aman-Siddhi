import { Music, Pause, Play } from 'lucide-react';
import type { LocalizedContent } from '../data/content';

interface FloatingMusicControlProps {
  content: LocalizedContent;
  isPlaying: boolean;
  volume: number;
  onToggle: () => void;
  onVolumeChange: (value: number) => void;
}

export function FloatingMusicControl({
  content,
  isPlaying,
  volume,
  onToggle,
  onVolumeChange,
}: FloatingMusicControlProps) {
  return (
    <aside
      aria-label={content.controls.musicLabel}
      className="fixed right-4 bottom-4 z-30 flex items-center gap-2.5 rounded-full border border-hairline-strong bg-ivory/95 px-3 py-2 shadow-sm backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? content.controls.pauseMusic : content.controls.playMusic}
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${
          isPlaying
            ? 'bg-maroon text-on-maroon hover:bg-maroon-deep'
            : 'bg-parchment text-maroon-ink hover:bg-maroon hover:text-on-maroon'
        }`}
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 translate-x-0.5" aria-hidden="true" />
        )}
      </button>

      <div className="hidden sm:flex items-center gap-2 pr-1">
        <Music className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          aria-label={content.controls.volumeLabel}
          className="audio-slider w-16"
        />
      </div>
    </aside>
  );
}
