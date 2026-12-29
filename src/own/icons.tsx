// Small pictures for the tabs and the marks in front of a result. All drawn here, in the colours of the big drawings.
import { SVGProps } from 'react';
const P = (p: SVGProps<SVGPathElement>) => <path {...p} />;
const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const ICONS = {
  story: <><P d="M4 20.4 5.3 15 9 18.9z" fill="#f4e6cb" /><P d="M5.3 15 15 5.2 18.8 9 9 18.9z" fill="#f7b940" /><P d="m15 5.2 1.6-1.6a2 2 0 0 1 2.8 0l1 1a2 2 0 0 1 0 2.8L18.8 9z" fill="#f0714f" /><P d="M4 20.4 4.6 18l1.8 1.8z" fill="#5b6a8a" /></>,
  kaggle: <><P d="M5.5 1.5h5L13 9H8.6z" fill="#f0714f" /><P d="M18.5 1.5h-5L11 9h4.4z" fill="#4590c0" /><circle cx="12" cy="15.6" r="6.9" fill="#f7b940" /><circle cx="12" cy="15.6" r="4.3" fill="#d57f27" /></>,
  hackathons: <><P d="M8.2 1h7.6l-2.4 5.4h-2.8z" fill="#4590c0" /><rect x="4" y="5.4" width="16" height="17" rx="2.6" fill="#f0714f" /><rect x="9.6" y="7.2" width="4.8" height="1.7" rx=".85" fill="#131926" /><circle cx="12" cy="13.2" r="2.5" fill="#fdf8ec" /><P d="M7.4 20c0-4.8 9.2-4.8 9.2 0z" fill="#fdf8ec" /></>,
  projects: <><P d="m2.6 7.6 9.4 4V22l-9.4-4.3z" fill="#d79f66" /><P d="m21.4 7.6-9.4 4V22l9.4-4.3z" fill="#a56c3c" /><P d="M12 3.4 21.4 7.6 12 11.6 2.6 7.6z" fill="#efc08a" /><P d="m7 5.6 9.6 4.1v4l-2.3 1v-4L4.8 6.6z" fill="#fdf8ec" /></>,
  work: <><P d="M8.4 7V5.2A2.2 2.2 0 0 1 10.6 3h2.8a2.2 2.2 0 0 1 2.2 2.2V7" stroke="#8292a8" strokeWidth="2" {...line} /><rect x="2.4" y="6.4" width="19.2" height="14.4" rx="2.6" fill="#4590c0" /><P d="M2.4 12.6V9A2.6 2.6 0 0 1 5 6.4h14A2.6 2.6 0 0 1 21.6 9v3.6z" fill="#9ad3ea" /><rect x="10.2" y="10.8" width="3.6" height="4" rx="1" fill="#f7b940" /></>,
  teaching: <><P d="m8 15-2 7M16 15l2 7" stroke="#a56c3c" strokeWidth="2" {...line} /><rect x="2" y="2.6" width="20" height="14.4" rx="2" fill="#d79f66" /><rect x="4" y="4.6" width="16" height="10.4" rx="1" fill="#1c7479" /><P d="m7 12.2 2.5-5 2.5 5M8 10.6h3M14.4 8.4h3M14.4 11.4h2" stroke="#fdf8ec" strokeWidth="1.4" {...line} /></>,
  mentoring: <><P d="M9 2.4c-1 1.2 1 1.8 0 3M13 2.4c-1 1.2 1 1.8 0 3" stroke="#8292a8" strokeWidth="1.4" {...line} /><P d="M17 10.4c4-.8 4 5.2-.6 4.8" stroke="#b93f38" strokeWidth="1.8" {...line} /><P d="M4.6 8h12.8c.2 6-1.8 10-6.4 10S4.4 14 4.6 8z" fill="#f0714f" /><ellipse cx="11" cy="8.2" rx="6.4" ry="1.5" fill="#d79f66" /><ellipse cx="11" cy="20" rx="9" ry="1.9" fill="#b93f38" /></>,
  crew: <><circle cx="6.2" cy="8.4" r="3" fill="#d79f66" /><P d="M1 20c0-8.4 10.4-8.4 10.4 0z" fill="#a87cc4" /><circle cx="17.8" cy="8.4" r="3" fill="#e8bd8c" /><P d="M12.6 20c0-8.4 10.4-8.4 10.4 0z" fill="#f7b940" /><circle cx="12" cy="9.6" r="3.5" fill="#d79f66" /><P d="M8.4 9.2C8 4 16 4 15.6 9.2c-1.8-1.6-5.2-1.6-7.2 0z" fill="#2a3551" /><P d="M5.6 22c0-9.4 12.8-9.4 12.8 0z" fill="#3bb3a8" /></>,
  research: <><P d="M4.6 1.8h10.6l4.2 4.2v16.2H4.6z" fill="#f4e6cb" /><P d="m15.2 1.8 4.2 4.2h-4.2z" fill="#cfae7c" /><P d="M7.6 8.4h6M7.6 18.6h8.8M7.6 15.8h8.8" stroke="#5b6a8a" strokeWidth="1.4" {...line} /><P d="m7.6 12.8 2.4-2 2 1.4 4.2-3" stroke="#f0714f" strokeWidth="1.7" {...line} /></>,
  articles: <><P d="M4.6 4.2A2.8 2.8 0 0 1 7.4 1.4h12v16.8h-12a2.8 2.8 0 0 0-2.8 2.8z" fill="#a87cc4" /><P d="M4.6 20.4a2.2 2.2 0 0 1 2.2-2.2h12.6v4.4H6.8a2.2 2.2 0 0 1-2.2-2.2z" fill="#fdf8ec" /><rect x="8.4" y="5" width="7.6" height="4.4" rx=".6" fill="#f4e6cb" /></>,
  studies: <><P d="M6.4 11v5.4c0 3 11.2 3 11.2 0V11z" fill="#4590c0" /><P d="M12 4 23 9.4 12 14.8 1 9.4z" fill="#5b6a8a" /><P d="M20.4 10.6v5.6" stroke="#f7b940" strokeWidth="1.5" {...line} /><circle cx="20.4" cy="17.6" r="1.6" fill="#f7b940" /></>,
  words: <><P d="M5 3h14a3 3 0 0 1 3 3v8.4a3 3 0 0 1-3 3h-7L6.6 22v-4.6H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z" fill="#f6b3a6" /><P d="M7 12.8c-1.4-3 .4-5.4 3-6-.7.8-1 1.6-.9 2.3 2 .2 2 3.8-.1 4-.8.1-1.6 0-2-.3zM13.4 12.8c-1.4-3 .4-5.4 3-6-.7.8-1 1.6-.9 2.3 2 .2 2 3.8-.1 4-.8.1-1.6 0-2-.3z" fill="#b93f38" /></>,
  contact: <><rect x="1.8" y="4.6" width="20.4" height="15" rx="2.2" fill="#9ad3ea" /><P d="m2.4 6 9.6 7.4L21.6 6A2.2 2.2 0 0 0 20 4.6H4A2.2 2.2 0 0 0 2.4 6z" fill="#4590c0" /><circle cx="12" cy="12.6" r="2.3" fill="#f0714f" /></>,
  sun: <><circle cx="12" cy="12" r="4.8" fill="#f7b940" /><P d="M12 2v2.6M12 19.4V22M2 12h2.6M19.4 12H22M4.9 4.9l1.9 1.9M17.2 17.2l1.9 1.9M4.9 19.1l1.9-1.9M17.2 6.8l1.9-1.9" stroke="#f7b940" strokeWidth="2" {...line} /></>,
  moon: <P d="M20.6 14.4A9 9 0 0 1 9.6 3.4a9 9 0 1 0 11 11z" fill="#5b6a8a" />,
};
export type IconName = keyof typeof ICONS;
export const Icon = ({ name, size = 22 }: { name: IconName; size?: number }) => <svg className="ico" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">{ICONS[name]}</svg>;

