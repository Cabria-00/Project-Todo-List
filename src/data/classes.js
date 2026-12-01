class Category {
  #id = "";
  #category = "";
  #icon = "";
  #description = "";

  constructor(category, description, icon) {
    this.id = category;
    this.category = category;
    this.description = description;
    this.icon = icon;
  }

  get id() {
    return this.#id;
  }

  get category() {
    return this.#category;
  }

  get icon() {
    return this.#icon;
  }
  get description() {
    return this.#description;
  }

  set id(value) {
    this.#id = value;
  }

  set category(value) {
    this.#category = value;
  }

  set icon(value) {
    this.#icon = value;
  }
  set description(value) {
    this.#description = value;
  }
}

export { Category };
