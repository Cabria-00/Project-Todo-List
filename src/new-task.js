import { forms } from "./data/enum.js";

const newTaskBtn = document.querySelector(".primary-button");
const newCatBtn = document.querySelector(".icon-button");
const formContainer = document.querySelector("#form-container");
console.log(newCatBtn);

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
}
