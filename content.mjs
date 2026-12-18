// Edit the text between quotes, save this file, then run: node build.mjs
// All local file paths start at the website root. Leave unavailable files blank.
export const profile = {
  name: "Ilyan Allana",
  availability: "Seeking Summer 2027 Engineering Internships",
  title: "Mechanical Engineering Student",
  university: "Texas A&M University",
  tagline: "Design. Analyze. Build.",
  email: "allana.ilyan1@gmail.com",
  linkedin: "https://www.linkedin.com/in/ilyanallana/",
  resume: "assets/ResumePortfolio.pdf",
  degree: "Bachelor of Science in Mechanical Engineering",
  gpa: "4.00",
  graduation: "May 2029",
  about: [
    "I'm a mechanical engineering student at Texas A&M University, drawn to the field by its inherent emphasis on problem-solving. I enjoy taking on challenging problems, exploring different approaches, and developing practical solutions.",
    "My interests lie in mechanical design and manufacturing, particularly in understanding how engineering concepts translate into real-world applications.",
    "Through hands-on projects and collaborative engineering teams, I continuously seek opportunities to expand my technical knowledge, develop new skills, and challenge myself beyond the classroom."
  ],
  interests: ["Mechanical Design", "Manufacturing", "Product Development", "Engineering Analysis", "Aerospace"],
  contact: "I'm always open to engineering opportunities, meaningful collaborations, and new connections."
};

export const heroGear = {
  project: "mechanical-linkage-toy",
  model: "assets/homepage-gear/Linkage-Gear-Hero.glb",
  poster: "assets/homepage-gear/Linkage-Gear-Hero-poster.webp",
  motion: "assets/homepage-gear/Linkage-Gear-Hero-motion.mp4",
  alt: "The toy’s 30-tooth pinion meshes with its 60-tooth gear.",
  animation: "Gear drive - 2 to 1",
  orbit: "24deg 43deg 92%"
};

const gearCover = {
  src: "assets/linkage-toy/phase-2/cad-cover.webp",
  alt: "CAD assembly of the Moon toy with two gears beneath the astronaut."
};

