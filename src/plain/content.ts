// All texts of the page. Every group is a plain list: add a line and a new box appears.
const all = import.meta.glob('./img/*.webp', { eager: true, import: 'default' }) as Record<string, string>;
export const img = (n: string) => all[`./img/${n}.webp`];
export type Link = [string, string];
export type Box = { t: string; top?: string; text?: string; pic?: string; alt?: string; tags?: string[]; links?: Link[]; list?: string[] };

const GH = 'https://github.com/muhammadibrahim313/', LP = 'https://www.linkedin.com/posts/ibrahimqasmi313_', KC = 'https://www.kaggle.com/certification/competitions/ibrahimqasimi/', KW = 'https://www.kaggle.com/competitions/', M = 'https://medium.com/@ibrahim313/';

export const L = { book: 'https://topmate.io/ibrahim_qasmi', cv: 'https://drive.google.com/file/d/1sLtg4vr4zjvbf39W14sOC_6MCJDpY7ni/view?usp=sharing', mail: 'oppoibrahim23@gmail.com', kaggle: 'https://kaggle.ibrahimqasmi.com/', research: 'https://research.ibrahimqasmi.com/', github: 'https://github.com/muhammadibrahim313' };
export const PROFILES: Link[] = [['GitHub', L.github], ['LinkedIn', 'https://www.linkedin.com/in/ibrahimqasmi313/'], ['Kaggle', L.kaggle], ['Google Scholar', 'https://scholar.google.com/citations?user=vo4psiEAAAAJ'], ['ORCID', 'https://orcid.org/0009-0006-5392-0873'], ['Hugging Face', 'https://huggingface.co/Ibrahim313'], ['Medium', 'https://medium.com/@ibrahim313'], ['Devpost', 'https://devpost.com/oppoibrahim23'], ['LeetCode', 'https://leetcode.com/u/Muhammad_Ibrahim_Qasmi/'], ['YouTube', 'https://www.youtube.com/@Btajicrew'], ['Linktree', 'https://linktr.ee/ibrahim_qasmi'], ['Facebook', 'https://web.facebook.com/profile.php?id=61560872765839']];

export const FACTS: Link[] = [['3×', 'Kaggle Grandmaster at 19'], ['1st', 'in the world in Kaggle Datasets, June 2026'], ['50+', 'hackathons and competitions'], ['2,000+', 'engineers in my biggest course']];

export const NEWS = [
  { y: 'December 2026', t: 'I am one of the judges of the Teens in AI Global Challenge 2027', u: 'https://teens-in-ai.devpost.com/' },
  { y: 'November 2026', t: 'Our paper on extremist posts is out in Scientific Reports', u: 'https://doi.org/10.1038/s41598-026-80011-4' },
  { y: 'November 2026', t: 'Local judge at the NASA Space Apps Challenge', u: 'https://research.ibrahimqasmi.com/assets/proof-nasa-2026.jpg' },
];

export const BIG: Box[] = [
  { t: 'Number one in the world', top: 'June 2026', text: 'In Kaggle Datasets, two years after my first title.', pic: 'first', alt: 'My Kaggle profile in first place of the datasets ranking' },
  { t: 'Three-time Kaggle Grandmaster', top: 'May 2024', text: 'Notebooks, discussions and datasets. The first from Pakistan and the 88th person in the world with all three.', pic: 'grandmaster', alt: 'My Kaggle profile with three Grandmaster titles' },
];

/** Shown with the mentoring numbers */
export const SQUARE: Box ={ t: 'On a billboard in Times Square', top: 'August 2025', text: 'Topmate showed me in New York as one of its top 0.1% mentors.', pic: 'times-square', alt: 'Billboards in Times Square, one of them shows my Topmate profile' };

