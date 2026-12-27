export type Project = "Cognizant" | "Scalibo" | "Miles Unfold" | "This website";

export type Skill = {
  slug: string;
  name: string;
  // What it was used for. Only list a skill here after it has really been used.
  proof: string;
  projects: Project[];
};

// The steps of the path, in order.
export const skills: Skill[] = [
  {
    slug: "angular",
    name: "Angular",
    proof: "The part people see, in my full stack work.",
    projects: ["Cognizant"],
  },
  {
    slug: "java",
    name: "Java",
    proof: "The backend, in my full stack work.",
    projects: ["Cognizant"],
  },
  {
    slug: "nextjs",
    name: "Next.js, React, TypeScript",
    proof: "Separate apps for customers, businesses and staff, and this website.",
    projects: ["Scalibo", "This website"],
  },
  {
    slug: "node-express",
    name: "Node.js, Express",
    proof: "One backend serves the customer, business and staff apps.",
    projects: ["Scalibo"],
  },
  {
    slug: "auth",
    name: "Login (JWT, Google, WhatsApp code)",
    proof: "People can sign in with Google or a code sent on WhatsApp.",
    projects: ["Scalibo"],
  },
  {
    slug: "roles",
    name: "Roles and permissions",
    proof: "Each staff member sees only what their role allows.",
    projects: ["Scalibo"],
  },
  {
    slug: "payments",
    name: "Payments (Razorpay)",
    proof: "Creates the order, then checks that the payment is genuine.",
    projects: ["Scalibo"],
  },
  {
    slug: "api-security",
    name: "API security",
    proof: "Limits repeated requests and adds protective headers.",
    projects: ["Scalibo"],
  },
  {
    slug: "postgresql",
    name: "SQL, PostgreSQL (Supabase)",
    proof: "Tables, functions, triggers and rules for who can read each row.",
    projects: ["Scalibo"],
  },
  {
    slug: "location-search",
    name: "Location search (PostGIS)",
    proof: "Finds campaigns by how far they are from the customer.",
    projects: ["Scalibo"],
  },
  {
    slug: "caching",
    name: "Caching (Redis)",
    proof: "Keeps common answers ready, so the database does less work.",
    projects: ["Scalibo"],
  },
  {
    slug: "scheduled-jobs",
    name: "Scheduled jobs",
    proof: "Updates campaigns and cleans up old data on a timer.",
    projects: ["Scalibo"],
  },
  {
    slug: "vercel",
    name: "Vercel",
    proof: "Hosts the Scalibo web apps.",
    projects: ["Scalibo"],
  },
  {
    slug: "aws",
    name: "AWS (S3, CloudFront)",
    proof: "Hosts the Miles Unfold website.",
    projects: ["Miles Unfold"],
  },
  {
    slug: "monitoring",
    name: "Error tracking and logs (Sentry)",
    proof: "Reports problems in the apps and the backend.",
    projects: ["Scalibo"],
  },
  {
    slug: "testing",
    name: "Automated tests (Jest, Vitest)",
    proof: "Tests for the backend, all three web apps and this website.",
    projects: ["Scalibo", "This website"],
  },
  {
    slug: "git",
    name: "Git, GitHub",
    proof: "Keeps every version of the code safe.",
    projects: ["Scalibo", "This website"],
  },
  {
    slug: "image-reading",
    name: "Reading images with AI (OpenAI)",
    proof: "Turns a photo of a restaurant menu into menu items.",
    projects: ["Scalibo"],
  },
];
