import "./style.css";
import { TodoTask } from "./models/TodoTask.js";

const handleSubmit = (e) => {
	e.preventDefault();

	const id = Date.now();
	const todoText = document.getElementById("textFromUser").value;
	const doneTask = false;

	const todo = new TodoTask(id, todoText, doneTask);

	todos.push(todo);

	localStorage.setItem("todos", JSON.stringify(todos));
	createTodo();
};

const todos = JSON.parse(localStorage.getItem("todos") || "[]");

const createTodo = () => {

	const todoContainer = document.getElementById("todo-list");
    const doneContainer = document.getElementById("done-list");

	todoContainer.innerHTML = "";
    doneContainer.innerHTML = "";

	for (let i = 0; i < todos.length; i++) {

        document.getElementById("textFromUser").value = "";
		const todoTextTag = document.createElement("li");
        const myCheckBox = document.createElement("input")
        todoTextTag.setAttribute("class", "list-group-item d-flex align-items-center");
        myCheckBox.setAttribute("type", "checkbox");
        myCheckBox.className = "form-check-input me-3 mt-0";
        myCheckBox.checked = todos[i].doneTask;

		todoTextTag.innerHTML = todos[i].todoText;

        todoTextTag.prepend(myCheckBox);
		//todoContainer.appendChild(todoTextTag);

        if (todos[i].doneTask) {
            
            // Skapa "ta bort"-knapp
			const deleteBtn = document.createElement("button");
			deleteBtn.textContent = "Ta Bort";
			deleteBtn.className = "btn btn-sm btn-danger ms-auto flex-shrink-0";

			// Lägg till knapp i li
			todoTextTag.appendChild(deleteBtn);

			// Lägg till event på knappen
			deleteBtn.addEventListener("click", () => {
				todos.splice(i, 1); // ta bort från arrayen
				localStorage.setItem("todos", JSON.stringify(todos));
				createTodo(); // uppdatera listan
			});


            doneContainer.appendChild(todoTextTag);
            console.log(todos[i].doneTask);

        } else {
            todoContainer.appendChild(todoTextTag);
        }
        myCheckBox.addEventListener("click", () => {
        
            todos[i].doneTask = myCheckBox.checked;
            localStorage.setItem("todos", JSON.stringify(todos));
            createTodo();
            
        });
	}
};

createTodo();

document.getElementById("todoForm").addEventListener("submit", handleSubmit);

document.getElementById("show-completed").addEventListener("click", (e) => {
  const doneList = document.getElementById("done-list");
  const btn = e.target;

  doneList.classList.toggle("visually-hidden");

    if (doneList.classList.contains("visually-hidden")) {
        btn.textContent = "Visa Slutförda"; //doneList.classList.toggle("shown");
    } else {
        btn.textContent = "Dölj Slutförda"; //doneList.classList.contains("shown");
    }
});