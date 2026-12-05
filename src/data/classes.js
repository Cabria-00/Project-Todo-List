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
    this.title = title;
    this.description = description;
    this.categoryId = categoryId;
    this.priority = priority;
    this.dueDate = dueDate || null;
    this.steps = (Array.isArray(steps) ? steps : [steps])
      .filter(step => step.trim() !== "");
    this.completed = completed === "true";
  }
}

export { Category, Task };
