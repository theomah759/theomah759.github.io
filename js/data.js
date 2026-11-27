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
    title: "Robot Assisted Imaging of Skin Diseases",
    subtitle: "4-DoF gantry to position a melanoma-detecting camera",
    year: "2026 - Present",
    tags: ["Onshape", "SolidWorks", "FEA", "Gantry Design"],
    accent: "teal",
    icon: "microscope",
    description:
      "My Major Qualifying Project at WPI, done under faculty guidance. I'm designing a gantry manipulator to position a published melanoma-detecting camera, at the request of the UC Irvine lab that developed it.",
    highlights: [
      "Developing the CAD model for a 4-DoF gantry in Onshape, driven by three linear actuators and a stepper motor",
      "Running FEA in SolidWorks to verify that the bearing-supported camera shaft can carry the camera load",
    ],
    links: [{ label: "Check out the CAD (Work in Progress)", url: "https://cad.onshape.com/documents/5af750808be0220756c62009/w/d0d73530bacc647562111a0a/e/46bbffab2bad2464aefe0654?renderMode=0&uiState=6b08ff3f75ef599fdaace753" }],
    images: [],
  },
  {
    title: "Published Paper: Intestinal Phantom",
    subtitle: "Co-author, Bioengineering (2026)",
    year: "2026",
    tags: ["Publication", "Bioengineering", "3D Printing"],
    accent: "blue",
    icon: "file-text",
    description:
      "Rohit Dey, Jiaming Du, Theodore Mah, et al. \"Fabrication of an Anatomically Realistic Intestinal Phantom with Villous Microstructure.\" Bioengineering, 2026, 13 (8), 943.",
    highlights: [],
    links: [{ label: "Read the paper", url: "https://www.mdpi.com/2306-5354/13/8/943" }],
    images: [],
  },
  {
    title: "4-DoF Robot Arm Manipulator",
    subtitle: "Autonomous arm with vision-based object sorting",
    year: "2025",
    tags: ["Python", "Kinematics", "Computer Vision", "Trajectory Generation"],
    accent: "blue",
    icon: "robot",
    description:
      "A fully autonomous 4-DoF robotic arm that sorts objects with high precision. Built at WPI from August to October 2025.",
    highlights: [
      "Programmed a fully autonomous 4-DoF arm with high-precision object sorting",
      "Implemented forward and inverse kinematics and trajectory generation for smooth, accurate motion",
      "Developed real-time vision-based control with 95% detection and tracking accuracy",
    ],
    links: [{ label: "Check out the repository", url: "https://github.com/theomah759/4-DoF-Robot-Arm-Manipulator" }],
    images: [],
  },
  {
    title: "Warehouse Management Robot",
    subtitle: "Five-bar linkage robot with a rack-and-pinion gripper",
    year: "2025",
    tags: ["SolidWorks", "FEA", "Mechanism Design", "Manufacturing"],
    accent: "coral",
    icon: "building-warehouse",
    description:
      "A robot for moving boxes, designed and built at WPI from January to March 2025.",
    highlights: [
      "Developed five-bar linkages and calculated inverse kinematics and gearbox ratios in SolidWorks",
      "Manufactured a rack-and-pinion actuated gripper that handled boxes with a 95% success rate",
      "Ran FEA on the gripper to validate its structural integrity before manufacturing",
    ],
    links: [{ label: "Check out the CAD", url: "https://cad.onshape.com/documents/3b63e9b59a3c28edd9ff4bf5/w/f7959369db441a52c140e4c1/e/c4e0bdbade4171f0f8a1ccb8?renderMode=0&uiState=6b08fb8e81ebe2e1f3036125" }],
    images: [],
  },
  {
    title: "Industrial Robotics Course Projects",
    subtitle: "Pick-and-place on a FANUC M-1iA and a Universal Robots UR5",
    year: "2026 - Present",
    tags: ["FANUC", "Universal Robots", "ROBOGUIDE", "Sensing"],
    accent: "purple",
    icon: "settings-automation",
    description:
      "Projects from my Industrial Robotics course at WPI, programming two industrial robots.",
    highlights: [
      "Programmed pick-and-place routines for both a FANUC M-1iA and a Universal Robots UR5",
      "Integrated conveyor belt sensing and tracking for the UR5 and a metal detection sensor for the M-1iA",
    ],
    links: [],
    images: [],
  },
  {
    title: "Autonomous Trash Collection Robot",
    subtitle: "Arduino robot that finds, picks up, weighs and dumps trash",
    year: "2025",
    tags: ["Arduino", "OpenMV", "PID Control", "Sensor Fusion"],
    accent: "amber",
    icon: "trash",
    description:
      "A robot that locates, picks up, weighs and dumps trash on its own. Built at WPI from March to May 2025.",
    highlights: [
      "Programmed the robot to locate, pick up, weigh and dump trash using Arduino",
      "Integrated object detection with April Tags and OpenMV, reaching a 90% detection rate",
      "Implemented PID control, complementary filters and bias correction, improving robot control by 75%",
    ],
    links: [{ label: "Check out the repository", url: "https://github.com/theomah759/Autonomous-Trash-Collection-Robot" }],
    images: [],
  },
  {
    title: "Double Pipe Heat Exchanger Upgrade",
    subtitle: "Water recycling and chiller upgrade that cut water use",
    year: "2025",
    tags: ["Heat Transfer", "Arduino", "Process Improvement"],
    accent: "teal",
    icon: "temperature",
    description:
      "An upgrade to a double pipe heat exchanger at WPI, completed from October to December 2025.",
    highlights: [
      "Saved an estimated 3,200 gallons of water per year by recycling the cold water flow instead of using a faucet",
      "Improved heat transfer efficiency by 10% by adding a water chiller to the recycled cold water",
      "Upgraded the Arduino temperature reader's wire management and user interface for safety and appearance",
    ],
    links: [{ label: "Check out the Arduino housing CAD", url: "https://cad.onshape.com/documents/89ae1510661b9e0d9114ac23/w/09fbe43e826428f67f4a8021/e/2b010262fc1fc323cf9af90c?renderMode=0&uiState=6b08f9c1503ba57d1acb2aa0" }],
    images: [],
  },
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
    description: "Developed inverse kinematics control for bipedal robot, taught robotics fundamentals to 40+ students",
  },
  {
    type: "work",
    title: "Undergraduate Researcher",
    org: "MEDMAIN, Worcester Polytechnic Institute (WPI)",
    start: 2024,
    end: 2025,
    startMonth: "Jun",
    endMonth: "Oct",
    description: "Developed retainer rings to create realistic intestinal phantoms for Takeda Pharmaceutical, co-authored a paper published in Bioengineering.",
  },
  {
    type: "education",
    title: "B.S. Mechanical and Robotics Engineering",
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
  "Hi, I'm Theodore. I'm an undergraduate student at Worcester Polytechnic Institute (WPI) studying Mechanical and Robotics Engineering. I have a strong interest in mechanical and robotic design. I'm at WPI during the school year and spend my breaks in California, and I'm open to roles in either place or elsewhere in the Northeast.",
  "I have experience teaching robotics fundamentals, such as basic circuits and programming, and robotics R&D thanks to my internship at Evodyne Robotics. I am also working with a team to develop a 4 DoF gantry to position a melanoma-detecting camera developed by UC Irvine.",
];

/* ------------------------- SKILLS ---------------------------
   Shown on the Resume page, grouped however you like.
--------------------------------------------------------------- */

const SKILLS = [
  { group: "Languages", items: ["Python", "JavaScript", "SQL"] },
  { group: "Tools", items: ["React", "PyTorch", "Docker", "PostgreSQL", "Git"] },
];
