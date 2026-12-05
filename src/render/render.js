import { progressQuotes, tasks as starterTasks } from "../data/data.js";
import { enumPriority, enumCategoryIcons } from "../data/enum.js";
import { main, categoryNav, formContainer } from "../DOM-elem/elem.js";
import {
  getTasksFromLocalStorage,
  getCatFromLocalStorage,
  saveCatToLocalStorage,
  saveTasksToLocalStorage,
} from "../local-storage/localStorage.js";

const pageTitle = main.querySelector("#page-title");
const breadcrumb = main.querySelector(".breadcrumb strong");
const dateLabel = main.querySelector("p.date-label");
const pageSubtitle = main.querySelector(".page-subtitle");
let categoryEditMode = false;
let activeTaskView = "all";
let activeTaskSort = "dueDate";
let sortMenuOpen = false;
let openTaskMenuId = null;
const taskEditModeIds = new Set();
const stepDeleteModeIds = new Set();

function getTasksForProgress() {
  if (window.localStorage.getItem("tasks") === null) {
    return starterTasks;
  }
  return getTasksFromLocalStorage();
} // AI made

function updateTodayProgress() {
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
  const dueToday = getTasksForProgress().filter(
    (task) => task.dueDate === today,
  );
  const completed = dueToday.filter((task) => task.completed).length;
  const percentage = dueToday.length ? (completed / dueToday.length) * 100 : 0;
  const countLabel = document.querySelector(".sidebar-note small");
  const progressBar = document.querySelector(".note-progress span");

  if (countLabel) {
    countLabel.textContent = `${completed} of ${dueToday.length} tasks due today complete`;
  }

  if (progressBar) {
    const progressContainer = progressBar.parentElement;
    progressBar.style.width = `${percentage}%`;
    progressContainer.setAttribute("role", "progressbar");
    progressContainer.setAttribute("aria-label", "Tasks due today completed");
    progressContainer.setAttribute("aria-valuemin", "0");
    progressContainer.setAttribute("aria-valuemax", "100");
    progressContainer.setAttribute(
      "aria-valuenow",
      String(Math.round(percentage)),
    );
  }
} // AI made

