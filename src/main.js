import "./style.css";
import { createTodo } from "../src/utils/createTodo.js";
import { handleSubmit } from "../src/utils/handleSubmit.js";
import { todos } from "../src/utils/todosArray.js";

createTodo();

document.getElementById("todoForm").addEventListener("submit", handleSubmit);

document.getElementById("show-completed").addEventListener("click", (e) => {
  const doneList = document.getElementById("done-list");
  const btn = e.target;

  doneList.classList.toggle("visually-hidden");

  if (doneList.classList.contains("visually-hidden")) {
    btn.textContent = "Visa Slutförda";
  } else {
    btn.textContent = "Dölj Slutförda";
  }
});

document.getElementById("sort-select").addEventListener("change", (e) => {
  const sortValue = e.target.value;

  if (!sortValue) return; // gör inget om användaren inte valt något

  if (sortValue === "newest") {
    todos.sort((a, b) => b.id - a.id);
  } else if (sortValue === "oldest") { // else if om jag vill lägga till fler sorteringsalternativ
    todos.sort((a, b) => a.id - b.id);
  }

  createTodo(); // uppdatera visningen
});