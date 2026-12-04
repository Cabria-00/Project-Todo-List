const categories = [
  { id: "self", category: "Self", icon: "▦", description: "Test" },
];

const tasks = [
  {
    id: "task-1",
    categoryId: "work",
    title: "Prepare sales report",
    description: "Quarterly performance summary for the team meeting.",
    priority: "high",
    dueDate: "2026-11-26",
    completed: false,
    steps: [
      { text: "Create slides", completed: true },
      { text: "Review sales figures", completed: false },
      { text: "Print handouts", completed: false },
    ],
  },
  {
    id: "task-2",
    categoryId: "work",
    title: "Send invites",
    description: "Invite the client team to the product preview.",
    priority: "medium",
    dueDate: "2026-11-28",
    completed: false,
    steps: [
      { text: "Write the email", completed: false },
      { text: "Send the email", completed: false },
    ],
  },
  {
    id: "task-3",
    categoryId: "work",
    title: "Update project timeline",
    description: "",
    priority: "low",
    dueDate: "2026-12-02",
    completed: false,
    steps: [],
  },
];

const progressQuotes = [
  "A little progress goes a long way.",
  "Small steps still move you forward.",
  "Every step counts.",
  "Keep going; you’re getting there.",
  "Progress grows one choice at a time.",
  "You don’t have to do it all today.",
  "A steady pace is still a strong pace.",
  "Today’s effort builds tomorrow’s progress.",
  "One small win can change your whole day.",
  "Keep showing up for yourself.",
  "Big things begin with small steps.",
  "You’re further along than you think.",
  "Do what you can, one thing at a time.",
  "Slow progress is still progress.",
  "Each task you finish is a step forward.",
  "Your effort matters, even when it feels small.",
  "Start where you are and take the next step.",
  "Little by little, you’re making it happen.",
  "Celebrate the steps, not just the finish line.",
  "You can make progress at your own pace.",
];

export { categories, tasks, progressQuotes };