function formatDueDate(dueDate) {
  const date = new Date(`${dueDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dueDate;

  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
  }).format(date);
}

function createDueDateElement(task) {
  if (!task.dueDate) return null;

  const dueDate = document.createElement("span");
  dueDate.className = "due-date";

  const dateIcon = document.createElement("span");
  dateIcon.textContent = "◷";

  const dateText = document.createElement("span");
  dateText.textContent = formatDueDate(task.dueDate);

  const parsedDate = new Date(`${task.dueDate}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (!task.completed && !Number.isNaN(parsedDate.getTime()) && parsedDate < today) {
    dueDate.classList.add("overdue");
  }

  dueDate.append(dateIcon, dateText);
  return dueDate;
}

function updateTaskCompletion(target) {
  if (
    !(target instanceof HTMLInputElement) ||
    !target.matches('.task-check input[type="checkbox"]')
  ) {
    return false;
  }

  const taskId = target.dataset.taskId;
  if (!taskId) return false;

  let taskList = getTasksFromLocalStorage();
  if (window.localStorage.getItem("tasks") === null) {
    taskList = JSON.parse(JSON.stringify(starterTasks));
  }

  const task = taskList.find((item) => item.id === taskId);
  if (!task) return false;

  task.completed = target.checked;
  saveTasksToLocalStorage(taskList);
  return true;
} // AI made

function areAllChecklistStepsComplete(task) {
  return (
    Array.isArray(task.steps) &&
    task.steps.length > 0 &&
    task.steps.every((step) => step.completed)
  );
}

function updateChecklistCompletion(target) {
  if (
    !(target instanceof HTMLInputElement) ||
    !target.matches('.checklist-item input[type="checkbox"]')
  ) {
    return false;
  }

  const taskId = target.dataset.taskId;
  const stepIndex = Number(target.dataset.stepIndex);
  if (!taskId || !Number.isInteger(stepIndex)) return false;

  const taskList = getTasksFromLocalStorage();
  const task = taskList.find((item) => item.id === taskId);
  if (!task || !Array.isArray(task.steps) || !task.steps[stepIndex]) {
    return false;
  }

  task.steps[stepIndex].completed = target.checked;
  task.completed = areAllChecklistStepsComplete(task);

  saveTasksToLocalStorage(taskList);
  return true;
} // AI made

function countTasksForCategory(
  category,
  taskList = getTasksFromLocalStorage(),
) {
  const categoryIds = new Set(
    [category.id, category.category]
      .filter(Boolean)
      .map((id) => String(id).trim().toLowerCase()),
  );

  return taskList.filter((task) =>
    categoryIds.has(
      String(task.categoryId ?? "")
        .trim()
        .toLowerCase(),
    ),
  ).length;
}

function updateAllTasksCount(taskList = getTasksFromLocalStorage()) {
  const allTasksTab = main.querySelector('.view-tab[data-view="all"]');
  if (!allTasksTab) return;

  let count = allTasksTab.querySelector(".view-count");
  if (!count) {
    count = document.createElement("span");
    count.className = "view-count";
    allTasksTab.append(count);
  }

  const activeCategoryId = categoryNav
    .querySelector(".category-link.isActive")
    ?.dataset.categoryId;
  const total = activeCategoryId
    ? countTasksForCategory({ id: activeCategoryId }, taskList)
    : taskList.length;

  count.textContent = String(total);
}

function renderCategories() {
  const frag = document.createDocumentFragment();
  const cat = getCatFromLocalStorage();
  const taskList = getTasksFromLocalStorage();
  const activeCategoryId =
    categoryNav.querySelector(".isActive")?.dataset.categoryId;

  categoryNav.classList.toggle("is-editing", categoryEditMode);

  cat.forEach((category) => {
    const row = document.createElement("div");
    row.className = "category-row";

    const link = document.createElement(categoryEditMode ? "div" : "a");
    link.classList.add("category-link");
    if (!categoryEditMode) link.href = `#${category.id}`;
    link.dataset.categoryId = category.id;
    if (category.id === activeCategoryId) link.classList.add("isActive");

    const icon = document.createElement("span");
    icon.classList.add("category-icon");
    icon.textContent = category.icon ?? "◌";
    icon.dataset.categoryId = category.id;
    if (categoryEditMode) {
      icon.classList.add("category-icon-editable");
      icon.tabIndex = 0;
      icon.setAttribute("role", "button");
      icon.setAttribute("aria-label", `Change ${category.category} icon`);
    }

    const name = document.createElement("span");
    name.classList.add("category-name");
    name.textContent = category.category;
    name.dataset.categoryId = category.id;
    if (categoryEditMode) name.classList.add("category-name-editable");

    link.append(icon, name);

    if (categoryEditMode) {
      const deleteButton = document.createElement("button");
      deleteButton.className = "category-delete-button";
      deleteButton.type = "button";
      deleteButton.dataset.categoryId = category.id;
      deleteButton.setAttribute(
        "aria-label",
        `Delete ${category.category} category`,
      );
      deleteButton.title = `Delete ${category.category}`;
      deleteButton.textContent = "🗑";
      row.append(link, deleteButton);
    } else {
      const count = document.createElement("span");
      count.classList.add("category-count");
      count.textContent = countTasksForCategory(category, taskList);
      link.append(count);
      row.append(link);
    }

    frag.appendChild(row);
  });

  categoryNav.replaceChildren(frag);
}

function editCategoryIcon(iconElement) {
  if (!categoryEditMode || !iconElement) return;

  const select = document.createElement("select");
  select.className = "category-icon-select";
  select.dataset.categoryId = iconElement.dataset.categoryId;
  select.setAttribute("aria-label", "Choose category icon");

  Object.entries(enumCategoryIcons).forEach(([label, icon]) => {
    const option = document.createElement("option");
    option.value = icon;
    option.textContent = `${icon} ${label}`;
    select.append(option);
  });
  select.value = iconElement.textContent;
  iconElement.replaceWith(select);
  select.focus();

  select.addEventListener("change", () => saveCategoryIcon(select));
  select.addEventListener("blur", () => {
    if (select.isConnected) renderCategories();
  });
}

function saveCategoryIcon(select) {
  const categoryId = select.dataset.categoryId;
  const allowedIcons = Object.values(enumCategoryIcons);
  if (!allowedIcons.includes(select.value)) return false;

  const categories = getCatFromLocalStorage();
  const category = categories.find((item) => item.id === categoryId);
  if (!category) return false;

  category.icon = select.value;
  saveCatToLocalStorage(categories);
  renderCategories();
  return true;
}

function editCategoryName(nameElement) {
  if (!categoryEditMode || !nameElement) return;

  const input = document.createElement("input");
  input.className = "category-name-input";
  input.type = "text";
  input.value = nameElement.textContent;
  input.dataset.categoryId = nameElement.dataset.categoryId;
  input.setAttribute("aria-label", "Rename category");
  nameElement.replaceWith(input);
  input.focus();
  input.select();

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      input.blur();
    } else if (event.key === "Escape") {
      input.dataset.cancelled = "true";
      input.blur();
    }
  });
  input.addEventListener("blur", () => {
    if (input.dataset.cancelled === "true") {
      renderCategories();
      return;
    }
    saveCategoryName(input);
  });
}

