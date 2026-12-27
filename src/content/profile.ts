export const profile = {
  name: "Ashish Kumar",
  role: "Software Engineer",
  specialty: "Backend Developer",
  summary:
    "I work on the systems behind the interface — APIs, databases and application logic. My current focus is Java, Spring Boot and backend development.",
  education: "B.Tech in Computer Science and Engineering",
  learning:
    "Currently studying distributed systems and cloud-native development.",
  contact:
    "I’m looking for a software engineering role where I can work on APIs and databases. If your team is hiring, I’d like to hear from you.",
  github: "https://github.com/ashishj12",
  linkedin: "https://linkedin.com/in/ashish-kumar86j",
  email: "jangidashish38@gmail.com",
  resume: "/Ashish-Resume.pdf",
  site: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-cqkl.vercel.app/",
  ).origin,
};
export const layers = [
  [
    "Interface",
    "A form collects what the user wants to do. It also needs to show what happened when the request comes back.",
  ],
  [
    "API",
    "The endpoint checks the request format and the caller’s identity before passing the work along.",
  ],
  [
    "Application logic",
    "This is where the rules live. For example, Relay CX needs the customer’s confirmation before it opens a case.",
  ],
  [
    "Data",
    "The database keeps a record of the action. A migration describes how that record changes as the application evolves.",
  ],
  [
    "External services",
    "A model or a third-party API can time out. The application has to decide what it can still tell the user.",
  ],
] as const;
export const principles = [
  [
    "Structure",
    "When I moved MockMate’s backend to Spring Boot, I separated request handling from service logic and database access. Flyway gives me a record of each schema change.",
  ],
  [
    "Reliability",
    "In Relay CX, an assistant can suggest opening a case. The API still has to check the account, ask for confirmation and report a failed service call.",
  ],
  [
    "Simplicity",
    "GeoSense can replay a saved analysis. That makes it possible to inspect a result and its evidence without repeating a satellite data request.",
  ],
] as const;
export const experience = [
  ["Education", profile.education, ""],
  [
    "Internship",
    "Backend Development Intern — OctaNet Services",
    "Three months, remote. I developed REST endpoints with Node.js and Express and worked on MongoDB queries and indexes.",
  ],
  ["Achievement", "First place, college hackathon", ""],
] as const;
export const stack = [
  [
    "Backend",
    "Java, Spring Boot, Spring Security, Spring Data JPA, Node.js, Express.js, REST APIs, JWT, RBAC",
  ],
  ["Data", "PostgreSQL, MongoDB, MySQL"],
  ["Frontend", "JavaScript, TypeScript, React, Next.js, Tailwind CSS"],
  ["Tools", "Docker, Git, GitHub, Flyway, Swagger, Postman"],
  ["AI integration", "OpenAI API, LangChain, LLMs, embeddings, vector databases"],
] as const;
