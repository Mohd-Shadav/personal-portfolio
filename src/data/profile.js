export const profile = {
  name: 'Mohd Shadav',
  designation: 'Software Development Engineer, Full Stack Developer and Technical Trainer',
  // Shown beside the green dot in the hero. Change it when you are open to new work.
  status: 'Currently at K.R. Mangalam University',
  role: 'SOFTWARE ENGINEER & TECHNICAL TRAINER',
  // voice: 'build' is set in Space Grotesk, 'teach' in the serif. The same rule runs through the site.
  headline: [
    { text: 'Building digital experiences.', voice: 'build' },
    { text: 'Sharing knowledge.', voice: 'teach' },
    { text: 'Engineering what matters.', voice: 'build' },
  ],
  intro:
    'I’m Mohd Shadav. I build full-stack web applications, and I teach students how applications like them work.',

  // To add your photo: save it as public/images/portrait.jpg (about 900 x 1200)
  // and set this to 'images/portrait.jpg'.
  portrait: null,

  about: {
    statement:
      'I am a Software Development Engineer and Technical Trainer at K.R. Mangalam University, working across full-stack development and technical education.',
    paragraphs: [
      'I enjoy building practical web applications, solving engineering problems, and helping students understand real-world software development concepts.',
      'I believe in combining engineering discipline with continuous learning and knowledge sharing.',
    ],
    highlights: [
      { label: 'Working', value: 'Software development and technical training at K.R. Mangalam University' },
      { label: 'Shipped', value: 'Official websites for Drixcat and Socksquads as a freelance developer' },
      { label: 'Studying', value: 'M.Tech in AI and Data Science at IIT Patna' },
    ],
  },

  // The PDF lives in public/. Replace that file to update your resume.
  resume: 'Mohd-Shadav-Resume.pdf',

  email: 'muhammadshadav166@gmail.com',
  linkedin: 'https://linkedin.com/in/mohd-shadav-aa53aa28b/',
  github: 'https://github.com/Mohd-Shadav',
  portfolio: { label: 'mohd-shadav-portfolio.netlify.app', url: 'https://mohd-shadav-portfolio.netlify.app' },
}
