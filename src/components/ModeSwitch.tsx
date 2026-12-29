import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

/** Dark is the normal look. This button changes to light and back, and the browser remembers it (index.html reads it first). */
const ModeSwitch = () => {
  const [light, setLight] = useState(document.documentElement.dataset.mode === 'light');
  const change = () => {
    const next = light ? 'dark' : 'light';
    document.documentElement.dataset.mode = next;
    setLight(!light);
    try { localStorage.setItem('mode', next); } catch { /* it works without saving too */ }
  };
  return (
    <button type="button" onClick={change} aria-label={light ? 'Dark mode' : 'Light mode'} title={light ? 'Dark mode' : 'Light mode'} className="fixed z-30 top-7 right-3 sm:right-5 h-12 w-12 rounded-full border border-border bg-card text-foreground flex items-center justify-center hover:border-primary hover:text-primary">
      {light ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
    </button>
  );
};

export default ModeSwitch;
