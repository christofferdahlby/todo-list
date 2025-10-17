import "./style.css";
import { createTodo } from "../src/utils/createTodo.js";
import { handleSubmit } from "../src/utils/handleSubmit.js";
import { todos } from "../src/utils/todosArray.js";

// jag har gjort en uppdelning av filerna på ett sätt som känns logisk för mig
// appens stora funktioner createTodo och handleSubmit har varsin fil
// funktioner som hanterar localStorage är i storage.js
// listan med todos har också en egen fil så att den är enkel att nå

createTodo();

document.getElementById("todoForm").addEventListener("submit", handleSubmit);

document.getElementById("show-completed").addEventListener("click", (e) => {
  const doneList = document.getElementById("done-list");
  const btn = e.target;

  doneList.classList.toggle("visually-hidden"); // toggle som visar eller döljer listan med avklarade todos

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
    todos.sort((a, b) => b.id - a.id); // sorterar inlägg
  } else if (sortValue === "oldest") { // else if om jag vill lägga till fler sorteringsalternativ
    todos.sort((a, b) => a.id - b.id);
  } // skulle kunna lägga till en sortering på t. ex. första bokstav eller något annat

  createTodo(); // uppdatera visningen
});