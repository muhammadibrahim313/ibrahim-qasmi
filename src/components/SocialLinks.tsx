import topmateLogo from '@/assets/topmate-logo.jpg';
import { BRAND, LOGOS, WHITE_INSIDE } from '@/data/logos';

// The name chooses the logo and its colour (src/data/logos.ts). Only Topmate has a picture
const LINKS = [
  ['LinkedIn', 'https://www.linkedin.com/in/ibrahimqasmi313/'],
  ['GitHub', 'https://github.com/muhammadibrahim313'],
  ['Kaggle', 'https://kaggle.ibrahimqasmi.com/ibrahimqasimi'],
  ['Google Scholar', 'https://scholar.google.com/citations?user=vo4psiEAAAAJ'],
  ['Topmate', 'https://topmate.io/ibrahim_qasmi'],
  ['Medium', 'https://medium.com/@ibrahim313'],
  ['LeetCode', 'https://leetcode.com/u/Muhammad_Ibrahim_Qasmi/'],
  ['Devpost', 'https://devpost.com/oppoibrahim23'],
];

const Logo = ({ name }: { name: string }) => name === 'Topmate'
  ? <img src={topmateLogo} alt="" className="h-[22px] w-[22px] rounded-[5px]" />
  : <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-[22px] w-[22px]" style={{ color: BRAND[name] }}>{WHITE_INSIDE.includes(name) && <circle cx="12" cy="12" r="10.5" fill="#fff" />}<path d={LOGOS[name]} /></svg>;

const SocialLinks = () => (
  <>
    {/* Laptop: one slim bar at the right, the name comes out under the mouse */}
    <nav aria-label="My profiles" className="fixed right-3 xl:right-5 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col rounded-full border border-border bg-card/90 backdrop-blur-sm p-1.5">
      {LINKS.map(([name, url]) => (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="group relative flex h-11 w-11 items-center justify-center rounded-full outline-none hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-300">
          <span className="transition-transform duration-500 ease-out group-hover:scale-[1.18]"><Logo name={name} /></span>
          <span aria-hidden="true" className="pointer-events-none absolute right-full mr-3 translate-x-2 whitespace-nowrap rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold text-foreground opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">{name}</span>
        </a>
      ))}
    </nav>

    {/* Phone and tablet: the bar at the bottom */}
    <nav aria-label="My profiles" className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-card/95 backdrop-blur-md border-t border-border" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <div className="flex justify-around items-center px-1 py-1 max-w-md mx-auto">
        {LINKS.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="h-11 w-11 flex items-center justify-center rounded-full active:bg-primary/15 transition-colors duration-300"><Logo name={name} /></a>)}
      </div>
    </nav>
  </>
);

export default SocialLinks;
