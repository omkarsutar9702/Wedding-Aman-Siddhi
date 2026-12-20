interface OrnamentProps {
  className?: string;
}

/** Delicate lotus / floral crest echoed from the traditional wedding invitation motif. */
export function LotusCrest({ className = 'w-12 h-8 text-maroon-ink' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center petal */}
      <path
        d="M32 6C28 12.5 27.5 21 32 28C36.5 21 36 12.5 32 6Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Inner left & right petals */}
      <path
        d="M32 28C26.5 24 22.5 18 22 11.5C27 13.5 29.8 19.2 32 28Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M32 28C37.5 24 41.5 18 42 11.5C37 13.5 34.2 19.2 32 28Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Outer petals */}
      <path
        d="M31.5 28C24.5 27.5 18 24.5 14 19C19.5 18.8 25.5 22 31.5 28Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M32.5 28C39.5 27.5 46 24.5 50 19C44.5 18.8 38.5 22 32.5 28Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Resting arc and dot */}
      <path
        d="M16 32.5C22.5 35.5 41.5 35.5 48 32.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="32" cy="37" r="1.4" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

/** Graceful horizontal hairline divider with a tiny centered diamond flourish. */
export function HairlineFlourish({ className = 'w-full max-w-xs mx-auto text-gold' }: OrnamentProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-current opacity-35" />
      <svg viewBox="0 0 24 12" fill="none" className="w-6 h-3 shrink-0">
        <path d="M12 1L16 6L12 11L8 6L12 1Z" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="3" cy="6" r="1.1" fill="currentColor" opacity="0.7" />
        <circle cx="21" cy="6" r="1.1" fill="currentColor" opacity="0.7" />
      </svg>
      <span className="h-px flex-1 bg-current opacity-35" />
    </div>
  );
}

/** Small minimal emblem for ceremony cards. */
export function CeremonyMotif({ motif, className = 'w-11 h-11 text-maroon-ink/75' }: { motif: 'haldi' | 'saptapadi' | 'pooja' | 'blessings'; className?: string }) {
  if (motif === 'haldi') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.2" />
        <path d="M24 6V10M24 38V42M6 24H10M38 24H42M11.3 11.3L14.1 14.1M33.9 33.9L36.7 36.7M36.7 11.3L33.9 14.1M14.1 33.9L11.3 36.7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="24" cy="24" r="3.2" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    );
  }
  if (motif === 'saptapadi') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <path d="M12 31H36C34 38 29.5 41 24 41C18.5 41 14 38 12 31Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M24 10C20 15.5 18.5 19.5 18.5 23C18.5 26 21 28.5 24 28.5C27 28.5 29.5 26 29.5 23C29.5 19.5 28 15.5 24 10Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M24 18.5C22.2 21 21.8 23 21.8 24.4C21.8 25.8 22.8 26.8 24 26.8C25.2 26.8 26.2 25.8 26.2 24.4C26.2 23 25.8 21 24 18.5Z" fill="currentColor" opacity="0.2" />
      </svg>
    );
  }
  if (motif === 'pooja') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        {/* Sacred kalash pot */}
        <path d="M18 20H30C33.5 22.5 35 26.5 34 31.5C33.2 35.8 29.2 39 24 39C18.8 39 14.8 35.8 14 31.5C13 26.5 14.5 22.5 18 20Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        {/* Neck & rim */}
        <path d="M19 20L17.5 16.5H30.5L29 20" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        {/* Leaves & coconut */}
        <path d="M24 8C21.8 10.5 21.2 13 21.8 16.5H26.2C26.8 13 26.2 10.5 24 8Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M18.5 16.5C16.2 14.5 14 13.5 11.5 13.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M29.5 16.5C31.8 14.5 34 13.5 36.5 13.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        {/* Sacred dot on kalash */}
        <circle cx="24" cy="29" r="2.2" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M10 34C10 27 16 21 24 21C32 21 38 27 38 34" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M24 8C20.5 13 20 17.5 24 21C28 17.5 27.5 13 24 8Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M16 34H32" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="17" cy="18" r="1.4" fill="currentColor" opacity="0.65" />
      <circle cx="31" cy="18" r="1.4" fill="currentColor" opacity="0.65" />
      <path d="M12 39H36" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}
