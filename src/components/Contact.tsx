import { useState } from 'react';
import { Calendar, Check, Copy, Mail } from 'lucide-react';

const EMAIL = 'ibrahimqasmi00@gmail.com';
// What people write about. The choice becomes the subject of the email
const TOPICS = ['Research together', 'Work or a project', 'Consultation', 'Judging or a talk', 'Mentoring', 'Just a question'];

const Contact = () => {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [copied, setCopied] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied('Copied'); } catch { setCopied('Please copy it by hand'); }
    setTimeout(() => setCopied(''), 2500);
  };
  const button = 'inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg font-semibold transition-colors';

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-5xl mx-auto rounded-2xl border border-border bg-card/60 px-5 py-9 sm:px-12 sm:py-14 text-center">
        <h2 className="text-3xl md:text-4xl text-foreground">Let's Connect</h2>
        <p className="text-muted-foreground text-lg pt-4 max-w-2xl mx-auto">
          Do you want to do research with me, work with me, or ask me something? Choose what it is about and write to me.
        </p>

        <div role="group" aria-label="What is it about?" className="flex flex-wrap justify-center gap-2 mt-8">
          {TOPICS.map(name => (
            <button key={name} type="button" aria-pressed={topic === name} onClick={() => setTopic(name)} className={`min-h-[44px] px-4 rounded-full border text-sm font-medium transition-colors ${topic === name ? 'bg-primary/15 border-primary text-primary' : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'}`}>{name}</button>
          ))}
        </div>

        <p className="mt-9 text-xl sm:text-3xl text-foreground break-all select-all">{EMAIL}</p>

        <div className="flex flex-wrap justify-center gap-3 mt-6">
          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(topic)}`} className={`${button} bg-primary text-primary-foreground hover:bg-primary/90`}><Mail className="h-5 w-5" /> Send email</a>
          <button type="button" onClick={copy} className={`${button} border border-primary text-primary hover:bg-primary/10`}>{copied === 'Copied' ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />} <span aria-live="polite">{copied || 'Copy email'}</span></button>
          <a href="https://topmate.io/ibrahim_qasmi" target="_blank" rel="noopener noreferrer" className={`${button} border border-border text-foreground hover:border-primary hover:text-primary`}><Calendar className="h-5 w-5" /> Book a session</a>
        </div>
        <p className="text-sm text-muted-foreground mt-7">I use what you send only to answer you.</p>
      </div>
    </section>
  );
};

export default Contact;
