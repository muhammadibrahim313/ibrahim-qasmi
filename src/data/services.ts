import { BrainCircuit, FileText, FlaskConical, TrendingUp, type LucideIcon } from 'lucide-react';

/**
 * The services, for the page /services and the band on the main page. Change them only here.
 * need: what the visitor would say    get: what I do    questions: what the form asks, [question, example]
 * The names stand in api/contact.js too (TOPICS), because the form sends them as the subject of the email.
 */
export const SERVICES: { id: string; icon: LucideIcon; need: string; name: string; get: string[]; note?: string; proof: string; href: string; questions: [string, string][] }[] = [
  { id: 'kaggle', icon: TrendingUp, need: 'I want to grow on Kaggle', name: 'Kaggle mentoring', note: 'The first talk is free', get: ['Your notebooks, datasets or competition work, looked at together', 'A clear plan to your next title', 'Regular meetings, if you want to go on after that'], proof: '3× Grandmaster, and first in the world in Datasets', href: 'https://kaggle.ibrahimqasmi.com/journey',
    questions: [['Your Kaggle profile', 'kaggle.com/yourname'], ['Where are you now, and where do you want to be?', 'I am a Contributor and want to become a Notebooks Expert'], ['What has stopped you so far?', 'My notebooks get no votes']] },
  { id: 'research', icon: FlaskConical, need: 'I have a research idea', name: 'Research together', get: ['Medical images, language models and machine learning', 'Experiments and a paper, planned and done as a team', 'Guidance for your thesis: you write it, I help you think'], proof: 'Published in Scientific Reports', href: 'https://research.ibrahimqasmi.com',
    questions: [['What is your question or idea?', 'Can a model find ... from ...?'], ['What do you have already?', 'Data, code, a draft, or only the idea'], ['Who is in the team, and when must it be ready?', 'Two of us, the deadline is in May']] },
  { id: 'data', icon: BrainCircuit, need: 'I have data and a question', name: 'Data science and machine learning', get: ['A full look at your data, with clear charts', 'Models for tables, images and text', 'Code and notes that you can keep'], proof: 'Four silver medals in Kaggle competitions', href: '/#kaggle-competitions',
    questions: [['What data do you have, and what is the problem?', '20,000 rows of sales, and we want to know ...'], ['What would be a good result for you?', 'A model we can use every week'], ['Your deadline, and your budget if you have one', 'End of March']] },
  { id: 'review', icon: FileText, need: 'Please look at my CV', name: 'CV and document review', note: 'No meeting needed', get: ['CV, portfolio, Kaggle and GitHub profile', 'Statement of purpose: clear order and clear words', 'Written comments that you can work with'], proof: 'Rated 4.9 of 5 by 78 people', href: 'https://topmate.io/ibrahim_qasmi',
    questions: [['A link to your document', 'Google Docs or Drive, open for everyone with the link'], ['What is it for?', 'A job as a data analyst'], ['When do you need it?', 'In two weeks']] },
];