const medal = (a: string, b: string) => <><P d="M3 0h4l2 5H5.6zM13 0H9L7 5h3.4z" fill="#5b6a8a" /><circle cx="8" cy="10.4" r="5.4" fill={a} /><circle cx="8" cy="10.4" r="3" fill={b} /></>;
const MARKS = {
  cup: <><P d="M4 3.4C.4 3 .8 8.6 5 8.4M12 3.4c3.6-.4 3.2 5.2-1 5" stroke="#d57f27" strokeWidth="1.7" {...line} /><P d="M3.6 1h8.8c0 5.4-1 8.6-4.4 9-3.4-.4-4.4-3.6-4.4-9z" fill="#f7b940" /><P d="M7 9.6h2l.5 3h-3z" fill="#d57f27" /><rect x="4.4" y="12.4" width="7.2" height="2.8" rx=".8" fill="#8292a8" /></>,
  gold: medal('#f7b940', '#d57f27'), silver: medal('#c9d3df', '#8292a8'), bronze: medal('#d79f66', '#a56c3c'),
  star: <P d="m8 .8 2.2 4.7 5.1.6-3.8 3.5 1 5.1L8 12.2l-4.5 2.5 1-5.1L.7 6.1l5.1-.6z" fill="#f7b940" />,
  play: <><circle cx="8" cy="8" r="7.4" fill="var(--c)" /><P d="M6.2 4.8v6.4L11.6 8z" fill="var(--bg)" /></>,
  page: <><P d="M2.6.8h7.2l3.6 3.6v10.8H2.6z" fill="#cfae7c" /><P d="M5 7.4h6M5 10h6M5 12.4h3.6" stroke="#2a3551" strokeWidth="1.2" {...line} /></>,
  check: <><circle cx="8" cy="8" r="7.4" fill="#55903f" /><P d="m4.8 8.2 2.2 2.4 4.2-5" stroke="#fdf8ec" strokeWidth="1.8" {...line} /></>,
  leaf: <P d="M7.6 15.4C7.6 9 4.6 7 1 6.4 1 11 3.6 13.6 7.6 13.4V15.4h.9v-4c5 .3 6.7-3.6 6.7-8.6-4.6 0-7.4 2.4-7.6 7z" fill="var(--c)" />,
};
export const Mark = ({ name }: { name: keyof typeof MARKS }) => <svg className="mark" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">{MARKS[name]}</svg>;
/** An arrow that shows a link leaves the page */
export const Out = () => <svg className="out" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
