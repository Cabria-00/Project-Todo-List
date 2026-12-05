import { forms } from "../data/enum.js";
import {
  newCatBtn,
  newTaskBtn,
  formContainer,
  main,
} from "../DOM-elem/elem.js";
import {
  addNewCategory,
  getFormData,
  addNewTask,
  addNewStep,
} from "../data/process-data.js";
import showDialog from "../dialog/dialog.js";
import { categories, tasks } from "../data/data.js";
import { renderCategoryOptions } from "../render/render.js";

const secondAddTaskBtn = main.querySelector(".bottom-add");

newTaskBtn.addEventListener("click", (e) => {
  const target = e.target;
  showForm(target);
});

secondAddTaskBtn.addEventListener("click", (e) => {
  const target = e.target;
  showForm(target);
});

newCatBtn.addEventListener("click", (e) => {
  const target = e.target;
  showForm(target);
});

function showForm(target) {
  const formIsOpen = formContainer.classList.contains("is-open");

  if (formIsOpen) {
    formContainer.classList.add("is-closed");
    formContainer.classList.remove("is-open");
    return;
  }

  formContainer.classList.remove("is-closed");
  formContainer.classList.add("is-open");
  renderForm(target);
}

function renderForm(target) {
  let html;

  if (target.classList.contains("primary-button")) {
    html = forms.newTask;
  } else if (target.classList.contains("add-category")) {
    html = forms.newCategory;
  } else if (target.classList.contains("add-step")) {
    html = forms.addStep;
  } else {
    return;
  }

  formContainer.innerHTML = html;

  if (target.classList.contains("primary-button")) {
    renderCategoryOptions();
  } else if (target.closest(".add-step")) {
    const addStepButton = target.closest(".add-step");
    formContainer.querySelector('[name="taskId"]').value =
      addStepButton.dataset.taskId;
  }

  addListenersToForm();
}

function addListenersToForm() {
  const form = formContainer.querySelector("form");
  const closeBtn = form.querySelector("#formClose");
  const isCatFormOpen = form.closest("#new-category-form");
  const isTaskFormOpen = form.closest("#task-form");
  const isAddStepFormOpen = form.closest("#add-step-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = getFormData(form);

    if (isCatFormOpen) {
      addNewCategory(data);
    } else if (isTaskFormOpen) {
      addNewTask(data);
    } else if (isAddStepFormOpen) {
      const stepWasAdded = addNewStep(data);
      if (stepWasAdded) {
        formContainer.classList.add("is-closed");
        formContainer.classList.remove("is-open");
      } // AI added
    }
  });

  closeBtn.addEventListener("click", () => {
    formContainer.classList.add("is-closed");
    formContainer.classList.remove("is-open");
  });
}

export { showForm };