function saveCategoryName(input) {
  input.setCustomValidity("");
  const categoryId = input.dataset.categoryId;
  const categoryName = input.value.trim();
  if (!categoryName) {
    input.setCustomValidity("Category name cannot be empty.");
    input.reportValidity();
    return false;
  }

  const categories = getCatFromLocalStorage();
  const category = categories.find((item) => item.id === categoryId);
  if (!category) return false;

  const duplicate = categories.some(
    (item) =>
      item.id !== categoryId &&
      item.category.trim().toLowerCase() === categoryName.toLowerCase(),
  );
  if (duplicate) {
    input.setCustomValidity("A category with this name already exists.");
    input.reportValidity();
    return false;
  }

  category.category = categoryName;
  saveCatToLocalStorage(categories);
  renderCategories();

  if (categoryNav.querySelector(".isActive")?.dataset.categoryId === categoryId) {
    updatePageTitle(categoryName);
    updateBreadcrumb(categoryName);
  }
  return true;
}
function toggleCategoryEditMode() {
  categoryEditMode = !categoryEditMode;
  renderCategories();
}

function deleteCategory(target) {
  const button = target.closest(".category-delete-button");
  if (!button) return null;

  const categories = getCatFromLocalStorage();
  const deletedCategory = categories.find(
    (category) => category.id === button.dataset.categoryId,
  );
  if (!deletedCategory) return null;

  const remainingCategories = categories.filter(
    (category) => category.id !== button.dataset.categoryId,
  );
  saveCatToLocalStorage(remainingCategories);

  const deletedCategoryIds = new Set(
    [deletedCategory.id, deletedCategory.category]
      .filter(Boolean)
      .map((id) => String(id).trim().toLowerCase()),
  );
  const remainingTasks = getTasksFromLocalStorage().filter((task) => {
    const taskCategoryId = String(task.categoryId ?? "")
      .trim()
      .toLowerCase();
    return !deletedCategoryIds.has(taskCategoryId);
  });
  saveTasksToLocalStorage(remainingTasks);
  updateTodayProgress();

  renderCategories();

  return deletedCategory;
} // AI made

const taskSortLabels = {
  dueDate: "Due date",
  priority: "Priority",
  title: "Task name",
};

function compareTasks(first, second) {
  if (activeTaskSort === "title") {
    return String(first.title ?? "").localeCompare(String(second.title ?? ""));
  }

  if (activeTaskSort === "priority") {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return (priorityOrder[first.priority] ?? 3) - (priorityOrder[second.priority] ?? 3);
  }

  const firstDueDate = first.dueDate || "9999-12-31";
  const secondDueDate = second.dueDate || "9999-12-31";
  return firstDueDate.localeCompare(secondDueDate);
}

function toggleSortMenu() {
  sortMenuOpen = !sortMenuOpen;
  const menu = main.querySelector(".sort-menu");
  const button = main.querySelector(".sort-button");
  if (menu) menu.hidden = !sortMenuOpen;
  if (button) button.setAttribute("aria-expanded", String(sortMenuOpen));
}

function setTaskSort(sort) {
  if (!Object.hasOwn(taskSortLabels, sort)) return;

  activeTaskSort = sort;
  sortMenuOpen = false;

  const menu = main.querySelector(".sort-menu");
  const button = main.querySelector(".sort-button");
  const label = main.querySelector(".sort-label");
  if (menu) menu.hidden = true;
  if (button) button.setAttribute("aria-expanded", "false");
  if (label) label.textContent = taskSortLabels[sort];

  main.querySelectorAll(".sort-menu [data-sort]").forEach((option) => {
    option.classList.toggle("selected", option.dataset.sort === sort);
  });

  renderTasks();
}

