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
import {
  renderCategoryOptions,
  renderCategoryIconOptions,
} from "../render/render.js";

const secondAddTaskBtn = main.querySelector(".bottom-add");
const formTransitionDuration = 300;
let formSwitchTimer;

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
  const trigger = target.closest("button");
  if (!trigger) return;

  const requestedFormId = getFormId(trigger);
  if (!requestedFormId) return;

  const formIsOpen = formContainer.classList.contains("is-open");
  const currentFormId = formContainer.querySelector("form")?.id;

  if (formSwitchTimer) {
    clearTimeout(formSwitchTimer);
    formSwitchTimer = null;
  }

  if (formIsOpen && currentFormId === requestedFormId) {
    closeFormContainer();
    return;
  }

  if (formIsOpen && currentFormId !== requestedFormId) {
    closeFormContainer();
    formSwitchTimer = setTimeout(() => {
      formSwitchTimer = null;
      openFormContainer(trigger);
    }, formTransitionDuration);
    return;
  }

  openFormContainer(trigger);
}

function closeFormContainer() {
  if (formSwitchTimer) {
    clearTimeout(formSwitchTimer);
    formSwitchTimer = null;
  }

  formContainer.classList.add("is-closed");
  formContainer.classList.remove("is-open");
}

function openFormContainer(trigger) {
  formContainer.classList.remove("is-closed");
  renderForm(trigger);
  formContainer.classList.add("is-open");
}

function getFormId(target) {
  if (target.matches(".primary-button, .bottom-add")) return "task-form";
  if (target.matches(".add-category")) return "new-category-form";
  if (target.matches(".add-step")) return "add-step-form";
  return null;
}

function renderForm(target) {
  const formId = getFormId(target);
  const html = {
    "task-form": forms.newTask,
    "new-category-form": forms.newCategory,
    "add-step-form": forms.addStep,
  }[formId];

  if (!html) return;

  formContainer.innerHTML = html;

  if (formId === "task-form") {
    renderCategoryOptions();
  } else if (formId === "new-category-form") {
    renderCategoryIconOptions();
  } else if (formId === "add-step-form") {
    formContainer.querySelector('[name="taskId"]').value =
      target.dataset.taskId;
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
        closeFormContainer();
      } // AI add
    }
  });

  closeBtn.addEventListener("click", closeFormContainer);
}

export { showForm };
