import { forms } from "../data/enum.js";
import { newCatBtn, newTaskBtn, formContainer } from "../DOM-elem/elem.js";
import { getFormData } from "../data/get-form-data.js";
import showDialog from "../dialog/dialog.js";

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

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    getFormData(form);
  });

  // form.addEventListener("reset", (e) => {
  //   showDialog();
  // });

  closeBtn.addEventListener("click", () => {
    formContainer.classList.add("is-closed");
    formContainer.classList.remove("is-open");
  });
}
