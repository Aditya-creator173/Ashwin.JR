// ─── FREEMART Mock Data ───────────────────────────────────────────────────────
// Simulates Supabase responses for the Command Dashboard.

export interface Freelancer {
  id: string;
  name: string;
  avatar: string;
  title: string;
  skills: string[];
  rating: number;
  reviews: number;
  hourlyRate: number;
  verified: boolean;
  available: boolean;
  completedProjects: number;
  successRate: number;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  freelancerId: string;
  status: "in-progress" | "review" | "completed" | "pending";
  progress: number;
  budget: number;
  deadline: string;
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  title: string;
  status: "completed" | "in-progress" | "pending";
  amount: number;
}

export interface Notification {
  id: string;
  type: "proposal" | "message" | "payment" | "milestone" | "system";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

export interface JobPosting {
  id: string;
  title: string;
  description: string;
  budget: { min: number; max: number };
  skills: string[];
  proposals: number;
  postedAt: string;
  deadline: string;
  urgency: "low" | "medium" | "high";
}

// ─── Freelancers ──────────────────────────────────────────────────────────────

export const freelancers: Freelancer[] = [
  {
    id: "fl-001",
    name: "Aditya Menon",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=Aditya",
    title: "Senior Full-Stack Engineer",
    skills: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    rating: 4.9,
    reviews: 127,
    hourlyRate: 85,
    verified: true,
    available: true,
    completedProjects: 94,
    successRate: 98,
  },
  {
    id: "fl-002",
    name: "Priya Sharma",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=Priya",
    title: "UI/UX Designer & Researcher",
    skills: ["Figma", "Framer", "User Research", "Design Systems"],
    rating: 4.8,
    reviews: 89,
    hourlyRate: 70,
    verified: true,
    available: true,
    completedProjects: 61,
    successRate: 97,
  },
  {
    id: "fl-003",
    name: "James Okafor",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=James",
    title: "DevOps & Cloud Architect",
    skills: ["AWS", "Docker", "Kubernetes", "Terraform"],
    rating: 4.7,
    reviews: 54,
    hourlyRate: 95,
    verified: true,
    available: false,
    completedProjects: 43,
    successRate: 95,
  },
  {
    id: "fl-004",
    name: "Sofia Alvarez",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=Sofia",
    title: "Mobile Developer (iOS/Android)",
    skills: ["React Native", "Swift", "Kotlin", "Firebase"],
    rating: 4.9,
    reviews: 72,
    hourlyRate: 90,
    verified: true,
    available: true,
    completedProjects: 58,
    successRate: 99,
  },
  {
    id: "fl-005",
    name: "Liam Chen",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=Liam",
    title: "Data Engineer & ML Specialist",
    skills: ["Python", "TensorFlow", "SQL", "Spark"],
    rating: 4.6,
    reviews: 38,
    hourlyRate: 110,
    verified: false,
    available: true,
    completedProjects: 27,
    successRate: 93,
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: "proj-001",
    title: "E-Commerce Platform Redesign",
    client: "TechVentures Inc.",
    freelancerId: "fl-001",
    status: "in-progress",
    progress: 68,
    budget: 12000,
    deadline: "2026-04-28",
    milestones: [
      { id: "ms-1", title: "Wireframes & Architecture", status: "completed", amount: 3000 },
      { id: "ms-2", title: "Frontend Development", status: "in-progress", amount: 5000 },
      { id: "ms-3", title: "Testing & Deployment", status: "pending", amount: 4000 },
    ],
  },
  {
    id: "proj-002",
    title: "Mobile App UI Kit",
    client: "StartupLab",
    freelancerId: "fl-002",
    status: "review",
    progress: 92,
    budget: 4500,
    deadline: "2026-04-10",
    milestones: [
      { id: "ms-4", title: "Design System", status: "completed", amount: 1500 },
      { id: "ms-5", title: "Component Library", status: "completed", amount: 2000 },
      { id: "ms-6", title: "Documentation", status: "in-progress", amount: 1000 },
    ],
  },
  {
    id: "proj-003",
    title: "Cloud Infrastructure Migration",
    client: "FinServe Global",
    freelancerId: "fl-003",
    status: "in-progress",
    progress: 45,
    budget: 18000,
    deadline: "2026-05-15",
    milestones: [
      { id: "ms-7", title: "Assessment & Planning", status: "completed", amount: 4000 },
      { id: "ms-8", title: "Migration Execution", status: "in-progress", amount: 9000 },
      { id: "ms-9", title: "Monitoring Setup", status: "pending", amount: 5000 },
    ],
  },
];

// ─── Notifications ────────────────────────────────────────────────────────────

export const notifications: Notification[] = [
  {
    id: "notif-001",
    type: "proposal",
    title: "New Proposal Received",
    description: "Aditya Menon submitted a proposal for 'API Integration'",
    time: "2 min ago",
    read: false,
  },
  {
    id: "notif-002",
    type: "milestone",
    title: "Milestone Completed",
    description: "'Wireframes & Architecture' marked as complete",
    time: "1 hr ago",
    read: false,
  },
  {
    id: "notif-003",
    type: "payment",
    title: "Payment Released",
    description: "$3,000 released for 'Design System' milestone",
    time: "3 hrs ago",
    read: true,
  },
  {
    id: "notif-004",
    type: "message",
    title: "New Message",
    description: "Priya Sharma sent you a message about the UI Kit",
    time: "5 hrs ago",
    read: true,
  },
  {
    id: "notif-005",
    type: "system",
    title: "Profile Verified",
    description: "Your identity verification has been approved",
    time: "1 day ago",
    read: true,
  },
  {
    id: "notif-006",
    type: "milestone",
    title: "Ashwin updated a milestone",
    description: "Ashwin marked 'Frontend Development' as 50% complete",
    time: "12 min ago",
    read: false,
  },
];

// ─── Job Postings ─────────────────────────────────────────────────────────────

export const jobPostings: JobPosting[] = [
  {
    id: "job-001",
    title: "Build a Real-Time Chat Feature",
    description: "Integrate WebSocket-based chat into an existing Next.js application.",
    budget: { min: 2000, max: 4000 },
    skills: ["Next.js", "WebSocket", "TypeScript"],
    proposals: 7,
    postedAt: "2 days ago",
    deadline: "2026-04-20",
    urgency: "high",
  },
  {
    id: "job-002",
    title: "Design a SaaS Landing Page",
    description: "Create a conversion-optimized landing page with dark mode and animations.",
    budget: { min: 800, max: 1500 },
    skills: ["Figma", "Tailwind CSS", "Framer Motion"],
    proposals: 12,
    postedAt: "4 days ago",
    deadline: "2026-04-25",
    urgency: "medium",
  },
  {
    id: "job-003",
    title: "Kubernetes Cluster Setup",
    description: "Setup and configure a production K8s cluster on AWS EKS with monitoring.",
    budget: { min: 5000, max: 8000 },
    skills: ["Kubernetes", "AWS", "Terraform", "Prometheus"],
    proposals: 3,
    postedAt: "1 day ago",
    deadline: "2026-05-01",
    urgency: "low",
  },
];

// ─── Dashboard Stats ──────────────────────────────────────────────────────────

export const dashboardStats = {
  activeProjects: 3,
  totalEarnings: 34500,
  pendingPayments: 9000,
  proposalsSent: 14,
  proposalsAccepted: 8,
  avgResponseTime: "2.4 hrs",
};

// ─── Current User ─────────────────────────────────────────────────────────────

export const currentUser = {
  id: "user-001",
  name: "Aditya",
  email: "aditya@freemart.io",
  role: "client" as const,
  avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=Aditya2",
};
