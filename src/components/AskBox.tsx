import { FormEvent, useState } from 'react';
import { Send } from 'lucide-react';
import Thanks from '@/components/Thanks';

const EMAIL = 'ibrahimqasmi00@gmail.com';

/** A question without a name. It comes to me by email, and I put the answer on the page. */
const AskBox = () => {
  const [state, setState] = useState<'ready' | 'sending' | 'sent' | 'failed'>('ready');
  const ask = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState('sending');
    const ok = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...data, kind: 'question' }) }).then(r => r.ok && r.json()).then(r => r?.ok === true).catch(() => false);
    if (ok) { form.reset(); setState('sent'); return; }
    setState('failed');
  };
  if (state === 'sent') return <Thanks title="Good question." text="It has reached Ibrahim. If it helps others too, the answer will appear on this page." again="Ask another one" onAgain={() => setState('ready')} />;
  return (
    <form onSubmit={ask} className="mt-4">
      <div className="space-y-3">
        <textarea name="message" required minLength={5} maxLength={1000} rows={2} aria-label="Your question" placeholder="Ask me whatever you want" className="block w-full resize-y rounded-lg border border-border bg-background px-4 py-2 hand text-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" />
        <button type="submit" disabled={state === 'sending'} className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full px-7 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors"><Send className="h-5 w-5" /> {state === 'sending' ? 'Sending' : 'Ask'}</button>
      </div>
      {/* For robots only */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p role="status" className="pt-2 text-sm text-muted-foreground empty:hidden">{state === 'failed' ? `Sorry, this did not work. Please try again, or write to ${EMAIL}.` : ''}</p>
    </form>
  );
};

export default AskBox;
