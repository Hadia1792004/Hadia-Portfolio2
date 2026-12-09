// Images are in public/images/projects and use a 16:9 ratio, such as 1280x720.
// Most are illustrations of the project's concept rather than screenshots, and their alt
// text says so. Real screenshots (such as DecodeLabs) are described as screenshots.
// Buttons only appear for links that are filled in, so leave unknown links empty.
export const projects = [
  {
    slug: 'silent-voice',
    title: 'Silent Voice',
    description:
      'An AI-based wearable glove for sign language translation, built with five flex sensors, an MPU6050 motion sensor, an Arduino Nano, and a Bluetooth HC-05 module. An Android application presents the translation as text and speech.',
    tags: [
      'Artificial Intelligence',
      'Flex Sensors',
      'MPU6050',
      'Arduino Nano',
      'Bluetooth HC-05',
      'Android',
    ],
    image: {
      src: '/images/projects/silent-voice.svg',
      alt: 'Illustration of a smart glove with a flex sensor on each finger and an Arduino Nano on the back of the hand, connected wirelessly to a phone showing text and a speaker icon.',
    },
    githubUrl: 'https://github.com/Hadia1792004/Silent-Voice-FYP2',
    liveUrl: '',
  },

{
  slug: 'penny-pilot',
  title: 'Penny-Pilot',
  description:
    'An offline-first personal expense tracker for Android that helps users manage income, expenses, budgets, and financial reports. Built with React Native, Expo, TypeScript, and SQLite, with Firebase support for account authentication and cloud sync.',
  tags: [
    'React Native',
    'Expo',
    'TypeScript',
    'SQLite',
    'Firebase',
    'Android',
  ],
  image: {
    src: '/images/projects/penny-pilot.svg',
    alt: 'Illustration of a personal finance mobile app showing income, expenses, budget tracking, and financial summaries.',
  },
  githubUrl: 'https://github.com/Hadia1792004/penny-pilot',
  liveUrl: '',
},

  {
    slug: 'techhub-store',
    title: 'TechHub Store',
    description:
      'A full-stack e-commerce application with a Node.js and Express.js backend, MongoDB for data storage, and server-rendered pages built with EJS.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
    image: {
      src: '/images/projects/techhub-store.svg',
      alt: 'Illustration of an online technology store page, with a promotional banner, a shopping cart, and product cards for a laptop, phone, headphones, and smartwatch.',
    },
    githubUrl: 'https://github.com/Hadia1792004/TechHub_Store',
    liveUrl: '',
  },
  {
    slug: 'mini-social-media-platform',
    title: 'Mini Social Media Platform',
    description:
      'A full-stack social media application where users can register and log in, create and delete posts, like and comment on posts, and follow other users from their profiles. Built with Node.js, Express.js, MongoDB, and EJS, with sessions and bcrypt password hashing for authentication.',
    tags: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'EJS',
      'Express Session',
      'bcryptjs',
    ],
    image: {
      src: '/images/projects/mini-social-media-platform.svg',
      alt: 'Illustration of a social media app, with a profile card showing follower counts, a feed of posts with likes and comments, suggested users to follow, and a login form.',
    },
    githubUrl: 'https://github.com/Hadia1792004/CodeAlpha_SocialMedia1',
    liveUrl: '',
  },
  {
    slug: 'student-rest-api',
    title: 'Student REST API',
    description:
      'A backend project demonstrating REST API development and the management of student data.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST API'],
    image: {
      src: '/images/projects/student-rest-api.svg',
      alt: 'Illustration of REST API routes and code beside a student management dashboard, connected to a server and a database.',
    },
    githubUrl: 'https://github.com/Hadia1792004/StudentAPI-Database',
    liveUrl: '',
  },
  {
    slug: 'decodelabs-landing-page',
    title: 'DecodeLabs Landing Page',
    description:
      'A responsive software company landing page built during my DecodeLabs web development internship. It has a sticky navigation bar with smooth scrolling, services, portfolio, and testimonial sections, animated statistics counters, scroll-reveal animations, a contact form, and a back-to-top button.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    image: {
      src: '/images/projects/decodelabs-landing-page.webp',
      alt: 'Screenshot of the DecodeLabs landing page, showing the navigation bar, the headline "Build Modern Digital Solutions For Your Business", and an illustration of a developer at a desk.',
    },
    githubUrl: 'https://github.com/Hadia1792004/DecodeLabs-Project-2',
    liveUrl: 'https://hadia1792004.github.io/DecodeLabs-Project-2/',
  },
]
