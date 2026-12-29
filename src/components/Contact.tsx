import { FormEvent, useState } from 'react';
import { Calendar, Check, Copy, Send } from 'lucide-react';

const EMAIL = 'ibrahimqasmi00@gmail.com';
const TOPICS = ['Research', 'Work or a project', 'Consultation', 'Judging or a talk', 'Mentoring', 'A question'];
const field = 'w-full rounded-lg border border-border bg-background px-4 min-h-[48px] text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<'ready' | 'sending' | 'sent' | 'failed'>('ready');
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* the address can be marked by hand */ }
  };
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState('sending');
    const ok = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) }).then(r => r.ok && r.json()).then(r => r?.ok === true).catch(() => false);
    if (ok) { form.reset(); setState('sent'); return; }
    // The text stays in the form, so nothing is lost
    setState('failed');
  };

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.15fr] gap-x-14 gap-y-10 rounded-2xl border border-border bg-card/60 px-5 py-9 sm:p-12">
        <div className="flex flex-col">
          <h2 className="text-3xl md:text-4xl !leading-[1.12] text-foreground">Have a Question or an Idea?</h2>
          <p className="text-muted-foreground text-lg pt-4">Research, work, a talk, or just something you want to ask. Write to me here, I read every message.</p>
          <div className="mt-8 lg:mt-auto lg:pt-10">
            <p className="text-sm text-muted-foreground">Or by email</p>
            <p className="flex flex-wrap items-center gap-x-3 text-lg sm:text-xl text-foreground">
              <a href={`mailto:${EMAIL}`} className="py-2 hover:text-primary">{EMAIL}</a>
              <button type="button" onClick={copy} aria-label="Copy the email address" className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-primary hover:underline underline-offset-4">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span></button>
            </p>
            <a href="https://topmate.io/ibrahim_qasmi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[48px] mt-4 px-5 rounded-lg border border-border text-foreground font-semibold hover:border-primary hover:text-primary transition-colors"><Calendar className="h-5 w-5" /> Book a session</a>
          </div>
        </div>

        {state === 'sent' ? (
          <div role="status" className="flex flex-col items-center justify-center text-center gap-3 py-12">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary"><Check className="h-7 w-7" /></span>
            <p className="text-2xl text-foreground">Message sent. Thank you!</p>
            <p className="text-muted-foreground">I read it and answer you by email.</p>
            <button type="button" onClick={() => setState('ready')} className="min-h-[44px] text-primary font-semibold hover:underline underline-offset-4">Write another one</button>
          </div>
        ) : (
          <form onSubmit={send} className="grid sm:grid-cols-2 gap-4">
            <label className="text-sm text-foreground">Your name<input name="name" required maxLength={100} autoComplete="name" className={`${field} mt-1.5`} /></label>
            <label className="text-sm text-foreground">Your email<input name="email" type="email" required maxLength={200} autoComplete="email" className={`${field} mt-1.5`} /></label>
            <label className="text-sm text-foreground sm:col-span-2">What is it about?<select name="topic" className={`${field} mt-1.5`}>{TOPICS.map(t => <option key={t}>{t}</option>)}</select></label>
            <label className="text-sm text-foreground sm:col-span-2">Your message<textarea name="message" required minLength={10} maxLength={5000} rows={5} className={`${field} mt-1.5 py-3 resize-y`} /></label>
            {/* For robots only */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="sm:col-span-2 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="submit" disabled={state === 'sending'} className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors"><Send className="h-5 w-5" /> {state === 'sending' ? 'Sending' : 'Send message'}</button>
              <p role="status" className="text-sm text-muted-foreground">{state === 'failed' && <>Sorry, this did not work. Please send your message to <a href={`mailto:${EMAIL}`} className="font-semibold text-primary hover:underline underline-offset-4">{EMAIL}</a>. Your text is still here.</>}</p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;
