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
    id,
    categoryId,
    taskName,
    description = "",
    priority = "medium",
    dueDate = null,
    completed = false,
    steps = [],
  }) {
    this.id = id;
    this.categoryId = categoryId;
    this.taskName = taskName;
    this.description = description;
    this.priority = priority;
    this.dueDate = dueDate;
    this.completed = completed;
    this.steps = steps.map((step) => ({
      text: step.text,
      completed: step.completed ?? false,
    }));
  }
}

export { Category, Task };
