// CASE STUDY CONTENT
// ------------------------------------------------------------------
// Fill in each project below with what you actually did.
// Rules for an honest case study:
//   done:    things you really did, found, designed or learned
//   concept: ideas or improvements you only PROPOSED (not built or tested).
//            These show with a dashed "Proposed idea" label so nobody mistakes them for finished work.
//   images:  screenshots for that section, like { src: "/work/clinicos/flow.png", caption: "User flow" }
//            (put the files in public/work/clinicos/)
// Leave a section empty if you have nothing real to say. Empty sections are hidden on the live site.
// While you run "npm run dev" you will see dashed boxes that show what is still empty.
//
// Example of how to fill one section:
//   problem: {
//     done: ["Booking a table meant calling the restaurant during opening hours."],
//     concept: ["A waiting-list feature could notify users when a slot opens. Not designed yet."],
//     images: [],
//   },
//
// Research: set researchConducted to false if you did no formal research. The page will then say so.
// Leave it as undefined if you are not sure yet.
// ------------------------------------------------------------------

const blank = () => ({ done: [], concept: [], images: [] });

const emptyStudy = () => ({
  // Small facts shown under the title. Leave "" to hide.
  meta: { role: "", team: "", timeline: "" },
  overview: blank(),
  problem: blank(),
  audience: blank(),
  role: blank(),
  researchConducted: undefined,
  research: blank(),
  flows: blank(),
  decisions: blank(),
  // The main screen from the homepage is added automatically. Add more frames here.
  screens: blank(),
  lessons: blank(),
});

