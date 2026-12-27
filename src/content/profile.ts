export const profile = {
  name: "Ashish Kumar",
  role: "Software Engineer",
  specialty: "Backend Developer",
  summary:
    "I’m Ashish Kumar, a backend developer. I specialize in building scalable and efficient backend systems using Java, Spring Boot, and Node.js. I have experience in designing RESTful APIs, working with databases like PostgreSQL and MongoDB, and integrating AI services.",
  learning:
    "Currently studying distributed systems and cloud-native development.",
  contact:
    "I’m looking for a backend engineering role. If you’re hiring or have a question about a project, email me.",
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
    "In Relay CX, a customer describes a dropped connection in chat. The same screen shows the result of each check.",
  ],
  [
    "API",
    "The API checks whether the customer can access the account they’re asking about.",
  ],
  [
    "Application logic",
    "Relay CX asks for confirmation before opening a support case. A suggestion from the assistant isn’t enough.",
  ],
  [
    "Data",
    "Relay CX uses SQLite and simulated accounts. A case record connects the support request to the right account.",
  ],
  [
    "External services",
    "If a service times out, the customer needs to know which check failed and which results are still useful.",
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
  [
    "AI integration",
    "OpenAI API, LangChain, LLMs, embeddings, vector databases",
  ],
] as const;
