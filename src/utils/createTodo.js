import { saveTodos } from "../utils/storage.js";
import { todos } from "../utils/todosArray.js";

export const createTodo = () => {
  const todoContainer = document.getElementById("todo-list");
  const doneContainer = document.getElementById("done-list");

  todoContainer.innerHTML = ""; // skriver över allt innan loopen
  doneContainer.innerHTML = "";

  let hasUnfinishedTask = false;
  

  for (let i = 0; i < todos.length; i++) {
    document.getElementById("textFromUser").value = "";
    const todoTextTag = document.createElement("li");
    const myCheckBox = document.createElement("input");

    todoTextTag.setAttribute("class", "list-group-item d-flex align-items-center");
    myCheckBox.setAttribute("type", "checkbox");
    myCheckBox.className = "form-check-input me-3 mt-0";
    myCheckBox.checked = todos[i].doneTask;

    todoTextTag.innerHTML = todos[i].todoText;
    todoTextTag.prepend(myCheckBox); // placerar checkbox före text

    if (todos[i].doneTask) {
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Ta Bort";
      deleteBtn.className = "btn btn-sm btn-danger ms-auto flex-shrink-0";

      deleteBtn.addEventListener("click", () => { // tar bort avklarade todos
        todos.splice(i, 1);
        saveTodos(todos); // spara ändringen i localStorage
        createTodo(); // uppdatera
      });

      todoTextTag.appendChild(deleteBtn);
      doneContainer.appendChild(todoTextTag);
    } else {
      hasUnfinishedTask = true;
      todoContainer.appendChild(todoTextTag);
    }

    myCheckBox.addEventListener("click", () => {
      todos[i].doneTask = myCheckBox.checked;
      saveTodos(todos);
      createTodo();
    });
  }

  if (!hasUnfinishedTask) { // kollar om listan är tom och skriver då ut emptyMessage
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = "Du har inget att göra än!";
    emptyMessage.className = "list-group-item text-center text-muted fst-italic";
    todoContainer.appendChild(emptyMessage);
  }
};