function setTaskView(view) {
  const allowedViews = new Set(["all", "upcoming", "completed"]);
  if (!allowedViews.has(view)) return;

  activeTaskView = view;
  main.querySelectorAll(".view-tab").forEach((tab) => {
    const isActive = tab.dataset.view === activeTaskView;
    tab.classList.toggle("active", isActive);
  });

  renderTasks();
}

function isDueWithinNextTwoWeeks(task, today, lastDay) {
  if (task.completed || !task.dueDate) return false;

  const dueDate = new Date(`${task.dueDate}T00:00:00`);
  if (Number.isNaN(dueDate.getTime())) return false;

  return dueDate >= today && dueDate <= lastDay;
}

function toggleTaskMenu(taskId) {
  openTaskMenuId = openTaskMenuId === taskId ? null : taskId;
  renderTasks();
}

function toggleTaskEditMode(taskId) {
  if (taskEditModeIds.has(taskId)) {
    taskEditModeIds.delete(taskId);
  } else {
    taskEditModeIds.add(taskId);
  }
  openTaskMenuId = null;
  renderTasks();
}

function toggleStepDeleteMode(taskId) {
  if (stepDeleteModeIds.has(taskId)) {
    stepDeleteModeIds.delete(taskId);
  } else {
    stepDeleteModeIds.add(taskId);
  }
  openTaskMenuId = null;
  renderTasks();
}

function editTaskField(fieldElement) {
  if (!fieldElement || !fieldElement.dataset.taskId || !fieldElement.dataset.taskField) {
    return;
  }

  const taskId = fieldElement.dataset.taskId;
  const field = fieldElement.dataset.taskField;
  const currentValue = fieldElement.dataset.currentValue ?? fieldElement.textContent;
  let editor;

  if (field === "title") {
    editor = document.createElement("input");
    editor.type = "text";
    editor.required = true;
    editor.value = currentValue;
    editor.setAttribute("aria-label", "Task name");
    editor.className = "task-inline-editor task-title-inline-editor";
  } else if (field === "description") {
    editor = document.createElement("textarea");
    editor.rows = 3;
    editor.value = currentValue === "Add a description" ? "" : currentValue;
    editor.setAttribute("aria-label", "Task description");
    editor.className = "task-inline-editor task-description-inline-editor";
  } else if (field === "dueDate") {
    editor = document.createElement("input");
    editor.type = "date";
    editor.value = currentValue;
    editor.setAttribute("aria-label", "Task due date");
    editor.className = "task-inline-editor task-date-inline-editor";
  } else if (field === "priority") {
    editor = document.createElement("select");
    editor.setAttribute("aria-label", "Task priority");
    editor.className = "task-inline-editor task-priority-inline-editor";
    Object.entries(enumPriority).forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      option.selected = value === currentValue;
      editor.append(option);
    });
  } else {
    return;
  }

  editor.dataset.taskId = taskId;
  editor.dataset.taskField = field;
  fieldElement.replaceWith(editor);
  editor.focus();
  if (field === "title") editor.select();

  const commit = () => {
    if (editor.isConnected) saveTaskField(editor);
  };
  editor.addEventListener("blur", commit);
  if (field === "dueDate" || field === "priority") {
    editor.addEventListener("change", commit, { once: true });
  }
  editor.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      renderTasks();
    } else if (event.key === "Enter" && field !== "description") {
      event.preventDefault();
      editor.blur();
    } else if (event.key === "Enter" && field === "description" && event.ctrlKey) {
      event.preventDefault();
      editor.blur();
    }
  });
}

function saveTaskField(editor) {
  const taskId = editor.dataset.taskId;
  const field = editor.dataset.taskField;
  let value = editor.value;

  if (!taskId) return false;
  if (field === "title") {
    value = value.trim();
    if (!value) {
      editor.setCustomValidity("Enter a task name.");
      editor.reportValidity();
      return false;
    }
  } else if (field === "description") {
    value = value.trim();
  } else if (field === "dueDate") {
    value = value || null;
  } else if (field === "priority" && !Object.hasOwn(enumPriority, value)) {
    return false;
  }

  const tasks = getTasksFromLocalStorage();
  const task = tasks.find((item) => item.id === taskId);
  if (!task) return false;

  task[field] = value;
  saveTasksToLocalStorage(tasks);
  renderTasks();
  return true;
}

