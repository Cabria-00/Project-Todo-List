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
} from "./render/render.js";
import {
  getCatFromLocalStorage,
  saveCatToLocalStorage,
} from "./local-storage/localStorage.js";
import { categoryNav, main } from "./DOM-elem/elem.js";

const taskContainer = main.querySelector(".task-list");

renderCategories();
updateDate();

categoryNav.addEventListener("click", (e) => {
  const target = e.target;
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

  console.log(target);
});
