// Edit the text between quotes, save this file, then run: node build.mjs
// All local file paths start at the website root. Leave unavailable files blank.
export const profile = {
  name: "Ilyan Allana",
  availability: "Seeking Summer 2027 Engineering Internships",
  title: "Mechanical Engineering Student",
  university: "Texas A&M University",
  tagline: "Design. Analyze. Build.",
  description: "Exploring the intersection of mechanical design, manufacturing, and real-world engineering applications.",
  email: "ilyanallana@tamu.edu",
  linkedin: "https://www.linkedin.com/in/ilyanallana/",
  resume: "assets/ResumePortfolio.pdf",
  degree: "Bachelor of Science in Mechanical Engineering",
  gpa: "4.00/4.00",
  graduation: "May 2029",
  about: [
    "I’m a mechanical engineering student at Texas A&M University. I’ve always been curious about how things work, from the motion of a single linkage to the way parts fit together in a larger system.",
    "I enjoy the back and forth between CAD and the shop. Building a prototype gives me a chance to see where a design works, where it catches, and what I’d change in the next version.",
    "Through student teams and hands-on projects, I get to learn from other engineers and put classroom ideas to work."
  ],
  interests: ["Mechanical Design", "Manufacturing", "Product Development", "Engineering Analysis", "Prototyping"],
  contact: "I’m always open to engineering opportunities, meaningful collaborations, and new connections."
};

// The featured project uses the largest card. Set its status in the project below.
export const featured = "valor-rocket";
export const projects = [
  {
    slug: "valor-rocket",
    title: "Valor Rocket",
    status: "Current Project",
    organization: "Texas A&M Sounding Rocketry Team",
    role: "Structures Subteam Member",
    overview: "Our team is developing a solid-motor sounding rocket with a target apogee of 12,000 feet.",
    development: "The structures team is evaluating design options for the nose cone, fins, and airframe. That work includes comparing materials, researching composite manufacturing, and planning for fabrication.",
    contribution: "As a member of the Structures subteam, I work with teammates on structural design and material selection. I also take part in design reviews with other disciplines as we plan how to build Valor.",
    tags: ["Structural Design", "Material Selection", "Composites", "Engineering Trade Studies"],
    illustration: "assets/rocket.svg",
    images: [],
    model: ""
  },
  {
    slug: "mechanical-linkage-toy",
    title: "Mechanical Linkage Toy",
    status: "Completed",
    organization: "MEEN 210 — Geometric Modeling",
    role: "Team Lead",
    team: 4,
    overview: "Our team built a crank-rocker toy with laser-cut plywood, then redesigned it for 3D printing.",
    development: "A rotating crank drives a link that rocks back and forth. We modeled the parts and assembly in SolidWorks, created engineering drawings and a bill of materials, and laser-cut the plywood components.",
    secondPhase: "We checked how the parts fit and moved together, then revisited the design for 3D printing. The second phase took the team back through fabrication and prototype testing.",
    contribution: "I led a team of four, working with three other mechanical engineering students through design, manufacturing, and testing across both phases.",
    tags: ["SolidWorks", "Mechanical Design", "Laser Cutting", "3D Printing", "Prototyping"],
    illustration: "assets/linkage.svg",
    images: [],
    model: ""
  },
  {
    slug: "multi-tool-badge-holder",
    title: "Multi-Tool Badge Holder",
    status: "Completed",
    organization: "NASA HUNCH Design & Prototyping",
    role: "Team Lead",
    team: 3,
    overview: "We designed and prototyped a badge holder that keeps everyday tools within reach.",
    development: "Our team modeled the holder in Inventor and AutoCAD. We used 3D printing, drilling, and leatherworking to build successive prototypes, testing each version and refining how the pieces fit together.",
    contribution: "I led our three-person team and contributed to the CAD models and iterative prototyping. We presented our design to NASA staff at Johnson Space Center.",
    result: "Johnson Space Center Semi-Finalist",
    tags: ["CAD", "Product Design", "Rapid Prototyping", "Design Iteration", "Prototype Testing"],
    images: [
      { src: "assets/id-badge-front.jpeg", alt: "Front of the badge holder prototype with its clip and black frame" },
      { src: "assets/id-badge-back.jpeg", alt: "Reverse side of the multi-tool badge holder" },
      { src: "assets/id-badge-top.jpeg", alt: "Top view of the badge holder prototype" },
      { src: "assets/nasa-hunch-master.png", alt: "NASA HUNCH project presentation sheet showing the team’s design process" }
    ],
    document: "NASA HUNCH Badge Master Sheet (1).pdf",
    documentTitle: "Project master sheet",
    model: ""
  }
];

export const experience = [
  {
    organization: "Texas A&M Sounding Rocketry Team",
    role: "Structures Subteam Member",
    dates: "Fall 2026 – Present",
    description: "I collaborate with engineers across subteams on structural design, material selection, fabrication planning, and design reviews.",
    project: "valor-rocket"
  },
  {
    organization: "TAMU CADathon",
    role: "Workshop & Design Lead",
    dates: "Fall 2026 – Present",
    description: "I help develop a student-led CAD competition by designing challenges, preparing technical workshops, and planning the event with the team."
  },
  {
    organization: "Katy Religious Education Center",
    role: "Lead Teacher",
    dates: "2021–2024",
    description: "Over three years of teaching, I progressed from teaching assistant to lead teacher. I developed weekly lesson plans, led classroom instruction, and mentored students."
  }
];

export const toolkit = {
  "CAD Software": ["SolidWorks", "Autodesk Inventor", "AutoCAD", "Onshape"],
  "Mechanical Design": ["3D Modeling", "Assembly Design", "Engineering Drawings", "Design for Manufacturing (DFM)", "Tolerance Analysis", "Material Selection", "Engineering Trade Studies", "Design Iteration"],
  "Manufacturing & Prototyping": ["3D Printing", "Laser Cutting", "Rapid Prototyping", "Prototype Testing", "Composite Materials"],
  "Programming & Productivity": ["Python", "Microsoft Office"]
};
export const developing = [
  "Finite Element Analysis (FEA)", "ANSYS Mechanical", "Geometric Dimensioning & Tolerancing (GD&T) — foundational knowledge"
];

// Each entry has a title, an issuer, and a local file or https:// credential URL.
export const certificates = [
  ["Autodesk Certified User — Inventor", "Autodesk", "Inventor Certificate.pdf"],
  ["SOLIDWORKS Essential Training", "LinkedIn Learning", "SolidWorks Certificate.pdf"],
  ["Introduction to Geometric Dimensioning and Tolerancing", "LinkedIn Learning", ""],
  ["Learning 3D Printing", "LinkedIn Learning", ""],
  ["Additive Manufacturing: Optimizing 3D Prints", "LinkedIn Learning", ""],
  ["Learning Arduino: Foundations", "LinkedIn Learning", "Arduino Foundations Certificate.pdf"]
];
