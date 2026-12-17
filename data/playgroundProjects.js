// CREATIVE PLAYGROUND PROJECTS
// ------------------------------------------------------------------
// Each project here becomes a card on the homepage and its own page: /playground/<id>
// Add more projects by copying the block below. "video" is optional.
//
// Fields
//   id        the page address, lowercase with dashes, e.g. "rhode-redesign"
//   title     the project name shown on the card
//   category  one or two words, e.g. "Branding", "Campaign", "Fashion"
//   kind      "independent"  = a concept you made yourself, for a brand you do not work for
//             "client"       = real work for a client
//             "personal"     = a personal or class project
//   brand     the brand name, only for kind "independent". The page then says it is an
//             independent concept and not affiliated with that brand.
//   cover     image for the card, e.g. "/playground/rhode-cover.png" (put it in public/playground/)
//   tone      card color: "blue" | "butter" | "line"
//   motif     little drawing shown while there is no cover: poster, social, carousel, brand, type, campaign, story
//   tools     list, e.g. ["Figma", "CapCut"]
//   year      e.g. "2026"
//   study     the text and images for the page (see below)
//
// In "study": done = what you really made or did, concept = ideas you did not finish or test,
// images = { src, caption }. Empty sections are hidden on the live site.
// "credits" = who owns any photos or brand assets you used (shown under the final pieces).
// ------------------------------------------------------------------

const blank = () => ({ done: [], concept: [], images: [] });

const emptyStudy = () => ({
  overview: blank(),
  brief: blank(),
  concept: blank(),
  process: blank(),
  pieces: blank(), // the cover is added automatically as the first piece
  reflection: blank(),
  credits: "",
});

export const playgroundProjects = [
  {
    id: "divide",
    title: "DIVIDE",
    category: "Poster video",
    kind: "personal",
    brand: "",
    cover: "/creative/divide-cover.jpg",
    video: "/creative/divide.mp4", // shown on the project page instead of the cover image
    tone: "line",
    motif: "poster",
    tools: ["Canva"],
    year: "2026",
    study: {
      ...emptyStudy(),
      overview: { done: ["DIVIDE is a short animated poster made in Canva. It shows four cold drinks, one after another, on a split layout."], concept: [], images: [] },
      brief: { done: ["A short vertical poster video, 14 seconds long, that shows four drinks: Strawberry Matcha, Iced Flat White, Signature Iced Matcha and Signature Iced Coffee."], concept: [], images: [] },
      concept: { done: ["The poster is divided in two. A light curved panel carries the drink name, and the dark side shows the ingredients falling.", "The falling ingredients change with each drink (strawberries, coffee beans, matcha leaves), so the flavour is clear before you read the name."], concept: [], images: [] },
      process: { done: ["I built it in Canva: I placed the drink photos, set the type, and animated each scene, then exported it as a video."], concept: [], images: [] },
      pieces: { done: [], concept: [], images: [] },
      reflection: { done: ["This was an early Canva project, made while learning layout and motion."], concept: [], images: [] },
      credits: "",
    },
  },
];

export const kindLabels = {
  independent: "Independent concept",
  client: "Client project",
  personal: "Personal project",
};

// Questions shown in the empty boxes while you run "npm run dev"
export const creativeGuide = {
  overview: {
    title: "Overview",
    ask: "What is this project? Say whether it is an independent concept, client work or a personal project.",
  },
  brief: {
    title: "The brief or idea",
    ask: "What were you trying to do, and why this brand or subject?",
  },
  concept: {
    title: "Concept and direction",
    ask: "What was the idea? Describe the colours, type and mood, and why you picked them.",
  },
  process: {
    title: "Process",
    ask: "Show sketches, drafts or moodboards, and what changed along the way.",
  },
  pieces: {
    title: "Final pieces",
    ask: "Add the finished posters, slides or graphics, each with a short caption.",
  },
  reflection: {
    title: "What I learned",
    ask: "What worked, what was hard, what would you do next time? Ideas you did not build go under concept.",
  },
};
