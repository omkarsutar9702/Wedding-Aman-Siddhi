import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import type { LocalizedContent } from '../data/content';
import type { AttendingStatus, EventChoice, RsvpEntry } from '../types';
import { RevealOnScroll } from './RevealOnScroll';

interface RsvpSectionProps {
  content: LocalizedContent;
  rsvps: RsvpEntry[];
  onAddRsvp: (entry: RsvpEntry) => void;
  onRemoveRsvp: (id: string) => void;
  onNotify: (text: string, tone?: 'success' | 'error') => void;
}

export function RsvpSection({
  content,
  rsvps,
  onAddRsvp,
  onRemoveRsvp,
  onNotify,
}: RsvpSectionProps) {
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpContact, setRsvpContact] = useState('');
  const [attending, setAttending] = useState<AttendingStatus>('yes');
  const [events, setEvents] = useState<EventChoice>('both');
  const [guestsCount, setGuestsCount] = useState(2);
  const [notes, setNotes] = useState('');
  const [rsvpError, setRsvpError] = useState('');

  const totalAttendingGuests = rsvps
    .filter((entry) => entry.attending === 'yes')
    .reduce((sum, entry) => sum + entry.guestsCount, 0);
  const totalRegrets = rsvps.filter((entry) => entry.attending === 'no').length;

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = rsvpName.trim();
    if (!trimmedName) {
      setRsvpError(content.rsvp.validationName);
      return;
    }

    setRsvpError('');
    const entry: RsvpEntry = {
      id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmedName,
      contact: rsvpContact.trim(),
      attending,
      events,
      guestsCount: attending === 'yes' ? guestsCount : 0,
      notes: notes.trim(),
      submittedAt: new Date().toISOString(),
    };

    onAddRsvp(entry);
    setRsvpName('');
    setRsvpContact('');
    setNotes('');
    setAttending('yes');
    setEvents('both');
    setGuestsCount(2);
    onNotify(content.rsvp.savedToast, 'success');
  };

  return (
    <section
      id="rsvp"
      className="relative z-20 scroll-mt-16 border-t border-hairline bg-ivory-soft/75 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-8">
        <RevealOnScroll>
          <div className="text-center">
            <h2 className="font-display-switch text-3xl sm:text-5xl font-medium text-maroon-ink">
              {content.rsvp.sectionTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-muted">
              {content.rsvp.sectionSubtitle}
            </p>
            <p className="mt-1.5 text-xs text-ink-subtle">
              {content.rsvp.previewNote}
            </p>
          </div>

          <form
            onSubmit={handleRsvpSubmit}
            noValidate
            className="mt-10 space-y-5 rounded-xl border border-hairline bg-ivory p-6 sm:p-9"
          >
            <div>
              <label htmlFor="rsvp-name" className="block text-xs font-medium text-ink">
                {content.rsvp.nameLabel} *
              </label>
              <input
                id="rsvp-name"
                type="text"
                value={rsvpName}
                onChange={(e) => {
                  setRsvpName(e.target.value);
                  if (rsvpError) setRsvpError('');
                }}
                placeholder={content.rsvp.namePlaceholder}
                className="mt-1.5 min-h-11 w-full rounded-md border border-hairline-strong bg-ivory-soft px-3.5 text-sm text-ink placeholder:text-ink-subtle focus:border-maroon-ink focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="rsvp-contact" className="block text-xs font-medium text-ink">
                {content.rsvp.contactLabel}
              </label>
              <input
                id="rsvp-contact"
                type="text"
                value={rsvpContact}
                onChange={(e) => setRsvpContact(e.target.value)}
                placeholder={content.rsvp.contactPlaceholder}
                className="mt-1.5 min-h-11 w-full rounded-md border border-hairline-strong bg-ivory-soft px-3.5 text-sm text-ink placeholder:text-ink-subtle focus:border-maroon-ink focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-ink">
                {content.rsvp.attendingLabel}
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                {(['yes', 'no'] as AttendingStatus[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setAttending(option)}
                    aria-pressed={attending === option}
                    className={`min-h-11 rounded-md border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      attending === option
                        ? 'border-maroon bg-maroon text-on-maroon'
                        : 'border-hairline-strong bg-ivory-soft text-ink-muted hover:border-maroon-ink/60 hover:text-maroon-ink'
                    }`}
                  >
                    {option === 'yes' ? content.rsvp.attendingYes : content.rsvp.attendingNo}
                  </button>
                ))}
              </div>
            </div>

            {attending === 'yes' && (
              <div className="grid gap-4 sm:grid-cols-12">
                <div className="sm:col-span-8">
                  <label htmlFor="rsvp-events" className="block text-xs font-medium text-ink">
                    {content.rsvp.eventLabel}
                  </label>
                  <select
                    id="rsvp-events"
                    value={events}
                    onChange={(e) => setEvents(e.target.value as EventChoice)}
                    className="mt-1.5 min-h-11 w-full rounded-md border border-hairline-strong bg-ivory-soft px-3 text-sm text-ink focus:border-maroon-ink focus:outline-none"
                  >
                    <option value="both">{content.rsvp.eventBoth}</option>
                    <option value="wedding">{content.rsvp.eventWedding}</option>
                    <option value="haldi">{content.rsvp.eventHaldi}</option>
                  </select>
                </div>

                <div className="sm:col-span-4">
                  <label htmlFor="rsvp-guests" className="block text-xs font-medium text-ink">
                    {content.rsvp.guestsLabel}
                  </label>
                  <input
                    id="rsvp-guests"
                    type="number"
                    min={1}
                    max={15}
                    value={guestsCount}
                    onChange={(e) => {
                      const parsed = parseInt(e.target.value, 10);
                      setGuestsCount(Number.isNaN(parsed) ? 1 : Math.max(1, Math.min(15, parsed)));
                    }}
                    className="mt-1.5 min-h-11 w-full rounded-md border border-hairline-strong bg-ivory-soft px-3 text-sm tabular-nums text-ink focus:border-maroon-ink focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="rsvp-notes" className="block text-xs font-medium text-ink">
                {content.rsvp.notesLabel}
              </label>
              <textarea
                id="rsvp-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={content.rsvp.notesPlaceholder}
                className="mt-1.5 w-full rounded-md border border-hairline-strong bg-ivory-soft px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-maroon-ink focus:outline-none resize-none"
              />
            </div>

            {rsvpError && (
              <p role="alert" className="text-xs font-medium text-maroon-ink">
                {rsvpError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-maroon px-6 py-2.5 text-sm font-medium text-on-maroon transition-colors hover:bg-maroon-deep cursor-pointer"
            >
              {content.rsvp.submitBtn}
            </button>
          </form>

          {/* Saved Responses Summary & List */}
          <div className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline pb-3">
              <h3 className="font-display-switch text-xl font-medium text-ink">
                {content.rsvp.summaryTitle}
              </h3>
              <div className="flex items-center gap-3 text-xs text-ink-muted tabular-nums">
                <span>
                  <strong className="font-semibold text-ink">{rsvps.length}</strong>{' '}
                  {content.rsvp.totalResponsesLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="font-semibold text-leaf">{totalAttendingGuests}</strong>{' '}
                  {content.rsvp.attendingGuestsLabel}
                </span>
                {totalRegrets > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      <strong className="font-semibold text-ink">{totalRegrets}</strong>{' '}
                      {content.rsvp.regretsLabel}
                    </span>
                  </>
                )}
              </div>
            </div>

            {rsvps.length === 0 ? (
              <p className="mt-4 text-center text-xs text-ink-subtle">{content.rsvp.emptyState}</p>
            ) : (
              <ul className="mt-3 divide-y divide-hairline">
                {rsvps.map((entry) => (
                  <li key={entry.id} className="flex items-start justify-between gap-4 py-3.5">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">{entry.name}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        <span className={entry.attending === 'yes' ? 'text-leaf font-medium' : 'text-ink-subtle'}>
                          {entry.attending === 'yes'
                            ? content.rsvp.attendingYes
                            : content.rsvp.attendingNo}
                        </span>
                        {entry.attending === 'yes' && (
                          <>
                            <span aria-hidden="true" className="mx-1.5 text-ink-subtle">·</span>
                            <span className="tabular-nums">
                              {entry.guestsCount}{' '}
                              {entry.guestsCount === 1
                                ? content.rsvp.guestUnitSingular
                                : content.rsvp.guestUnitPlural}
                            </span>
                            <span aria-hidden="true" className="mx-1.5 text-ink-subtle">·</span>
                            <span>{content.rsvp.eventBadges[entry.events]}</span>
                          </>
                        )}
                      </p>
                      {entry.notes && (
                        <p className="mt-1 text-xs italic text-ink-subtle">{entry.notes}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveRsvp(entry.id)}
                      aria-label={`${content.rsvp.removeBtn} ${entry.name}`}
                      className="inline-flex min-h-8 min-w-8 shrink-0 items-center justify-center rounded-md text-ink-subtle transition-colors hover:bg-maroon-soft hover:text-maroon-ink cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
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
