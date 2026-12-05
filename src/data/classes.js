class Category {
  constructor(category, description, icon) {
    this.id = category;
    this.category = category;
    this.description = description;
    this.icon = icon;
  }
}

class Task {
  constructor({
    "task-title": title,
    "task-description": description = "",
    categoryId,
    priority = "medium",
    dueDate = "",
    "steps[]": steps = [],
    completed,
  }) {
    this.id = `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    this.title = title;
    this.description = description;
    this.categoryId = categoryId;
    this.priority = priority;
    this.dueDate = dueDate || null;
    this.steps = (Array.isArray(steps) ? steps : [steps])
      .filter((step) => typeof step === "string" && step.trim() !== "")
      .map((step) => ({ text: step.trim(), completed: false }));
    this.completed = completed === "true";
  }
}

export { Category, Task };
