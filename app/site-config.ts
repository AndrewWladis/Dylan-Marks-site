/**
 * Personal site content — edit this file to update copy, links, and media.
 * Replace placeholder social URLs with your real profiles.
 */

export const site = {
  name: "Dylan Marks",
  tagline: "Finance at ASU · creative ops, production & media",
  email: "realmarksdylan@gmail.com",

  /** Paste your Venmo profile link, e.g. https://venmo.com/u/your-name */
  venmoUrl: "https://venmo.com",
  venmoLabel: "Tip on Venmo",

  social: {
    linkedin: "https://www.linkedin.com/in/dylan-marks-346452215/",
    x: "https://x.com/",
    instagram: "https://www.instagram.com/",
  },

  /** Hero + gallery — files in /public */
  coverImages: [
    { src: "/DSC01098.JPEG", alt: "Dylan Marks — portrait" },
    { src: "/IMG_4578.jpeg", alt: "Dylan Marks — photo" },
    { src: "/IMG_3359.jpeg", alt: "Dylan Marks — photo" },
    { src: "/IMG_2919.PNG", alt: "Dylan Marks — photo" },
  ],

  bio: {
    lead:
      "I’m Dylan Marks — a Finance student at Arizona State University (W. P. Carey), based in Scottsdale. I split my time between creative operations, broadcast and media production, and the disciplined side of running real businesses.",
    paragraphs: [
      "Right now I’m Creative Operations Lead at Blackline Security Operations, where I work in design and senior-level ops. I’m also a production assistant with The Officer Tatum, supporting broadcast and media work after years on the warehouse and operations side of the same shop. Alongside that, I’ve spent several years as an administrative specialist at Desert Breeze Internal Medicine — long-horizon roles that taught me how organizations actually run day to day.",
      "I previously served on the executive board of Alpha Epsilon Pi at ASU, including as chapter vice president. My strengths sit at the intersection of creative, operations, and production — I’ve also led a small venture of my own, which sharpened how I think about ownership and execution. I want to keep growing as an operator and leader in media, security- and technology-adjacent businesses, and whatever ambitious projects come next. Say hi by email or LinkedIn if you want to connect.",
    ],
  },

  /**
   * Articles & press — title, outlet, optional date, URL.
   */
  publications: [
    {
      title: "Add your first article or interview headline",
      outlet: "Outlet or publication name",
      date: "",
      url: "#press",
    },
  ] as const,

  /**
   * YouTube — use the video ID from the URL: youtube.com/watch?v=THIS_PART
   * Example: { id: "abc123xyz", title: "Interview on …" },
   */
  videos: [] as ReadonlyArray<{ id: string; title: string }>,

  favorites: {
    music: {
      intro:
        "A few artists and records I keep coming back to — the list is personal, not exhaustive.",
      picks: [
        "Artist or album one",
        "Artist or album two",
        "Artist or album three",
        "Add more in site-config.ts",
      ],
    },
    president: {
      name: "Your favorite president",
      note: "One sentence on why — timeless, respectful, yours to write in site-config.ts.",
    },
  },
};
