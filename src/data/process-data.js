import showDialog from "../dialog/dialog.js";
import {
  saveCatToLocalStorage,
  getCatFromLocalStorage,
  saveTasksToLocalStorage,
  getTasksFromLocalStorage,
} from "../local-storage/localStorage.js";
import { Category, Task } from "./classes.js";
import { renderCategories, renderTasks } from "../render/render.js";

function getFormData(formElem) {
  const formData = new FormData(formElem);
  const data = Object.fromEntries(formData);

  if (formElem.matches("#task-form")) {
    data["steps[]"] = formData.getAll("steps[]");
  }

  showDialog();
  formElem.reset();

  return data;
}

function addNewCategory(data) {
  const obj = new Category(data.category, data.description, data.icon || "▦");
  const categories = getCatFromLocalStorage();
  categories.push(obj);
  saveCatToLocalStorage(categories);
  renderCategories();
}

function addNewTask(data) {
  const tasks = getTasksFromLocalStorage();
  const obj = new Task(data);
  tasks.push(obj);
  saveTasksToLocalStorage(tasks);
  renderCategories();
  renderTasks();
}

function addNewStep(data) {
  const tasks = getTasksFromLocalStorage();
  const task = tasks.find((item) => item.id === data.taskId);

  if (!task) return;

  if (!Array.isArray(task.steps)) {
    task.steps = [];
  }

  task.steps.push({
    text: data.stepText.trim(),
    completed: false,
  });

  saveTasksToLocalStorage(tasks);
  renderTasks();
}

export { getFormData, addNewCategory, addNewTask, addNewStep };
