function getFormData() {
  const formData = new FormData(form);

  const data = Object.fromEntries(formData);

  console.log(data);
}

export { getFormData };