export const caseStudies = {
  clinicos: {
    ...emptyStudy(),
    meta: {
  "role": "UI/UX designer",
  "team": "",
  "timeline": ""
},
    overview: {
  "done": [
    "ClinicOS is a web platform for healthcare partners. Labs, pharmacies and delivery partners each get their own dashboard to manage orders, history and staff.",
    "I designed the screens in Figma: the home page, sign up and registration, and the three dashboards."
  ],
  "concept": [],
  "images": []
},
    problem: {
  "done": [
    "Labs, pharmacies and delivery partners all do different jobs but work with the same orders. One platform keeps their work organised in one place."
  ],
  "concept": [],
  "images": []
},
    audience: {
  "done": [
    "Staff at labs and pharmacies, and delivery partners who handle deliveries."
  ],
  "concept": [],
  "images": []
},
    role: {
  "done": [
    "UI/UX designer. I designed the web screens and the dashboards in Figma."
  ],
  "concept": [],
  "images": []
},
    flows: {
  "done": [
    "Each partner starts at the home page, signs up or registers, then lands on their own dashboard.",
    "Registration is split into steps, so a long form feels shorter.",
    "Lab: orders, history, reports and staff. Pharmacy: orders, prescription orders, inventory, history, staff and compliance. Delivery partner: couriers and delivery history."
  ],
  "concept": [],
  "images": []
},
    decisions: {
  "done": [
    "A dark navy sidebar keeps navigation in the same place on every dashboard.",
    "Mint accents highlight the main actions and key numbers.",
    "Tables handle long lists like orders and history, so staff can scan them fast."
  ],
  "concept": [],
  "images": []
},
    screens: {
  "done": [],
  "concept": [],
  "images": [
    {
      "src": "/work/clinicos/clinicos-signup-delivery.png",
      "caption": "Sign up screen, delivery partner"
    },
    {
      "src": "/work/clinicos/clinicos-register-lab-step1.png",
      "caption": "Registration step 1, lab"
    },
    {
      "src": "/work/clinicos/clinicos-register-pharmacy-step3.png",
      "caption": "Registration step 3, pharmacy"
    },
    {
      "src": "/work/clinicos/clinicos-lab-dashboard.png",
      "caption": "Lab dashboard"
    },
    {
      "src": "/work/clinicos/clinicos-lab-orders.png",
      "caption": "Lab orders"
    },
    {
      "src": "/work/clinicos/clinicos-lab-history.png",
      "caption": "Lab history"
    },
    {
      "src": "/work/clinicos/clinicos-lab-reports.png",
      "caption": "Lab reports"
    },
    {
      "src": "/work/clinicos/clinicos-lab-staff.png",
      "caption": "Lab staff"
    },
    {
      "src": "/work/clinicos/clinicos-pharmacy-dashboard.png",
      "caption": "Pharmacy dashboard"
    },
    {
      "src": "/work/clinicos/clinicos-pharmacy-orders.png",
      "caption": "Pharmacy orders"
    },
    {
      "src": "/work/clinicos/clinicos-pharmacy-prescription.png",
      "caption": "View prescription order, pharmacy"
    },
    {
      "src": "/work/clinicos/clinicos-pharmacy-inventory.png",
      "caption": "Pharmacy inventory"
    },
    {
      "src": "/work/clinicos/clinicos-pharmacy-history.png",
      "caption": "Pharmacy history"
    },
    {
      "src": "/work/clinicos/clinicos-pharmacy-staff.png",
      "caption": "Pharmacy staff"
    },
    {
      "src": "/work/clinicos/clinicos-pharmacy-compliance.png",
      "caption": "Pharmacy compliance"
    },
    {
      "src": "/work/clinicos/clinicos-delivery-dashboard.png",
      "caption": "Delivery partner dashboard"
    },
    {
      "src": "/work/clinicos/clinicos-delivery-couriers.png",
      "caption": "Couriers"
    },
    {
      "src": "/work/clinicos/clinicos-delivery-history.png",
      "caption": "Delivery history"
    },
    {
      "src": "/work/clinicos/clinicos-delivery-history-view.png",
      "caption": "View delivery history"
    }
  ]
},
    lessons: {
  "done": [],
  "concept": [
    "Add notifications for new orders.",
    "Add a phone-friendly view for delivery partners."
  ],
  "images": []
},
  },
  salon: {
    ...emptyStudy(),
    meta: {
  "role": "UI/UX designer",
  "team": "",
  "timeline": ""
},
    overview: {
  "done": [
    "SalonMate is a mobile app for booking salon appointments. A customer finds a salon, picks a stylist, chooses a date and time, and pays, all in one flow.",
    "I designed the screens in Figma: home, map, salon details, stylist selection, date and time, checkout and payment."
  ],
  "concept": [],
  "images": []
},
    problem: {
  "done": [
    "Booking a salon visit often means calling or messaging and waiting for a reply. This app puts the whole booking in one place."
  ],
  "concept": [],
  "images": []
},
    audience: {
  "done": [
    "Salon customers who want to book quickly from their phone."
  ],
  "concept": [],
  "images": []
},
    role: {
  "done": [
    "UI/UX designer. I designed all the screens and the booking flow in Figma."
  ],
  "concept": [],
  "images": []
},
    flows: {
  "done": [
    "The booking flow: Home, Salon details, Stylist, Date and time, Checkout, Payment confirmation.",
    "A map screen helps customers find salons near them."
  ],
  "concept": [],
  "images": []
},
    decisions: {
  "done": [
    "One task per screen. Each step asks for one thing (salon, stylist, time or payment).",
    "One bright blue for the main buttons, so the next step is easy to spot.",
    "Selected states for salons and stylists, so customers can see their choice before moving on."
  ],
  "concept": [],
  "images": []
},
    screens: {
  "done": [],
  "concept": [],
  "images": [
    {
      "src": "/work/salon/salon-map.png",
      "caption": "Map screen"
    },
    {
      "src": "/work/salon/salon-details.png",
      "caption": "Salon details screen"
    },
    {
      "src": "/work/salon/salon-details-selected.png",
      "caption": "Salon details screen, selected"
    },
    {
      "src": "/work/salon/salon-stylist.png",
      "caption": "Stylist select screen"
    },
    {
      "src": "/work/salon/salon-stylist-selected.png",
      "caption": "Stylist select screen, selected"
    },
    {
      "src": "/work/salon/salon-date-time.png",
      "caption": "Date and time selection screen"
    },
    {
      "src": "/work/salon/salon-checkout.png",
      "caption": "Checkout screen"
    },
    {
      "src": "/work/salon/salon-payment-success.png",
      "caption": "Payment successful screen"
    }
  ]
},
    lessons: {
  "done": [],
  "concept": [
    "Add booking history and appointment reminders.",
    "Add saved favourite salons and stylists."
  ],
  "images": []
},
  },
  edumentor: {
    ...emptyStudy(),
    meta: {
  "role": "UI/UX designer",
  "team": "",
  "timeline": ""
},
    overview: {
  "done": [
    "EduMentor 360 is a web platform for running online learning. School admins manage teachers, lessons and reports, and platform admins manage schools.",
    "I designed the admin screens in Figma."
  ],
  "concept": [],
  "images": []
},
    problem: {
  "done": [
    "Schools need one place to see their teachers, lessons and results. These admin dashboards bring that together."
  ],
  "concept": [],
  "images": []
},
    audience: {
  "done": [
    "School admins and platform admins who manage teachers, lessons and schools."
  ],
  "concept": [],
  "images": []
},
    role: {
  "done": [
    "UI/UX designer. I designed the admin and platform admin screens in Figma."
  ],
  "concept": [],
  "images": []
},
    flows: {
  "done": [
    "Admin: Sign in, Dashboard, then Teachers or Lessons, with a details page for each. Reports, System log and Settings sit alongside.",
    "Platform admin: Dashboard, Schools, then School details."
  ],
  "concept": [],
  "images": []
},
    decisions: {
  "done": [
    "The dashboard comes first, so the key numbers and charts are the first thing after sign in.",
    "Lists open into detail pages, so tables stay simple and the full story is one click away.",
    "A calm blue and white palette keeps data easy to read."
  ],
  "concept": [],
  "images": []
},
    screens: {
  "done": [],
  "concept": [],
  "images": [
    {
      "src": "/work/edumentor/edumentor-signin.png",
      "caption": "Admin sign in screen"
    },
    {
      "src": "/work/edumentor/edumentor-admin-dashboard.png",
      "caption": "Admin dashboard"
    },
    {
      "src": "/work/edumentor/edumentor-admin-teacher-details.png",
      "caption": "Teacher details"
    },
    {
      "src": "/work/edumentor/edumentor-admin-lessons.png",
      "caption": "Lessons"
    },
    {
      "src": "/work/edumentor/edumentor-admin-lesson-transcript.png",
      "caption": "Lesson details with transcript"
    },
    {
      "src": "/work/edumentor/edumentor-admin-reports.png",
      "caption": "Reports"
    },
    {
      "src": "/work/edumentor/edumentor-admin-system-log.png",
      "caption": "System log"
    },
    {
      "src": "/work/edumentor/edumentor-admin-settings.png",
      "caption": "Settings and subscription"
    },
    {
      "src": "/work/edumentor/edumentor-platform-dashboard.png",
      "caption": "Platform admin dashboard"
    },
    {
      "src": "/work/edumentor/edumentor-platform-schools.png",
      "caption": "Platform admin schools"
    },
    {
      "src": "/work/edumentor/edumentor-platform-school-details.png",
      "caption": "School details"
    }
  ]
},
    lessons: {
  "done": [],
  "concept": [
    "Add search and filters to the Teachers and Lessons lists.",
    "Add alerts for important events in the system log."
  ],
  "images": []
},
  },
};