// The featured project uses the largest card. Set its status in the project below.
export const featured = "hiro";
export const projects = [
  {
    slug: "hiro",
    title: "HIRO — Sounding Rocket",
    status: "Current Project",
    organization: "Texas A&M Sounding Rocketry Team — Valor Program",
    role: "Structures Subteam Member",
    timeline: "Fall 2026 – Present",
    summary: "Development of a sounding rocket targeting an apogee of 10,000 feet, with an onboard camera and telemetry collection for post-flight analysis.",
    overview: "HIRO is a sounding rocket being developed by a 10-member engineering team as part of Texas A&M's Sounding Rocketry Team Valor Program. Targeting an apogee of 10,000 feet, the rocket will carry an onboard camera to capture flight footage while collecting telemetry data for post-flight analysis.",
    development: "The project emphasizes engineering analysis, design justification, manufacturing, and testing through collaboration across four subteams: Structures, Avionics, Dynamics, and Recovery. Our team has completed the Preliminary Design Review (PDR) and is currently preparing for the Critical Design Review (CDR).",
    contribution: "As a member of the three-person Structures subteam, I collaborate on structural design, material selection, and composite manufacturing processes. My involvement includes epoxy selection, nose cone manufacturing planning, fin attachment evaluation, fiberglass layups, and engineering trade studies.",
    highlights: [
      ["Target apogee", "10,000 ft"],
      ["Team size", "10 members"],
      ["Structures subteam", "3 members"]
    ],
    milestones: [
      ["Preliminary Design Review", "Completed"],
      ["Critical Design Review", "In Progress"],
      ["Manufacturing & Integration", "Upcoming"],
      ["Testing & Launch", "Upcoming"],
      ["Post-Flight Analysis", "Upcoming"]
    ],
    tags: ["Structural Design", "Material Selection", "Composite Manufacturing", "Engineering Trade Studies", "Fabrication Planning", "Engineering Design Reviews"],
    poster: {
      src: "assets/hiro/HIRO-cover.png",
      alt: "HIRO rocket CAD assembly from the fins to the nose cone."
    },
    model: "assets/hiro/HIRO-interactive.glb",
    orbit: "20deg 79deg 100%",
    orientation: "-55deg 0deg 0deg"
  },
  {
    slug: "mechanical-linkage-toy",
    title: "Mechanical Linkage Toy",
    status: "Completed",
    organization: "MEEN 210 — Geometric Modeling",
    role: "Team Lead",
    team: 4,
    timeline: "Fall 2026",
    summary: "A two-phase mechanical design project transitioning from a laser-cut four-bar linkage to a gear-driven mechanism incorporating 3D-printed components.",
    overview: "A two-phase mechanical design project focused on developing an interactive, space-themed toy that simulates the movement of an astronaut around the Moon. The project involved designing, manufacturing, and redesigning the toy under different material and manufacturing constraints.",
    contribution: "As team lead of a four-member engineering team, I coordinated project responsibilities, facilitated collaborative design decisions, and helped guide the transition between both manufacturing phases. I actively contributed to CAD development, manufacturing considerations, tolerance evaluation, prototype assembly, and iterative problem-solving throughout the project.",
    phases: [
      {
        title: "Phase 1 — Four-Bar Linkage",
        description: "Our team developed a crank-rocker mechanism that moves an astronaut figure back and forth across the Moon through manual crank rotation. The design was manufactured using laser-cut plywood and commercially available hardware.",
        model: "assets/linkage-toy/phase-1/model.glb",
        orbit: "22deg 76deg 105%",
        poster: {
          src: "assets/linkage-toy/phase-1/cad-cover.webp",
          alt: "CAD assembly showing the four-bar linkage and astronaut above the Moon."
        },
        videos: [{
          title: "Four-bar linkage in motion",
          src: "assets/linkage-toy/phase-1/demonstration.mp4",
          poster: "assets/linkage-toy/phase-1/prototype.webp"
        }]
      },
      {
        title: "Phase 2 — Gear-Driven Mechanism",
        description: [
          "With the introduction of 3D printing, our team redesigned the mechanical system entirely, replacing the four-bar linkage with a two-gear mechanism. Rotating the rocket-shaped input drives a smaller gear that engages a larger gear connected to an orbital arm, simulating the astronaut orbiting the Moon.",
          "Our team conducted tolerance testing on 3D-printed components to evaluate appropriate dimensions for press fits and rotational fits, ensuring proper assembly and mechanical movement."
        ],
        model: "assets/linkage-toy/phase-2/model.glb",
        orbit: "-64deg 73deg 100%",
        poster: gearCover,
        videos: [{
          title: "Gear-driven mechanism in motion",
          src: "assets/linkage-toy/phase-2/demonstration.mp4",
          poster: "assets/linkage-toy/phase-2/video-poster.webp"
        }]
      },
    ],
    constraints: [
      ["Phase 1", "Laser-cut components and commercially available hardware"],
      ["Phase 2", "Laser-cut and 3D-printed components, with commercially available hardware"],
      ["Plywood allowance", "Two 12 × 24-inch sheets"],
      ["Plywood thickness options", "1/8 inch or 1/4 inch"]
    ],
    tags: ["SOLIDWORKS", "Mechanism Design", "Engineering Drawings", "Design for Manufacturing (DFM)", "Tolerance Analysis", "Laser Cutting", "3D Printing", "Prototype Testing", "Design Iteration"],
    cardTags: ["SOLIDWORKS", "Laser Cutting", "3D Printing"],
    cardCover: gearCover,
    images: [
      {
        src: "assets/linkage-toy/phase-2/prototype-front.webp",
        detailFit: "natural",
        width: 1020,
        height: 1140,
        alt: "Front of the prototype showing the astronaut, Moon and yellow gears in the open base.",
        caption: "Phase 2 — Gear-driven prototype"
      },
      {
        src: "assets/linkage-toy/phase-1/prototype.webp",
        alt: "Plywood prototype with a crank wheel and a link connected to the astronaut.",
        caption: "Phase 1 — Laser-cut prototype"
      },
      {
        src: "assets/linkage-toy/phase-1/annotated-mechanism.webp",
        alt: "Labels identify the crank wheel, coupler, rocker, astronaut and base.",
        caption: "Phase 1 — Linkage components"
      },
      {
        src: "assets/linkage-toy/phase-1/exploded-view.webp",
        alt: "Exploded view showing the connections between the linkage, astronaut, base and fasteners.",
        caption: "Phase 1 — Exploded view"
      },
      {
        src: "assets/linkage-toy/phase-2/prototype-angle.webp",
        alt: "Angled view of the yellow gears under the gray Moon and the astronaut above it.",
        caption: "Phase 2 — Gear train and orbital arm"
      }
    ]
  },
  {
    slug: "multi-tool-badge-holder",
    title: "Multi-Tool Badge Holder",
    status: "Completed",
    organization: "NASA HUNCH Design & Prototyping",
    cardOrganization: "NASA HUNCH — Design & Prototyping",
    role: "Team Lead",
    team: 3,
    summary: "Development of a multifunctional badge holder for NASA employees through iterative CAD design, fabrication, and prototype testing.",
    overview: "A product design and prototyping project completed through the NASA HUNCH Design & Prototyping program. Our team developed a multifunctional badge holder intended for NASA employees, integrating practical tools into a compact design for everyday use.",
    development: [
      "Our team designed a badge holder incorporating a ruler, attachment clip, glasses and pen holder, flashlight, and level. Through multiple prototype iterations, we utilized CAD modeling, engineering drawings, 3D printing, and hands-on fabrication to evaluate functionality, durability, and component integration.",
      "The development process involved identifying manufacturing challenges, evaluating prototype performance, and refining the design through iterative testing."
    ],
    contribution: "As team lead of a three-member engineering team, I assigned project deliverables, facilitated weekly meetings, and coordinated our design and prototyping efforts. I also contributed to CAD development, prototype fabrication, and collaborative problem-solving throughout the project.",
    result: "NASA HUNCH National Semi-Finalist",
    achievement: "Recognized as a NASA HUNCH National Semi-Finalist and presented our design and physical prototype at NASA's Johnson Space Center in Houston, Texas.",
    iterations: "4+ prototype iterations",
    tags: ["Autodesk Inventor", "AutoCAD", "Product Design", "Engineering Drawings", "3D Printing", "Rapid Prototyping", "Design Iteration", "Prototype Testing"],
    cardTags: ["Autodesk Inventor", "Rapid Prototyping", "Prototype Testing"],
    // First image is the cover. The others appear in the project gallery.
    images: [
      {
        src: "assets/id-badge-back.jpeg",
        alt: "Black badge holder with a light, numbered ruler edge, and green bubble level",
        caption: "Rear view with the flashlight, ruler, and level integrated into the holder."
      },
      {
        src: "assets/id-badge-front.jpeg",
        alt: "Rectangular badge frame with a metal clip above it",
        caption: "Front of the prototype with the badge frame and attachment clip."
      },
      {
        src: "assets/id-badge-top.jpeg",
        alt: "Badge holder viewed edge-on with its metal clip extending to the side",
        caption: "Top view showing the holder’s profile and clip attachment."
      },
      {
        src: "assets/nasa-hunch-master.png",
        alt: "Engineering master sheet with dimensioned views and labeled parts",
        caption: "NASA HUNCH engineering drawings and exploded views of the badge holder."
      }
    ],
    documents: [
      { title: "Engineering master sheet (PDF)", src: "NASA HUNCH Badge Master Sheet (1).pdf" }
    ],
    model: ""
  },
];

