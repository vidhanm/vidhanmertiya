// Every fact on the site lives here. Sources: the old index.html, the resume and blog-index.json.
export const PERSON = {
  first: 'Vidhan', last: 'Mertiya',
  line: 'Engineer at Identity Labs. Projects, work and a watch that holds them.', // for search results and shared links only
  email: 'vidhanmertiya.vm@gmail.com',
  timeZone: 'Asia/Kolkata',
  links: [
    ['GitHub', 'https://github.com/vidhanm'],
    ['LinkedIn', 'https://linkedin.com/in/vidhanmertiya'],
    ['X', 'https://x.com/vidhanmertiya'],
  ],
};

// Order matters: project i is wheel i of the movement (see gears.json).
export const PROJECTS = [
  { slug: 'jobspy', name: 'JobSpy', short: 'search engine for jobs', about: 'A search engine for jobs. Go scrapers collect from more than 3,200 companies, and the search forgives typos in 50 ms.',
    tech: ['Go', 'Python', 'PostgreSQL', 'Next.js', 'Docker'], clip: 'jobspy', facts: [['3,200+', 'companies scraped'], ['50 ms', 'typo-tolerant search'], ['95%', 'query accuracy']], links: [] },
  { slug: 'rl-voice-agent', name: 'RL Voice Agent', short: 'learns to talk by self-play', about: 'A reinforcement learning agent that finds the best conversation strategy by self-play. It speaks Hindi and Hinglish.',
    tech: ['PyTorch', 'FastAPI', 'Reinforcement learning', 'NLU'], facts: [['DDQ', 'Dyna-style agent'], ['13', 'enhancements'], ['Live', 'evaluation dashboard']], links: [['Repo', 'https://github.com/vidhanm/RL-DDQ']] },
  { slug: 'coincraft', name: 'CoinCraft', short: 'money lessons for children', about: 'Teaches children about money. AI writes the lessons, and coins and achievements keep them going.',
    tech: ['Vue', 'Flask', 'SQLite', 'TypeScript'], shot: 'coincraft', links: [['Visit', 'https://coincraft-two.vercel.app/']] },
  { slug: 'browser-haptics', name: 'Browser Haptics', short: 'video you can feel', about: 'Apple made a film trailer vibrate in sync with an F1 car. This video player tries the same thing in a browser.',
    tech: ['Web Vibration API', 'Interaction'], shot: 'browser-haptics', links: [['Visit', 'https://browser-haptics.pages.dev/'], ['Repo', 'https://github.com/vidhanm/browser-haptics'], ['Read the story', '/blog/browser-haptics/']] },
  { slug: '100-days-of-cuda', name: '100 Days of CUDA', short: 'a learning log', about: 'A learning log of CUDA practice and experiments.',
    tech: ['CUDA', 'GPU'], shot: '100daysofcuda', links: [['Visit', 'https://100daysofcuda.vercel.app/']] },
  { slug: 'iitm-quizzes', name: 'IITM Quizzes', short: 'practice for IIT Madras', about: 'Quizzes for IIT Madras students. An LLM explains each answer.',
    tech: ['React', 'Flask', 'Go', 'SQLite'], facts: [['LLM', 'explains each answer'], ['CI', 'deploys from GitHub Actions'], ['Docker', 'ships it']], links: [['Repo', 'https://github.com/vidhanm/IITM-quizzes']] },
  { slug: 'ml-flashcards', name: 'ML Flashcards', short: 'interview practice', about: 'Flashcards that prepare you for a machine learning interview.',
    tech: ['Machine learning', 'Web app'], shot: 'ml-flashcards', links: [['Visit', 'https://ml-flashcards.vercel.app/']] },
  { slug: 'card-pick', name: 'Card Pick', short: 'finds your credit card', about: 'Recommends a credit card. The same answers always give the same card, from a database of 145.',
    tech: ['Recommendation engine', 'Search'], shot: 'card-pick', links: [['Visit', 'https://card--pick.vercel.app/cards']] },
  { slug: 'household-services', name: 'Household Services', short: 'home services on demand', about: 'Household services on demand. It verifies documents, and gives professionals and admins their own dashboards.',
    tech: ['Vue', 'Flask', 'Redis', 'Celery'], facts: [['25%', 'faster API with Redis'], ['JWT', 'role-based access'], ['Celery', 'monitors the services']], links: [['Repo', 'https://github.com/vidhanm/Household-Services-Application']] },
  { slug: 'talkbook', name: 'TalkBook', short: 'a landing page', about: 'A landing page for a conversational product.',
    tech: ['Landing page', 'Messaging'], facts: [['Commercial', 'landing page']], links: [] },
];

// `year` drives the small dial at 9 o'clock.
// The projects that the list shows first. The order of PROJECTS itself is the order of the parts in the watch.
export const BEST = ['jobspy', 'rl-voice-agent', 'browser-haptics'];

// Newest first. A place can have more than one role. `now` marks the present job.
export const TRAINING = [
  { where: 'IIT Madras', roles: [['BS, Data Science and Applications', '2022 to 2026']] },
  { where: 'University of Rajasthan', roles: [['Bachelor of Computer Applications', '2021 to 2024']] },
];
export const RECORD = [
  { where: 'Identity Labs', logo: 'identity-labs', now: true, roles: [['Engineer', 'June 2026 to present']] },
  { where: 'Riverline', logo: 'riverline', roles: [['Software Engineering Intern', 'January 2026']] },
  { where: 'Ground Zero', logo: 'ground-zero', roles: [['Social Media Intern', 'July 2024']] },
  { where: 'Quest Alliance', logo: 'quest-alliance', roles: [['Data Intern', 'Dec 2023 to Feb 2024'], ['Intern', 'Sep to Nov 2021']] },
];

export const LETTERBOXD = 'https://letterboxd.com/witcher23/';
export const TUNE = 'qoWCB8AUiP4';
// Clockwise on the bezel, and in the order of the day.
export const SECTIONS = ['training', 'record', 'missions', 'intel', 'offduty', 'contact'];
export const LABELS = { training: 'TRAINING', record: 'RECORD', missions: 'MISSIONS', intel: 'INTEL', offduty: 'OFF DUTY', contact: 'CONTACT' };
