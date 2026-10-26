import { heroMedia } from "./media";

export const profile = {
  name: "Yattib Tumaini",
  role: "Front-end developer & graphic designer",
  location: "Nairobi, Kenya",
  email: "tumainiyattib@gmail.com",
  phone: "+254 116 608 948",
  phoneHref: "tel:+254116608948",
  github: "https://github.com/yattib",
  instagram: "https://www.instagram.com/yattib_tumaini",
  instagramHandle: "@yattib_tumaini",
  linkedin: "https://www.linkedin.com/in/yattib-tumaini-2ab8a42bb",
  languages: ["English – fluent", "Swahili – native", "French – intermediate"],
};

export const practiceNote = "Created during my internship at RichlyRich Limited — a concept / practice project, not the actual company's official website.";
export const experience = {
  company: "RichlyRich Limited",
  role: "Front-end development & graphic design intern",
  start: "2025-09",
  end: "2026-02",
  dates: "September 2025 – February 2026",
  description: "Marketing agency internship combining front-end practice projects and client campaign design.",
  achievements: [
    "Designed social media posters for Mwewe Cleaning & Fumigation Services, PinPoint Hygiene Services Ltd and Trinitas International School while working under RichlyRich Limited.",
    "Built three front-end concept projects: Estate Masters, its companion dashboard and FreeDrop. These are practice projects, not the companies' official websites.",
  ],
};

export const projects = [
  {
    name: "Yattib Tumaini Portfolio",
    isPractice: false,
    type: "Personal portfolio",
    url: "/",
    linkLabel: "View portfolio",
    image: "/images/more/lee-campbell-DtDlVpy-vvQ-unsplash.jpg",
    summary: "My personal portfolio bringing front-end projects, graphic design and photography together.",
    description: "This website showcases my front-end projects, agency campaign designs and personal photography, with a unified Work page and light and dark themes.",
    details: [
      { label: "Work", text: "Web projects, company design campaigns and photography in one place." },
      { label: "Interface", text: "Responsive layouts, accessible navigation and light / dark themes." },
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    name: "Estate Masters",
    isPractice: true,
    type: "Real estate website",
    url: "https://yattib.github.io/estate-masters/",
    linkLabel: "View live site",
    image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800",
    summary: "Property listings, advanced search, agent profiles and contact management in a responsive layout.",
    description:
      "A real estate website for browsing property listings. Visitors can search and filter to find a property, read its details and contact the agent, and the layout adapts from phones to desktops.",
    details: [
      { label: "Features", text: "Property listings, advanced search, property details, agent profiles and contact management." },
      { label: "Layout", text: "Responsive design that works across phones, tablets and desktops." },
    ],
    stack: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    name: "Estate Masters Dashboard",
    isPractice: true,
    type: "Admin dashboard",
    url: "https://yattib.github.io/estate-masters-dashboard/",
    linkLabel: "View live dashboard",
    image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
    summary: "Manage property listings, clients and transactions, with charts for listings, inquiries and sales.",
    description:
      "The admin side of Estate Masters. It brings property listings, clients and transactions into one place, with charts that summarise listings, inquiries and sales.",
    details: [
      { label: "Property management", text: "Add, edit and delete property listings." },
      { label: "Analytics", text: "Charts and metrics for listings, inquiries and sales." },
      { label: "Clients", text: "Track clients, transactions and communications." },
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Charts"],
  },
  {
    name: "FreeDrop",
    isPractice: true,
    type: "Interior design portfolio",
    url: "https://yattib.github.io/freedrop/",
    linkLabel: "View live site",
    image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
    summary: "A project gallery, services and client testimonials with smooth animations and clear navigation.",
    description:
      "A portfolio website for an interior designer. It presents design projects, services and client testimonials, with smooth animations and navigation that keeps the work front and centre.",
    details: [
      { label: "Portfolio", text: "A project gallery with descriptions for each piece of work." },
      { label: "Design", text: "Clean layout with smooth animations and transitions." },
      { label: "Trust", text: "Client testimonials and service descriptions." },
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
  },
];

export const skills = [
  { title: "Front-end development", items: "HTML5, CSS3, JavaScript, Bootstrap", text: "Responsive, accessible interfaces built on clean, maintainable code." },
  { title: "Graphic design", items: "Branding, layouts, social media visuals", text: "Visual identities and assets that keep a brand consistent across screen and print." },
  { title: "Photography", items: "Portraits, events, street", text: "A personal practice that sharpens my eye for light, composition and detail." },
  { title: "Media production", items: "Videography, sound engineering", text: "A growing interest in telling stories through moving image and clean audio." },
  { title: "Tools", items: "Git, GitHub", text: "Version control and publishing workflows." },
];

export const education = {
  title: "Diploma in Computer Science",
  school: "The East African University, Kitengela, Kenya",
  years: "2024–2026",
  coursework: "Web development, software engineering, data structures, algorithms, network programming.",
};
