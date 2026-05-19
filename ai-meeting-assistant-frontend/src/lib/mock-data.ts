export type Priority = "high" | "medium" | "low";
export type TaskStatus = "todo" | "in_progress" | "done";

export interface Task {
  id: string;
  title: string;
  assignee: string;
  due: string;
  priority: Priority;
  status: TaskStatus;
  meeting: string;
  confidence: number;
}

export interface Meeting {
  id: string;
  title: string;
  createdAt: string;
  summary: string;
  taskCount: number;
}

export const meetings: Meeting[] = [
  {
    id: "m1",
    title: "Q4 Product Roadmap Sync",
    createdAt: "2h ago",
    summary:
      "Aligned on shipping the AI summarization feature by end of November. Engineering flagged capacity risk; design will deliver final specs Friday.",
    taskCount: 6,
  },
  {
    id: "m2",
    title: "Marketing Launch Review",
    createdAt: "Yesterday",
    summary:
      "Reviewed launch assets and press timeline. Brand approval pending. Sarah owns the press release; Jamie handles social rollout.",
    taskCount: 4,
  },
  {
    id: "m3",
    title: "Customer Discovery — Acme Co.",
    createdAt: "2 days ago",
    summary:
      "Acme is interested in SSO and audit logs. They asked for a follow-up demo focused on team workspaces and admin controls.",
    taskCount: 3,
  },
  {
    id: "m4",
    title: "Engineering 1:1 — Priya",
    createdAt: "3 days ago",
    summary:
      "Discussed onboarding ramp and the migration project. Need to unblock infra access by Monday.",
    taskCount: 2,
  },
  {
    id: "m5",
    title: "Design Critique — Onboarding",
    createdAt: "5 days ago",
    summary:
      "Critique of v3 onboarding flow. Drop the third step; merge profile and workspace setup.",
    taskCount: 3,
  },
];

export const tasks: Task[] = [
  {
    id: "t1",
    title: "Prepare project proposal for Acme renewal",
    assignee: "Sarah Chen",
    due: "Fri, Nov 22",
    priority: "high",
    status: "todo",
    meeting: "Customer Discovery — Acme Co.",
    confidence: 94,
  },
  {
    id: "t2",
    title: "Ship AI summarization MVP behind feature flag",
    assignee: "Priya Patel",
    due: "Mon, Nov 25",
    priority: "high",
    status: "in_progress",
    meeting: "Q4 Product Roadmap Sync",
    confidence: 91,
  },
  {
    id: "t3",
    title: "Draft press release for v2 launch",
    assignee: "Jamie Lee",
    due: "Wed, Nov 20",
    priority: "medium",
    status: "in_progress",
    meeting: "Marketing Launch Review",
    confidence: 88,
  },
  {
    id: "t4",
    title: "Finalize onboarding flow specs",
    assignee: "Diego Alvarez",
    due: "Fri, Nov 22",
    priority: "medium",
    status: "todo",
    meeting: "Design Critique — Onboarding",
    confidence: 86,
  },
  {
    id: "t5",
    title: "Grant infra access to new hire",
    assignee: "Alex Morgan",
    due: "Mon, Nov 18",
    priority: "high",
    status: "done",
    meeting: "Engineering 1:1 — Priya",
    confidence: 97,
  },
  {
    id: "t6",
    title: "Schedule follow-up demo with Acme admins",
    assignee: "Sarah Chen",
    due: "Thu, Nov 21",
    priority: "low",
    status: "todo",
    meeting: "Customer Discovery — Acme Co.",
    confidence: 82,
  },
  {
    id: "t7",
    title: "Coordinate social rollout calendar",
    assignee: "Jamie Lee",
    due: "Tue, Nov 19",
    priority: "low",
    status: "done",
    meeting: "Marketing Launch Review",
    confidence: 79,
  },
];

export const aiExtracted = {
  summary:
    "The team aligned on shipping the AI summarization feature by end of November. Engineering flagged capacity risk around the migration project and asked for design specs by Friday. Acme renewal is at stake — a tailored proposal and admin-focused demo are required next week.",
  keyPoints: [
    "AI summarization MVP target: end of November",
    "Acme renewal hinges on SSO + audit logs",
    "Design specs for onboarding due Friday",
    "Infra access for new hire blocked since Monday",
  ],
  tasks: tasks.slice(0, 5),
  insights: [
    { label: "3 urgent tasks detected", tone: "danger" as const },
    { label: "2 deadlines this week", tone: "warning" as const },
    { label: "Acme mentioned 7 times", tone: "ai" as const },
  ],
};
