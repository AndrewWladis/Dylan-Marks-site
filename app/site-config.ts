/**
 * Personal site content — edit this file to update copy, links, and media.
 * Replace placeholder social URLs with your real profiles.
 */

export type SiteVideo =
  | { title: string; id: string }
  | { title: string; embedUrl: string };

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

  /** Articles & press — title, outlet, optional date, and URL. */
  publications: [
    {
      title: "Trump assassination attempt — full Fox 10 roundup of that day's events",
      outlet: "FOX 10 Phoenix",
      date: "July 14, 2024",
      url: "https://www.fox10phoenix.com/news/trump-assassination-attempt-roundup-chaotic-day-american-history",
    },
    {
      title: "On-camera — Arizona State Capitol after the Trump assassination attempt",
      outlet: "FOX 10 Phoenix",
      date: "July 13, 2024",
      url: "https://www.fox10phoenix.com/video/1484914",
    },
    {
      title: "Jewish ASU students on discrimination during pro-Palestine protests",
      outlet: "AZFamily / Arizona's Family",
      date: "May 3, 2024",
      url: "https://www.azfamily.com/2024/05/03/jewish-asu-students-say-theyve-faced-discrimination-during-pro-palestine-protests",
    },
    {
      title: "International pickup — pro-Palestine campus protests, Arizona fraternity",
      outlet: "GB News (UK)",
      date: "April 30, 2024",
      url: "https://www.gbnews.com/news/us/pro-palestine-campus-protests-arizona-fraternity-police",
    },
    {
      title:
        "ASU ‘frat boys’ trash protesters’ tents with police approval — video",
      outlet: "The Patriot Chronicles",
      date: "April 30, 2024",
      url: "https://thepatriotchronicles.com/news-for-you/asu-frat-boys-trash-protesters-tents-with-police-approval-video/",
    },
    {
      title: "Ben Domenech on X",
      outlet: "X (Ben Domenech)",
      date: "",
      url: "https://x.com/bdomenech/status/1785379708827316705",
    },
    {
      title:
        "Exclusive interview — viral encampment video, Warsaw Ghetto, Jewish safety (quoted extensively)",
      outlet: "Campus Reform",
      date: "April 29, 2024",
      url: "https://campusreform.org/article/jewish-asu-frat-boys-speak-out-after-viral-video-shows-them-helping-cops-throw-away-gaza-glampers-tents-exclusive-interview/25353",
    },
    {
      title: "Quoted in national live coverage — campus antisemitism",
      outlet: "FOX News (National)",
      date: "April 29, 2024",
      url: "https://www.foxnews.com/live-news/antisemitism-campus-surges-agitators-take-over-columbia-yale-universities",
    },
    {
      title: "Holocaust Education Fundraiser — point of contact ($25,000 AEPi fundraiser)",
      outlet: "AZAEPIFUNDRAISER.COM",
      date: "",
      url: "https://azaepifundraiser.com",
    },
    {
      title: "Confirmed profile",
      outlet: "LinkedIn",
      date: "",
      url: "https://www.linkedin.com/in/dylan-marks-346452215/",
    },
  ],

  /**
   * Featured clips — YouTube: `id` from watch?v=… / youtu.be/….
   * Other hosts: `embedUrl` (e.g. Google Drive preview:
   * `https://drive.google.com/file/d/FILE_ID/preview`).
   */
  videos: [
    { id: "_sWx40ajP-8", title: "Big Daws TV — Make This Put" },
    {
      id: "FO2RYDUsbk0",
      title:
        "Fox News | Trace Ghallagher Arizona State University Hamas Encampment Blake Bicek Dylan Marks",
    },
    {
      id: "By0J809wGVI",
      title: "Frat Boys Help Throw Protester Encampment in the Trash — The Rubin Report",
    },
    {
      title: "Me with my role model and friend Charlie Kirk",
      embedUrl:
        "https://drive.google.com/file/d/1wjQyDjTaYvY11DAoreZNBxxkZvj9GTo_/preview",
    },
  ] as ReadonlyArray<SiteVideo>,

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