/** date, title, places, the post I wrote that day */
export const JOURNEY: [string, string, string, string][] = [
  ['10 April 2024', 'Datasets Expert', 'Datasets 392nd of 15,323', LP + 'kaggle-datasetexpert-keeplearning-share-7183846370456264706-vCpI/'],
  ['21 April 2024', '2× Master', 'Datasets 160th, Notebooks 40th of 58,208', LP + '2xmaster-share-7187654986653175809-OJ8o/'],
  ['26 April 2024', '3× Master', 'Datasets 97th, Notebooks 32nd, Discussions 32nd', LP + '3x-share-7189575829926924290-SKzj/'],
  ['1 May 2024', 'Grandmaster', 'Discussions 25th of 30,458', LP + 'grandmaster-kagglegrandmaster-ai-share-7191536475446927360-XBEZ/'],
  ['7 May 2024', '2× Grandmaster', 'Datasets 22nd, Notebooks 21st, Discussions 20th', LP + '2xgrandmaster-share-7193641222299627520-w4IC/'],
  ['30 May 2024', '3× Grandmaster', 'Datasets 18th, Notebooks 13th, Discussions 17th', LP + '1stpakistani-88th-python-share-7201843356413444098-rF8B/'],
  ['4 June 2026', 'Number one in the world', 'Datasets 1st, Notebooks 8th at best', LP + 'rank-1-globally-on-kaggle-i-am-a-youngest-activity-7468230944433340419-kPrz'],
];

export const KAGGLE: Box[] = [
  { t: 'Social Media Extremism Detection', top: '1st of 164', text: 'Is a post extremist or not? It became our paper in Scientific Reports.', links: [['Write-up', KW + 'social-media-extremism-detection-challenge/writeups/social-media-extremism-detection-1st-place-solut']] },
  { t: 'NeuroGolf Championship 2026', top: 'Silver, 26th of 2,963', text: 'The smallest neural networks that solve picture puzzles.', links: [['Certificate', KC + 'neurogolf-2026'], ['Write-up', KW + 'neurogolf-2026/writeups/neurogolf-26th-place-solution-writeup']] },
  { t: 'CSIRO Image2Biomass', top: 'Silver, 33rd of 3,802', text: 'How much pasture is in a field, from photographs.', links: [['Certificate', KC + 'csiro-biomass'], ['Write-up', KW + 'csiro-biomass/writeups/33rd-place-silver-medal-solution'], ['Article', M + 'csiro-image2biomass-prediction-33rd-place-silver-medal-solution-b34f6c349e06']] },
  { t: 'Scientific Image Forgery', top: 'Silver, 65th of 1,564', text: 'Finds copied parts in the pictures of biomedical papers.', links: [['Certificate', KC + 'recodai-luc-scientific-image-forgery-detection'], ['Write-up', KW + 'recodai-luc-scientific-image-forgery-detection/writeups/65th-place-solution-dinov2-with-a-tiny-convolu']] },
  { t: 'Deep Past Challenge', top: 'Silver, 79th of 2,674', text: '4,000-year-old Akkadian, translated into English.', links: [['Data', 'https://zenodo.org/records/22170624'], ['Code', GH + 'AkkadNMT-75K-reproducibility-package']] },
  { t: 'PhysioNet ECG Images', top: 'Bronze, 141st of 1,428', text: 'Gets the heartbeat back out of a paper printout.', links: [['Certificate', KC + 'physionet-ecg-image-digitization']] },
];

