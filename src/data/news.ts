/*
 * The news page, one line for each thing, oldest first in every year.
 *   d  month, as people read it      t  what happened     u  the link that shows it
 *   text  only for the big moments: they are written larger
 *   p  a picture, if the link itself is not one
 *   more  further pictures in a row below, each with its words
 */
export type NewsItem = { d: string; t: string; u: string; text?: string; p?: string; more?: [string, string][] };
export type Year = { year: string; title: string; list: NewsItem[] };

const LINKEDIN = 'https://www.linkedin.com/posts/ibrahimqasmi313_', PROOF = 'https://research.ibrahimqasmi.com/assets/', KAGGLE = 'https://kaggle.ibrahimqasmi.com/';

export const YEARS: Year[] = [
  { year: '2023', title: 'How it began', list: [
    { d: '', t: 'I started to learn data science with Codanics', u: 'https://www.youtube.com/@Codanics' },
    { d: '', t: 'I learned more with CampusX', u: 'https://www.youtube.com/@campusx-official' },
    { d: '', t: 'I joined Kaggle and published my first notebook. See the LinkedIn post where I wrote about it', u: LINKEDIN + '1stpakistani-88th-python-share-7201843356413444098-rF8B/' },
  ] },
  { year: '2024', title: 'From beginner to Grandmaster', list: [
    { d: 'January', t: 'My first job with data: health data analyst at Eminent Enterprise', u: 'https://www.linkedin.com/company/eminent-enterprise-pakistan/' },
    { d: 'February', t: 'My first two Kaggle titles: Expert in notebooks and in discussions', u: '/journey/2024-02-10.webp' },
    { d: 'March', t: 'Notebooks Master', text: 'I started as number 311 of 55,997. Six days later I was 199th, after 60 days in a row on Kaggle.', u: 'https://www.linkedin.com/feed/update/urn:li:share:7172026398709170176/', p: '/journey/2024-03-09.webp' },
    { d: 'April', t: 'Expert in datasets too', u: LINKEDIN + 'kaggle-datasetexpert-keeplearning-share-7183846370456264706-vCpI/' },
    { d: 'April', t: 'Master in datasets, notebooks and discussions', u: LINKEDIN + '3x-share-7189575829926924290-SKzj/' },
    { d: 'May', t: '3× Kaggle Grandmaster', text: 'The first from Pakistan and the 88th in the world. All three Grandmaster titles came in May.', u: LINKEDIN + '1stpakistani-88th-python-share-7201843356413444098-rF8B/', p: '/thoughts/grandmaster.webp' },
    { d: 'June', t: 'In the top 15 of Kaggle in notebooks, discussions and datasets', u: 'https://www.linkedin.com/feed/update/urn:li:share:7207460595510501377/' },
    { d: 'September', t: 'My first hackathon project: DataVue, an app that explores a dataset with you', u: 'https://github.com/muhammadibrahim313/DataVue' },
    { d: 'October', t: 'First place at the Cursor × Replit Hackathon', text: '109 teams and 836 people. We built PeriodCare.', u: LINKEDIN + 'hackathonchampions-techforchange-innovationunleashed-ugcPost-7275193524453568512-xaMk/' },
    { d: 'October', t: 'I joined Grinda.ai in South Korea as an AI engineer', u: 'https://grinda.ai' },
    { d: 'October', t: 'Round 2 of the Meta Hacker Cup', u: PROOF + 'proof-9.jpg' },
    { d: 'November', t: 'In the final of the Aria & Allegro Hackathon', text: 'Top 6 of 63 teams, with Pulse & Prism.', u: LINKEDIN + 'btaji-hackathonlife-weouthere-share-7262044200647462912-1_2t/' },
    { d: 'November', t: 'Bronze tier at UC Berkeley CALICO, with team BEta-Force', u: PROOF + 'proof-7.jpg' },
    { d: 'November', t: 'Second place at the WordSprint Hackathon', u: PROOF + 'proof-2.jpg' },
    { d: 'November', t: 'My first big talk: how to master Kaggle, at Data Fest 2024', u: PROOF + 'proof-data-seekho.jpg' },
    { d: 'December', t: 'The first online meeting of Kaggle Grandmasters from around the world, and I was one of them', u: 'https://www.linkedin.com/feed/update/urn:li:share:7269115925495181312/' },
    { d: 'December', t: '22nd in the world at Advent of Code', text: '25 days of puzzles. On the overall leaderboard I was 22nd, and second from Pakistan.', u: 'https://adventofcode.com/2024/leaderboard' },
    { d: 'December', t: 'I taught four workshops for people who start with data science', u: 'https://github.com/muhammadibrahim313/Start-Your-Data-Science-Journey' },
  ] },
  { year: '2025', title: 'Hackathons, teaching and Times Square', list: [
    { d: 'January', t: '65th at the MIT Informatics Tournament, of 500+ teams', u: PROOF + 'proof-10.jpg' },
    { d: 'February', t: 'Second place at AIstronauts, of 126 teams, with Humans to Mars', u: LINKEDIN + 'what-if-anyone-could-explore-mars-using-ai-share-7297660726217699328-uwl6/' },
    { d: 'February', t: 'First at ULEFUSA and second overall at the Generative AI Hackathon of Pak Angels, with Dr. Well', u: LINKEDIN + 'generativeai-healthcaretech-aihackathon-ugcPost-7304962276833333248-7aXh/' },
    { d: 'March', t: 'SPOT Connect, at a hackathon held during the Mobile World Congress in Barcelona', text: 'It looks for network failures before they happen. The event was hybrid.', u: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7302226125882064896/' },
    { d: 'March', t: 'Data scientist at Blu Whale Studios', text: 'A studio in the USA. I still work there, from Pakistan.', u: 'https://www.bluwhalestudios.com/' },
    { d: 'April', t: 'All 9 puzzles at Harvard CS50x Puzzle Day', u: 'https://www.linkedin.com/feed/update/urn:li:share:7314799666217259008/', p: '/thoughts/harvard.webp' },
    { d: 'April', t: 'LLM x Law Hackathon at Stanford', text: 'With Legal Buddy. One of us was in this room, three of us joined from Pakistan.', u: 'https://lnkd.in/p/d3sZtV2d', p: '/events/stanford-2.jpg' },
    { d: 'May', t: 'Agentic Startup RAG-a-thon in Palo Alto, by application only', u: 'https://lnkd.in/p/d4r35aVZ', p: '/events/ragathon-3.jpg' },
    { d: 'August', t: 'Second place at the Women’s Health Hackathon', text: 'With Team B-taji and HerPeriod.', u: '/certificates/womens-health-result.jpg' },
    { d: 'August', t: 'On a billboard in Times Square', text: 'Topmate showed me in New York as one of its top 0.1% mentors.', u: '/events/times-square-side.webp' },
    { d: 'August', t: 'Most liked post of 785 teams at Co-Creating with GPT-5', u: PROOF + 'proof-5.jpg' },
    { d: 'August', t: 'I trained engineers for the Pakistan Engineering Council, 2,000+ in the course', u: LINKEDIN + 'generativeai-pec-aieducation-share-7400049963289788419-l-JQ/' },
    { d: 'September', t: 'Mentor for 65 teams in 48 hours, at the hackathon of the Pakistan Engineering Council', u: 'https://lnkd.in/p/dmK_dVuT' },
    { d: 'October', t: 'Talks about AI agents at UET Lahore and ITU', u: PROOF + 'proof-uet.jpg' },
    { d: 'October', t: 'Asters Achievement Award at AsterHacks, with TechFlow AI', u: PROOF + 'proof-asterhacks.jpg' },
    { d: 'October', t: 'My own hackathon: WebMind, with 256 people', u: 'https://webmind-innovation-hackathon.devpost.com/' },
    { d: 'November', t: 'Judge and mentor at the hackathon of the Higher Education Commission, 330+ projects', u: LINKEDIN + 'generativeai-hec-hackathon-share-7399653131216871424-JH6C/' },
    { d: 'November', t: '20th of 3,724 teams in Predicting Loan Payback on Kaggle', u: KAGGLE + 'competitions/playground-series-s5e11' },
    { d: 'December', t: '100 days of showing up on Kaggle', u: 'https://www.linkedin.com/feed/update/urn:li:share:7409583400036270082/' },
  ] },
  { year: '2026', title: 'Research, and number one in the world', list: [
    { d: 'January', t: 'First place on Kaggle, of 164 teams', text: 'The Social Media Extremism Detection Challenge. Our paper began here.', u: KAGGLE + 'competitions/social-media-extremism-detection-challenge' },
    { d: 'January', t: 'Empty Jar, my small app for the good moments of a year', u: 'https://empty-jar.ibrahimqasmi.com/' },
    { d: 'January', t: 'Silver medal in CSIRO Image2Biomass, 33rd of 3,802 teams', u: KAGGLE + 'competitions/csiro-biomass' },
    { d: 'March', t: 'Silver medal in the Deep Past Challenge, for translating Akkadian', u: KAGGLE + 'competitions/deep-past-initiative-machine-translation' },
    { d: 'March', t: '5th in datasets and 10th in notebooks on Kaggle', u: 'https://www.linkedin.com/feed/update/urn:li:share:7439809731218558977/' },
    { d: 'March', t: 'dsbro, my own Python package, is on PyPI', u: 'https://pypi.org/project/dsbro/' },
    { d: 'April', t: 'Silver medal for finding forged images in research', u: KAGGLE + 'competitions/recodai-luc-scientific-image-forgery-detection' },
    { d: 'April', t: 'All 9 puzzles again at Harvard CS50x Puzzle Day', u: 'https://www.linkedin.com/feed/update/urn:li:share:7454807938944208896/', p: '/certificates/cs50-2026.jpg' },
    { d: 'May', t: 'Judge again for the Higher Education Commission, 400+ projects', u: '/certificates/hec.jpg' },
    { d: 'May', t: '4th in the AI for Children Challenge at CVPR 2026', u: 'https://www.linkedin.com/feed/update/urn:li:share:7465040277368492032/' },
    { d: 'May', t: 'I built my own small Kaggle: notebooks that run on Kubernetes', u: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7466838741043634176/' },
    { d: 'June', t: 'Invited as a contributor to the CVPR 2026 workshop on computer vision for children', text: 'My report was accepted there too. I joined on Zoom from Pakistan, with speakers from Stanford, EPFL and Google DeepMind.', u: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7468521200521203713/', p: '/events/cvpr-2026-workshop.webp', more: [
      ['/events/cvpr-2026-hospital.webp', 'A talk about medical models that get weaker in a new hospital'],
      ['/events/cvpr-2026-pixels.webp', 'The talk Seeing without Pixels, by Dima Damen'],
      ['/events/cvpr-2026-panel.webp', 'The panel: can AI agents support the care of children?'],
    ] },
    { d: 'June', t: 'Number one in the world', text: 'In Kaggle Datasets, two years after my third Grandmaster title.', u: 'https://kaggle.ibrahimqasmi.com/journey', p: '/thoughts/number-one.webp' },
    { d: 'July', t: 'Silver medal in NeuroGolf 2026, 26th of 2,900+ teams', u: 'https://www.kaggle.com/certification/competitions/ibrahimqasimi/neurogolf-2026' },
    { d: 'July', t: 'Finished the Aspire Leaders Program, nine weeks about leadership', u: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7481250798665007105/' },
    { d: 'July', t: 'Six weeks of free research lessons in Urdu, every session recorded', u: 'https://www.linkedin.com/feed/update/urn:li:share:7487660694058901504/' },
    { d: 'August', t: 'The organisers of the CVPR gait challenge describe our method: 2nd in gait scoring', u: 'https://arxiv.org/abs/2608.00356' },
    { d: 'August', t: 'Five preprints in one month, on ECGs, children’s gait and language models', u: 'https://research.ibrahimqasmi.com/#papers-list' },
    { d: 'October', t: 'Section leader at Code in Place, the Python course of Stanford', u: 'https://www.linkedin.com/feed/update/urn:li:share:7513423977185366016/' },
    { d: 'October', t: 'The $1,000 Solafune Award, for our work on rain seen from space', text: 'With Zulqarnain Ali. We also got a bronze medal there.', u: 'https://www.linkedin.com/feed/update/urn:li:share:7516337687306584064/' },
    { d: 'October', t: 'Bronze medal on Kaggle in Kaggriculture, with an AI agent that runs a farm', u: 'https://www.linkedin.com/feed/update/urn:li:share:7517025745391558656/' },
    { d: 'November', t: 'Published in Scientific Reports', text: 'Our paper on extremist posts, and when to trust the model that finds them.', u: 'https://doi.org/10.1038/s41598-026-80011-4' },
    { d: 'November', t: 'Local judge at the NASA Space Apps Challenge', u: 'https://research.ibrahimqasmi.com/assets/proof-nasa-2026.jpg' },
    { d: 'December', t: 'Our own competition OBSCURA ended: 210 people on Devpost, 88 teams on Kaggle', u: 'https://www.linkedin.com/feed/update/urn:li:share:7535504246310522880/' },
    { d: 'December', t: 'Nominee for Creator of the Year 2026', u: 'https://www.linkedin.com/feed/update/urn:li:share:7533507646092402688/' },
    { d: 'December', t: 'I taught Python for BioSkillz: pandas, Git and GitHub', u: 'https://www.linkedin.com/feed/update/urn:li:share:7536598957431558144/' },
    { d: 'December', t: 'I am one of the judges of the Teens in AI Global Challenge 2027', u: 'https://teens-in-ai.devpost.com/' },
    { d: 'December', t: 'This website is new, and it has a page with my services', u: '/services' },
    { d: 'December', t: 'Chai with Ibrahim: a free call of 23 minutes, for any question', u: 'https://topmate.io/ibrahim_qasmi/1438919' },
  ] },
  { year: '2027', title: 'It goes on', list: [
    { d: 'January', t: 'Published in the journal Information: AI that explains skin lesions', text: 'My first journal paper as first author. The model reads photos of skin lesions and writes a short report with the signs doctors use.', u: 'https://www.mdpi.com/2078-2489/18/1/32' },
  ] },
];
