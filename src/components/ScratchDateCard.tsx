import { useEffect, useRef, useState } from 'react';
import type { LocalizedContent } from '../data/content';

interface ScratchDateCardProps {
  content: LocalizedContent;
  showEyebrow?: boolean;
}

const BURST_PETALS = [
  { tx: '-110px', ty: '-48px', rot: '-45deg', color: '#D6A64F' },
  { tx: '105px', ty: '-54px', rot: '50deg', color: '#B5384B' },
  { tx: '-76px', ty: '-82px', rot: '-25deg', color: '#E3B7C0' },
  { tx: '72px', ty: '-86px', rot: '35deg', color: '#D6A64F' },
  { tx: '-135px', ty: '18px', rot: '-70deg', color: '#B5384B' },
  { tx: '132px', ty: '22px', rot: '68deg', color: '#E3B7C0' },
  { tx: '-40px', ty: '64px', rot: '-20deg', color: '#D6A64F' },
  { tx: '48px', ty: '62px', rot: '40deg', color: '#B5384B' },
];

export function ScratchDateCard({ content, showEyebrow = true }: ScratchDateCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Warm antique-gold foil metallic gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#c8a15a');
    grad.addColorStop(0.32, '#e4ca89');
    grad.addColorStop(0.68, '#b6893c');
    grad.addColorStop(1, '#d8b770');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle engraved foil shimmer lines
    ctx.strokeStyle = 'rgba(255, 250, 236, 0.28)';
    ctx.lineWidth = 1;
    for (let x = -height; x < width + height; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.65, height);
      ctx.stroke();
    }

    // Centered invitation prompt on foil
    ctx.fillStyle = '#3b2416';
    ctx.font = '600 18px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(content.scratch.prompt, width / 2, height / 2);
  }, [content.scratch.prompt, revealed]);

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentPixels = 0;
    const totalSampled = Math.floor(data.length / 16);
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] < 128) transparentPixels += 1;
    }

    if (transparentPixels / totalSampled > 0.36) {
      setRevealed(true);
    }
  };

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const scratchAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    } else {
      ctx.moveTo(x, y);
    }
    ctx.lineTo(x + 0.5, y + 0.5);
    ctx.stroke();

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      checkProgress();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e);
    lastPointRef.current = pt;
    scratchAt(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    const pt = getLocalPoint(e);
    scratchAt(pt.x, pt.y);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkProgress();
  };

  return (
    <div className="mx-auto max-w-lg text-center">
      {showEyebrow && (
        <p className="mb-2.5 text-xs font-medium text-gold">{content.scratch.eyebrow}</p>
      )}

      <div className="relative mx-auto h-36 w-full overflow-hidden rounded-xl border border-gold/50 bg-ivory shadow-sm select-none">
        {/* Revealed Date Underneath */}
        <div className="flex h-full flex-col items-center justify-center px-5">
          <p className="font-display-switch text-2xl sm:text-[1.7rem] font-medium text-maroon-ink tabular-nums">
            {content.scratch.revealedDate}
          </p>
          <p className="mt-0.5 text-xs font-medium text-ink tabular-nums">
            {content.scratch.revealedTime}
          </p>
          <p className="mt-0.5 text-[11px] text-ink-subtle truncate max-w-full">
            {content.scratch.revealedSub}
          </p>
        </div>

        {/* Gold Foil Scratch Overlay */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            width={520}
            height={140}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label={content.scratch.prompt}
            className="absolute inset-0 h-full w-full touch-none cursor-grab active:cursor-grabbing"
          />
        )}

        {/* Celebratory Burst Petals when Revealed */}
        {revealed && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
            {BURST_PETALS.map((p, idx) => (
              <span
                key={idx}
                style={
                  {
                    backgroundColor: p.color,
                    '--tx': p.tx,
                    '--ty': p.ty,
                    '--rot': p.rot,
                  } as React.CSSProperties
                }
                className="animate-burst-petal absolute top-1/2 left-1/2 h-2.5 w-2 rounded-full"
              />
            ))}
          </div>
        )}
      </div>

      {!revealed && (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="mt-2 text-xs text-ink-subtle underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-maroon-ink hover:decoration-maroon-ink cursor-pointer"
        >
          {content.scratch.revealBtn}
        </button>
      )}
    </div>
  );
}
