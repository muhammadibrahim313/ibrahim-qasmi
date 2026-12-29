import { FormEvent, useEffect, useRef, useState } from 'react';
import { Reply, Send, X } from 'lucide-react';
import Thanks from '@/components/Thanks';

const EMAIL = 'ibrahimqasmi00@gmail.com';

/** A question, or a reply to one of my thoughts (about). It comes to me by email, and I put the answer on the page. */
const AskBox = ({ about, onClear }: { about: string; onClear: () => void }) => {
  const field = useRef<HTMLTextAreaElement>(null);
  // Reply was pressed: the box opens again if something was sent before, and the cursor waits in it
  useEffect(() => { if (about) setState(s => (s === 'sent' ? 'ready' : s)); }, [about]);
  useEffect(() => { if (about) { field.current?.focus({ preventScroll: true }); field.current?.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }, [about]);
  const [state, setState] = useState<'ready' | 'sending' | 'sent' | 'failed'>('ready');
  const [answer, setAnswer] = useState(false);
  const ask = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState('sending');
    const ok = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...data, about, kind: 'question' }) }).then(r => r.ok && r.json()).then(r => r?.ok === true).catch(() => false);
    if (ok) { setAnswer(!!data.email); form.reset(); setState('sent'); return; }
    setState('failed');
  };
  if (state === 'sent') return <Thanks title={about ? 'Thank you.' : 'Good question.'} text={answer ? 'It has reached Ibrahim. You will hear back personally, by email.' : 'It has reached Ibrahim. If it helps others too, the answer will appear on this page.'} again="Write another one" onAgain={() => { onClear(); setState('ready'); }} />;
  return (
    <form onSubmit={ask} className="mt-4">
      <div className="space-y-3">
        {about && <p className="flex items-start gap-2 rounded-lg bg-primary/10 pl-3 text-sm text-foreground"><Reply className="mt-3 h-4 w-4 shrink-0 text-primary" aria-hidden="true" /><span className="flex-1 my-2.5 line-clamp-2">{about}</span><button type="button" onClick={onClear} aria-label="Ask a new question" className="flex h-11 w-11 shrink-0 items-center justify-center text-muted-foreground hover:text-primary"><X className="h-4 w-4" /></button></p>}
        <textarea ref={field} name="message" required minLength={5} maxLength={1000} rows={2} aria-label={about ? 'Your reply' : 'Your question'} placeholder={about ? 'What do you think?' : 'Ask me whatever you want'} className="block w-full resize-y rounded-lg border border-border bg-background px-4 py-2 hand text-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />
        <input name="email" type="email" maxLength={200} autoComplete="email" aria-label="Your email, optional" placeholder="Your email (optional)" className="block w-full rounded-lg border border-border bg-background px-4 min-h-[44px] text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />
        <button type="submit" disabled={state === 'sending'} className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full px-7 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors"><Send className="h-5 w-5" /> {state === 'sending' ? 'Sending' : about ? 'Reply' : 'Ask'}</button>
      </div>
      {/* For robots only */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p role="status" className="pt-2 text-sm text-muted-foreground empty:hidden">{state === 'failed' ? `Sorry, this did not work. Please try again, or write to ${EMAIL}.` : ''}</p>
    </form>
  );
};

export default AskBox;
