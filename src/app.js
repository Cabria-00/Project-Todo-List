import "./styles.css";
import "./form/showForm.js";
import { renderCategories } from "./render/render.js";
import {
  saveCatToLocalStorage,
} from "./local-storage/localStorage.js";

if (window.localStorage.getItem("categories") === null) {
  saveCatToLocalStorage();
}
renderCategories();
