import { categories, tasks } from "../data/data.js";

function saveCatToLocalStorage(categoriesToSave = categories) {
  window.localStorage.setItem("categories", JSON.stringify(categoriesToSave));
}

function saveTasksToLocalStorage() {
  window.localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getCatFromLocalStorage() {
  const saved = window.localStorage.getItem("categories");
  return saved ? JSON.parse(saved) : [];
}

function getTasksFromLocalStorage() {
  const saved = window.localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
}

export {
  saveCatToLocalStorage,
  saveTasksToLocalStorage,
  getCatFromLocalStorage,
  getTasksFromLocalStorage,
};
