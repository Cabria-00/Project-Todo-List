import showDialog from "../dialog/dialog.js";
import { renderCategories } from "../render/render.js";
import { Category } from "./classes.js";

function getFormData(formElem) {
  const formData = new FormData(formElem);

  const data = Object.fromEntries(formData);
  showDialog();
  formElem.reset();
  console.log(data);

  return data;
}

function addNewCategory(data, array) {
  const obj = new Category(data.category, data.description, (data.icon = "▦"));
  console.log(obj);
  array.push(obj);
}

export { getFormData, addNewCategory };
