import "./styles.css";
import "./form/showForm.js";
import {
  renderCategories,
  editCategoryIcon,
  editCategoryName,
  updatePageTitle,
  updateBreadcrumb,
  updateDate,
  updateQoute,
  setActiveCategories,
  renderTasks,
  toggleCategoryEditMode,
  deleteCategory,
  setCompleted,
  updateChecklistCount,
  updateTodayProgress,
  updateTaskCompletion,
  updateChecklistCompletion,
  setTaskView,
  toggleTaskMenu,
  toggleTaskEditMode,
  toggleStepDeleteMode,
  editTaskField,
  deleteTask,
  deleteTaskStep,
  toggleSortMenu,
  setTaskSort,
} from "./render/render.js";
import { showForm } from "./form/showForm.js";
import { categoryNav, categoryEditToggle, main } from "./DOM-elem/elem.js";

const taskContainer = main.querySelector(".task-list");

renderCategories();
const firstCategory = categoryNav.querySelector(".category-link");
if (firstCategory) {
  setActiveCategories(firstCategory);
  const firstCategoryName = firstCategory
    .querySelector(".category-name")
    .textContent;
  updatePageTitle(firstCategoryName);
  updateBreadcrumb(firstCategoryName);
}
updateDate();
renderTasks();

main.querySelector(".view-tabs").addEventListener("click", (e) => {
  const viewTab = e.target.closest(".view-tab");
  if (!viewTab) return;
  setTaskView(viewTab.dataset.view);
});

main.querySelector(".sort-control").addEventListener("click", (e) => {
  if (e.target.closest(".sort-button")) {
    toggleSortMenu();
    return;
  }

  const sortOption = e.target.closest(".sort-menu [data-sort]");
  if (sortOption) {
    setTaskSort(sortOption.dataset.sort);
  }
});

document.addEventListener("click", (e) => {
  const sortButton = main.querySelector(".sort-button");
  if (!e.target.closest(".sort-control") && sortButton.getAttribute("aria-expanded") === "true") {
    toggleSortMenu();
  }
});

categoryEditToggle.addEventListener("click", () => {
  toggleCategoryEditMode();
  const isEditing =
    categoryEditToggle.getAttribute("aria-label") === "Edit categories";
  categoryEditToggle.textContent = isEditing ? "Done" : "Edit";
  categoryEditToggle.setAttribute(
    "aria-label",
    isEditing ? "Finish editing categories" : "Edit categories",
  );
  categoryEditToggle.title = isEditing
    ? "Finish editing categories"
    : "Edit categories";
}); // AI made

categoryNav.addEventListener("keydown", (e) => {
  const categoryIcon = e.target.closest(".category-icon-editable");
  if (!categoryIcon || !["Enter", " "].includes(e.key)) return;

  e.preventDefault();
  editCategoryIcon(categoryIcon);
});

categoryNav.addEventListener("click", (e) => {
  const target = e.target;
  const deleteButton = target.closest(".category-delete-button");

  if (deleteButton) {
    e.preventDefault();
    e.stopPropagation();

    const deletedWasActive = deleteButton
      .closest(".category-row")
      .querySelector(".category-link")
      .classList.contains("isActive");
    const deletedCategory = deleteCategory(deleteButton);

    if (deletedCategory && deletedWasActive) {
      const firstCategory = categoryNav.querySelector(".category-link");
      if (firstCategory) {
        setActiveCategories(firstCategory);
        const categoryName =
          firstCategory.querySelector(".category-name").textContent;
        updatePageTitle(categoryName);
        updateBreadcrumb(categoryName);
      } else {
        updatePageTitle("All tasks");
        updateBreadcrumb("All tasks");
      }
      renderTasks();
    }
    return;
  } // AI Made

  if (categoryNav.classList.contains("is-editing")) {
    const categoryIcon = target.closest(".category-icon-editable");
    if (categoryIcon) {
      e.preventDefault();
      editCategoryIcon(categoryIcon);
      return;
    }

    const categoryNameElement = target.closest(".category-name-editable");
    if (categoryNameElement) {
      e.preventDefault();
      editCategoryName(categoryNameElement);
    }
    return;
  }

  const categoryElem = target.closest("a.category-link");
  const categoryName =
    categoryElem?.querySelector(".category-name").textContent;

  if (!categoryElem) return;

  updatePageTitle(categoryName);
  updateBreadcrumb(categoryName);
  updateQoute();
  setActiveCategories(categoryElem);
  renderTasks();
});

taskContainer.addEventListener("keydown", (e) => {
  const editableTaskField = e.target.closest(
    ".editable-task-field",
  );
  if (!editableTaskField || !["Enter", " "].includes(e.key)) return;

  e.preventDefault();
  editTaskField(editableTaskField);
});

taskContainer.addEventListener("click", (e) => {
  const target = e.target;
  const editableTaskField = target.closest(
    ".editable-task-field",
  );
  if (editableTaskField) {
    editTaskField(editableTaskField);
    return;
  }

  const addStepButton = target.closest(".add-step");
  if (addStepButton) {
    showForm(addStepButton);
    return;
  }

  const taskMenuButton = target.closest(".task-menu");
  if (taskMenuButton) {
    toggleTaskMenu(taskMenuButton.dataset.taskId);
    return;
  }

  const editTaskButton = target.closest(".edit-task");
  if (editTaskButton) {
    toggleTaskEditMode(editTaskButton.dataset.taskId);
    return;
  }

  const toggleStepDeleteButton = target.closest(".toggle-delete-steps");
  if (toggleStepDeleteButton) {
    toggleStepDeleteMode(toggleStepDeleteButton.dataset.taskId);
    return;
  }

  const deleteTaskButton = target.closest(".delete-task");
  if (deleteTaskButton) {
    deleteTask(deleteTaskButton.dataset.taskId);
    return;
  }

  const deleteStepButton = target.closest(".delete-step");
  if (deleteStepButton) {
    deleteTaskStep(deleteStepButton);
  }
});

taskContainer.addEventListener("change", (e) => {
  const target = e.target;
  if (!(target instanceof HTMLInputElement) || target.type !== "checkbox") return;

  setCompleted(target);
  updateChecklistCount(target);

  const taskWasUpdated =
    updateTaskCompletion(target) || updateChecklistCompletion(target);

  if (taskWasUpdated) {
    renderTasks();
  } else {
    updateTodayProgress();
  }
});
