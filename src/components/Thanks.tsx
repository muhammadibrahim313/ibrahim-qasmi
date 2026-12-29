/** What a visitor sees after sending: a tick that draws itself, and who takes care of it now. */
const Thanks = ({ title, text, again, onAgain }: { title: string; text: string; again: string; onAgain: () => void }) => (
  <div role="status" className="flex flex-col items-center justify-center text-center py-8">
    <svg viewBox="0 0 80 80" className="thanks h-20 w-20 text-primary" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="40" cy="40" r="36" pathLength="1" transform="rotate(-90 40 40)" />
      <path d="M25 41.5 36 52 56 30" pathLength="1" />
    </svg>
    <h3 className="mt-5 text-3xl text-foreground break-words max-w-full">{title}</h3>
    <p className="mt-2 max-w-sm text-muted-foreground">{text}</p>
    <button type="button" onClick={onAgain} className="mt-4 min-h-[44px] text-primary font-semibold hover:underline underline-offset-4">{again}</button>
  </div>
);

export default Thanks;
