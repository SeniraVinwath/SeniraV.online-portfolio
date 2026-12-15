import Testimonial1 from './assets/portfolio/testimonial1.webp';
import Testimonial2 from './assets/portfolio/testimonial2.webp';
import Testimonial3 from './assets/portfolio/testimonial3.webp';

const projectImages = import.meta.glob('./assets/portfolio/projects/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
});

function projectMedia(stem, imageHeight) {
  const assetPath = './assets/portfolio/projects/' + stem;
  const img = projectImages[assetPath + '-440.webp'];
  const large = projectImages[assetPath + '-780.webp'];

  return { img, srcSet: img + ' 440w, ' + large + ' 780w', imageHeight };
}

export const links = [
  {
    name: 'Home',
    path: 'home',
  },
  {
    name: 'What I Do',
    path: 'services',
  },
  {
    name: 'Skills',
    path: 'skills',
  },
  {
    name: 'Projects',
    path: 'work',
  },
  {
    name: 'Resume',
    path: 'resume',
  },
  {
    name: 'Testimonials',
    path: 'testimonial',
  },
  {
    name: 'Contact',
    path: 'contact',
  },
];

export const services = [
  {
    id: 6,
    name: 'Applied AI & Automation',
    title: 'AI Prototypes & Evaluation',
    description: 'Build tool-using prototypes, integrate APIs and evaluate workflows with repeatable Python tests and controlled failure scenarios.',
  },
  {
    id: 1,
    name: 'Full-Stack Development',
    title: 'Web & App Solutions',
    description: 'Building responsive websites and apps with solid backend logic and smooth user interfaces tailored to client needs.',
  },
  {
    id: 2,
    name: 'UI/UX Design',
    title: 'User Centered Design',
    description: 'Designing intuitive and modern interfaces with a strong focus on usability, aesthetics, and overall user experience.',
  },
  {
    id: 3,
    name: 'Startup Tech Consulting',
    title: 'Product & Tech Consulting',
    description: 'Helping startups shape and launch their tech ideas from planning and prototyping to building scalable solutions.',
  },
  {
    id: 4,
    name: 'Creative Design',
    title: 'Visual Branding & Media',
    description: 'Crafting engaging visuals, brand identities, and marketing content with a creative edge and fast, efficient workflows.',
  },
  {
    id: 5,
    name: 'Project & Team Leadership',
    title: 'Tech Project Management',
    description: 'Leading development teams and managing projects from concept to launch, ensuring quality, clarity, and collaboration.',
  },
];

export const skills = [
  {
    id: 1,
    name: 'AI Agent Evaluation & Reliability',
    description: 'I develop resettable API simulations and evaluate tool-using agents against observed service effects, controlled failures and uncertain outcomes.',
    tools: ['MCP', 'Stateful simulation', 'Fault injection', 'Evidence-aware verification'],
  },
  {
    id: 2,
    name: 'Machine Learning & Visualisation',
    description: 'I prepare data, compare forecasting models using chronological backtesting, and explore results through visualisation. I also study classification, regression and neural networks.',
    tools: ['Python / pandas', 'scikit-learn', 'CatBoost / LightGBM', 'D3.js', 'TensorFlow / Keras (learning)'],
  },
  {
    id: 3,
    name: 'Backend & API Engineering',
    description: 'I build REST APIs and service integrations for AI evaluation, travel planning and booking workflows, with structured validation and error handling.',
    tools: ['Python / FastAPI', 'Node.js / Express', 'Java / Spring Boot', 'REST APIs'],
  },
  {
    id: 4,
    name: 'Web & Mobile Development',
    description: 'I build responsive websites and application interfaces, from commercial websites to mobile travel apps and research dashboards.',
    tools: ['React', 'JavaScript / TypeScript', 'HTML / CSS', 'React Native / Expo', 'WordPress / Elementor'],
  },
  {
    id: 5,
    name: 'Databases & Spatial Data',
    description: 'I use relational databases and spatial queries to support itinerary planning, reservations, research data and application state.',
    tools: ['SQL', 'PostgreSQL / PostGIS', 'Supabase', 'SQLite / MySQL'],
  },
  {
    id: 6,
    name: 'Testing, AI Tools & Deployment',
    description: 'I use regression and mutation testing, Git workflows and AI-assisted development tools, and deploy websites and services to live and staging environments.',
    tools: ['pytest', 'Git / GitHub', 'Codex / Claude Code', 'Microsoft 365 Copilot Chat', 'Netlify / Vercel', 'Cloudflare Workers'],
  },
];

