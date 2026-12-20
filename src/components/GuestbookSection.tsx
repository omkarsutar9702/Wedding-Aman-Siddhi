import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import type { LocalizedContent } from '../data/content';
import type { GuestWish } from '../types';
import { RevealOnScroll } from './RevealOnScroll';

interface GuestbookSectionProps {
  content: LocalizedContent;
  wishes: GuestWish[];
  onAddWish: (wish: GuestWish) => void;
  onRemoveWish: (id: string) => void;
  onNotify: (text: string, tone?: 'success' | 'error') => void;
}

export function GuestbookSection({
  content,
  wishes,
  onAddWish,
  onRemoveWish,
  onNotify,
}: GuestbookSectionProps) {
  const [wishName, setWishName] = useState('');
  const [wishRelation, setWishRelation] = useState('');
  const [wishMessage, setWishMessage] = useState('');
  const [wishError, setWishError] = useState('');

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = wishName.trim();
    const trimmedMessage = wishMessage.trim();

    if (!trimmedName) {
      setWishError(content.guestbook.validationName);
      return;
    }
    if (!trimmedMessage) {
      setWishError(content.guestbook.validationMessage);
      return;
    }

    setWishError('');
    const wish: GuestWish = {
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmedName,
      relation: wishRelation.trim(),
      message: trimmedMessage,
      createdAt: new Date().toISOString(),
    };

    onAddWish(wish);
    setWishName('');
    setWishRelation('');
    setWishMessage('');
    onNotify(content.guestbook.savedToast, 'success');
  };

  return (
    <section
      id="wishes"
      className="relative z-20 scroll-mt-16 border-t border-hairline bg-ivory py-20 sm:py-28"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-8">
        <RevealOnScroll>
          <div className="text-center">
            <h2 className="font-display-switch text-3xl sm:text-5xl font-medium text-maroon-ink">
              {content.guestbook.sectionTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-muted">
              {content.guestbook.sectionSubtitle}
            </p>
            <p className="mt-1.5 text-xs text-ink-subtle">
              {content.rsvp.previewNote}
            </p>
          </div>

          <form
            onSubmit={handleWishSubmit}
            noValidate
            className="mt-10 space-y-5 rounded-xl border border-hairline bg-ivory-soft/80 p-6 sm:p-9"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="wish-name" className="block text-xs font-medium text-ink">
                  {content.guestbook.nameLabel} *
                </label>
                <input
                  id="wish-name"
                  type="text"
                  value={wishName}
                  onChange={(e) => {
                    setWishName(e.target.value);
                    if (wishError) setWishError('');
                  }}
                  placeholder={content.guestbook.namePlaceholder}
                  className="mt-1.5 min-h-11 w-full rounded-md border border-hairline-strong bg-ivory px-3.5 text-sm text-ink placeholder:text-ink-subtle focus:border-maroon-ink focus:outline-none"
                  required
                />
              </div>
              <div>
                <label htmlFor="wish-relation" className="block text-xs font-medium text-ink">
                  {content.guestbook.relationLabel}
                </label>
                <input
                  id="wish-relation"
                  type="text"
                  value={wishRelation}
                  onChange={(e) => setWishRelation(e.target.value)}
                  placeholder={content.guestbook.relationPlaceholder}
                  className="mt-1.5 min-h-11 w-full rounded-md border border-hairline-strong bg-ivory px-3.5 text-sm text-ink placeholder:text-ink-subtle focus:border-maroon-ink focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="wish-message" className="block text-xs font-medium text-ink">
                {content.guestbook.messageLabel} *
              </label>
              <textarea
                id="wish-message"
                rows={4}
                value={wishMessage}
                onChange={(e) => {
                  setWishMessage(e.target.value);
                  if (wishError) setWishError('');
                }}
                placeholder={content.guestbook.messagePlaceholder}
                maxLength={400}
                className="mt-1.5 w-full rounded-md border border-hairline-strong bg-ivory px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-maroon-ink focus:outline-none resize-none"
                required
              />
            </div>

            {wishError && (
              <p role="alert" className="text-xs font-medium text-maroon-ink">
                {wishError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-md border border-maroon-ink bg-transparent px-6 py-2.5 text-sm font-medium text-maroon-ink transition-colors hover:bg-maroon hover:border-maroon hover:text-on-maroon cursor-pointer"
            >
              {content.guestbook.submitBtn}
            </button>
          </form>

          {/* Posted Blessings Wall */}
          <div className="mt-10">
            <div className="flex items-baseline justify-between border-b border-hairline pb-3">
              <h3 className="font-display-switch text-xl font-medium text-ink">
                {content.guestbook.sectionTitle}
              </h3>
              <span className="text-xs text-ink-muted tabular-nums">
                <strong className="font-semibold text-ink">{wishes.length}</strong>{' '}
                {content.guestbook.wishesCountLabel}
              </span>
            </div>

            {wishes.length === 0 ? (
              <p className="mt-4 text-center text-xs text-ink-subtle">{content.guestbook.emptyState}</p>
            ) : (
              <ul className="mt-5 space-y-4">
                {wishes.map((wish) => (
                  <li
                    key={wish.id}
                    className="rounded-lg border border-hairline bg-ivory-soft/60 p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-display-switch text-lg italic leading-relaxed text-ink">
                        “{wish.message}”
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemoveWish(wish.id)}
                        aria-label={`${content.guestbook.removeBtn} ${wish.name}`}
                        className="inline-flex min-h-8 min-w-8 shrink-0 items-center justify-center rounded-md text-ink-subtle transition-colors hover:bg-maroon-soft hover:text-maroon-ink cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-3 text-xs text-ink-muted">
                      <span className="font-medium text-maroon-ink">{wish.name}</span>
                      {wish.relation && (
                        <>
                          <span aria-hidden="true" className="mx-1.5 text-gold">·</span>
                          <span>{wish.relation}</span>
                        </>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