function deleteTask(taskId) {
  const tasks = getTasksFromLocalStorage();
  const remainingTasks = tasks.filter((task) => task.id !== taskId);
  if (remainingTasks.length === tasks.length) return false;

  saveTasksToLocalStorage(remainingTasks);
  taskEditModeIds.delete(taskId);
  stepDeleteModeIds.delete(taskId);
  openTaskMenuId = null;
  renderCategories();
  renderTasks();
  return true;
}

function deleteTaskStep(button) {
  const taskId = button.dataset.taskId;
  const stepIndex = Number(button.dataset.stepIndex);
  if (!taskId || !Number.isInteger(stepIndex)) return false;

  const tasks = getTasksFromLocalStorage();
  const task = tasks.find((item) => item.id === taskId);
  if (!task || !Array.isArray(task.steps) || !task.steps[stepIndex]) {
    return false;
  }

  task.steps.splice(stepIndex, 1);
  task.completed = areAllChecklistStepsComplete(task);
  saveTasksToLocalStorage(tasks);
  renderTasks();
  return true;
}

function renderTasks() {
  const taskContainer = document.querySelector(".task-list");
  const activeCategory = categoryNav
    .querySelector(".isActive")
    ?.dataset.categoryId?.trim()
    .toLowerCase();

  if (!taskContainer) return;

  const tasks = getTasksFromLocalStorage() ?? [];
  let taskCompletionWasSynced = false;
  tasks.forEach((task) => {
    if (!task.completed && areAllChecklistStepsComplete(task)) {
      task.completed = true;
      taskCompletionWasSynced = true;
    }
  });
  if (taskCompletionWasSynced) {
    saveTasksToLocalStorage(tasks);
  }

  let visibleTasks = !activeCategory || activeCategory === "all"
    ? tasks
    : tasks.filter(
        (task) => String(task.categoryId ?? "").trim().toLowerCase() === activeCategory,
      );

  if (activeTaskView === "completed") {
    visibleTasks = visibleTasks.filter((task) => Boolean(task.completed));
  } else if (activeTaskView === "upcoming") {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastDay = new Date(today);
    lastDay.setDate(lastDay.getDate() + 14);
    visibleTasks = visibleTasks.filter((task) =>
      isDueWithinNextTwoWeeks(task, today, lastDay),
    );
  }

  visibleTasks = [...visibleTasks].sort(compareTasks);

  const frag = document.createDocumentFragment();

  for (const task of visibleTasks) {
    const taskEditMode = taskEditModeIds.has(task.id);
    const stepDeleteMode = stepDeleteModeIds.has(task.id);
    const card = document.createElement("article");
    card.className = "task-card";
    if (task.completed) card.classList.add("completed");
    card.dataset.taskId = task.id;

    const taskSteps = Array.isArray(task.steps) ? task.steps : [];
    if (taskSteps.length === 0) {
      card.classList.add("compact-card");
    }

    const taskCheckLabel = document.createElement("label");
    taskCheckLabel.className = "task-check";

    const taskCheck = document.createElement("input");
    taskCheck.type = "checkbox";
    taskCheck.checked = Boolean(task.completed);
    taskCheck.dataset.taskId = task.id;
    taskCheck.setAttribute("aria-label", `Mark ${task.title} complete`);

    const taskCheckSpan = document.createElement("span");
    taskCheckLabel.append(taskCheck, taskCheckSpan);

    const body = document.createElement("div");
    body.className = "task-body";

    const titleRow = document.createElement("div");
    titleRow.className = "task-title-row";

    const title = document.createElement("h2");
    title.className = taskEditMode ? "editable-task-field" : "";
    title.dataset.taskId = task.id;
    title.dataset.taskField = "title";
    title.dataset.currentValue = task.title;
    if (taskEditMode) {
      title.tabIndex = 0;
      title.title = "Click to edit task name";
    }
    title.textContent = task.title;

    const priorityName = Object.hasOwn(enumPriority, task.priority)
      ? task.priority
      : "medium";
    const priority = document.createElement("span");
    priority.className = `priority ${priorityName}${taskEditMode ? " editable-task-field" : ""}`;
    priority.dataset.taskId = task.id;
    priority.dataset.taskField = "priority";
    priority.dataset.currentValue = priorityName;
    if (taskEditMode) {
      priority.tabIndex = 0;
      priority.title = "Click to edit priority";
    }
    priority.textContent = enumPriority[priorityName];

    titleRow.append(title, priority);
    const description = document.createElement("p");
    description.className = `task-description${taskEditMode ? " editable-task-field" : ""}`;
    description.dataset.taskId = task.id;
    description.dataset.taskField = "description";
    description.dataset.currentValue = task.description || "";
    if (taskEditMode) {
      description.tabIndex = 0;
      description.title = "Click to edit description";
    }
    if (task.description) {
      description.textContent = task.description;
    } else {
      description.textContent = "Add a description";
      description.classList.add("task-description-placeholder");
    }
    body.append(description);

    const meta = document.createElement("div");
    meta.className = "task-meta";

    const dueDate = createDueDateElement(task);
    if (dueDate) {
      if (taskEditMode) dueDate.classList.add("editable-task-field");
      dueDate.dataset.taskId = task.id;
      dueDate.dataset.taskField = "dueDate";
      dueDate.dataset.currentValue = task.dueDate || "";
      if (taskEditMode) {
        dueDate.tabIndex = 0;
        dueDate.title = "Click to edit due date";
      }
      meta.append(dueDate);
    } else {
      const addDueDateButton = document.createElement("button");
      addDueDateButton.className = `add-due-date${taskEditMode ? " editable-task-field" : ""}`;
      addDueDateButton.type = "button";
      addDueDateButton.dataset.taskId = task.id;
      addDueDateButton.dataset.taskField = "dueDate";
      addDueDateButton.dataset.currentValue = "";
      addDueDateButton.textContent = "＋ Due date";
      meta.append(addDueDateButton);
    }

    const steps = taskSteps;
    const completedSteps = steps.filter((step) => step.completed).length;

    if (task.dueDate && steps.length) {
      const divider = document.createElement("span");
      divider.className = "meta-divider";
      meta.append(divider);
    }

    const checklistCount = document.createElement("span");
    checklistCount.className = "checklist-count";
    checklistCount.textContent = `▤ ${completedSteps} of ${steps.length} steps`;
    meta.append(checklistCount);

    const menuContainer = document.createElement("div");
    menuContainer.className = "task-menu-container";

    const menuButton = document.createElement("button");
    menuButton.className = "task-menu";
    menuButton.type = "button";
    menuButton.dataset.taskId = task.id;
    menuButton.setAttribute("aria-label", `More options for ${task.title}`);
    menuButton.setAttribute("aria-expanded", String(openTaskMenuId === task.id));
    menuButton.textContent = "•••";

    const actionMenu = document.createElement("div");
    actionMenu.className = "task-action-menu";
    actionMenu.hidden = openTaskMenuId !== task.id;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-task";
    deleteButton.type = "button";
    deleteButton.dataset.taskId = task.id;
    deleteButton.textContent = "Delete task";

    const editButton = document.createElement("button");
    editButton.className = "edit-task";
    editButton.type = "button";
    editButton.dataset.taskId = task.id;
    editButton.setAttribute("aria-pressed", String(taskEditMode));
    editButton.textContent = taskEditMode ? "Done editing" : "Edit task";

    const stepDeleteButton = document.createElement("button");
    stepDeleteButton.className = "toggle-delete-steps";
    stepDeleteButton.type = "button";
    stepDeleteButton.dataset.taskId = task.id;
    stepDeleteButton.setAttribute("aria-pressed", String(stepDeleteMode));
    stepDeleteButton.textContent = stepDeleteMode ? "Done deleting steps" : "Delete step";

    actionMenu.append(editButton, stepDeleteButton, deleteButton);
    menuContainer.append(menuButton, actionMenu);
    body.append(titleRow, menuContainer);
    body.append(meta);

    const checklist = document.createElement("div");
    checklist.className = "checklist";

    for (const [index, step] of steps.entries()) {
      const label = document.createElement("label");
      label.className = "checklist-item";
      if (step.completed) label.classList.add("completed");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(step.completed);
      checkbox.dataset.taskId = task.id;
      checkbox.dataset.stepIndex = index;

      const checkMark = document.createElement("span");
      checkMark.className = "small-check";

      const stepText = document.createElement("span");
      stepText.className = "checklist-text";
      stepText.textContent = step.text;

      label.append(checkbox, checkMark, stepText);

      const stepRow = document.createElement("div");
      stepRow.className = "checklist-row";
      stepRow.append(label);
      if (stepDeleteMode) {
        const removeStepButton = document.createElement("button");
        removeStepButton.className = "delete-step";
        removeStepButton.type = "button";
        removeStepButton.dataset.taskId = task.id;
        removeStepButton.dataset.stepIndex = String(index);
        removeStepButton.setAttribute("aria-label", `Delete step: ${step.text}`);
        removeStepButton.title = "Delete step";
        removeStepButton.textContent = "🗑";
        stepRow.append(removeStepButton);
      }
      checklist.append(stepRow);
    }

    const addStepButton = document.createElement("button");
    addStepButton.className = "add-step";
    addStepButton.type = "button";
    addStepButton.textContent = "＋ Add a step";
    addStepButton.dataset.taskId = task.id;
    checklist.append(addStepButton);

    body.append(checklist);

    card.append(taskCheckLabel, body);
    frag.append(card);
  }

  taskContainer.replaceChildren(frag);
  updateAllTasksCount(tasks);
  updateTodayProgress();
}
function updatePageTitle(elemName) {
  pageTitle.textContent = elemName;
}
function updateBreadcrumb(elemName) {
  breadcrumb.textContent = elemName;
}

