import { categories, tasks, progressQuotes } from "../data/data.js";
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

function renderCategories() {
  const frag = document.createDocumentFragment();
  const cat = getCatFromLocalStorage();
  const taskList = getTasksFromLocalStorage();
  const activeCategoryId =
    categoryNav.querySelector(".isActive")?.dataset.categoryId;

  cat.forEach((category) => {
    const row = document.createElement("div");
    row.className = "category-row";

    const link = document.createElement("a");
    link.classList.add("category-link");
    link.href = `#${category.id}`;
    link.dataset.categoryId = category.id;
    if (category.id === activeCategoryId) link.classList.add("isActive");

    const icon = document.createElement("span");
    icon.classList.add("category-icon");
    icon.textContent = category.icon ?? "◌";

    const name = document.createElement("span");
    name.classList.add("category-name");
    name.textContent = category.category;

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

  renderCategories();

  return deletedCategory;
}

function renderTasks() {
  const taskContainer = document.querySelector(".task-list");
  const activeCategory = categoryNav
    .querySelector(".isActive .category-name")
    ?.textContent.trim()
    .toLowerCase();

  if (!taskContainer) return;

  const tasks = getTasksFromLocalStorage() ?? [];
  const visibleTasks =
    !activeCategory || activeCategory === "all"
      ? tasks
      : tasks.filter((task) => task.categoryId === activeCategory);

  const frag = document.createDocumentFragment();

  for (const task of visibleTasks) {
    const card = document.createElement("article");
    card.className = "task-card";

    const taskSteps = Array.isArray(task.steps) ? task.steps : [];
    if (taskSteps.length === 0) {
      card.classList.add("compact-card");
    }

    const taskCheckLabel = document.createElement("label");
    taskCheckLabel.className = "task-check";

    const taskCheck = document.createElement("input");
    taskCheck.type = "checkbox";
    taskCheck.checked = Boolean(task.completed);
    taskCheck.setAttribute("aria-label", `Mark ${task.title} complete`);

    const taskCheckSpan = document.createElement("span");
    taskCheckLabel.append(taskCheck, taskCheckSpan);

    const body = document.createElement("div");
    body.className = "task-body";

    const titleRow = document.createElement("div");
    titleRow.className = "task-title-row";

    const title = document.createElement("h2");
    title.textContent = task.title;

    const priority = document.createElement("span");
    const priorityName = (task.priority || "medium").toLowerCase();
    priority.className = `priority ${priorityName}`;
    priority.textContent =
      priorityName.charAt(0).toUpperCase() + priorityName.slice(1);

    titleRow.append(title, priority);
    body.append(titleRow);

    if (task.description) {
      const description = document.createElement("p");
      description.className = "task-description";
      description.textContent = task.description;
      body.append(description);
    }

    const meta = document.createElement("div");
    meta.className = "task-meta";

    if (task.dueDate) {
      const dueDate = document.createElement("span");
      dueDate.className = "due-date";

      const dateIcon = document.createElement("span");
      dateIcon.textContent = "◷";

      const dateText = document.createElement("span");
      const parsedDate = new Date(`${task.dueDate}T00:00:00`);
      dateText.textContent = Number.isNaN(parsedDate.getTime())
        ? task.dueDate
        : parsedDate.toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
          });

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (!task.completed && parsedDate < today) {
        dueDate.classList.add("overdue");
      }

      dueDate.append(dateIcon, dateText);
      meta.append(dueDate);
    }

    const steps = taskSteps;
    const completedSteps = steps.filter((step) => step.completed).length;

    if (task.dueDate && steps.length) {
      const divider = document.createElement("span");
      divider.className = "meta-divider";
      meta.append(divider);
    }

    if (steps.length) {
      const checklistCount = document.createElement("span");
      checklistCount.className = "checklist-count";
      checklistCount.textContent = `▤ ${completedSteps} of ${steps.length} steps`;
      meta.append(checklistCount);
    }

    if (meta.childElementCount) {
      body.append(meta);
    }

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
      checklist.append(label);
    }

    const addStepButton = document.createElement("button");
    addStepButton.className = "add-step";
    addStepButton.type = "button";
    addStepButton.textContent = "＋ Add a step";
    addStepButton.dataset.taskId = task.id;
    checklist.append(addStepButton);

    body.append(checklist);

    const menuButton = document.createElement("button");
    menuButton.className = "task-menu";
    menuButton.type = "button";
    menuButton.setAttribute("aria-label", `More options for ${task.title}`);
    menuButton.textContent = "•••";

    card.append(taskCheckLabel, body, menuButton);
    frag.append(card);
  }

  taskContainer.replaceChildren(frag);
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

function getCategoryNames() {
  const catNames = getCatFromLocalStorage().map((cat) => cat.category);
  return catNames;
}

function renderCategoryOptions() {
  const selectContainer = formContainer.querySelector("select");
  const catName = getCategoryNames();
  const frag = document.createDocumentFragment();
  catName.forEach((catName) => {
    const opt = document.createElement("option");
    opt.setAttribute("value", catName.toLowerCase());
    opt.textContent = catName;

    frag.appendChild(opt);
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
  countTasksForCategory,
  toggleCategoryEditMode,
  deleteCategory,
  updatePageTitle,
  updateBreadcrumb,
  updateDate,
  updateQoute,
  renderCategoryOptions,
  setActiveCategories,
  renderTasks,
  setCompleted,
  updateChecklistCount,
};
