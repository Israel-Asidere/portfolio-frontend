/*
  All project content lives here. Edit this file to change what the site says.

  Lines marked CHECK are my best guess from what you've told me. Confirm or fix them
  before you publish.

  Screenshots: put image files in /images/<slug>/ using the file names below.
  Until a file exists, the site shows a grey box telling you which file it expects.

  shotLayout: "phone" for tall mobile screenshots, "browser" for wide website screenshots.

  To add a 4th project:
    1. Copy one of the objects below and give it a new slug.
    2. Copy the folder /projects/rciept/ to /projects/<new-slug>/ (the index.html inside
       works for any project, it reads the slug from the address).
    3. Add your screenshots to /images/<new-slug>/.
*/

window.PROJECTS = [
  {
    slug: "rciept",
    title: "rciept",
    kind: "Mobile app",
    year: "2026",
    role: "Design and development",
    status: "Phase 0 complete, Android build in testing",
    featured: true,
    summary:
      "A receipt manager for small businesses in Nigeria. Create, style, share and keep track of receipts from your phone.",
    overview: [
      "Many small businesses in Nigeria still write receipts by hand in carbon-copy books. They get lost, they are hard to search, and they say nothing about how the business is doing.",
      "rciept lets an owner build a proper receipt in under a minute, send it to a customer as a PDF or image, and see their sales add up over time. It is built for people who are not especially into tech, so everything is written in plain words and laid out clearly."
    ],
    features: [
      "Four receipt styles, including a retro style modelled on the classic Nigerian invoice book",
      "Extra fields that match the type of business, from tailoring to building materials",
      "Edit and duplicate receipts, with a clear edited date on the customer's copy",
      "Share any receipt as a PDF or an image",
      "Cloud sync, so receipts follow the owner to a new phone",
      "An insights screen showing sales and growth for this week, this month or a custom range",
      "Item photos taken in the app with a built-in camera"
    ],
    tech: [
      { group: "App", items: ["React Native", "Expo", "Expo Router", "TypeScript"] },
      { group: "Backend", items: ["Firebase Authentication", "Cloud Firestore"] },
      {
        group: "Device and sharing",
        items: ["expo-camera", "expo-image-picker", "expo-print", /* CHECK expo-print */ "react-native-view-shot", "expo-blur"]
      },
      { group: "Build", items: ["EAS Build (Android APK)"] }
    ],
    links: [
      // { label: "Download the Android app", url: "https://..." },
      // { label: "Source code", url: "https://github.com/..." }
    ],
    shotLayout: "phone",
    cover: "/images/rciept/cover.png",
    shots: [
      { src: "/images/rciept/01.png", caption: "Home" },
      { src: "/images/rciept/02.png", caption: "Creating a receipt" },
      { src: "/images/rciept/03.png", caption: "Receipt styles" },
      { src: "/images/rciept/04.png", caption: "Insights" }
    ]
  },

  {
    slug: "claudia-smith",
    title: "Claudia Smith",
    kind: "Website",
    year: "2026",
    role: "Design and development",
    status: "In build", // CHECK
    featured: true,
    summary:
      "A new website for a London fashion designer, with her collections, limited ready-to-wear pieces and private client enquiries.",
    overview: [
      "Claudia Smith is a fashion designer based in London who knew exactly how she wanted her site to feel: quiet, image-led and in line with the houses she admires.",
      "I started with low-fidelity prototypes in Figma to agree the structure and style, then built the site so she can update collections and pieces herself without calling a developer."
    ],
    features: [
      "Archive of previous collections",
      "A small showcase of limited ready-to-wear pieces",
      "Enquiry route for private clients",
      "Scroll-led animation that lets the photography lead",
      "A content editor so she can add and change pages herself"
    ],
    tech: [
      { group: "Front end", items: ["Next.js", "React", "TypeScript" /* CHECK */] },
      { group: "Content", items: ["Sanity CMS"] },
      { group: "Design", items: ["Figma"] },
      { group: "Hosting", items: ["Vercel" /* CHECK */] }
    ],
    links: [
      // Uncomment once the new site is live:
      // { label: "Visit claudiasmith.london", url: "https://claudiasmith.london" }
    ],
    shotLayout: "browser",
    cover: "/images/claudia-smith/cover.png",
    shots: [
      { src: "/images/claudia-smith/01.png", caption: "Home" },
      { src: "/images/claudia-smith/02.png", caption: "Collections" },
      { src: "/images/claudia-smith/03.png", caption: "Ready-to-wear" }
    ]
  },

  {
    slug: "open-event",
    title: "Open Event",
    kind: "Web app",
    year: "2023",
    role: "Frontend engineer at Openwit Technologies",
    status: "Built with the Openwit team",
    featured: true,
    summary:
      "An event ticketing platform where people find events and buy tickets, and organisers create events and track sales.",
    overview: [
      "Open Event is a ticketing platform built at Openwit Technologies. It has two sides: attendees browse and search for events, buy tickets and manage their bookings, while organisers create events, set up tickets and promo codes, and follow how sales are going.",
      "I worked on the front end, turning designs into React screens, connecting them to the team's API, and building the checkout and organiser dashboard."
    ],
    features: [
      "Event search, results and detailed event pages with FAQs",
      "Ticket selection with discounts and checkout through Paystack",
      "My bookings, with ticket transfer and event sharing",
      "Sign in, password recovery and profile settings",
      "Organiser dashboard: create events, tickets and promo codes",
      "Sales chart, payment details, attendee feedback and editor access"
    ],
    tech: [
      { group: "Front end", items: ["React", "JavaScript", "React Router", "CSS Modules"] },
      { group: "State and data", items: ["Redux", "Redux Thunk", "Axios"] },
      { group: "UI", items: ["Material UI", "React Bootstrap", "Recharts"] },
      { group: "Payments", items: ["Paystack"] }
    ],
    links: [],
    shotLayout: "browser",
    cover: "/images/open-event/cover.png",
    shots: [
      { src: "/images/open-event/01.png", caption: "Home" },
      { src: "/images/open-event/02.png", caption: "Event details" },
      { src: "/images/open-event/03.png", caption: "Checkout" },
      { src: "/images/open-event/04.png", caption: "Organiser dashboard" }
    ]
  },

  {
    slug: "shopsphere",
    title: "Shopsphere EDA",
    kind: "Data analysis",
    year: "2025", // CHECK
    role: "Data science consultant at Amdari",
    status: "Complete",
    featured: true,
    summary:
      "Customer segments and retention from 385,314 e-commerce transactions, with recommendations to reduce churn.",
    overview: [
      "Shopsphere is an online retail platform struggling with low conversion across several customer segments. I carried out an end-to-end exploratory analysis of 385,314 transactions to find out who its customers are and why they don't come back.",
      "RFM analysis and K-Means clustering split the customers into four distinct groups, and a cohort retention heatmap showed that only 25 to 30% return after their first month. The project ends with recommendations for each segment to cut churn, lift conversion and grow customer lifetime value."
    ],
    features: [
      "Cleaning and exploring 385,314 transactions",
      "RFM scoring for every customer",
      "K-Means clustering into four customer segments",
      "Cohort retention heatmap by first purchase month",
      "Recommendations for each segment"
    ],
    tech: [
      { group: "Language", items: ["Python"] },
      { group: "Methods", items: ["Exploratory data analysis", "RFM analysis", "K-Means clustering", "Cohort analysis"] }
    ],
    links: [
      { label: "View on GitHub", url: "https://github.com/Israel-Asidere/Amdari-Shopsphere" }
    ],
    shotLayout: "browser",
    cover: "/images/shopsphere/cover.png",
    shots: [] // cover image only, no screenshots section
  }
];