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

export { categories, tasks };