export const WINS: Box[] = [
  { t: 'Cursor × Replit Hackathon', top: '1st of 109 teams', text: '836 people took part. We built PeriodCare.', pic: 'cursor' },
  { t: 'AIstronauts: Space Agents', top: '2nd of 126 teams', text: 'Humans to Mars: AI agents that plan a colony on Mars.', pic: 'astronauts', links: [['Code', GH + 'Humans-to-Mars']] },
  { t: 'ULEFUSA Generative AI', top: '1st, and 2nd overall', text: 'Dr. Well, a health dashboard with AI advice. Run by Pak Angels, iCodeGuru and ASPIRE Pakistan.', pic: 'ulefusa' },
  { t: 'Women’s Health Hackathon', top: '2nd place', text: 'HerPeriod tracks the cycle and mood and helps to find a doctor or pharmacy.', pic: 'womens', links: [['The announcement', '/certificates/womens-health-result.jpg']] },
  { t: 'WordSprint 5.0', top: '2nd place', text: 'A WordPress plugin that keeps a site in good shape.', pic: 'wordsprint', links: [['Code', GH + 'WP-Maintenance-Pro']] },
  { t: 'Co-Creating with GPT-5', top: 'Most liked post', text: 'Of 785 teams and 3,736 people. We built Aurora AI.', pic: 'gpt5', links: [['Code', GH + 'aurora-ai']] },
  { t: 'Aria & Allegro Multimodal', top: 'Top 6 of 63 teams', text: 'We built Pulse & Prism.', pic: 'aria', links: [['Code', GH + 'aria-and-allegro-hackathon']] },
];
export const ROOMS: Box[] = [
  { t: 'LLM x Law Hackathon, Stanford', top: 'April 2025', text: 'We entered Legal Buddy. Rosanna Mannan was there for the team, and three of us worked from Pakistan.', pic: 'stanford', alt: 'The prizes being announced in the hall at Stanford', links: [['Code', GH + 'legalbuddy-black-ponds-hack'], ['Our entry', '/events/stanford-legal-buddy.jpg'], ['Event', 'https://law.stanford.edu/events-archive/llm-x-law-hackathon-stanford-5/'], ['My post', 'https://lnkd.in/p/d3sZtV2d']] },
  { t: 'Daira 2025, FAST University', top: 'Finalist', text: 'My first hackathon on site. Global Buyer Scout finds buyers for a business in other countries.', pic: 'daira', alt: 'All teams in the lecture hall at Daira 2025', links: [['Code', GH + 'Global_Buyer_Scout'], ['Certificate', '/events/daira-certificate.jpg']] },
  { t: 'RAG-a-thon, Palo Alto', top: 'May 2025', text: '215 people, by application only. We took Legal Buddy there and just missed the finals.', pic: 'ragathon', alt: 'The main hall of the RAG-a-thon', links: [['Event', 'https://agentic-rag-a-thon.devpost.com/'], ['My post', 'https://lnkd.in/p/d4r35aVZ']] },
];
const cert = (n: string) => `https://lablab.build/u/@qasmi92/ai-hackathons/${n}/certificate`;
/** event, what we built, code, certificate */
export const MORE: [string, string?, string?, string?][] = [
  ['Internet of Agents @ Solana Skyline', 'Agent Force', 'Agent-Force-', cert('internet-of-agents')], ['Trae AI IDE: Zero Limits', 'Third Chair', 'Third-Chair', cert('code-craft-ai-x-dev-hackathon')], ['Fall in Love with DeepSeek', 'Deep Love', 'Deep-Love', cert('fall-in-love-with-deepseek')], ['AI for Connectivity II', 'SPOT Connect', 'SPOT-CONNECT', cert('ai-for-connectivity-hackathon-building-resilient-networks')], ['AI for Connectivity', 'Network Log Translator', 'Network-Log-Translator', cert('ai-for-connectivity-hackathon')], ['Edge Runners 3.2', 'TeleGuide', 'TeleGuide', cert('edge-runners-3-point-2')], ['IBM Granite Hackathon', 'OmniBoost', 'OmniBoost', cert('generative-ai-hackathon-with-ibm-granite')], ['IBM watsonx Assistant', 'EduNexus', 'EDUNEXUS-2.0', cert('ibm-watsonx-assistant')], ['IBM watsonx Challenge', undefined, undefined, cert('ibm-watsonx-challenge')], ['AI Agents Hack with MindsDB', 'DataVue', 'DataVue', cert('ai-agents-hack-with-lablab-and-mindsdb')], ['Reasoning with o1', 'Legal Buddy', 'LegalBuddy_o1', cert('strawberry-reasoning-with-o1')], ['Llama Impact Hackathon', 'GovEase', 'Llama_impact-3.2'],
  ['AsterHacks 2025, Achievement Award', 'TechFlow AI', 'Tech-Flow-ai'], ['NASA Space Apps Challenge 2025', 'Flood Infrastructure Platform', 'Nasa-Flood-Infrastructure-Platform'], ['ODSC West 2024 with NVIDIA', 'NemoTron Fine-tuning', 'Nvidia-ODSC-Hackathon'], ['Nano Banana, Google DeepMind', 'Nano Banana Studio', 'Nano-Banana-Product-Marketing'], ['MedGemma, Google DeepMind', 'CT2Path', 'CT2Path-Medgemma-GoogleDeepmind-hackathon'], ['World’s Largest Hackathon by Bolt', 'Examinator', 'Examinator'], ['United Hacks V4', 'My Baby', 'My_Baby', 'https://certificate.givemycertificate.com/c/46e9687a-ef97-4fc7-97a7-6d939bb40b1a'], ['GPT-4o: Code & Conquer', 'Sehat Connect', 'Sehat-Connect', 'https://credsverse.com/credentials/9ed5f954-60dd-4f7c-8058-acced29764c1'], ['AI Demos x VideoDB', 'Video RAG', 'Video-Rag-VideoDB'], ['Generative AI Community Hackathon', 'AI Post Creator', 'AI-Post-Creator2'], ['AI Innovation Challenge', 'TechFlow AI', 'Tech-Flow-ai'], ['Build with AI Hackathon 2024', undefined, undefined, 'https://api.badgr.io/public/assertions/0On2iImIR3C6-X9bC_almQ'],
];
export const code = (r?: string) => (r ? GH + r : undefined);
export const CODING: [string, string, string][] = [['Meta Hacker Cup', 'Round 2 in 2024', 'Round 1 in 2025'], ['UC Berkeley CALICO', 'Bronze, Fall 2024', 'Team BeTa Force'], ['MIT Winter Informatics', '65th of 500+', 'Team BeTa Degree'], ['Harvard CS50x Puzzle Day', 'All 9 puzzles in 2025', 'And again in 2026'], ['Advent of Code 2024', '2nd in Pakistan', 'A puzzle a day in December']];

