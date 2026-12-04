import { categories, tasks } from "../data/data.js";
import { main, categoryNav } from "../DOM-elem/elem.js";
import {
  getTasksFromLocalStorage,
  getCatFromLocalStorage,
} from "../local-storage/localStorage.js";

const pageTitle = main.querySelector("#page-title");
const breadcrumb = main.querySelector(".breadcrumb strong");
const dateLabel = main.querySelector("p.date-label");
console.log(dateLabel);

console.log(pageTitle);

function renderCategories() {
  const frag = document.createDocumentFragment();
  const cat = getCatFromLocalStorage();

  cat.forEach((category) => {
    const link = document.createElement("a");
    link.classList.add("category-link");
    link.href = `#${category.id}`;

    const icon = document.createElement("span");
    icon.classList.add("category-icon");
    icon.textContent = category.icon ?? "◌";

    const name = document.createElement("span");
    name.classList.add("category-name");
    name.textContent = category.category;

    const count = document.createElement("span");
    count.classList.add("category-count");
    count.textContent = "Later"; // Replace with a task count when ready

    link.append(icon, name, count);
    frag.appendChild(link);
  });

  categoryNav.replaceChildren(frag);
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

console.log(new Date(2020, 5, 19, 65));
export { renderCategories, updatePageTitle, updateBreadcrumb, updateDate };