function updateDate() {
  dateLabel.textContent = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  })
    .format(new Date())
    .toUpperCase();
}

function updateQoute() {
  const randNum = Math.floor(Math.random() * progressQuotes.length);
  pageSubtitle.textContent = progressQuotes[randNum];
}

function renderCategoryIconOptions() {
  const selectContainer = formContainer.querySelector("#category-icon-select");
  if (!selectContainer) return;

  const frag = document.createDocumentFragment();
  Object.entries(enumCategoryIcons).forEach(([label, icon], index) => {
    const option = document.createElement("option");
    option.value = icon;
    option.textContent = `${icon} ${label}`;
    option.selected = index === 0;
    frag.appendChild(option);
  });

  selectContainer.replaceChildren(frag);
}

function renderCategoryOptions() {
  const selectContainer = formContainer.querySelector("select");
  const categories = getCatFromLocalStorage();
  const frag = document.createDocumentFragment();
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category.id.toLowerCase();
    option.textContent = category.category;
    frag.appendChild(option);
  });
  selectContainer.appendChild(frag);
}

function setActiveCategories(elemName) {
  const allCategories = categoryNav.querySelectorAll(".category-link");
  allCategories.forEach((cat) => {
    cat.classList.remove("isActive");
  });

  elemName.classList.add("isActive");
}