export const WORK: Box[] = [
  { t: 'Data scientist', top: 'March 2025 to now', text: 'Blue Whale Studios, USA. Remote, full-time', list: ['Data tools for business decisions', 'Full-stack apps', 'Models that predict and automate'], tags: ['Python', 'React', 'Machine learning', 'Data analytics'] },
  { t: 'AI engineer', top: 'June to December 2025', text: 'reimagine.dev. Remote, contract', list: ['AI agents that help people browse and work on the web', 'AI features for the product', 'Helped with marketing and finding users'], tags: ['AI agents', 'Web automation'] },
  { t: 'AI engineer', top: 'October 2024 to March 2025', text: 'Grinda.ai, South Korea. Remote, full-time', list: ['Conversational agents', 'Pipelines that find new customers', 'Backend services with FastAPI and LangChain'], tags: ['LangChain', 'FastAPI', 'NLP'] },
  { t: 'Health data analyst', top: 'January 2023 to October 2024', text: 'Eminent Enterprise Pakistan. Full-time', list: ['Found patterns in health data', 'Predictive models', 'Data pipelines and automatic reports'], tags: ['Python', 'SQL', 'Health data'] },
];

export const LEAD: Box[] = [
  { t: 'Pakistan Engineering Council', top: '2,000+ engineers', text: 'I taught and mentored in Cohort 3, a six-week course with a 48-hour hackathon of 65 teams, and judged 100+ projects in Cohort 1.', links: [['Certificate', '/certificates/pec.jpg'], ['The hackathon', 'https://www.linkedin.com/posts/muhammmad-talha_growth-collaboration-vision-activity-7375776637398896641-qODW/']] },
  { t: 'Higher Education Commission', top: '900+ projects', text: 'Instructor, mentor and judge in the national AI training, three cohorts from 2025 to 2026.', links: [['Certificate', '/certificates/hec-cohort-1.jpg'], ['Check it', 'https://quiz.ideagist.com/ideagist-certificate/?cert_hash=215c0ff5a37accd3'], ['My post', LP + 'generative-ai-instructor-mentor-4x-judge-activity-7471519139463921664--U_O/']] },
  { t: 'WebMind Innovation Hackathon', top: '256 participants', text: 'I organised and hosted it, and was one of the judges.', links: [['Event', 'https://webmind-innovation-hackathon.devpost.com/'], ['The winners', LP + 'webmindhackathon-innovation-ai-ugcPost-7386143640701632512--K0F/']] },
];
export const VIDEOS: Box[] = [
  { t: 'An app you can talk to', top: 'August 2025', text: 'Pakistan Engineering Council, with Hassan Mehmood. I led part 2.', list: ['Your voice', 'Speech to text', 'A model answers', 'Text to speech'], links: [['Part 1', 'https://www.youtube.com/watch?v=BGYUFq5274g'], ['Part 2', 'https://www.youtube.com/watch?v=4gPhVVLUyEM']] },
  { t: 'Your own fine-tuned model', top: 'September 2025', text: 'Pakistan Engineering Council. People ended with 87%+ accuracy.', list: ['Film reviews from IMDb', 'Clean the text', 'Fine-tune DistilBERT', 'Good or bad review?'], links: [['Watch, 1:59 hours', 'https://www.youtube.com/watch?v=k9wvxjB7Y-I'], ['Notebooks', GH + 'genai-cohort-labs']] },
  { t: 'Agents that read your email', top: 'November 2025', text: 'Higher Education Commission, with Hassan Mehmood. I led the practical.', list: ['Get your emails', 'An agent reads them', 'It writes a summary', 'A clean report'], links: [['Watch, 2:05 hours', 'https://www.youtube.com/watch?v=kHUx3yBPe6I'], ['Workflow', GH + 'Genai-Class-n8n']] },
];
export const COURSES: Box[] = [
  { t: 'Research from Zero, in Urdu', top: '7 lessons, 2026', text: 'For BTAJI Crew, the community I started. Free for everyone.', links: [['Lessons', 'https://btaji-crew.ibrahimqasmi.com/'], ['Slides', GH + 'btaji-crew-research-lab']] },
  { t: 'Data Structures and Algorithms', top: '6 weeks, 50+ students', text: 'iCodeGuru. Moderator and trainer.', links: [['Repository', GH + 'Learn-Data-Structures-and-Algorithms-from-Scratch']] },
  { t: 'Python for Beginners', top: '4 weeks, 30+ beginners', text: 'iCodeGuru, November and December 2025.', links: [['Material', GH + 'Python-for-beginners-bootcamp-iCodeGuru']] },
  { t: 'How to master Kaggle', top: '200+ guests', text: 'Keynote at Data Fest 2024 and a webinar series for Data Seekho.', links: [['Watch', 'https://www.youtube.com/watch?v=gAiWzB0RuLs']] },
  { t: 'Latest Trends in Technology', top: 'Autumn 2025', text: 'Guest talks at UET Lahore and ITU, with IEEE Women in Engineering.', links: [['UET', '/certificates/uet.jpg'], ['ITU', '/certificates/itu.jpg']] },
  { t: 'Generative AI Workshop', top: '2 days', text: 'iCodeGuru. Cleaning text and fine-tuning, hands-on.', links: [['Material', GH + 'genai-cohort-labs']] },
  { t: 'IELTS for Scholarships', top: '5 weeks, from April 2026', text: 'For students who apply abroad.', links: [['Plan and lectures', 'https://docs.google.com/spreadsheets/d/1yBLoG2HLaSK4049EbX3NKPrGURE1-tEoZ5X8R9HyLcg/edit?gid=1295405553#gid=1295405553']] },
  { t: 'Start Your Data Science Journey', top: 'December 2024', text: 'Four Sundays at iCodeGuru, with Asim Khan, Tayyab Sajjad and Muhammad Bilal.', links: [['Material', GH + 'Start-Your-Data-Science-Journey']] },
  { t: 'Kickstart Your Machine Learning', top: 'November 2024', text: '90 minutes at iCodeGuru. Asim Khan taught the ideas, I led the hands-on part.', links: [['Notebooks', GH + 'Workshop-resources-November']] },
  { t: 'Python Deep Dive', top: '2024', text: 'I led the last of four weeks at iCodeGuru: files, apps, Git and Streamlit.', links: [['Material', GH + 'Python-Deep-Dive-Course']] },
  { t: 'On the jury', top: '2026', text: 'NASA Space Apps Challenge and Teens in AI Global Challenge 2027.', links: [['NASA', 'https://research.ibrahimqasmi.com/assets/proof-nasa-2026.jpg'], ['Teens in AI', 'https://teens-in-ai.devpost.com/']] },
  { t: 'DataKind, financial inclusion', top: 'Spring 2025', text: 'Volunteer data scientist: where do people get a fair chance to earn?', links: [['Certificate', '/certificates/datakind.jpg']] },
];
export const TOPMATE: Link[] = [['70+', 'sessions'], ['500+', 'hours of mentoring'], ['Top 0.1%', 'mentor on Topmate'], ['95%', 'success rate']];