export const projects = [
  {
    id: 20,
    ...projectMedia('verified-twins', 293),
    category: 'Research',
    title: 'Verified Twins',
    description: 'Byte65\'s Dev52 local MVP tests tool-using AI agents against resettable API simulations. I work on controlled payment failures and checks that use recorded service effects to evaluate uncertain outcomes.',
    imageLabel: 'Dev40 trial dashboard - fictional run data',
    imageAlt: 'Verified Twins run review showing a completed scenario and a review panel for running it again',
    url: 'https://byte65.com/about/',
    linkLabel: 'About Byte65',
  },
  {
    id: 21,
    ...projectMedia('kurukshetra-duel', 293),
    category: 'Research',
    title: 'Kurukshetra Duel',
    description: 'Stage 1 is a two-player browser archery prototype with private rooms, server-managed matches and WebRTC voice. I\'m exploring repeatable agent-versus-agent trials as a future direction.',
    imageLabel: 'Original Stage 1 gameplay and HUD preview',
    imageAlt: 'Kurukshetra Duel Stage 1 arena with two players, their heads-up display and action choices',
  },
  {
    id: 22,
    ...projectMedia('byte65', 293),
    category: 'Web',
    title: 'Byte65 Website',
    description: 'I co-founded Byte65 and built our company website. It presents our research-led software engineering services, internal products and selected work.',
    imageLabel: 'Published Byte65 homepage',
    imageAlt: 'Byte65 website with a dark blue hero, a white navigation bar and the company headline',
    url: 'https://byte65.com/',
    linkLabel: 'Visit Byte65',
  },
  {
    id: 2,
    ...projectMedia('trip-ceylon', 293),
    category: 'App',
    title: 'Trip Ceylon',
    description: 'I led development of the original university travel app. I now operate Byte65\'s pre-release Trip Ceylon product, which applies completed research on destinations, routes and traveller preferences to itinerary planning.',
    url: 'https://byte65.com/work/trip-ceylon/',
    linkLabel: 'View current case study',
    imageLabel: 'Current Trip Ceylon product preview',
    imageAlt: 'Trip Ceylon product preview with mobile and desktop travel planning screens and a route map',
  },
  {
    id: 23,
    ...projectMedia('priya-tours', 293),
    category: 'Web',
    title: 'Priya Tours',
    description: 'Built a public website for a Hikkaduwa-based driver and guide. Travellers can discover private day trips, airport transfers and island tours, then make direct enquiries.',
    imageLabel: 'Published Priya Tours homepage',
    imageAlt: 'Priya Tours homepage showing the tour guide, photographs and Sri Lanka trip options',
    url: 'https://www.priyatours.com/',
    linkLabel: 'Visit Priya Tours',
  },
  {
    id: 24,
    ...projectMedia('villa-aloe-breeze', 293),
    category: 'Software',
    title: 'Villa Aloe Breeze',
    description: 'Developed a host dashboard for reservations and availability. My work included calendar imports and handling overlaps between external reservations and direct bookings.',
    imageLabel: 'Public property website',
    imageAlt: 'The Villa Aloe Breeze guest website with its room photograph and date search form',
    url: 'https://aloebreezebeach.com/',
    linkLabel: 'Visit property website',
  },
  {
    id: 1,
    ...projectMedia('project1', 293),
    category: 'Web',
    title: 'Ceyltra Website',
    description: 'As co-founder and CTO, built the travel website that turns the team\'s tourism knowledge into searchable tours, stays, rentals and activities. Integrated WordPress listings, search and booking flows.',
    url: 'https://ceyltra.com/',
    linkLabel: 'Visit Ceyltra',
  },
  {
    id: 25,
    ...projectMedia('fit4life-gym', 293),
    category: 'Web',
    title: "Fit4Life Gym",
    description: "Built a fitness website for a Hikkaduwa gym, presenting membership plans, training services, equipment and visitor access with direct enquiry options.",
    imageLabel: "Published Fit4Life Gym homepage",
    imageAlt: "Fit4Life Gym homepage with its training headline and gym membership navigation",
    url: "https://hikkagym.com/",
    linkLabel: "Visit Fit4Life Gym",
  },
  {
    id: 26,
    ...projectMedia('ramya-ru-nature', 293),
    category: 'Web',
    title: "Ramya Ru Nature Resort",
    description: "Built a hospitality website showcasing themed rooms, full-villa stays, pool and garden facilities, dining and direct availability enquiries for a resort in Boossa.",
    imageLabel: "Published Ramya Ru Nature Resort homepage",
    imageAlt: "Ramya Ru Nature Resort homepage with its garden and pool accommodation introduction",
    url: "https://ramyarunature.com/",
    linkLabel: "Visit Ramya Ru",
  },
  {
    id: 27,
    ...projectMedia('indunil-beach-resort', 293),
    category: 'Web',
    title: "Indunil Beach Resort",
    description: "Developed a resort website presenting sea-view rooms, accommodation rates, facilities and local information with direct WhatsApp booking enquiries.",
    imageLabel: "Published Indunil Beach Resort homepage",
    imageAlt: "Indunil Beach Resort homepage introducing its seaside accommodation",
    url: "https://indunilbeachresort.com/",
    linkLabel: "Visit Indunil Beach Resort",
  },
  {
    id: 28,
    ...projectMedia('trishi-tattooz', 293),
    category: 'Web',
    title: "Trishi Tattooz",
    description: "Built an artist portfolio showcasing custom tattoo work, awards, services and the design process, with direct consultation enquiries for prospective clients.",
    imageLabel: "Published Trishi Tattooz homepage",
    imageAlt: "Trishi Tattooz homepage introducing custom blackwork tattoos and the artist portfolio",
    url: "https://trishi-tattoo4.netlify.app/",
    linkLabel: "Visit Trishi Tattooz",
  },
  {
    id: 3,
    ...projectMedia('project18', 440),
    category: 'Software',
    title: 'Predictive Modelling Coursework',
    description: 'Compared classification and regression methods on a cancer outcomes dataset using Python and scikit-learn. Evaluated model behaviour on stratified data in an academic setting.',
  },
  {
    id: 4,
    ...projectMedia('project19', 440),
    category: 'Software',
    title: 'Bookstore RESTful API',
    description: 'Developed a RESTful API for a bookstore using Java, JAX-RS, and JSON. Implemented CRUD operations, custom exceptions, and HTTP status handling. Thoroughly tested endpoints via Postman for reliability.',
  },
  {
    id: 5,
    ...projectMedia('project3', 293),
    category: 'Web',
    title: 'Cozy Villa Website',
    description: 'Built a clean, content focused website for Cozy Villa using WordPress and Elementor. Customized layout and booking sections for a luxury homestay experience. Designed for easy updates by non technical owners.',
  },
  {
    id: 6,
    ...projectMedia('project2', 293),
    category: 'Software',
    title: 'Event Ticketing Simulator',
    description: 'Developed a real time ticketing simulator using Java, Spring Boot (backend), React (frontend), and MySQL. Included role based access (admin/user), ticket validation logic, and responsive admin panels.',
  },
  {
    id: 7,
    ...projectMedia('project17', 440),
    category: 'Software',
    title: 'Max Flow Network Solver',
    description: 'Implemented Edmonds-Karp algorithm using adjacency lists and BFS to compute max flow. Optimized for sparse graphs, achieving O(VE²) time complexity and 1.13ms runtime on benchmark tests.',
  },
  {
    id: 8,
    ...projectMedia('project5', 440),
    category: 'Software',
    title: 'Student Management System',
    description: 'Created a Java-based student management system that uses sorting algorithms and GUI elements to manage academic data. Emphasized efficient data access and clear structure.',
  },
  {
    id: 9,
    ...projectMedia('project6', 440),
    category: 'Software',
    title: 'Personal Finance Tracker',
    description: 'Built a desktop finance management app using Python and Tkinter. Included income/expense tracking, monthly summaries, and local storage support. Designed for personal use with minimal clutter.',
  },
  {
    id: 10,
    ...projectMedia('project7', 440),
    category: 'Web',
    title: 'Aquatic Website (SDG Themed)',
    description: 'Designed a themed educational website to raise awareness about Sustainable Development Goal 14 (Life Below Water). Tech stack: HTML, CSS, JavaScript. Featured animations and structured info cards.',
  },
  {
    id: 11,
    ...projectMedia('project8', 293),
    category: 'Software',
    title: 'Color Guessing Game',
    description: 'Developed a simple logic game using Python where users guess RGB colors. Used for algorithm testing and playful learning of Python basics.',
  },
  {
    id: 12,
    ...projectMedia('project9', 440),
    category: 'Branding',
    title: 'Ceyltra Visual Identity',
    description: 'I handled the complete branding for Ceyltra, designing the logo, banners, and all social media content. This included consistent brand color themes, modern typography, and layout standards. Delivered a visually compelling identity aligned with the travel tech market.',
  },
  {
    id: 13,
    ...projectMedia('project10', 293),
    category: 'Branding',
    title: 'Auspro Business Solutions',
    description: 'Worked on brand identity, website development and social media visuals for a business consulting firm. Used WordPress and custom graphics to develop its digital presence.',
  },
  {
    id: 14,
    ...projectMedia('project11', 293),
    category: 'Graphic',
    title: 'Ceyltra Web Thumbnails',
    description: 'Created dozens of custom designed thumbnail images for Ceyltra’s main pages and service sections, ensuring consistency with the site’s UI. Used Photoshop and layout tools to produce clean, responsive friendly visuals tailored for mobile and web.',
  },
  {
    id: 15,
    ...projectMedia('project12', 293),
    category: 'Graphic',
    title: 'Ceyltra Tour Brochure',
    description: 'Designed a detailed brochure featuring all Ceyltra one day and round tour itineraries. The layout included maps, icons, QR codes, and clear tour breakdowns. Tools used: Photoshop.',
  },
  {
    id: 16,
    ...projectMedia('project13', 293),
    category: 'Graphic',
    title: 'Ceyltra Tour Leaflets',
    description: 'Created over 20 unique leaflet designs for each of Ceyltra’s tours. Each leaflet featured key highlights, visual storytelling, and minimalistic layout. Designs optimized for both digital sharing and A4 print.',
  },
  {
    id: 17,
    ...projectMedia('project14', 293),
    category: 'Graphic',
    title: 'Boom Box Band Brochure',
    description: 'Designed a multi page brochure for Boom Box Band (Sri Lanka) under Spark Entertainment, highlighting the band’s offerings, event packages, and branding. Used layered visuals and themed motifs.',
  },
  {
    id: 18,
    ...projectMedia('project15', 293),
    category: 'Graphic',
    title: 'Music Video Visual Effects',
    description: 'Collaborated with Spark Entertainment to design AI enhanced visuals for music video production. Used Kaiber.ai and MidJourney to generate dynamic visuals, then refined using Photoshop for final production.',
  },
  {
    id: 19,
    ...projectMedia('project16', 293),
    category: 'Graphic',
    title: 'NFT Collection & Generator',
    description: 'Created an NFT art collection including layered asset design, batch generation with code, and metadata generation for blockchain minting. Tools: Python for generation, Adobe Photoshop for asset design, and JSON for metadata.',
  },
];