function setCompleted(target) {
  // Ignore anything except a checkbox
  if (!(target instanceof HTMLInputElement) || target.type !== "checkbox")
    return;

  // Checklist step checkbox
  const checklistItem = target.closest(".checklist-item");
  if (checklistItem) {
    checklistItem.classList.toggle("completed", target.checked);
    return;
  }

  // Main task checkbox
  const taskCard = target.closest(".task-card");
  if (taskCard && target.closest(".task-check")) {
    taskCard.classList.toggle("completed", target.checked);
  }
} //AI made

function updateChecklistCount(target) {
  const taskCard = target.closest(".task-card");
  if (!taskCard) return;

  const steps = taskCard.querySelectorAll(
    ".checklist-item input[type='checkbox']",
  );
  const completedCount = [...steps].filter((step) => step.checked).length;
  const countElement = taskCard.querySelector(".checklist-count");

  if (countElement) {
    countElement.textContent = `▤ ${completedCount} of ${steps.length} steps`;
  }
} //AI made

export {
  renderCategories,
  editCategoryIcon,
  editCategoryName,
  countTasksForCategory,
  updateAllTasksCount,
  updateTodayProgress,
  updateTaskCompletion,
  updateChecklistCompletion,
  areAllChecklistStepsComplete,
  editTaskField,
  saveTaskField,
  deleteTask,
  deleteTaskStep,
  toggleTaskMenu,
  toggleTaskEditMode,
  toggleStepDeleteMode,
  toggleSortMenu,
  setTaskSort,
  setTaskView,
  formatDueDate,
  toggleCategoryEditMode,
  deleteCategory,
  updatePageTitle,
  updateBreadcrumb,
  updateDate,
  updateQoute,
  renderCategoryOptions,
  renderCategoryIconOptions,
  setActiveCategories,
  renderTasks,
  setCompleted,
  updateChecklistCount,
};