export const PAPERS: Box[] = [
  { t: 'DATE: Domain-Aware Transformer Ensembles for Reliable Extremism Detection in Social Media', top: 'Scientific Reports, November 2026', text: 'When can you trust a model that flags extremist posts? Ten models vote together, and their calibration error drops from 0.064 to 0.030. With Zulqarnain Ali and five others.', links: [['Read the paper', 'https://doi.org/10.1038/s41598-026-80011-4']] },
  { t: 'Patient-Level Biomechanical Pose Encoding and Temporal Gait Modeling for Pediatric EVGS Assessment', top: 'Engineering Archive, August 2026', text: 'How children walk, from video. 2nd in gait scoring and 4th overall at the CVPR 2026 challenge.', links: [['Read', 'https://engrxiv.org/preprint/view/7975/version/10268'], ['The organisers’ paper', 'https://arxiv.org/abs/2608.00356']] },
  { t: 'How Robust Are ECG Image Digitizers to Image Damage?', top: 'Engineering Archive, August 2026', text: 'Nine kinds of damage on ECG photos. A neural pipeline holds, the classical ones fail. With Zulqarnain Ali.', links: [['Read', 'https://engrxiv.org/preprint/view/8013']] },
  { t: 'LoRA Rank as a Plasticity-Stability Lever', top: 'SSRN, August 2026', text: 'What a language model forgets when it learns something new. Five tasks, 21 training runs.', links: [['Read', 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7343678']] },
  { t: 'Explainable AI for Diabetic Retinopathy Detection on Fundus Images', top: 'Preprints.org, May 2026', text: '95.45% accuracy on photos of the retina, with six ways to explain each answer. With Aqib Rehman Pirzada and Saira Akram Mughal.', links: [['Read', 'https://www.preprints.org/manuscript/202605.1128']] },
  { t: 'Copy-Move Forgery Localisation in Biomedical Research Images', top: 'Preprints.org, May 2026', text: 'Finds copied parts in the pictures of research papers.', links: [['Read', 'https://www.preprints.org/manuscript/202605.0174']] },
];
export const POSTS: Box[] = [
  { t: 'Automating model deployments with GitHub Actions', top: 'May 2026', links: [['Read', M + 'automate-your-ml-deployments-with-github-actions-ci-cd-for-dockerized-apis-614e9ef28947']] },
  { t: 'The only Docker tutorial data scientists need', top: 'April 2026', links: [['Read', M + 'the-only-docker-tutorial-data-scientists-actually-need-19e0a41a6c22']] },
  { t: 'Submit to Kaggle competitions using MCP', top: 'April 2026', text: 'From the set-up to a real submission in VS Code.', links: [['Read', M + 'how-to-submit-to-kaggle-competitions-using-mcp-vs-code-9003bbb5af63']] },
  { t: 'Our silver medal in CSIRO Image2Biomass', top: 'January 2026', text: 'DINOv3 Huge and SigLIP for pasture biomass.', links: [['Read', M + 'csiro-image2biomass-prediction-33rd-place-silver-medal-solution-b34f6c349e06']] },
  { t: 'Your first model as a public API', top: 'January 2026', text: 'Step by step from a notebook to production.', links: [['Read', 'https://medium.com/python-in-plain-english/deploy-your-first-machine-learning-model-as-a-public-api-f992ac422f69']] },
  { t: 'NLP: where machines meet meaning', top: 'October 2024', links: [['Read', M + 'nlp-where-machines-meet-meaning-1bc57b1d90d1']] },
  { t: 'Python packages 100x faster with uv', top: 'July 2024', links: [['Read', M + 'rev-up-your-python-installation-achieve-100x-faster-speeds-0cd3277352bd']] },
  { t: 'Zero, the hero we often overlook', top: 'July 2024', links: [['Read', M + 'zero-the-hero-we-often-overlook-352acba04eb7']] },
  { t: '29 Kaggle notebooks worth your time', top: '2024', links: [['Read', 'https://www.linkedin.com/pulse/29-game-changing-kaggle-notebooks-every-data-scientist-qasmi-vauhf/']] },
];
export const STUDY: Box[] = [
  { t: 'BS Information Technology', top: '2022 to 2026', text: 'Bahauddin Zakariya University. My final project looks for aneurysms in brain scans.', tags: ['Machine learning', 'Algorithms', 'Databases', 'Software engineering', 'Computer vision', 'Statistics'] },
  { t: 'Data Science for Bioengineering', top: 'Autumn 2024, five weeks', text: 'Taught online by Prof. Chen Li and Prof. Faisal Nawab (UC Irvine) and Prof. Reem Khojah (UC San Diego).' },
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
  { name: "Muhammad Husnain", date: "Aug 13, 2025", quote: "I loved the way you answered all my questions and told me how to learn anything from scratch, how to be unbeatable, and how to strengthen the fundamentals, EDA, and Preprocessing. At last, how to learn by creating notebooks and participating in Kaggle competitions. I highly recommend @ibrahim for building a career in Data Science." },
  { name: "Abdullah", date: "Jul 27, 2025", quote: "Had a great session with Ibrahim Qasmi Bhai. he was incredibly humble, kind, and genuinely helpful. Really appreciate his time and guidance" }
];
