const newTaskBtn = document.querySelector(".primary-button");
const formContainer = document.querySelector("#form-container");
console.log(newTaskBtn);

newTaskBtn.addEventListener("click", () => {
  showForm();
});

function showForm() {
  const formIsOpen = formContainer.classList.contains("is-open");

  if (formIsOpen) {
    formContainer.classList.add("is-closed");
    formContainer.classList.remove("is-open");
    return;
  }

  formContainer.classList.remove("is-closed");
  formContainer.classList.add("is-open");
}