export const experience = [
  {
    organization: "Texas A&M Sounding Rocketry Team",
    role: "Structures Subteam Member | Valor Program",
    dates: "Fall 2026 – Present",
    project: "hiro",
    description: "Collaborate within a multidisciplinary engineering team on structural design, material selection, and manufacturing planning. Present research and design recommendations during weekly team meetings, coordinate with other engineering subteams, and contribute to technical presentations and design justification for Preliminary and Critical Design Reviews (PDR and CDR)."
  },
  {
    organization: "TAMU CADathon",
    website: "https://tamucadathon.org/",
    role: "Design & Workshop Officer",
    dates: "Fall 2026 – Present",
    description: [
      "Collaborate within a five-member subteam to establish a 12-hour student-led CAD competition, develop engineering design challenges, and establish judging criteria. Develop a seven-week, in-person workshop curriculum teaching Onshape and CAD fundamentals to participants of all skill levels.",
      "Assume rotating leadership responsibilities, coordinate weekly deliverables, and collaborate with the Logistics and Outreach subteams through weekly meetings and presentations."
    ]
  },
  {
    organization: "Katy Religious Education Center",
    role: "Lead Teacher",
    dates: "2021–2024",
    description: [
      "Progressed from teaching assistant to co-teacher and ultimately lead teacher, overseeing a classroom of more than 10 students. Independently developed weekly lesson plans and interactive activities based on established learning objectives, dedicating over five hours per week to preparation and instruction.",
      "Coordinated with a teaching assistant to facilitate classroom activities, encourage student engagement, and support individual learning needs."
    ]
  },
];

export const toolkit = {
  "CAD Software": ["SOLIDWORKS", "Autodesk Inventor", "AutoCAD", "Onshape"],
  "Mechanical Design": ["3D Modeling", "Assembly Design", "Engineering Drawings", "Design for Manufacturing (DFM)", "Tolerance Analysis", "Material Selection", "Engineering Trade Studies", "Design Iteration"],
  "Manufacturing & Prototyping": ["3D Printing", "Laser Cutting", "Rapid Prototyping", "Prototype Testing", "Composite Materials"],
  "Programming & Productivity": ["Python", "Microsoft Office"]
};
export const developing = [
  "Finite Element Analysis (FEA)", "ANSYS Mechanical", "Geometric Dimensioning & Tolerancing (GD&T)"
];

// Each entry has a title, an issuer, and a local file or https:// credential URL.
export const certificates = [
  ["Autodesk Certified User — Inventor", "Autodesk", "Inventor Certificate.pdf"],
  ["SOLIDWORKS Essential Training", "LinkedIn Learning", "SolidWorks Certificate.pdf"],
  ["Introduction to Geometric Dimensioning and Tolerancing", "LinkedIn Learning", "assets/certificates/gdt-certificate.pdf"],
  ["Learning 3D Printing", "LinkedIn Learning", "assets/certificates/3d-printing-certificate.pdf"],
  ["Additive Manufacturing: Optimizing 3D Prints", "LinkedIn Learning", "assets/certificates/additive-manufacturing-certificate.pdf"],
  ["Learning Arduino: Foundations", "LinkedIn Learning", "Arduino Foundations Certificate.pdf"]
];
