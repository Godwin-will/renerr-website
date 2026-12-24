export const careersEmail = 'careers@renerrenergies.com';

type Vacancy = {
  slug: string;
  title: string;
  summary: string;
  about: string[];
  overview: string[];
  responsibilities: string[];
  required: string[];
  additional: string[];
  benefits: string[];
  applicationItems: string[];
};

export const vacancies: Vacancy[] = [
  {
    slug: 'ai-full-stack-engineer-intern',
    title: 'AI Full-Stack Engineer Intern',
    summary: 'Build web applications, AI tools and automation workflows that support Renerr’s digital platforms.',
    about: [
      'Renerr Energies is an emerging technology-driven energy company working to expand access to reliable electricity across Africa.',
      'We are developing solutions at the intersection of energy, technology, digital innovation and investment.',
      'As we continue developing our digital infrastructure and technology capabilities, we are looking for a motivated student interested in software engineering, artificial intelligence and digital product development.',
    ],
    overview: [
      "The AI Full-Stack Engineer Intern will contribute to the development and improvement of Renerr's digital platforms, web applications, AI-powered tools and automation workflows.",
      "The successful candidate will work on practical software development tasks and contribute to building technology that supports the company's operations and long-term objectives.",
    ],
    responsibilities: [
      'Develop and maintain web applications and digital products.',
      'Contribute to frontend development using React, TypeScript and modern web technologies.',
      'Support backend development, API integrations and database operations.',
      'Integrate AI models and external AI APIs into applications.',
      'Develop AI-powered workflows, agents and automation systems.',
      'Contribute to the development of the Renerr Energy Intelligence Agent.',
      'Work with technologies such as Python, Node.js, OpenAI APIs and n8n where relevant.',
      'Assist with data processing, database design and application architecture.',
      'Test, debug and improve application performance and reliability.',
      'Document technical implementations and development processes.',
    ],
    required: [
      'Basic to intermediate knowledge of JavaScript or TypeScript.',
      'Familiarity with React or another modern frontend framework.',
      'Basic understanding of backend development and REST APIs.',
      'Basic understanding of databases such as PostgreSQL or MySQL.',
      'Familiarity with Git and GitHub.',
      'An interest in artificial intelligence, large language models and automation.',
      'Good analytical and problem-solving skills.',
      'Willingness to learn and work independently.',
    ],
    additional: [
      'Node.js or Python.',
      'OpenAI API or other LLM integrations.',
      'n8n or other workflow automation platforms.',
      'Retrieval-Augmented Generation (RAG).',
      'Vector databases.',
      'Cloud deployment platforms such as Netlify, Vercel or AWS.',
      'Docker and software testing.',
    ],
    benefits: [
      'Practical experience developing real-world digital products.',
      'Exposure to AI-powered applications, agents and automation.',
      'Experience with modern full-stack development technologies.',
      'Opportunities to contribute to projects with practical applications.',
      'Technical guidance and opportunities for professional development.',
      'Portfolio-building experience.',
      'A certificate of completion and a potential professional reference, subject to performance and successful completion.',
    ],
    applicationItems: [
      'An updated CV.',
      'A brief cover letter or motivation statement explaining your interest in the position.',
      'Your GitHub profile link, where available.',
      'Links to relevant software development projects or your technical portfolio, where available.',
      'A brief description of your technical skills, technologies and relevant experience.',
      'Evidence or confirmation of your current university enrolment, such as a student ID or other appropriate proof of enrolment.',
    ],
  },
  {
    slug: 'social-media-manager-intern',
    title: 'Social Media Manager Intern',
    summary: 'Create content, tell energy stories and grow Renerr’s online community across social channels.',
    about: [
      'Renerr Energies is an emerging technology-driven energy company working to expand access to reliable electricity across Africa.',
      'We believe that communicating developments in energy, technology and sustainability is essential to building awareness and engaging the communities we serve.',
      "We are looking for a creative, organised and motivated student to help manage and grow Renerr's digital presence.",
    ],
    overview: [
      "The Social Media Manager Intern will contribute to Renerr's social media strategy, content development, digital storytelling and audience engagement.",
      "The successful candidate will help communicate the company's activities, share relevant developments in the African energy sector and build an engaged online community.",
    ],
    responsibilities: [
      "Manage and maintain Renerr's social media channels.",
      'Develop and maintain a content calendar.',
      'Research relevant developments in the African energy and renewable energy sectors.',
      'Create engaging content for LinkedIn, Facebook, Instagram and other relevant platforms.',
      'Write captions, posts, short articles and other digital content.',
      'Design graphics, carousels and infographics.',
      'Develop short-form videos and reels where appropriate.',
      'Support the promotion of The Renerr Energy Brief newsletter.',
      'Monitor comments, messages and audience engagement.',
      'Track social media performance and prepare periodic reports.',
      'Support initiatives aimed at increasing brand awareness and community engagement.',
      "Maintain consistency in the company's brand voice and visual identity.",
    ],
    required: [
      'Strong written and verbal English communication skills.',
      'Familiarity with major social media platforms, particularly LinkedIn and Instagram.',
      'An understanding of content creation and digital communication.',
      'Creativity and attention to detail.',
      'An interest in energy, technology, sustainability or entrepreneurship.',
      'Good research and information-verification skills.',
      'Organisation and time-management skills.',
      'Ability to work independently and collaborate remotely.',
    ],
    additional: [
      'Canva or Adobe Creative Suite.',
      'CapCut or other video-editing tools.',
      'Social media scheduling platforms.',
      'Digital marketing and content strategy.',
      'SEO and social media analytics.',
      'Copywriting, storytelling and visual communication.',
    ],
    benefits: [
      "Practical experience developing a company's digital presence.",
      'Exposure to energy-sector communication and technology-related content.',
      'Experience in digital marketing, content strategy and audience engagement.',
      'Opportunities to build a professional content portfolio.',
      'Guidance and opportunities for professional development.',
      'A certificate of completion and a potential professional reference, subject to performance and successful completion.',
    ],
    applicationItems: [
      'An updated CV.',
      'A brief cover letter or motivation statement explaining your interest in the position.',
      'Links to your social media accounts or pages you have managed, where applicable.',
      'A portfolio or samples of previous content creation, graphic design, writing or video work, where available.',
      'A brief description of your relevant skills, tools and experience.',
      'Evidence or confirmation of your current university enrolment, such as a student ID or other appropriate proof of enrolment.',
    ],
  },
];

export function applicationEmailLink(title: string): string {
  const subject = `Application – ${title} – [Your Full Name]`;
  const body = [
    'Dear Renerr Energies Recruitment Team,',
    '',
    `I am writing to apply for the ${title} position.`,
    '',
    'My name is [Your Full Name], and I am currently studying [Course/Programme] at [University/Institution].',
    '',
    'Please find my application documents and relevant links attached/included.',
    '',
    'Kind regards,',
    '[Your Full Name]',
    '[Phone Number]',
  ].join('\r\n');
  return `mailto:${careersEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