export const cv = [
  {
    id: 1,
    title: 'BSc (Hons) Computer Science',
    subtitle: 'University of Westminster / IIT',
    date: '2024 - Present',
    description: 'Final-year undergraduate at the University of Westminster, delivered through IIT Sri Lanka. Current studies include Applied AI, Machine Learning and Data Mining, Cyber Security, and Data Visualisation.',
    category: 'education',
  },
  {
    id: 2,
    title: 'Foundation Certificate in Higher Education',
    subtitle: 'Informatics Institute of Technology',
    date: '2023',
    description: 'Completed core subjects in software, web development, and computing fundamentals. Built a solid programming foundation and strong problem-solving skills through hands-on assessments and projects.',
    category: 'education',
  },
  {
    id: 3,
    title: 'G.C.E. Ordinary Level (O/L)',
    subtitle: 'Sri Lanka',
    date: '2019',
    description: 'Earned 8 As and 1 B in the Sri Lankan G.C.E. Ordinary Level examination.',
    category: 'education',
  },
  {
    id: 7,
    title: 'Co-founder',
    subtitle: 'Byte65',
    date: '2026 - Present',
    description: 'Co-lead research and product development focused on AI agent reliability, API integration and automated validation. Work includes Verified Twins research, a tour website for Priya Tours and a host dashboard for Villa Aloe Breeze.',
    category: 'experience',
  },
  {
    id: 4,
    title: 'Co-Founder & CTO',
    subtitle: 'Ceyltra (Pvt) Ltd',
    date: '2024 - Present',
    description: 'Lead technology direction and developed the travel website. Worked with the founding team to turn tourism operations into service listings, search and booking workflows.',
    category: 'experience',
  },
  {
    id: 5,
    title: 'Graphic Designer (Part Time)',
    subtitle: 'Spark Entertainment (PVT) LTD.',
    date: '2021',
    description: 'Designed visuals for brochures, thumbnails, and videos. Enhanced productivity using AI tools while delivering high-quality, creative output for entertainment campaigns and promotions.',
    category: 'experience',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Rajesh Chathuranga',
    author: 'Owner & MD of Cozy Hotels',
    description: 'Senira is the most talented and capable individual I have ever met in my life. He is a genuinely good person, a high quality, skilled, and exceptional professional. Simply put, he is the real deal. Senira is an outstanding figure in the IT industry, someone I truly admire. I wholeheartedly wish him all the best for the future, to go far, achieve great things, and continue growing. Above all, he is an honest and sincere individual.',
    img: Testimonial1,
  },
  {
    id: 2,
    name: 'Nipuna Chinthaka',
    author: 'MD, CEYLTRA (PVT) LTD',
    description: 'Senira is a talented and reliable web developer with great creativity, dedication, and teamwork. An asset to any digital project.',
    img: Testimonial2,
  },
  {
    id: 3,
    name: 'Navodya Gunasekara',
    author: 'Leader, Band Boom Box',
    description: 'Senira’s been a huge support with our brochures, graphics, and web work. Super easy to work with, creative, punctual, and always delivers more than expected. He just gets the brief instantly and brings it to life with style. What I really appreciate is how reliable and consistent he is. No back and forth, no delays, just clean, solid work every time. Wishing him nothing but the best!',
    img: Testimonial3,
  },
];
