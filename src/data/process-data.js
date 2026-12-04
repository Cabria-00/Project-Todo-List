import showDialog from "../dialog/dialog.js";
import {
  saveCatToLocalStorage,
  getCatFromLocalStorage,
} from "../local-storage/localStorage.js";
import { Category, Task } from "./classes.js";
import { renderCategories } from "../render/render.js";

function getFormData(formElem) {
  const formData = new FormData(formElem);

  const data = Object.fromEntries(formData);
  showDialog();
  formElem.reset();

  return data;
}

function addNewCategory(data) {
  const obj = new Category(data.category, data.description, "▦");
  const categories = getCatFromLocalStorage();
  categories.push(obj);
  saveCatToLocalStorage(categories);
  renderCategories();
}

function addNewTask(data) {
  console.log(data);
  console.table(data);

  const obj = new Task(data);

  console.table(obj);
}

export { getFormData, addNewCategory, addNewTask };
