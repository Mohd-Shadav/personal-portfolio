// Projects alternate sides: preview left, then right, in the order listed here.
// preview: { type: 'image', src, small, width, height, alt }  a screenshot in public/images
//          { type: 'knit' } or { type: 'sheet' }              a drawn illustration
// liveUrl: '' hides "View project" and shows "Ask about this project" instead.
// githubUrl: '' hides the GitHub button. Paste the repository URL to show it.
export const projects = [
  {
    id: 'drixcat',
    number: '01',
    name: 'Drixcat',
    kind: 'Official educational platform',
    description:
      'Developed the official Drixcat website as a freelance project, delivering a responsive and production-ready web experience.',
    role: 'Frontend / Full Stack Developer',
    stack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'REST APIs'],
    liveUrl: 'https://drixcat.com',
    githubUrl: '',
    preview: {
      type: 'image',
      src: 'images/drixcat.webp',
      small: 'images/drixcat-720.webp',
      width: 1400,
      height: 470,
      alt: 'Drixcat home page with course categories and a hero about data and AI',
    },
  },
  {
    id: 'socksquads',
    number: '02',
    name: 'Socksquads',
    kind: 'E-commerce website',
    description:
      'Developed and customized the official Socksquads Shopify e-commerce website, focusing on storefront design, product setup, responsive UI, and user experience.',
    role: 'Shopify / Frontend Developer',
    stack: ['Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript'],
    // https://socksquads.com showed "This store is currently unavailable" on 23 December 2026.
    // When the store is back, paste the URL here.
    liveUrl: '',
    githubUrl: '',
    preview: { type: 'knit', alt: 'Illustration of a knitted sock pattern' },
  },
  {
    id: 'lifestyle-hub',
    number: '03',
    name: 'Lifestyle Hub',
    kind: 'Full stack e-commerce application',
    description:
      'Built a full-stack e-commerce application using the MERN stack with Redux for state management.',
    features: [
      'User authentication',
      'Product management',
      'Order handling',
      'Secure payment integration',
      'Responsive interface',
    ],
    role: 'Full Stack Developer',
    stack: ['React.js', 'Redux Toolkit', 'MongoDB', 'Node.js', 'Express.js', 'Material UI', 'Razorpay'],
    liveUrl: 'https://fullstack-ecommerce-lemon-alpha.vercel.app/',
    githubUrl: '',
    preview: {
      type: 'image',
      src: 'images/lifestyle-hub.webp',
      small: 'images/lifestyle-hub-720.webp',
      width: 1378,
      height: 470,
      alt: 'Lifestyle Hub product listing with prices, ratings and category navigation',
    },
  },
  {
    id: 'assessment-tracker',
    number: '04',
    name: 'Assessment Tracker',
    kind: 'Academic assessment management system',
    description:
      'An institutional software project developed for K.R. Mangalam University to support academic assessment tracking and management.',
    // Add the real modules here, for example features: ['Module name', 'Module name'],
    features: [],
    role: 'Software Development Engineer',
    // Add the technologies you want to show.
    stack: [],
    liveUrl: '',
    githubUrl: '',
    preview: { type: 'sheet', alt: 'Illustration of a marked answer sheet' },
  },
]
