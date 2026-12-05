const enumPriority = Object.freeze({
  high: "High",
  medium: "Medium",
  low: "Low",
});

const enumCategoryIcons = Object.freeze({
  Grid: "▦",
  Heart: "♡",
  Sparkle: "✳",
  Circle: "◌",
  Sun: "☼",
  Flag: "⚑",
  Leaf: "♧",
  Star: "☆",
  Rocket: "🚀",
  Flex: "💪",
});

const enumStatus = Object.freeze({
  notStarted: "Not started",
  started: "Started",
  inProgress: "In progress",
  done: "Done",
});

const forms = Object.freeze({
  newCategory: `<form id="new-category-form">
        <h2>New Category</h2>

        <label for="category-name">Category name</label>
        <input
          id="category-name"
          name="category"
          type="text"
          placeholder="e.g. Work"
          required
        />

        <label for="category-icon-select">Category icon</label>
        <select id="category-icon-select" name="icon" required></select>

        <label for="category-description">Description</label>
        <textarea
          id="category-description"
          name="description"
          rows="3"
          placeholder="Add a few details"
        ></textarea>

        <button type="submit" id="formSubmit" class="new-cat-submit">Save task</button>
        <button type="reset" id="formReset" class="new-cat-clr">Clear form</button>
        <button type="button" id="formClose" class="new-cat-clr">Close form</button>
      </form>`,
  addStep: `<form id="add-step-form">
        <h2>Add checklist step</h2>

        <input type="hidden" name="taskId" />

        <label for="new-step-text">Step</label>
        <input
          id="new-step-text"
          name="stepText"
          type="text"
          placeholder="e.g. Review the draft"
          required
        />

        <button type="submit" id="formSubmit">Add step</button>
        <button type="button" id="formClose" class="new-cat-clr">Cancel</button>
      </form>`,
  newTask: `<form id="task-form">
        <h2>New task</h2>

        <label for="task-title">Task name</label>
        <input
          id="task-title"
          name="task-title"
          type="text"
          placeholder="e.g. Prepare sales report"
          required
        />

        <label for="task-description">Description</label>
        <textarea
          id="task-description"
          name="task-description"
          rows="3"
          placeholder="Add a few details"
        ></textarea>

        <label for="task-category">Category</label>
        <select id="task-category" name="categoryId" required>
          <option value="">Choose a category</option>
        </select>

        <label for="task-priority">Priority</label>
        <select id="task-priority" name="priority">
          <option value="low">Low</option>
          <option value="medium" selected>Medium</option>
          <option value="high">High</option>
        </select>

        <label for="task-due-date">Due date</label>
        <input id="task-due-date" name="dueDate" type="date" />

        <fieldset>
          <legend>Checklist steps</legend>

          <label for="step-1">Step 1</label>
          <input
            id="step-1"
            name="steps[]"
            type="text"
            placeholder="e.g. Review sales figures"
          />

          <label for="step-2">Step 2</label>
          <input
            id="step-2"
            name="steps[]"
            type="text"
            placeholder="Add another step"
          />

          <label for="step-3">Step 3</label>
          <input
            id="step-3"
            name="steps[]"
            type="text"
            placeholder="Add another step"
          />
        </fieldset>

        <label>
          <input name="completed" type="checkbox" value="true" />
          Mark as complete
        </label>

        <button type="submit" id="formSubmit">Save task</button>
        <button type="reset" id="formReset">Clear form</button>
        <button type="button" id="formClose" class="new-cat-clr">Close form</button>
      </form> 
`,
});

export { enumPriority, enumCategoryIcons, enumStatus, forms };
