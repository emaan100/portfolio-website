export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: "development" | "ui-ux";
  image: string;
  tags: string[];
  figmaLink?: string;
  githubLink?: string;
  liveLink?: string;
  proofDetails: string;
}

export const projectsData: Project[] = [
  {
    id: "unigo",
    title: "UniGo: Smart University Bus Tracker",
    description: "High-fidelity interactive prototype for a university bus tracking and ride-sharing app.",
    longDescription: "UniGo is a comprehensive mobile transit solution designed specifically for university students and commuters to navigate transit routes. Built with real-time GPS simulation, seat reservations, digital fare payments, and crowd alerts. Created in Figma using advanced design tokens, auto-layout variables, and interactive animation states.",
    category: "ui-ux",
    image: "/images/AUTransport-CbBBc5P-.webp",
    tags: ["UI/UX Design", "Figma Prototype", "Mobile App Design", "User Testing", "Auto Layout"],
    figmaLink: "https://www.figma.com/design/UQVMcBwVXlStCNPI1RFvEH/UniGo?node-id=0-1&p=f&t=QfxVdxwDMgx1wPDH-0",
    proofDetails: "Full multi-screen mobile prototype showcasing user boarding paths, driver route updates, and notification alerts."
  },
  {
    id: "cms-chatbot",
    title: "CMS Chatbot & Admin Workspace",
    description: "Sleek AI-powered chat control panel and content management dashboard interface.",
    longDescription: "An advanced dashboard layout that streamlines chatbot deployment, prompt engineering settings, chat history analysis, and content editing. Developed with clean typography hierarchy, dark mode cyber aesthetics, and glassmorphic telemetry cards.",
    category: "ui-ux",
    image: "/images/NGO-C7qRJ-Ss.webp",
    tags: ["Figma Prototype", "Dashboard UI", "AI Analytics", "Design Systems"],
    figmaLink: "https://www.figma.com/design/xxVm0FO5NFunIDYjBVhteN/cms-chabot?node-id=0-1&p=f&t=teAUukWlmnLg9zAn-0",
    proofDetails: "High-fidelity desktop frames demonstrating modular widget settings, collapse-expand side navigation, and interactive chart panels."
  },
  {
    id: "talent",
    title: "Talent: Job Recruitment Portal",
    description: "Clean and intuitive job board and applicant tracking interface design.",
    longDescription: "A recruitment platform designed to connect talent with open roles. Features customizable candidate profiles, drag-and-drop Kanban hiring pipelines, direct messaging states, and resume optimization cards.",
    category: "ui-ux",
    image: "/images/Newvative-C_tvHMEI.webp",
    tags: ["UI/UX Design", "Figma", "User Journey", "Dashboard Design"],
    figmaLink: "https://www.figma.com/design/eGwtliZfzRMDPWE2LdrlRh/Talent?node-id=0-1&p=f&t=b9t2mvJL8OiF5iW7-0",
    proofDetails: "A complete interactive web application UI showing applicant dashboards, company posting pages, and system messages."
  },
  {
    id: "creative-design-concept",
    title: "Creative Mobile App Concept",
    description: "Experimental mobile application layouts featuring modern typography and glassmorphic designs.",
    longDescription: "A design project centered on micro-interactions, responsive grids, custom cards, and dark theme variables. Built as a playground for experimenting with sleek shadow systems and organic floating blobs.",
    category: "ui-ux",
    image: "/images/AppSignup-CnpHahRW.webp",
    tags: ["Mobile UI", "Figma", "Creative Concepts", "Micro-interactions"],
    figmaLink: "https://www.figma.com/design/p5PA7UsUdFWpPdF56jvMbS/Untitled?node-id=0-1&p=f&t=QEHLRpbzfGc1OTUu-0",
    proofDetails: "A series of experimental responsive mobile frames showing fluid screen transitions and custom icon packs."
  },
  {
    id: "au-transport",
    title: "AU Transport System",
    description: "Interactive university bus tracking & route management application prototype designed for Air University.",
    longDescription: "A comprehensive transit solution for students and staff at Air University, addressing real-world commuting struggles by offering live bus tracking, seat booking, schedule alerts, and digital bus passes.",
    category: "ui-ux",
    image: "/images/AUTransport-CbBBc5P-.webp",
    tags: ["UI/UX Design", "Figma Prototype", "User Research", "Wireframing", "Mobile App"],
    figmaLink: "https://www.figma.com/proto/xjumxMoj3T9q6QF2gTp1GL/AU-Tranaport-System?page-id=0%3A1&node-id=38-101&starting-point-node-id=457%3A131&t=lj3Kay3pfLFCcnmW-1",
    proofDetails: "High-fidelity Figma Prototype featuring responsive screen flows, complex component states, auto-layout forms, and simulated route maps."
  },
  {
    id: "encryptix-signup",
    title: "Encryptix Authentication UI",
    description: "Sleek and secure sign-up portal design focused on fluid UX and interactive authentication.",
    longDescription: "An elegant sign-up page design executed as part of the Encryptix internship. Emphasizes modern glassmorphic aesthetics, animated inputs, error prevention UX, password visibility toggles, and social OAuth integration.",
    category: "ui-ux",
    image: "/images/AppSignup-CnpHahRW.webp",
    tags: ["UI/UX Design", "Figma Prototype", "Glassmorphism", "Form Validation UX"],
    figmaLink: "https://www.figma.com/proto/X2nCkOTFwK3I3uHvRaIUSf/Encryptix-Task-1-Sign-up-Page?page-id=0%3A1&node-id=1-112&starting-point-node-id=1%3A112&t=tFYSB4h3nQGQwdTM-1",
    proofDetails: "Interactive Figma prototype demonstrating input validations, hover highlights, and fluid page transitions."
  },
  {
    id: "encryptix-task4",
    title: "Encryptix Dashboard Workspace",
    description: "A comprehensive dashboard for developers displaying project tracking, activity logs, and system metrics.",
    longDescription: "A developer productivity dashboard concept created to centralize repositories, build tracking, project backlogs, and deployment metrics. The UI features highly polished dark-mode views with customized cards, lists, charts, and clean sidebar navigation.",
    category: "ui-ux",
    image: "/images/ShoesStore-DOe6_N6q.webp",
    tags: ["UI/UX Design", "Figma Prototype", "Dashboard UI", "Data Visualization"],
    figmaLink: "https://www.figma.com/proto/wE07qPwDPzz4KZrzNEqVA6/Encryptix-Task-4?page-id=0%3A1&node-id=1-2&starting-point-node-id=1%3A2&t=7Xv8O0dx8IVAVWpf-1",
    proofDetails: "Interactive prototype containing multi-tier sidebar navigation, state-driven widgets, hover states for charts, and a responsive flex layout framework."
  },
  {
    id: "neutrawise",
    title: "Neutrawise Carbon Tracker",
    description: "React web application to compute, visualize, and reduce personal carbon footprints.",
    longDescription: "A fully responsive carbon emission tracker. Allows users to calculate footprint inputs for transport, energy, and diet, showing analytical graphs and personalized ecological recommendations. Built with carbon offset integrations.",
    category: "development",
    image: "/images/FreshBerryUAE-DWw5u1UN.webp",
    tags: ["React", "JavaScript", "Carbon Tracking", "Data Visualization", "CSS Modules"],
    githubLink: "https://github.com/emaan100/neutrawise-frontend-intership-",
    proofDetails: "GitHub repository showcasing modular components, form state calculations, and dynamic bar charts."
  },
  {
    id: "dentisapp",
    title: "DentisApp Clinic Platform",
    description: "Dental clinic booking, scheduling, and patient history management portal.",
    longDescription: "A clinic administration platform built to manage patient check-ins, dentist calendar scheduling, billing records, and dental treatment plans. Optimized for fast rendering and database sync.",
    category: "development",
    image: "/images/HealthCare-B6toOqo2.webp",
    tags: ["CSS Modules", "HTML5", "Clinic Booking", "UI Components"],
    githubLink: "https://github.com/emaan100/dentisapp",
    proofDetails: "Fully modular CSS layout and template system for calendar management and patient information grids."
  },
  {
    id: "khaadi-clone",
    title: "Khaadi E-Commerce Clone",
    description: "High-fidelity landing page and catalog clone of the popular Pakistani clothing brand.",
    longDescription: "An e-commerce storefront frontend mimicking Khaadi's elegant brand layouts. Implements responsive product grid listings, slide-out filters, shopping cart dropdown overlays, and high-performance image optimization loaders.",
    category: "development",
    image: "/images/TShirtShop-LqWClgPp.webp",
    tags: ["HTML5", "CSS Grid", "E-Commerce", "Responsive Layout"],
    githubLink: "https://github.com/emaan100/khaadi-clone-project",
    proofDetails: "Static e-commerce portal with fully responsive checkout flows and search overlays."
  },
  {
    id: "compusolve",
    title: "CompuSolve Agency Site",
    description: "IT services consulting and digital agency landing portal.",
    longDescription: "A clean business agency platform presenting consulting services, project history, and contact ticketing systems. Features optimized fast-load configurations and smooth scrolling navigation anchors.",
    category: "development",
    image: "/images/TeraOnicMockup-gRKIzllW.webp",
    tags: ["JavaScript", "Web Development", "Agency Site", "Landing Page"],
    githubLink: "https://github.com/emaan100/CompuSolve",
    proofDetails: "JavaScript routing, asynchronous lead generation forms, and SEO-optimized heading tags."
  },
  {
    id: "gym-website",
    title: "Gym & Fitness Landing Page",
    description: "Modern landing page for a gym with pricing plans, calendars, and trainer profiles.",
    longDescription: "An immersive fitness portal built to attract memberships. Incorporates interactive price comparisons, trainer schedule grids, gym routine planning forms, and a responsive testimonial carousel.",
    category: "development",
    image: "/images/ShoesStore-DOe6_N6q.webp",
    tags: ["HTML5", "CSS Modules", "Fitness Portal", "Landing Page"],
    githubLink: "https://github.com/emaan100/gym-website",
    proofDetails: "Fully structured HTML layout with verified mobile responsiveness across standard viewport sizes."
  },
  {
    id: "vehicle-breakdown-assistance",
    title: "On-Road Vehicle Assistance System",
    description: "Java-based portal coordinating real-time breakdown help for stranded motorists.",
    longDescription: "A software suite designed to match stranded vehicle owners with nearby service mechanics. Features location mapping integration, real-time ticket dispatch, mechanic status updates, and user ratings.",
    category: "development",
    image: "/images/AUTransport-CbBBc5P-.webp",
    tags: ["Java", "Breakdown Help", "Location Services", "System Architecture"],
    githubLink: "https://github.com/emaan100/emaan100-On-Road-Vehicle-Breakdown-Help-Assistance-master",
    proofDetails: "Java application codebase outlining dispatch controllers, mechanic allocation classes, and custom logging channels."
  },
  {
    id: "ecommerce-app",
    title: "E-Commerce Application",
    description: "Interactive React shopping application with cart state, price filters, and product search.",
    longDescription: "A robust React web storefront. Features full state management for dynamic cart additions/updates, multi-criteria filtering (category, price, brand), and instant search. Designed with modular styles.",
    category: "development",
    image: "/images/FreshBerryUAE-DWw5u1UN.webp",
    tags: ["React", "State Management", "E-Commerce", "Product Filters"],
    githubLink: "https://github.com/emaan100/eccomerce-app",
    proofDetails: "React store framework utilizing reusable hooks and context API for synchronized global cart state."
  },
  {
    id: "vehicle-help-assistant",
    title: "Vehicle Help Assistant",
    description: "Interactive diagnostic tool helping drivers troubleshoot roadside vehicle issues.",
    longDescription: "A roadside troubleshooting assistant website. Guides drivers through common engine, tire, and electrical problems with interactive questionnaires, and helps them connect with professional mechanics when issues are severe.",
    category: "development",
    image: "/images/AUTransport-CbBBc5P-.webp",
    tags: ["JavaScript", "Troubleshooting Tool", "Interactive Portal", "Form Validation"],
    githubLink: "https://github.com/emaan100/vehicle-help-assistant",
    proofDetails: "Interactive state machine rendering diagnostic questions and returning custom recovery action lists."
  }
];
