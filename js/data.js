/* ============================================================
   YOUR CONTENT LIVES HERE — this is the only file you need to
   edit to add projects, work experience, or education.

   HOW TO ADD A PROJECT:
   Copy one of the blocks in PROJECTS below (from `{` to `},`),
   paste it where you want it to appear, and fill in your info.
   Cards appear on the Projects page in the order listed here.
   The first 3 are also featured on the Home page.

   HOW TO ADD A TIMELINE ENTRY:
   Copy a block in TIMELINE below and fill it in. Entries are
   automatically sorted newest-first. Work entries also appear
   on the Resume page, so you only add a job once.
   ============================================================ */

const SITE = {
  name: "Theodore Mah",                       // your name (appears in nav + footer)
  role: "Mechanical and Robotics Engineer",                 // short label under your name
  location: "Greater Boston Area & Northern California",                 // optional: location under your name
  tagline: "Hi, I'm Theodore. I build cool things with robotics and mechanical design.",
  intro: "I'm a Mechanical and Robotics Engineer who wants to make the world a better place through thoughtful technology.",
  email: "theodoremah77@gmail.com",
  resumeFile: "/images/Theodore_Mah_Resume_Full.pdf",                  // put your PDF in the site folder with this name
  photo: "/images/square_headshot.jpg",                                 // optional: path to your headshot, e.g. "images/me.jpg"
  showResumeDetails: false,                  // set true to show work/education/skills above the PDF
  links: [
    { label: "GitHub",   url: "https://github.com/theomah759" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/theodore-mah/" },
  ],
};

/* ------------------------- PROJECTS -------------------------
   Fields:
   title       short project name
   subtitle    one-line summary shown on the card
   year        when you built it (shows on card + detail)
   tags        list of technologies / skills
   accent      card color: "teal" | "purple" | "coral" | "blue" | "amber"
   icon        any Tabler icon name from https://tabler.io/icons (e.g. "chart-bar")
   description full paragraph(s) shown when the card is expanded
   highlights  bullet points shown in the expanded view (optional, can be [])
   links       buttons in the expanded view (optional, can be [])
   images      photo filenames inside the images/ folder (optional, can be [])
--------------------------------------------------------------- */

const PROJECTS = [
  {
    title: "WIP",
    subtitle: "WIP",
    year: "2025",
    tags: ["Python"],
    accent: "teal",
    icon: "chart-bar",
    description:
      "WIP",
    highlights: [
      "WIP",
      "WIP",
    ],
    links: [
      { label: "View on GitHub", url: "https://github.com/yourusername/project" },
      { label: "Live demo", url: "https://example.com" },
    ],
    images: ["sample-project.svg"],
  }
];

/* ------------------------- TIMELINE -------------------------
   Fields:
   type        "work" or "education" (controls the badge + filter)
   title       your role or degree
   org         company or school
   start       year (number) — used for sorting
   end         year (number) or "Present"
   startMonth  optional 3-letter month abbreviation, e.g. "May"
   endMonth    optional 3-letter month abbreviation, e.g. "Aug"
   description one or two sentences (optional, can be "")

   Work entries automatically appear on the Resume page too.
--------------------------------------------------------------- */

const TIMELINE = [
  {
    type: "work",
    title: "Robotics Instructor and Intern",
    org: "Evodyne Robotics",
    start: 2026,
    end: 2026,
    startMonth: "Jun",
    endMonth: "Jul",
    description: "",
  },
  {
    type: "work",
    title: "Undergraduate Researcher",
    org: "MEDMAIN, Worcester Polytechnic Institute (WPI)",
    start: 2024,
    end: 2025,
    startMonth: "Jun",
    endMonth: "Oct",
    description: "",
  },
  {
    type: "education",
    title: "B.S. Robotics Engineering",
    org: "Worcester Polytechnic Institute (WPI)",
    start: 2023,
    startMonth: "Aug",
    end: 2027,
    endMonth: "May",
    description: "Focus on mechanical and robotics design.",
  },
  {
    type: "education",
    title: "B.S. Mechanical Engineering",
    org: "Worcester Polytechnic Institute (WPI)",
    start: 2023,
    startMonth: "Aug",
    end: 2027,
    endMonth: "May",
    description: "Focus on mechanical and robotics design.",
  },
//   {
//   type: "education",
//   title: "M.S. Robotics Engineering",
//   org: "Worcester Polytechnic Institute (WPI)",
//   start: 2027,
//   startMonth: "Aug",
//   end: 2028,
//   endMonth: "May",
//   description: "Focus on mechanical and robotics design.",
// },

];

/* ------------------------- ABOUT ----------------------------
   Each string becomes one paragraph on the About page.
   Use \n\n for a blank line between sentences if you want more
   breathing room, or just add another item to the array.
--------------------------------------------------------------- */

const ABOUT = [
  "Hi, I'm Theodore. I'm an undergraduate student at Worcester Polytechnic Institute (WPI) studying Mechanical and Robotics Engineering. I have a strong interest in mechanical and robotic design. I’m at WPI during the school year and spend my breaks in California, and I'm open to roles in either place or elsewhere in the Northeast.",
  "I have experience teaching robotics fundamentals, such as basic circuits and programming, and robotics R&D thanks to my internship at Evodyne Robotics. I am also working with a team to develop a 4 DoF robotic manipulator to position a cancer detecting camera developed by UC Irvine.",
];

/* ------------------------- SKILLS ---------------------------
   Shown on the Resume page, grouped however you like.
--------------------------------------------------------------- */

const SKILLS = [
  { group: "Languages", items: ["Python", "JavaScript", "SQL"] },
  { group: "Tools", items: ["React", "PyTorch", "Docker", "PostgreSQL", "Git"] },
];
