import "./styles.css";
import "./form/showForm.js";
import {
  renderCategories,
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
} from "./render/render.js";
import { showForm } from "./form/showForm.js";
import { categoryNav, categoryEditToggle, main } from "./DOM-elem/elem.js";

const taskContainer = main.querySelector(".task-list");

renderCategories();
updateDate();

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

  const categoryElem = target.closest(".category-link");
  const categoryName =
    categoryElem?.querySelector(".category-name").textContent;

  if (!categoryElem) return;

  updatePageTitle(categoryName);
  updateBreadcrumb(categoryName);
  updateQoute();
  setActiveCategories(categoryElem);
  renderTasks();
});

taskContainer.addEventListener("click", (e) => {
  const target = e.target;

  setCompleted(target);
  updateChecklistCount(target);

  if (target.closest(".add-step")) {
    showForm(target);
  }
});
