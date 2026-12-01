import { forms } from "../data/enum.js";
import { newCatBtn, newTaskBtn, formContainer } from "../DOM-elem/elem.js";
import { addNewCategory, getFormData } from "../data/process-data.js";
import showDialog from "../dialog/dialog.js";
import { categories, tasks } from "../data/data.js";
import { renderCategories } from "../render/render.js";

newTaskBtn.addEventListener("click", (e) => {
  const target = e.target;
  showForm(target);
});

newCatBtn.addEventListener("click", (e) => {
  const target = e.target;
  showForm(target);
});

function showForm(target) {
  renderForm(target);

  const formIsOpen = formContainer.classList.contains("is-open");

  if (formIsOpen) {
    formContainer.classList.add("is-closed");
    formContainer.classList.remove("is-open");
    return;
  }

  formContainer.classList.remove("is-closed");
  formContainer.classList.add("is-open");
}

function renderForm(target) {
  let html;

  if (target.classList.contains("primary-button")) {
    html = forms.newTask;
  } else if (target.classList.contains("icon-button")) {
    html = forms.newCategory;
  } else {
    return;
  }

  formContainer.innerHTML = html;
  addListenersToForm();
}

function addListenersToForm() {
  const form = formContainer.querySelector("form");
  const closeBtn = form.querySelector("#formClose");
  const isCatFormOpen = form.closest("#new-category-form");
  const isTaskFormOpen = form.closest("#task-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = getFormData(form);

    if (isCatFormOpen) {
      addNewCategory(data, categories);
      renderCategories();
    } else if (isTaskFormOpen) {
      console.log("Task form data saving is triggered");
    }
  });

  // form.addEventListener("reset", (e) => {
  //   showDialog();
  // });

  closeBtn.addEventListener("click", () => {
    formContainer.classList.add("is-closed");
    formContainer.classList.remove("is-open");
  });
}
