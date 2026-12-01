import showDialog from "../dialog/dialog.js";

function getFormData(formElem) {
  const formData = new FormData(formElem);

  const data = Object.fromEntries(formData);
  showDialog();
  console.log(data);
  formElem.reset();
}

export { getFormData };
