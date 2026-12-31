/*
 * Short thoughts, newest first. The first one also shows in the bubble at my portrait.
 *   d  the day     t  the thought     u  where I wrote it first, if there is such a place
 *   p  photos with it, if there are any: [file in public/thoughts, what it shows]
 */
const LINKEDIN = 'https://www.linkedin.com/posts/ibrahimqasmi313_';
export const THOUGHTS: { d: string; t: string; u?: string; p?: [src: string, alt: string][] }[] = [
  { d: '1 January 2027, 12:43 at night', t: '2027 started, and I was still working. For me New Year is a day like the others: most of my work happens at night, when everything is quiet. No big promises this time. I open the laptop, and I continue.', p: [['/thoughts/cup-new-year.webp', 'My cup with the word hope in my hand, in front of the laptop at night']] },
  { d: '30 December 2026', t: 'My cup of tea says “hope”. Last year I wrote that hope is a discipline, and I still believe it. Some days you don’t know if the work will pay off. On those days, hope is what lifts you up.', u: 'https://www.linkedin.com/feed/update/urn:li:share:7411410306372976641/', p: [['/thoughts/cup-hope.webp', 'My cup of tea. It says hope, under a row of small hearts']] },
  { d: '30 December 2026', t: 'With AI, almost anyone can build almost anything. The gap is in how you think. So don’t only ask for the result. Ask it to explain, step by step.' },
  { d: '30 December 2026', t: 'Nobody is perfect, and everybody wastes time. Some days you bloom, some days you grow roots.' },
  { d: '30 December 2026', t: 'Winter evenings, and I am putting everything I have done in one place. When the next chance comes, I want to be ready.' },
  { d: '12 December 2026', t: 'By the time we opened the competition, I thought I knew that dataset pretty well. Then I got to read what everyone else had done with it.', u: 'https://www.linkedin.com/feed/update/urn:li:share:7537468514803245056/' },
  { d: '7 October 2026', t: 'Good mentorship is not really about giving someone the answer every time. It is about helping them understand enough that eventually they don’t need you for the next one.', u: 'https://www.linkedin.com/feed/update/urn:li:share:7513423977185366016/' },
  { d: '16 June 2026', t: 'Post when nobody likes it. Show up when nobody notices. Share your work when you think it is not good enough.', u: 'https://www.linkedin.com/feed/update/urn:li:share:7472471925982756865/' },
  { d: '4 June 2026', t: 'The days nobody cared. The uploads with zero views. The weeks where I questioned if any of it mattered. It all mattered.', u: LINKEDIN + 'rank-1-globally-on-kaggle-i-am-a-youngest-activity-7468230944433340419-kPrz', p: [['/thoughts/number-one.webp', 'Kaggle’s datasets ranking with my name in first place']] },
  { d: '17 May 2026', t: 'Your environment does not find you. You build it.', u: 'https://www.linkedin.com/feed/update/urn:li:share:7461709646559604736/' },
  { d: '1 May 2026', t: 'Doing research alone is hard. Not the technical part. The thinking part.', u: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7455960610841886720/' },
  { d: '6 April 2026', t: 'Days where I opened a notebook, stared at it, and closed it. But I still showed up.', u: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7446905756689444865/' },
  { d: '24 December 2025', t: 'Consistency is about returning, not about never failing.', u: 'https://www.linkedin.com/feed/update/urn:li:share:7409583400036270082/' },
  { d: '29 August 2025', t: 'I’ve seen people post their Times Square moments. Always thought “good for them, maybe someday.” That “someday” hits different.', u: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7367005967646969856/', p: [['/thoughts/times-square.webp', 'A billboard in Times Square, New York, with my portrait on it']] },
  { d: '24 May 2025', t: 'Your geographic location doesn’t define your potential.', u: LINKEDIN + 'legaltech-hackathonlife-startupjourney-ugcPost-7331974144508481536-xrcV/' },
  { d: '19 May 2025', t: 'We were late. Hungry. Tired. So I did the only logical thing. First I ate. Then I innovated.', u: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7330112042021945344/', p: [['/events/daira-1.jpg', 'The teams of my first on-site hackathon, at FAST University'], ['/events/daira-2.jpg', 'The lecture hall at FAST University during the hackathon']] },
  { d: '13 April 2025', t: 'What do you do when your dream is Stanford, but you’re coding from a small room in Pakistan? You build like you belong.', u: 'https://www.linkedin.com/posts/ibrahimqasmi313_%F0%9D%97%A6%F0%9D%98%81%F0%9D%97%AE%F0%9D%97%BB%F0%9D%97%B3%F0%9D%97%BC%F0%9D%97%BF%F0%9D%97%B1-%F0%9D%97%94%F0%9D%97%9C-%F0%9D%97%9F%F0%9D%97%AE%F0%9D%98%84-%F0%9D%97%9B%F0%9D%97%AE%F0%9D%97%B0%F0%9D%97%B8%F0%9D%97%AE-ugcPost-7317307243064967168--gNj/', p: [['/events/stanford-3.jpg', 'Teams at work in a lecture room at Stanford Law School'], ['/events/stanford-2.jpg', 'The prizes being announced in the hall at Stanford']] },
  { d: '7 April 2025', t: 'Solving puzzles and thinking, “Ibrahim is actually sitting in Harvard,” was a next-level feeling. But then I had to come back to reality. I’m here in Pakistan. 😅', u: 'https://www.linkedin.com/feed/update/urn:li:share:7314799666217259008/', p: [['/thoughts/harvard.webp', 'My certificate of Harvard CS50x Puzzle Day 2025']] },
  { d: '30 May 2024', t: 'Stay consistent, determined, motivated and trust yourself. You’ll be amazed at what you can achieve!', u: LINKEDIN + '1stpakistani-88th-python-share-7201843356413444098-rF8B/', p: [['/thoughts/grandmaster.webp', 'My Kaggle profile on the day of the third Grandmaster title']] },
];

/* Questions from visitors that I answered, newest first. They reach me by email, and only the ones I add here are public. */
export const ANSWERS: { d: string; q: string; a: string }[] = [];
