export const site = {
  name: "Denuri Thihansa",
  email: "kwrdthihansa@gmail.com",
  cv: "/Denuri_CV.pdf",
  photo: "/profile_pic.png", // your photo in /public; if missing, a letter shows instead
  linkedin: "https://www.linkedin.com/in/denuri-thihansa",
  instagram: "https://www.instagram.com/denuriiii",
};

// Shown in the About section
export const background = [
  { label: "Background", title: "B.Sc. (Hons) Information Technology & Management", sub: "University of Moratuwa" },
  { label: "Experience", title: "UI/UX Design Intern", sub: "Adventa Holdings" },
];

// Tools shown as icons. "icon" must be a key from data/icons.js
// Extra icons you can add: photoshop, illustrator
export const toolGroups = [
  {
    label: "design & creative",
    tools: [
      { name: "Figma", icon: "figma" },
      { name: "CapCut", icon: "capcut" },
      { name: "Miro", icon: "miro" },
      { name: "Notion", icon: "notion" },
    ],
  },
  {
    label: "front-end",
    tools: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "Angular", icon: "angular" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
    ],
  },
];

// Skills that are not tools, shown as chips
export const skillChips = {
  design: ["Wireframing", "Prototyping", "User research", "Design systems", "UX writing"],
  development: ["Responsive design"],
};

// theme: "choc" | "butter" | "blue" sets the section colors.
// "id" becomes the page address: /work/clinicos
// Check each "desc" and make sure it is accurate for your project.
export const projects = [
  {
    id: "clinicos",
    kind: "web", // "web" or "mobile"
    theme: "choc",
    tag: "Web · Healthcare",
    title: "ClinicOS",
    note: "the sign up screen",
    desc: "A web platform that connects labs, pharmacies and delivery partners, with dashboards for orders, inventory, staff and reports.",
    image: "/work/clinicos/clinicos-home.png",
    alt: "ClinicOS home page",
    screenName: "Home page",
    tools: ["Figma"],
    figma:
      "https://www.figma.com/design/RCLfuM4ZGXSkdhNLp91KNe/ClinicOS?node-id=40-12188&t=u9FYPxA0WOIQDwtz-1",
  },
  {
    id: "salon",
    kind: "mobile", // "web" or "mobile"
    theme: "butter",
    tag: "Mobile · Lifestyle",
    title: "SalonMate",
    note: "the sign in screen",
    desc: "A mobile app for booking salon appointments: find a salon, pick a stylist, choose a time and pay.",
    image: "/work/salon/salon-home.png",
    alt: "SalonMate home screen",
    screenName: "Home screen",
    tools: ["Figma"],
    figma:
      "https://www.figma.com/design/kSmFLqqh4HIRKnv6EUIr9Y/Salon-Booking-System?node-id=0-1&t=ZRyhdZtayL9CTW1K-1",
  },
  {
    id: "edumentor",
    kind: "web", // "web" or "mobile"
    theme: "blue",
    tag: "Web · Education",
    title: "EduMentor 360",
    note: "admin view: teachers",
    desc: "A web platform for online learning, with admin dashboards for managing schools, teachers, lessons and reports.",
    image: "/work/edumentor/edumentor-admin-teachers.png",
    alt: "EduMentor Admin teachers screen",
    screenName: "Admin teachers screen",
    tools: ["Figma"],
    figma:
      "https://www.figma.com/design/Hte7tj6aVeUbh1CVac9uTR/EduMentor-360?node-id=0-921&t=yKYqndScBUYXwIzT-1",
  },
];
