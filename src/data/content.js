import myImage from '../assets/my-image.jpeg';
import heroImage from '../assets/hero.png';
import videoBg from '../assets/fortfolio-bg.mp4';

export const profile = {
  firstName: 'Zaid',
  lastName: 'Ali',
  title: 'Web Developer & Specialist',
  tagline: 'Award Winning',
  heroLeftSubtitle: 'Award Winning Creative Leader',
  subtitle: 'Creative Developer crafting elevated digital experiences',
  location: 'Pakistan',
  email: 'zaidali@example.com',
  phone: '+92 300 000 0000',
  image: myImage,
  heroImage,
  videoBg,
  yearsExp: '13+',
  projects: '600+',
  rating: '4.9',
  clients: '130+',
  calendarUrl: 'https://calendar.app.google/N2kdwCaUxL8ZHWTn6',
  cvUrl: 'https://drive.google.com/file/d/1_iANVY_1FMfxWjjvy6iJDwXFMS229zx5/view?usp=sharing',
  socials: [
    { label: 'X', href: 'https://twitter.com/directlynik' },
    { label: 'Instagram', href: 'https://www.instagram.com/directlynik' },
    { label: 'YouTube', href: 'https://youtube.com/@directlynik' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nradeski/' },
    { label: 'Telegram', href: 'http://t.me/nikthenotorious' },
  ],
};

export const skills = [
  {
    num: '01',
    label: 'Top performing',
    title: 'Web Development',
    description:
      'I build responsive, performant websites and web apps focused on speed, accessibility, and modern design.',
    tools: ['React', 'Next.js', 'Vite', 'Node.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    num: '02',
    label: 'MVP Go-to-market',
    title: 'Frontend Engineering',
    description:
      'From concept to launch — I turn ideas into polished interfaces with clean architecture and scalable code.',
    tools: ['JavaScript', 'HTML/CSS', 'Framer Motion', 'REST APIs', 'Git', 'Responsive Design'],
  },
  {
    num: '03',
    label: 'User Focused',
    title: 'UI/UX Implementation',
    description:
      'I translate designs into intuitive, interactive experiences with attention to micro-interactions and usability.',
    tools: ['Figma', 'Component Systems', 'Wireframes', 'Prototyping', 'Accessibility', 'Design Tokens'],
  },
  {
    num: '04',
    label: 'Detail Driven',
    title: 'Animations & Motion',
    description:
      'Smooth scroll experiences, page transitions, and motion design that elevate brands without sacrificing performance.',
    tools: ['Framer Motion', 'GSAP', 'Lenis', 'CSS Animations', 'WebGL basics', 'Scroll-driven UX'],
  },
];

export const about = {
  headingHighlight: 'Creative',
  headingRest: 'at the Core',
  tagline: 'Designer. Marketer. Founder. Problem-solver.',
  paragraphs: [
    'With 13 years of experience, I bridge my creativity and my ability to adapt quickly, solve problems across departments, and produce work that strengthens brands, drive revenue growth and when given a chance, support teams through leadership.',
    'My impact is incomparable.',
  ],
  marquee: [
    '13+ Years of Experience',
    '600+ Successful Projects',
    '130+ Reviews-Testimonials',
    '100% Customer Satisfaction Rate',
    '50+ Leading Platform Experiences',
    '9 Certificates',
    'Top Graphic Design Voice Award',
  ],
};

export const awards = [
  { title: 'Best Portfolio Design', org: 'Behance', date: 'March 2025' },
  { title: 'Site of the Day Nominee', org: 'Awwwards', date: 'February 2025' },
  { title: 'Developer Spotlight', org: 'CSS Design Awards', date: 'January 2025' },
  { title: 'Top Freelancer', org: 'Upwork', date: 'December 2024' },
];

export const projects = [
  { title: 'Ethereal Commerce', category: 'E-Commerce', year: '2024', gradient: 'from-orange-100 to-amber-50' },
  { title: 'Aura Portfolio', category: 'Creative Portfolio', year: '2024', gradient: 'from-zinc-200 to-zinc-100' },
  { title: 'Nova Platform', category: 'Web App', year: '2023', gradient: 'from-stone-200 to-neutral-100' },
  { title: 'Pulse Dashboard', category: 'SaaS Product', year: '2023', gradient: 'from-orange-50 to-zinc-100' },
];

export const experiences = [
  { role: 'Creative Designer', company: 'TryHackMe LLC', period: '2025 – Current' },
  { role: 'Founder/Creative Director', company: 'DirectlyNik™', period: '2023 – Current' },
  { role: 'Head of Design', company: 'Involve', period: '2024 – 2025' },
  { role: 'Chief Digital Marketing Executive', company: 'Simplify-ERP®', period: '2021 – 2023' },
  { role: 'Co-Founder', company: 'GGHOSTMK', period: '2020 – 2022' },
  { role: 'Marketing Designer & Video Editor', company: 'Simplify-ERP®', period: '2019 – 2021' },
  { role: 'Video Editor (contributor/project)', company: 'UFC', period: '2019' },
  { role: 'Web & Graphic Designer', company: 'PeoplePerHour', period: '2018 – 2020' },
  { role: 'Graphic Designer & Video Editor', company: 'PeoplePerHour', period: '2016 – 2018' },
  { role: 'Assistant Video Editor (project)', company: 'UFC', period: '2016' },
  { role: 'Graphic & Motion Designer', company: 'Fiverr', period: '2016' },
  { role: 'Graphic Designer & Video Editor', company: 'Upwork', period: '2015 – 2016' },
  { role: 'Video Editor & Visual Designer', company: 'YouTube/Twitch Streamers', period: '2012 – 2013' },
  { role: 'Web/Blog Designer', company: 'Bloger.hr (Index.hr)', period: '2010 – 2012' },
  { role: 'Video Director/Producer', company: 'YouTube', period: '2009 – 2018' },
];

export const testimonials = [
  { name: 'Sarah M.', role: 'Product Manager', text: 'Zaid delivered an exceptional website that exceeded our expectations. Fast, beautiful, and pixel-perfect.', rating: 5 },
  { name: 'James K.', role: 'Startup Founder', text: 'Outstanding attention to detail and communication throughout the project. Highly recommended.', rating: 5 },
  { name: 'Emily R.', role: 'Marketing Director', text: 'The animations and user experience Zaid built transformed our brand presence online.', rating: 5 },
  { name: 'David L.', role: 'CTO, Tech Co.', text: 'Clean code, great performance scores, and delivered on time. A true professional.', rating: 5 },
  { name: 'Anna P.', role: 'Designer', text: 'Zaid perfectly translated my Figma designs into a flawless, interactive website.', rating: 5 },
  { name: 'Michael T.', role: 'Agency Owner', text: 'One of the best developers I have worked with. Creative solutions and reliable delivery.', rating: 5 },
];

export const faqs = [
  {
    q: 'How do you ensure high-quality work?',
    a: 'I follow industry standards, use professional-grade tools, and maintain a strong attention to detail in every project, delivering polished results that match each client\u2019s goals.',
  },
  {
    q: 'What industries and clients have you worked with?',
    a: 'I\u2019ve collaborated with a diverse range of clients \u2014 from startups to established brands \u2014 delivering design, web, video, and marketing solutions they trust.',
  },
  {
    q: 'Do you work independently or as part of a team?',
    a: 'Both. I thrive leading teams and working alongside them.\nIn my last three positions, I\u2019ve successfully led design and marketing teams, mentoring talent and driving projects to completion. At the same time, I\u2019m equally comfortable contributing as a team member under another leader\u2019s direction, always focused on achieving outstanding results together.',
  },
  {
    q: 'What makes you a good team player?',
    a: 'Clear communication, openness to feedback, and a collaborative attitude \u2013 I value the team\u2019s success as much as my own and help wherever I can.',
  },
  {
    q: 'How do you approach client feedback?',
    a: 'I listen carefully, take feedback on board, and iterate to align the project with client expectations while maintaining creative and technical excellence.',
  },
  {
    q: 'Have you handled large or complex projects?',
    a: 'Yes. I have successfully managed long-term, multi-faceted projects, breaking them into clear phases to deliver quality on time and on brief.',
  },
  {
    q: 'Why do clients trust you?',
    a: 'Clients appreciate my reliability, my commitment to their goals, and my ability to translate their vision into effective, polished design and marketing solutions.',
  },
  {
    q: 'If you build agency, why apply for an in-house role?',
    blocks: [
      {
        type: 'p',
        text: 'I want to focus my energy on one team and one product, but at the same time I have been building side-projects (or side-hustles) for over 4-5 years. I love to build products. I thrive when multi-tasking and when I work on multiple platforms.',
      },
      {
        type: 'p',
        text: 'I like leading design, mentoring people, and building a healthy, high-output culture. An in-house role lets me do that every day.',
      },
      { type: 'p', text: 'What you get from me:' },
      {
        type: 'ul',
        items: [
          'A hands-on lead who ships and raises the bar.',
          'A mentor who shares clear systems and feedback.',
          'A calm teammate who brings good energy and standards.',
        ],
      },
      { type: 'p', text: 'Commitment and fit:' },
      {
        type: 'ul',
        items: [
          'The role is my first priority.',
          'I always do side projects, I like to build stuff, but I keep them light and off-hours. They help me learn and bring fresh ideas back.',
          'I stay loyal where my work is valued and impact is clear.',
        ],
      },
    ],
  },
];
