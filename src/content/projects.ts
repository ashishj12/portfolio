import { profile } from "./profile";

type Screenshot = { src: string; alt: string };
type Artwork =
  | {
      kind: "image";
      preview: Screenshot;
      detail?: Screenshot;
      width: number;
      height: number;
      caption: string;
    }
  | { kind: "relay" | "attendance" };

export type Project = {
  name: string;
  slug: string;
  contribution: string;
  limitation: string;
  type: string;
  summary: string;
  challenge: string;
  decision: string;
  stack: string;
  flow: string[];
  repo: string;
  demo?: string;
  video?: string;
  art: Artwork;
  backend?: string;
};
export const projects: Project[] = [
  {
    name: "MockMate",
    slug: "mockmate",
    contribution:
      "I moved backend responsibilities out of Next.js into a Java API. I split the Spring Boot code into controllers, services and repositories so changes to an interview prompt don’t affect how I store a session.",
    limitation:
      "A resume score is a guide to revising a draft. It can’t predict how a particular employer will screen it. The linked Spring Boot repository covers the migration separately from the original application.",
    type: "AI-powered career coaching platform",
    summary:
      "MockMate reviews resumes, scores them for applicant tracking systems and generates cover letters. It also gives feedback on practice interviews.",
    challenge:
      "Resume reviews, mock interviews and industry insights all need access to personal career data. Moving backend logic out of Next.js meant keeping those requests tied to the right user.",
    decision:
      "Spring Security checks Clerk tokens before a request reaches the service that calls Gemini. I used Flyway to track each change to the PostgreSQL schema.",
    stack:
      "Java, Spring Boot, Spring Security, PostgreSQL, Flyway, Clerk, Gemini AI, Next.js, Docker",
    flow: [
      "Next.js + Clerk",
      "Spring Security",
      "Spring Boot services",
      "Gemini / PostgreSQL",
    ],
    repo: profile.github + "/mockmate",
    backend: profile.github + "/mockmate-backend",
    demo: "https://mockmate-omega.vercel.app",
    art: {
      kind: "image",
      preview: {
        src: "/mockmate.png",
        alt: "MockMate career coaching homepage",
      },
      width: 1280,
      height: 602,
      caption: "Web application",
    },
  },
  {
    name: "Relay CX",
    slug: "relay-cx",
    art: { kind: "relay" },
    contribution:
      "I connected a Next.js chat interface to a Python backend and simulated telecom services. I kept access checks and case creation in the API so a generated response alone can’t open a support case.",
    limitation:
      "The accounts and carrier responses are synthetic. Reviewer mode tests the service calls and permission checks, but it doesn’t test live Gemini inference.",
    type: "AI-powered telecom customer support",
    summary:
      "Customers can check a bill, investigate a dropped connection and confirm a support request. The accounts and telecom services are simulated.",
    challenge:
      "A customer can ask about a different account or describe a problem without identifying the affected service. The assistant needs to resolve those ambiguities before acting.",
    decision:
      "The Python API checks account access, validates responses and asks for confirmation before creating a support case. Reviewer mode uses fixed rules so the same scenario can be repeated. In live mode, the application reports failed AI calls explicitly.",
    stack: "Next.js, Python, FastAPI, Gemini AI, Google ADK, SQLite",
    flow: [
      "Next.js chat",
      "Access checks",
      "AI orchestration",
      "Simulated services",
    ],
    repo: profile.github + "/relay-cx",
    video:
      "https://drive.google.com/file/d/18qgT4OUle0U0e10KPms8YS1P_VFmqvDr/view?usp=drive_link",
  },
  {
    name: "GeoSense",
    slug: "geosense",
    art: {
      kind: "image",
      preview: {
        src: "/vezins.webp",
        alt: "Sentinel-2 view of the river at Vezins, Normandy",
      },
      detail: {
        src: "/observations.webp",
        alt: "Saved GeoSense comparison of two satellite observations",
      },
      width: 1600,
      height: 900,
      caption: "Saved water analysis, from the project walkthrough",
    },
    contribution:
      "I aligned satellite observations on a common grid in Python and measured the usable area. In the viewer, I paired each result with the images behind it.",
    limitation:
      "In the saved water example, the estimated increase is 0.52 hectares. Changing the measurement assumptions shifts the estimate by 0.82 hectares. That leaves too much uncertainty to conclude that the water area grew.",
    type: "Satellite challenge · Geospatial engineering",
    summary:
      "GeoSense compares satellite images of the same area over time to track changes in water, vegetation and river barriers.",
    challenge:
      "A small increase in mapped water area can fall within the sensitivity of the measurement. A map alone can make that difference look conclusive.",
    decision:
      "GeoSense pairs observations for a chosen area, exposes dates, bands and source IDs, and flags results that need review. Saved runs keep the evidence available offline. Limits on area, pixels and acquisition dates bound the work for a live query.",
    stack:
      "Python, FastAPI, TypeScript, React, Leaflet, SQLite, Docker Compose, Sentinel, Landsat",
    flow: ["Study area", "Matched observations", "Measurement", "Evidence map"],
    repo: profile.github + "/GeoSense",
    video:
      "https://drive.google.com/file/d/1e5HvLdR4CUToSyhu7o4vOcx2Q93b2l91/view?usp=sharing",
  },
  {
    name: "EduTrack",
    slug: "edutrack",
    art: { kind: "attendance" },
    contribution:
      "I connected the face recognition code to a Node.js and Express API so faculty could manage class records and students could review their reports in React.",
    limitation:
      "This is a prototype. A face match depends on the input photo, and the project doesn’t establish accuracy in a live classroom.",
    type: "Attendance management prototype",
    summary:
      "Faculty can take attendance from a photo. Students can check their own attendance records.",
    challenge:
      "A photo can include an entire class. Faculty need to manage the full attendance record, but each student should only see their own history.",
    decision:
      "MTCNN locates faces and FaceNet produces embeddings for matching. The Express backend connects the recognition workflow to MongoDB attendance records. JWT authentication and role checks separate administrator, faculty and student access.",
    stack: "MongoDB, Express.js, React.js, Node.js, MTCNN, FaceNet",
    flow: ["Image", "MTCNN + FaceNet", "Express API", "MongoDB"],
    repo: profile.github + "/EduTrack",
  },
];
