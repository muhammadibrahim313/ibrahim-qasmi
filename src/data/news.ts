import grandmaster from '@/assets/kagglegm.jpg';
import periodcare from '@/assets/projects/periodcare.jpg';
import prism from '@/assets/projects/pulse-prism.jpg';
import newyork from '@/assets/newyork.jpg';
import womensHealth from '@/assets/womens_health_hackathon.jpg';
import first from '@/assets/journey/2026-06-04.webp';
import phone from '@/assets/kaggle/unsplash/06-extremism.jpg';
import extremism from '@/assets/kaggle-competitions/extremism-detection.png';

/*
 * The news page, one line for each thing, oldest first in every year.
 *   d  month, as people read it      t  what happened     u  the link that shows it
 *   text and pic  only for the three big moments of a year
 */
export type NewsItem = { d: string; t: string; u: string; text?: string; pic?: string; alt?: string };
export type Year = { year: string; title: string; story?: string; list: NewsItem[] };

const LINKEDIN = 'https://www.linkedin.com/posts/ibrahimqasmi313_', PROOF = 'https://research.ibrahimqasmi.com/assets/', KAGGLE = 'https://kaggle.ibrahimqasmi.com/';

export const YEARS: Year[] = [
  { year: '2023', title: 'How it began', story: 'I was studying IT in Sahiwal, and I was curious. I learned data science from videos. Then I found Kaggle. My first notebook took me two days, and I still remember it.', list: [
    { d: '', t: 'I started to learn data science with Codanics', u: 'https://www.youtube.com/@Codanics' },
    { d: '', t: 'I learned more with CampusX', u: 'https://www.youtube.com/@campusx-official' },
    { d: '', t: 'I joined Kaggle and published my first notebook. See the LinkedIn post where I wrote about it', u: LINKEDIN + '1stpakistani-88th-python-share-7201843356413444098-rF8B/' },
  ] },
  { year: '2024', title: 'From beginner to Grandmaster', story: 'At the start of April I had no title at all. At the end of May I had three Grandmaster titles. Then I wanted to build things, so I went to my first hackathons.', list: [
    { d: 'April', t: 'My first Kaggle title: Datasets Expert', u: LINKEDIN + 'kaggle-datasetexpert-keeplearning-share-7183846370456264706-vCpI/' },
    { d: 'April', t: 'Master in datasets, notebooks and discussions', u: LINKEDIN + '3x-share-7189575829926924290-SKzj/' },
    { d: 'May', t: '3× Kaggle Grandmaster', text: 'The first from Pakistan and the 88th in the world with all three titles, 50 days after my first one.', pic: grandmaster, alt: 'My Kaggle profile with three Grandmaster titles', u: LINKEDIN + '1stpakistani-88th-python-share-7201843356413444098-rF8B/' },
    { d: 'September', t: 'My first hackathon project: DataVue, an app that explores a dataset with you', u: 'https://github.com/muhammadibrahim313/DataVue' },
    { d: 'October', t: 'First place at the Cursor × Replit Hackathon', text: '109 teams and 836 people. We built PeriodCare.', pic: periodcare, alt: 'Cover of PeriodCare', u: LINKEDIN + 'hackathonchampions-techforchange-innovationunleashed-ugcPost-7275193524453568512-xaMk/' },
    { d: 'October', t: 'Round 2 of the Meta Hacker Cup', u: PROOF + 'proof-9.jpg' },
    { d: 'November', t: 'In the final of the Aria & Allegro Hackathon', text: 'Top 6 of 63 teams, with Pulse & Prism.', pic: prism, alt: 'Cover of Pulse and Prism', u: LINKEDIN + 'btaji-hackathonlife-weouthere-share-7262044200647462912-1_2t/' },
    { d: 'November', t: 'Second place at the WordSprint Hackathon', u: PROOF + 'proof-2.jpg' },
    { d: 'November', t: 'My first big talk: how to master Kaggle, at Data Fest 2024', u: PROOF + 'proof-data-seekho.jpg' },
    { d: 'December', t: 'Second in Pakistan at Advent of Code', u: PROOF + 'proof-11.jpg' },
    { d: 'December', t: 'I taught four workshops for people who start with data science', u: 'https://github.com/muhammadibrahim313/Start-Your-Data-Science-Journey' },
  ] },
  { year: '2025', title: 'Hackathons, teaching and Times Square', story: 'A year of teams. We built through the night, I taught my own classes, and in August my face was on a billboard in New York.', list: [
    { d: 'February', t: 'Second place at AIstronauts, of 126 teams, with Humans to Mars', u: LINKEDIN + 'what-if-anyone-could-explore-mars-using-ai-share-7297660726217699328-uwl6/' },
    { d: 'February', t: 'First at ULEFUSA and second overall at the Generative AI Hackathon of Pak Angels, with Dr. Well', u: LINKEDIN + 'generativeai-healthcaretech-aihackathon-ugcPost-7304962276833333248-7aXh/' },
    { d: 'April', t: 'LLM x Law Hackathon at Stanford', text: 'With Legal Buddy. One of us was in this room, three of us joined from Pakistan.', pic: '/events/stanford-2.jpg', alt: 'The room of the hackathon at Stanford, with a speaker in front', u: 'https://lnkd.in/p/d3sZtV2d' },
    { d: 'August', t: 'Second place at the Women’s Health Hackathon', text: 'With Team B-taji and HerPeriod.', pic: womensHealth, alt: 'Women’s Health Hackathon', u: '/certificates/womens-health-result.jpg' },
    { d: 'August', t: 'On a billboard in Times Square', text: 'Topmate showed me in New York as one of its top 0.1% mentors.', pic: newyork, alt: 'Billboards in Times Square, one of them shows my Topmate profile', u: newyork },
    { d: 'August', t: 'Most liked post of 785 teams at Co-Creating with GPT-5', u: PROOF + 'proof-5.jpg' },
    { d: 'August', t: 'I trained engineers for the Pakistan Engineering Council, 2,000+ in the course', u: LINKEDIN + 'generativeai-pec-aieducation-share-7400049963289788419-l-JQ/' },
    { d: 'October', t: 'My own hackathon: WebMind, with 256 people', u: 'https://webmind-innovation-hackathon.devpost.com/' },
    { d: 'November', t: 'Judge and mentor at the hackathon of the Higher Education Commission, 330+ projects', u: LINKEDIN + 'generativeai-hec-hackathon-share-7399653131216871424-JH6C/' },
  ] },
  { year: '2026', title: 'Research, and number one in the world', story: 'A first place on Kaggle became a paper, and the paper came out in Scientific Reports. In between, my datasets reached number one in the world.', list: [
    { d: 'January', t: 'First place on Kaggle, of 164 teams', text: 'The Social Media Extremism Detection Challenge. Our paper began here.', pic: extremism, alt: 'Certificate of the first place in the Social Media Extremism Detection Challenge', u: KAGGLE + 'competitions/social-media-extremism-detection-challenge' },
    { d: 'January', t: 'Silver medal in CSIRO Image2Biomass, 33rd of 3,802 teams', u: KAGGLE + 'competitions/csiro-biomass' },
    { d: 'March', t: 'Silver medal in the Deep Past Challenge, for translating Akkadian', u: KAGGLE + 'competitions/deep-past-initiative-machine-translation' },
    { d: 'April', t: 'Silver medal for finding forged images in research', u: KAGGLE + 'competitions/recodai-luc-scientific-image-forgery-detection' },
    { d: 'June', t: 'Number one in the world', text: 'In Kaggle Datasets, two years after my third Grandmaster title.', pic: first, alt: 'The Kaggle ranking for datasets with me in first place', u: 'https://kaggle.ibrahimqasmi.com/journey' },
    { d: 'July', t: 'Silver medal in NeuroGolf 2026, 26th of 2,900+ teams', u: 'https://www.kaggle.com/certification/competitions/ibrahimqasimi/neurogolf-2026' },
    { d: 'August', t: 'The organisers of the CVPR gait challenge describe our method: 2nd in gait scoring', u: 'https://arxiv.org/abs/2608.00356' },
    { d: 'August', t: 'Five preprints in one month, on ECGs, children’s gait and language models', u: 'https://research.ibrahimqasmi.com/#papers-list' },
    { d: 'November', t: 'Published in Scientific Reports', text: 'Our paper on extremist posts, and when to trust the model that finds them.', pic: phone, alt: 'A phone with social media apps', u: 'https://doi.org/10.1038/s41598-026-80011-4' },
    { d: 'November', t: 'Local judge at the NASA Space Apps Challenge', u: 'https://research.ibrahimqasmi.com/assets/proof-nasa-2026.jpg' },
    { d: 'December', t: 'I am one of the judges of the Teens in AI Global Challenge 2027', u: 'https://teens-in-ai.devpost.com/' },
  ] },
];
