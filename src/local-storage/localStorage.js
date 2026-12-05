import { categories, tasks } from "../data/data.js";

function saveCatToLocalStorage(categoriesToSave = categories) {
  window.localStorage.setItem("categories", JSON.stringify(categoriesToSave));
}

function saveTasksToLocalStorage(tasksToSave = tasks) {
  window.localStorage.setItem("tasks", JSON.stringify(tasksToSave));
}

function getCatFromLocalStorage() {
  const saved = window.localStorage.getItem("categories");
  if (saved !== null) return JSON.parse(saved);

  const initialCategories = [
    {
      id: "Personal",
      category: "Personal",
      description: "",
      icon: "◌",
    },
  ];
  saveCatToLocalStorage(initialCategories);
  return initialCategories;
}

function getTasksFromLocalStorage() {
  const saved = window.localStorage.getItem("tasks");
  return saved === null
    ? JSON.parse(JSON.stringify(tasks))
    : JSON.parse(saved);
}

export {
  saveCatToLocalStorage,
  saveTasksToLocalStorage,
  getCatFromLocalStorage,
  getTasksFromLocalStorage,
};