// Questions shown inside the empty boxes while you work on the site.
export const sectionGuide = {
  overview: {
    title: "Project overview",
    ask: "What is the product, and what was the goal? Was it a university project, internship, freelance or personal work?",
  },
  problem: {
    title: "Problem statement",
    ask: "Which problem were you solving? Say it in one or two sentences.",
  },
  audience: {
    title: "Target audience",
    ask: "Who is it for? Write only the users you actually defined or were given.",
  },
  role: {
    title: "My role and responsibilities",
    ask: "What did you personally do? Was it solo or a team, and how long did it take?",
  },
  research: {
    title: "Research and discoveries",
    ask: "What research did you really do (interviews, competitor review, surveys)? If none, set researchConducted to false.",
  },
  flows: {
    title: "User flows and wireframes",
    ask: "Add your flow diagrams and wireframes as images, with one line about each.",
  },
  decisions: {
    title: "Design decisions",
    ask: "Pick three or four choices (layout, colour, navigation, form length) and explain why you made them.",
  },
  screens: {
    title: "Final interface designs",
    ask: "Add more frames exported from Figma, with a short caption for each.",
  },
  lessons: {
    title: "Challenges and lessons learned",
    ask: "What was hard, what would you do differently? Improvements you did not build go under concept.",
  },
};
