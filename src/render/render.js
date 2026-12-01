import { categories, tasks } from "../data/data.js";
import { categoryNav } from "../DOM-elem/elem.js";

function renderCategories() {
  const frag = document.createDocumentFragment();

  categories.forEach((category) => {
    const link = document.createElement("a");
    link.classList.add("category-link");
    link.href = `#${category.id}`;

    const icon = document.createElement("span");
    icon.classList.add("category-icon");
    icon.textContent = category.icon ?? "◌";

    const name = document.createElement("span");
    name.textContent = category.category;

    const count = document.createElement("span");
    count.classList.add("category-count");
    count.textContent = "Later"; // Replace with a task count when ready

    link.append(icon, name, count);
    frag.appendChild(link);
  });

  categoryNav.replaceChildren(frag);
}

export { renderCategories };
