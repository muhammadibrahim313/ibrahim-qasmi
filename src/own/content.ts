// All texts and links of the page. Every group is a plain list: add a line and a new card appears.
const files = import.meta.glob('./{art,pics}/*.webp', { eager: true, import: 'default' }) as Record<string, string>;
/** a drawing */
export const art = (n: string) => files[`./art/${n}.webp`];
/** a photo or a screenshot */
export const pic = (n: string) => files[`./pics/${n}.webp`];
/** the pictures of the contests in full size, opened with a click */
const proofs = import.meta.glob('../assets/{meta_hacker_cup,certificate_calcio_fall_24,mit_infornatics,certificates_harvard,advent}.{jpg,jpeg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const proof = (n: string) => proofs[`../assets/${n}`];

export type Link = [string, string];
export type Mark = 'cup' | 'gold' | 'silver' | 'bronze' | 'star' | 'play' | 'page' | 'check' | 'leaf';
export type Card = { t: string; to: string; art?: string; mark?: Mark; top?: string; text?: string; links?: Link[] };

const GH = 'https://github.com/muhammadibrahim313/', LP = 'https://www.linkedin.com/posts/ibrahimqasmi313_', KC = 'https://www.kaggle.com/certification/competitions/ibrahimqasimi/', KW = 'https://www.kaggle.com/competitions/', M = 'https://medium.com/@ibrahim313/', KS = 'https://kaggle.ibrahimqasmi.com/', YT = 'https://www.youtube.com/watch?v=', PF = 'https://research.ibrahimqasmi.com/assets/proof-';

export const L = { book: 'https://topmate.io/ibrahim_qasmi', cv: 'https://drive.google.com/file/d/1sLtg4vr4zjvbf39W14sOC_6MCJDpY7ni/view?usp=sharing', mail: 'oppoibrahim23@gmail.com', kaggle: KS, research: 'https://research.ibrahimqasmi.com/', github: 'https://github.com/muhammadibrahim313', medium: 'https://medium.com/@ibrahim313', crew: 'https://btaji-crew.ibrahimqasmi.com/', join: 'https://chat.whatsapp.com/LYWuNFqjhZs9CNRGdCgfJG' };
export const PROFILES: Link[] = [['GitHub', L.github], ['LinkedIn', 'https://www.linkedin.com/in/ibrahimqasmi313/'], ['Kaggle', L.kaggle], ['Google Scholar', 'https://scholar.google.com/citations?user=vo4psiEAAAAJ'], ['ORCID', 'https://orcid.org/0009-0006-5392-0873'], ['Hugging Face', 'https://huggingface.co/Ibrahim313'], ['Medium', L.medium], ['Devpost', 'https://devpost.com/oppoibrahim23'], ['LeetCode', 'https://leetcode.com/u/Muhammad_Ibrahim_Qasmi/'], ['YouTube', 'https://www.youtube.com/@Btajicrew'], ['Linktree', 'https://linktr.ee/ibrahim_qasmi'], ['Facebook', 'https://web.facebook.com/profile.php?id=61560872765839']];

/** Shown until the list of the research site has loaded, or when it can not be reached */
export const NEWS = [
  { y: 'December 2026', t: 'I am one of the judges of the Teens in AI Global Challenge 2027', u: 'https://teens-in-ai.devpost.com/' },
  { y: 'November 2026', t: 'Our paper on extremist posts is out in Scientific Reports', u: 'https://doi.org/10.1038/s41598-026-80011-4' },
  { y: 'November 2026', t: 'Local judge at the NASA Space Apps Challenge', u: 'https://research.ibrahimqasmi.com/assets/proof-nasa-2026.jpg' },
];

/** The story. Taken from my own posts, see records/posts.md in the private repository. */
export const SHORT = [
  'My first Kaggle notebook took me two days, because everything was new. Less than a year later I was a Kaggle Grandmaster in three categories, at 19, and the first from Pakistan to do that.',
  'Today I work as a data scientist, build AI apps, write papers about medical images and language models, and teach what I learn, often in Urdu.',
];
export const LONG: [string, string][] = [
  ['Two days for one notebook', 'I was studying Information Technology in Sahiwal, and I wanted to get better at what I do. I found the Python videos of Dr. Muhammad Aammar Tufail and joined his six-month course at Codanics. That is how I discovered Kaggle and published my first notebook. It took me two days, because everything was new to me.'],
  ['Fifty days', 'On 10 April 2024 I became a Datasets Expert, in place 392. Eleven days later I was a Master in two categories, and soon in three. On 1 May came the first Grandmaster title, on 7 May the second and on 30 May the third. I was 19, the first person from Pakistan with all three, and the 88th in the world.'],
  ['The part nobody sees', 'I remember the days nobody cared. The uploads with zero views. The weeks when I questioned if any of it mattered. I kept publishing: maps, finance, language, security, space, health. In June 2026 my datasets were number one in the world. It all mattered.'],
  ['In teams', 'Since then I have entered more than fifty hackathons and competitions, and won prizes at seven hackathons. In April 2025 our team took part at Stanford: Rosanna was in the hall, and three of us worked from Pakistan.'],
  ['Passing it on', 'I learned Python from videos that someone made for others. Now I teach too: engineers at the Pakistan Engineering Council, students at iCodeGuru, and everyone who joins BTAJI Crew, the community I started, where the lessons about research are in Urdu.'],
  ['Now', 'I work at Blue Whale Studios, and my final project at university looks for aneurysms in brain scans. The goal is simple: number one in everything.'],
];
export const QUOTE = { text: 'The days nobody cared. The uploads with zero views. The weeks where I questioned if any of it mattered. It all mattered.', from: 'My post when I became number one, 4 June 2026', to: LP + 'rank-1-globally-on-kaggle-i-am-a-youngest-activity-7468230944433340419-kPrz' };

/** date, title, place, the post I wrote that day, and where if it is not Datasets */
export const JOURNEY: [string, string, string, string, string?][] = [
  ['10 April 2024', 'Datasets Expert', '392nd', LP + 'kaggle-datasetexpert-keeplearning-share-7183846370456264706-vCpI/'],
  ['21 April 2024', '2× Master', '160th', LP + '2xmaster-share-7187654986653175809-OJ8o/'],
  ['26 April 2024', '3× Master', '97th', LP + '3x-share-7189575829926924290-SKzj/'],
  ['1 May 2024', 'Grandmaster', '25th', LP + 'grandmaster-kagglegrandmaster-ai-share-7191536475446927360-XBEZ/', 'in Discussions'],
  ['7 May 2024', '2× Grandmaster', '22nd', LP + '2xgrandmaster-share-7193641222299627520-w4IC/'],
  ['30 May 2024', '3× Grandmaster', '18th', LP + '1stpakistani-88th-python-share-7201843356413444098-rF8B/'],
  ['4 June 2026', 'Number one', '1st', LP + 'rank-1-globally-on-kaggle-i-am-a-youngest-activity-7468230944433340419-kPrz'],
];
/** the two days, as I posted them */
export const DAYS = [
  { t: '30 May 2024', text: 'Grandmaster in datasets, notebooks and discussions. The first from Pakistan, the 88th in the world.', p: 'grandmaster', w: 820, h: 486, alt: 'My Kaggle profile with three Grandmaster titles', to: LP + '1stpakistani-88th-python-share-7201843356413444098-rF8B/' },
  { t: '4 June 2026', text: 'Number one in the world in Datasets, with 27 gold medals.', p: 'first', w: 820, h: 429, alt: 'My Kaggle profile in first place of the datasets ranking', to: LP + 'rank-1-globally-on-kaggle-i-am-a-youngest-activity-7468230944433340419-kPrz' },
];
export const KAGGLE: Card[] = [
  { t: 'Social Media Extremism Detection', art: 'extremism', mark: 'cup', top: '1st of 164', text: 'Is a post extremist or not? It became our paper in Scientific Reports.', to: KW + 'social-media-extremism-detection-challenge/writeups/social-media-extremism-detection-1st-place-solut' },
  { t: 'NeuroGolf Championship 2026', art: 'golf', mark: 'silver', top: 'Silver, 26th of 2,963', text: 'The smallest neural networks that solve picture puzzles.', to: KC + 'neurogolf-2026', links: [['Write-up', KW + 'neurogolf-2026/writeups/neurogolf-26th-place-solution-writeup']] },
  { t: 'CSIRO Image2Biomass', art: 'pasture', mark: 'silver', top: 'Silver, 33rd of 3,802', text: 'How much pasture is in a field, from photographs.', to: KC + 'csiro-biomass', links: [['Write-up', KW + 'csiro-biomass/writeups/33rd-place-silver-medal-solution']] },
  { t: 'Scientific Image Forgery', art: 'stamp', mark: 'silver', top: 'Silver, 65th of 1,564', text: 'Finds copied parts in the pictures of biomedical papers.', to: KC + 'recodai-luc-scientific-image-forgery-detection', links: [['Write-up', KW + 'recodai-luc-scientific-image-forgery-detection/writeups/65th-place-solution-dinov2-with-a-tiny-convolu']] },
  { t: 'Deep Past Challenge', art: 'clay', mark: 'silver', top: 'Silver, 79th of 2,674', text: '4,000-year-old Akkadian, translated into English.', to: 'https://zenodo.org/records/22170624', links: [['Code', GH + 'AkkadNMT-75K-reproducibility-package']] },
  { t: 'PhysioNet ECG Images', art: 'scan', mark: 'bronze', top: 'Bronze, 141st of 1,428', text: 'Gets the heartbeat back out of a paper printout.', to: KC + 'physionet-ecg-image-digitization' },
];
/** title, upvotes, picture, page on my Kaggle site */
export const NOTEBOOKS: [string, string, string, string][] = [
  ['Amazon sales, a full analysis', '7,800', 'nb-amazon', KS + 'code/amazon-sales-dataset-eda'],
  ['Which customers will leave?', '633', 'nb-telco', KS + 'code/telco-customer-churn-97-acc'],
  ['360 kinds of fruit', '504', 'nb-fruits', KS + 'code/fruits-360-classified-by-resnet-acc-99-99'],
  ['Sick potato leaves', '496', 'nb-potato', KS + 'code/advanced-potato-disease-detection-efficientnetb3'],
];

export type Win = { event: string; result: string; app: string; text: string; art: string; to: string; code?: string };
export const WINS: Win[] = [
  { event: 'Cursor × Replit Hackathon', result: '1st of 109 teams', app: 'PeriodCare', text: 'Tracks the cycle and gives personal health tips. 836 people took part.', art: 'periodcare', to: PF + '0.jpg', code: GH + 'PeriodCare' },
  { event: 'AIstronauts: Space Agents', result: '2nd of 126 teams', app: 'Humans to Mars', text: 'AI agents that plan a colony on Mars.', art: 'mars', to: PF + '1.jpg', code: GH + 'Humans-to-Mars' },
  { event: 'Women’s Health Hackathon', result: '2nd place', app: 'HerPeriod', text: 'Tracks the cycle and mood, and helps to find a doctor or pharmacy.', art: 'herperiod', to: '/certificates/womens-health-result.jpg' },
  { event: 'WordSprint 5.0', result: '2nd place', app: 'WP Maintenance Pro', text: 'A WordPress plugin that keeps a site in good shape.', art: 'wordsprint', to: PF + '2.jpg', code: GH + 'WP-Maintenance-Pro' },
  { event: 'Co-Creating with GPT-5', result: 'Most liked post', app: 'Aurora AI', text: 'Out of 785 teams and 3,736 people.', art: 'aurora', to: PF + '5.jpg', code: GH + 'aurora-ai' },
  { event: 'Aria & Allegro Multimodal', result: 'Top 6 of 63 teams', app: 'Pulse & Prism', text: 'We showed it live in the final on 13 November 2024.', art: 'prism', to: PF + '6.jpg', code: GH + 'aria-and-allegro-hackathon' },
  { event: 'ULEFUSA Generative AI', result: '1st, and 2nd overall', app: 'Dr. Well', text: 'A health dashboard with AI advice. Run by Pak Angels, iCodeGuru and ASPIRE Pakistan.', art: 'drwell', to: PF + '3.jpg', code: GH + 'dr_well' },
];
export const ROOMS: { t: string; top: string; text: string; pic: string; alt: string; to: string; links: Link[] }[] = [
  { t: 'Stanford, LLM x Law', top: 'April 2025', text: 'Our entry was Legal Buddy. Rosanna Mannan was there for the team, three of us worked from Pakistan.', pic: 'stanford', alt: 'The prizes being announced in the hall at Stanford', to: 'https://lnkd.in/p/d3sZtV2d', links: [['Code', GH + 'legalbuddy-black-ponds-hack'], ['Event', 'https://law.stanford.edu/events-archive/llm-x-law-hackathon-stanford-5/']] },
  { t: 'FAST University, Daira 2025', top: 'Finalist', text: 'My first hackathon on site. Global Buyer Scout finds buyers for a business in other countries.', pic: 'daira', alt: 'All teams in the lecture hall at Daira 2025', to: '/events/daira-certificate.jpg', links: [['Code', GH + 'Global_Buyer_Scout']] },
  { t: 'Palo Alto, RAG-a-thon', top: 'May 2025', text: '215 people, by application only. We took Legal Buddy there and just missed the finals.', pic: 'ragathon', alt: 'The main hall of the RAG-a-thon', to: 'https://lnkd.in/p/d4r35aVZ', links: [['Event', 'https://agentic-rag-a-thon.devpost.com/']] },
];
const cert = (n: string) => `https://lablab.build/u/@qasmi92/ai-hackathons/${n}/certificate`;
/** event, what we built, code, certificate */
export const MORE: [string, string?, string?, string?][] = [
  ['Internet of Agents @ Solana Skyline', 'Agent Force', 'Agent-Force-', cert('internet-of-agents')], ['Trae AI IDE: Zero Limits', 'Third Chair', 'Third-Chair', cert('code-craft-ai-x-dev-hackathon')], ['Fall in Love with DeepSeek', 'Deep Love', 'Deep-Love', cert('fall-in-love-with-deepseek')], ['AI for Connectivity II', 'SPOT Connect', 'SPOT-CONNECT', cert('ai-for-connectivity-hackathon-building-resilient-networks')], ['AI for Connectivity', 'Network Log Translator', 'Network-Log-Translator', cert('ai-for-connectivity-hackathon')], ['Edge Runners 3.2', 'TeleGuide', 'TeleGuide', cert('edge-runners-3-point-2')], ['IBM Granite Hackathon', 'OmniBoost', 'OmniBoost', cert('generative-ai-hackathon-with-ibm-granite')], ['IBM watsonx Assistant', 'EduNexus', 'EDUNEXUS-2.0', cert('ibm-watsonx-assistant')], ['IBM watsonx Challenge', undefined, undefined, cert('ibm-watsonx-challenge')], ['AI Agents Hack with MindsDB', 'DataVue', 'DataVue', cert('ai-agents-hack-with-lablab-and-mindsdb')], ['Reasoning with o1', 'Legal Buddy', 'LegalBuddy_o1', cert('strawberry-reasoning-with-o1')], ['Llama Impact Hackathon', 'GovEase', 'Llama_impact-3.2'],
  ['AsterHacks 2025, Achievement Award', 'TechFlow AI', 'Tech-Flow-ai'], ['NASA Space Apps Challenge 2025', 'Flood Infrastructure Platform', 'Nasa-Flood-Infrastructure-Platform'], ['ODSC West 2024 with NVIDIA', 'NemoTron Fine-tuning', 'Nvidia-ODSC-Hackathon'], ['Nano Banana, Google DeepMind', 'Nano Banana Studio', 'Nano-Banana-Product-Marketing'], ['MedGemma, Google DeepMind', 'CT2Path', 'CT2Path-Medgemma-GoogleDeepmind-hackathon'], ['World’s Largest Hackathon by Bolt', 'Examinator', 'Examinator'], ['United Hacks V4', 'My Baby', 'My_Baby', 'https://certificate.givemycertificate.com/c/46e9687a-ef97-4fc7-97a7-6d939bb40b1a'], ['GPT-4o: Code & Conquer', 'Sehat Connect', 'Sehat-Connect', 'https://credsverse.com/credentials/9ed5f954-60dd-4f7c-8058-acced29764c1'], ['AI Demos x VideoDB', 'Video RAG', 'Video-Rag-VideoDB'], ['Generative AI Community Hackathon', 'AI Post Creator', 'AI-Post-Creator2'], ['AI Innovation Challenge', 'TechFlow AI', 'Tech-Flow-ai'], ['Build with AI Hackathon 2024', undefined, undefined, 'https://api.badgr.io/public/assertions/0On2iImIR3C6-X9bC_almQ'],
];
export const code = (r?: string) => (r ? GH + r : undefined);
/** contest, result, picture */
export const CODING: [string, string, string][] = [['Meta Hacker Cup', 'Round 2 in 2024, round 1 in 2025', proof('meta_hacker_cup.jpg')], ['UC Berkeley CALICO', 'Bronze, fall 2024', proof('certificate_calcio_fall_24.jpg')], ['MIT Winter Informatics', '65th of 500+ teams', proof('mit_infornatics.jpg')], ['Harvard CS50x Puzzle Day', 'All 9 puzzles in 2025, again in 2026', proof('certificates_harvard.jpg')], ['Advent of Code 2024', '2nd in Pakistan', proof('advent.jpeg')]];

export const PROJECTS: Card[] = [
  { t: 'Legal Buddy', art: 'legal-buddy', text: 'Finds the hook in a contract: it reads the text, scores the risk and answers your questions.', to: 'https://legal-buddy-v3-frontend-deployed.vercel.app/', links: [['Demo', 'https://legal-buddy-v3-frontend-deployed.vercel.app/'], ['Code', GH + 'legalbuddy-black-ponds-hack']] },
  { t: 'dsbro', art: 'dsbro', text: 'My Python package: the usual start of a data notebook, unpacked with one import.', to: 'https://pypi.org/project/dsbro/', links: [['PyPI', 'https://pypi.org/project/dsbro/'], ['Code', GH + 'dsbro']] },
  { t: 'Nano Banana Studio', art: 'nano-banana', text: 'A photo studio in the browser: one product photo becomes a post, a story and a banner.', to: 'https://nano-banana-appuct-marketing.streamlit.app/', links: [['Demo', 'https://nano-banana-appuct-marketing.streamlit.app/'], ['Code', GH + 'Nano-Banana-Product-Marketing']] },
  { t: 'EduNexus', art: 'edunexus', text: 'Presses a thick book into a short summary, and adds a study plan and answers.', to: 'https://edunexus-2.streamlit.app/', links: [['Demo', 'https://edunexus-2.streamlit.app/'], ['Code', GH + 'EDUNEXUS-2.0']] },
  { t: 'Kaggle Kernel Clone', art: 'kernel-clone', text: 'Kaggle notebooks on your own servers, one Kubernetes pod for each notebook.', to: GH + 'k8s-kaggle-kernel-clone', links: [['Code', GH + 'k8s-kaggle-kernel-clone']] },
  { t: 'Kaggle MCP', art: 'kaggle-mcp', text: 'Plugs a chat into Kaggle: enter a competition without opening the website.', to: M + 'how-to-submit-to-kaggle-competitions-using-mcp-vs-code-9003bbb5af63', links: [['Guide', M + 'how-to-submit-to-kaggle-competitions-using-mcp-vs-code-9003bbb5af63'], ['Code', GH + 'Kaggle-Competitions-mcp']] },
];
/** from, to, role, company, what I did */
export const WORK: [string, string, string, string, string[]][] = [
  ['March 2025', 'now', 'Data scientist', 'Blue Whale Studios, USA. Remote, full-time', ['Data tools for business decisions', 'Full-stack apps', 'Models that predict and automate']],
  ['June 2025', 'December 2025', 'AI engineer', 'reimagine.dev. Remote, contract', ['AI agents that help people browse and work on the web', 'AI features for the product', 'Helped with marketing and finding users']],
  ['October 2024', 'March 2025', 'AI engineer', 'Grinda.ai, South Korea. Remote, full-time', ['Conversational agents', 'Pipelines that find new customers', 'Backend services with FastAPI and LangChain']],
  ['January 2023', 'October 2024', 'Health data analyst', 'Eminent Enterprise Pakistan. Full-time', ['Found patterns in health data', 'Predictive models', 'Data pipelines and automatic reports']],
];

export const LEAD: { n: string; what: string; t: string; text: string; to: string; links?: Link[] }[] = [
  { n: '2,000+', what: 'engineers', t: 'Pakistan Engineering Council', text: 'Six weeks of generative AI with a 48‑hour hackathon. I taught and mentored, and judged 100+ projects of an earlier group.', to: '/certificates/pec.jpg', links: [['The hackathon', 'https://www.linkedin.com/posts/muhammmad-talha_growth-collaboration-vision-activity-7375776637398896641-qODW/']] },
  { n: '900+', what: 'projects', t: 'Higher Education Commission', text: 'Instructor, mentor and judge in the national AI training, three cohorts from 2025 to 2026.', to: '/certificates/hec-cohort-1.jpg', links: [['Check the certificate', 'https://quiz.ideagist.com/ideagist-certificate/?cert_hash=215c0ff5a37accd3']] },
  { n: '256', what: 'participants', t: 'WebMind Innovation Hackathon', text: 'I organised and hosted it, and was one of the judges.', to: 'https://webmind-innovation-hackathon.devpost.com/', links: [['The winners', LP + 'webmindhackathon-innovation-ai-ugcPost-7386143640701632512--K0F/']] },
];
export const VIDEOS: Card[] = [
  { t: 'An app you can talk to', art: 'talk', mark: 'play', top: 'August 2025', text: 'Speak, and a language model answers with a voice. With Hassan Mehmood, for the Pakistan Engineering Council.', to: YT + 'BGYUFq5274g', links: [['Second half', YT + '4gPhVVLUyEM']] },
  { t: 'Your own fine-tuned model', art: 'tune', mark: 'play', top: '1:59 hours', text: 'It learns to tell good film reviews from bad ones. People ended with 87%+ accuracy.', to: YT + 'k9wvxjB7Y-I', links: [['Notebooks', GH + 'genai-cohort-labs']] },
  { t: 'Agents that read your email', art: 'mail', mark: 'play', top: '2:05 hours', text: 'An agent reads your inbox and writes a clean report. With Hassan Mehmood, for the Higher Education Commission.', to: YT + 'kHUx3yBPe6I', links: [['Workflow', GH + 'Genai-Class-n8n']] },
];
/** Courses in the order of learning, each one a step further: title, how long, text, link, second link */
export const PATH: [string, string, string, Link, Link?][] = [
  ['Python for Beginners', '4 weeks', 'Your very first lines of code.', ['Material', GH + 'Python-for-beginners-bootcamp-iCodeGuru']],
  ['Python Deep Dive', '4 weeks', 'Ends with files, small apps, Git and Streamlit.', ['Material', GH + 'Python-Deep-Dive-Course']],
  ['Data Structures and Algorithms', '6 weeks', 'From scratch, with 50+ students.', ['Repository', GH + 'Learn-Data-Structures-and-Algorithms-from-Scratch']],
  ['Start Your Data Science Journey', '4 Sundays', 'Explore data, analyse it, prepare it for a model.', ['Material', GH + 'Start-Your-Data-Science-Journey']],
  ['Kickstart Your Machine Learning', '90 minutes', 'Your first models, hands-on.', ['Notebooks', GH + 'Workshop-resources-November']],
  ['How to master Kaggle', 'Talk and webinars', 'For Data Seekho, with 200+ guests.', ['Watch', YT + 'gAiWzB0RuLs']],
  ['Generative AI Workshop', '2 days', 'Clean text and fine-tune a model.', ['Material', GH + 'genai-cohort-labs']],
  ['Research from Zero, in Urdu', '7 lessons', 'From reading papers to publishing your own.', ['Lessons', L.crew + 'research-lab'], ['Slides', GH + 'btaji-crew-research-lab']],
];
export const ALSO: [string, string, Link[]][] = [
  ['IELTS for Scholarships', 'Five weeks for students who apply abroad', [['Plan and lectures', 'https://docs.google.com/spreadsheets/d/1yBLoG2HLaSK4049EbX3NKPrGURE1-tEoZ5X8R9HyLcg/edit?gid=1295405553#gid=1295405553']]],
  ['Guest talks', 'Latest Trends in Technology, at UET Lahore and ITU', [['UET', '/certificates/uet.jpg'], ['ITU', '/certificates/itu.jpg']]],
  ['On the jury', 'NASA Space Apps Challenge 2026 and Teens in AI Global Challenge 2027', [['NASA', 'https://research.ibrahimqasmi.com/assets/proof-nasa-2026.jpg'], ['Teens in AI', 'https://teens-in-ai.devpost.com/']]],
  ['DataKind', 'Volunteer data scientist: where do people get a fair chance to earn?', [['Certificate', '/certificates/datakind.jpg']]],
];
export const TOPMATE: Link[] = [['70+', 'sessions'], ['500+', 'hours'], ['Top 0.1%', 'on Topmate']];

export const CREW = {
  hosted: [['StormCost', 'Predict storm damage in dollars from written reports. 35 teams.', L.crew + 'competitions/storm-cost'], ['OBSCURA', 'Predict signals in the air above factories from satellite data.', L.crew + 'competitions/obscura']] as [string, string, string][],
  team: [['Zulqarnain Ali', 'https://www.linkedin.com/in/zulqarnainalipk/'], ['Muhammad Haris Ahsan', 'https://www.linkedin.com/in/iamharisahsan/'], ['Muhammad Faheem', 'https://www.linkedin.com/in/muhammad-faheem-inayat/']] as Link[],
  alumni: 'Hassan Mehmood, Tayyab Sajjad, Muhammad Jawad, Ahmad Fakhar, Muhammad Bilal, Moavia Hassan and Imama Kainat',
};

export type Paper = { t: string; where: string; when: string; by: string; text: string; art: string; to: string; done?: boolean; links?: Link[] };
export const PAPERS: Paper[] = [
  { t: 'DATE: Domain-Aware Transformer Ensembles for Reliable Extremism Detection in Social Media', where: 'Scientific Reports', when: 'November 2026', by: 'With Zulqarnain Ali and five others', text: 'Ten models vote on a post, and they know how sure they are: the calibration error drops from 0.064 to 0.030.', art: 'date', to: 'https://doi.org/10.1038/s41598-026-80011-4', done: true },
  { t: 'Patient-Level Biomechanical Pose Encoding and Temporal Gait Modeling for Pediatric EVGS Assessment', where: 'Engineering Archive', when: 'August 2026', by: 'Single author', text: 'How children walk, from video. 2nd in gait scoring and 4th overall at the CVPR 2026 challenge.', art: 'gait', to: 'https://engrxiv.org/preprint/view/7975/version/10268', links: [['The organisers’ paper', 'https://arxiv.org/abs/2608.00356']] },
  { t: 'How Robust Are ECG Image Digitizers to Image Damage?', where: 'Engineering Archive', when: 'August 2026', by: 'With Zulqarnain Ali', text: 'Nine kinds of damage on photos of a heartbeat. A neural pipeline holds, the classical ones fail.', art: 'ecg', to: 'https://engrxiv.org/preprint/view/8013' },
  { t: 'LoRA Rank as a Plasticity-Stability Lever', where: 'SSRN', when: 'August 2026', by: 'Single author', text: 'What a language model forgets when it learns something new. Five tasks, 21 training runs.', art: 'lora', to: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7343678' },
  { t: 'Explainable AI for Diabetic Retinopathy Detection on Fundus Images', where: 'Preprints.org', when: 'May 2026', by: 'With Aqib Rehman Pirzada and Saira Akram Mughal', text: '95.45% accuracy on photos of the retina, and six ways to explain each answer.', art: 'retina', to: 'https://www.preprints.org/manuscript/202605.1128' },
  { t: 'Copy-Move Forgery Localisation in Biomedical Research Images', where: 'Preprints.org', when: 'May 2026', by: 'Single author', text: 'Two cells in one picture, and one of them is only a copy. This finds it.', art: 'forgery', to: 'https://www.preprints.org/manuscript/202605.0174' },
];
/** title on the cover, drawing, month, colour of the cover, link. Light covers get dark letters by themselves. */
export const BOOKS: [string, string, string, string, string][] = [
  ['Automating model deployments with GitHub Actions', 'actions', 'May 2026', '#20304f', M + 'automate-your-ml-deployments-with-github-actions-ci-cd-for-dockerized-apis-614e9ef28947'],
  ['The only Docker tutorial data scientists need', 'docker', 'April 2026', '#f3e3c3', M + 'the-only-docker-tutorial-data-scientists-actually-need-19e0a41a6c22'],
  ['Submit to Kaggle from a chat, with MCP', 'submit', 'April 2026', '#c2473b', M + 'how-to-submit-to-kaggle-competitions-using-mcp-vs-code-9003bbb5af63'],
  ['Silver at CSIRO: grass measured from photos', 'biomass', 'January 2026', '#17404a', M + 'csiro-image2biomass-prediction-33rd-place-silver-medal-solution-b34f6c349e06'],
  ['Your first model as a public API', 'api', 'January 2026', '#f7c65b', 'https://medium.com/python-in-plain-english/deploy-your-first-machine-learning-model-as-a-public-api-f992ac422f69'],
  ['NLP: where machines meet meaning', 'nlp', 'October 2024', '#3a2a52', M + 'nlp-where-machines-meet-meaning-1bc57b1d90d1'],
  ['Python packages, 100 times faster', 'uv', 'July 2024', '#bfe0ee', M + 'rev-up-your-python-installation-achieve-100x-faster-speeds-0cd3277352bd'],
  ['Zero, the hero we often overlook', 'zero', 'July 2024', '#1f5f63', M + 'zero-the-hero-we-often-overlook-352acba04eb7'],
  ['29 Kaggle notebooks worth your time', 'twentynine', '2024', '#ead9f2', 'https://www.linkedin.com/pulse/29-game-changing-kaggle-notebooks-every-data-scientist-qasmi-vauhf/'],
];
export const SKILLS: [string, string][] = [['Languages', 'Python, JavaScript, TypeScript, SQL, R, Java, C++'], ['Libraries', 'TensorFlow, PyTorch, scikit-learn, Pandas, NumPy, OpenCV, Hugging Face'], ['Frameworks', 'React, Next.js, FastAPI, Django, Flask, Streamlit, Gradio'], ['Machine learning', 'Deep learning, computer vision, NLP, MLOps, time series, reinforcement learning'], ['Charts', 'Matplotlib, Seaborn, Plotly, Tableau, Power BI, D3.js'], ['Tools', 'Docker, Git, AWS, GCP, Jupyter, VS Code, Linux']];
/** Word for word. "…" marks where a part is left out. */
export const TEAM = [
  { name: 'Sahir Maharaj', role: 'Lead Data Scientist, Google', date: 'July 2025', quote: 'He’s not only a top Kaggle competitor, but also an excellent communicator. Every notebook he shares is well structured and full of insight. … Whether it’s SQL-heavy analysis or machine learning pipelines, Muhammad brings a level of precision and creativity that elevates the work.' },
  { name: 'Rosanna Mannan', role: 'Associate Attorney, Gallagher Huie + Blum. My teammate at the Stanford hackathon', date: 'June 2025', quote: 'I highly recommend Muhammad Ibrahim Qasmi as a developer and team leader. … What’s especially impressive is that Muhammad is still an undergraduate, yet he demonstrates the technical ability and maturity of a seasoned developer.' },
  { name: 'Saheed Tijani', role: 'Software Engineer, Huawei', date: 'November 2024', quote: 'He’s a force when it comes to data analysis and machine learning. He’ll work tirelessly, often staying up all night, to find the best solution.' },
  { name: 'Jaswir Raghoe', role: 'AI Engineer, Kaizo', date: 'April 2025', quote: 'Muhammad Ibrahim is a very positive and motivated teammate who you can rely on to find a solution no matter how big the challenge.' },
  { name: 'Yashwanth Doraswamy', role: 'Teammate at my hackathons', date: 'December 2024', quote: 'What stands out the most is his patience and willingness to explain complex concepts, ensuring every teammate is on the same page.' }
];
export const MENTEES = [
  { name: "Moses Opaleye", date: "Oct 08, 2025", quote: "This call cleared all my confusion and gave me a direct road map as to how I should navigate my path. It was very insightful." },
  { name: "Mairaj Fatima", date: "Sep 23, 2025", quote: "I had a conversation with him about ML, his explanation is clear and easy to understand. It was a wonderful experience to have a conversation with AI engineer like him" },
  { name: "Ahmad Raza", date: "July 27, 2025", quote: "I loved the way you answered all my questions and told me how to learn anything from scratch, how to be unbeatable, and how to strengthen the fundamentals, EDA, and Preprocessing. At last, how to learn by creating notebooks and participating in Kaggle competitions. I highly recommend @Ibrahim for building a career in Data Science." },
  { name: "Mohammad Hassan", date: "Sep 6, 2025", quote: "I had a very insightful conversation with Ibrahim he is an amazing mentor the way he elaborated strategies to achieve my goals was awesome I really enjoyed my session with him" },
  { name: "Youssef Hariri", date: "Feb 16, 2025", quote: "Muhammed is a passionate AI Team leader who knows how to lead international teams towards success. He also knows how to mitigate the risks of cultural differences. His experience, his mindset and his dedication are an example to follow! Thank you Muhammed." },
  { name: "Jibransaleem", date: "Feb 19, 2025", quote: "I just loved , how he explains the things to me, including importance of slow learning, machine learning, maths and statistics, Eda . I would highly suggest everyone to look up to him" },
  { name: "Anonymous", date: "Sep 10, 2025", quote: "I really like Ibrahim's advice — it's clear, practical, and easy to follow" },
  { name: "Muhammad Bilal", date: "Aug 10, 2025", quote: "I had some questions regarding Kaggle and Ibrahim cleared all my concerns. he gave me a full roadmap on how I can also become a Kaglle grandmaster. Thanks, Ibrahim for the time highly recommend." },
  { name: "Waqas Ishtiaq", date: "Sep 6, 2025", quote: "Loved the session" },
  { name: "Sumbal Fatima", date: "Sep 4, 2025", quote: "I had a great experience during my 1:1 career consultation. In just 30 minutes, I received valuable guidance on career planning and hackathon strategies. The mentor provided me with a clear roadmap and practical advice that boosted my confidence and helped me see the right direction forward. Highly recommended for anyone looking for structured guidance and actionable insights!" },
  { name: "Muhammad Fasih", date: "Sep 1, 2025", quote: "I had a great experience. I shared a query and received a comprehensive response within just a few hours. The guidance was clear, insightful, and highly valuable. I really appreciate the timely support and thoughtful advice, it made things so much easier for me." },
  { name: "Abdullah", date: "Jul 27, 2025", quote: "Had a great session with Ibrahim Qasmi Bhai. he was incredibly humble, kind, and genuinely helpful. Really appreciate his time and guidance" }
];
