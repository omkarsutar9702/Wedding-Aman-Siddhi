interface PetalConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  colorClass: string;
  rotate: number;
}

const PETALS: PetalConfig[] = [
  { id: 1, left: '6%', size: 11, duration: '15s', delay: '-2s', colorClass: 'text-[#C86D7C]/55 dark:text-[#EAA3AD]/35', rotate: 18 },
  { id: 2, left: '16%', size: 9, duration: '19s', delay: '-8s', colorClass: 'text-[#D6A64F]/55 dark:text-[#D6B267]/35', rotate: -24 },
  { id: 3, left: '27%', size: 12, duration: '17s', delay: '-5s', colorClass: 'text-[#A63A4B]/45 dark:text-[#EAA3AD]/30', rotate: 42 },
  { id: 4, left: '39%', size: 10, duration: '21s', delay: '-11s', colorClass: 'text-[#E3B7C0]/60 dark:text-[#F4EBE2]/25', rotate: -12 },
  { id: 5, left: '52%', size: 11, duration: '16s', delay: '-3s', colorClass: 'text-[#D6A64F]/50 dark:text-[#D6B267]/35', rotate: 30 },
  { id: 6, left: '64%', size: 9, duration: '20s', delay: '-14s', colorClass: 'text-[#C86D7C]/50 dark:text-[#EAA3AD]/35', rotate: -38 },
  { id: 7, left: '76%', size: 12, duration: '18s', delay: '-7s', colorClass: 'text-[#A63A4B]/40 dark:text-[#D6B267]/30', rotate: 22 },
  { id: 8, left: '88%', size: 10, duration: '15.5s', delay: '-10s', colorClass: 'text-[#E3B7C0]/55 dark:text-[#EAA3AD]/30', rotate: -18 },
  { id: 9, left: '94%', size: 9, duration: '22s', delay: '-1s', colorClass: 'text-[#D6A64F]/45 dark:text-[#D6B267]/30', rotate: 50 },
];

/** Subtle, slow-drifting rose and marigold petals floating softly across the invitation canvas. */
export function FloatingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[25] overflow-hidden"
    >
      {PETALS.map((petal) => (
        <span
          key={petal.id}
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 1.45}px`,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
          }}
          className={`animate-petal absolute -top-6 block ${petal.colorClass}`}
        >
          <svg
            viewBox="0 0 16 24"
            fill="currentColor"
            style={{ transform: `rotate(${petal.rotate}deg)` }}
            className="h-full w-full"
          >
            <path d="M8 0C12.5 5 15 11 13.5 16.5C12.2 21 9.8 23.5 8 24C6.2 23.5 3.8 21 2.5 16.5C1 11 3.5 5 8 0Z" />
          </svg>
        </span>
      ))}
    </div>
  );
}
