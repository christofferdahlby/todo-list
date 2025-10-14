import "./style.css";
import { TodoTask } from "./models/TodoTask.js";

/* const handleClick = (todo) => {
	console.log(todo);
}; */

const handleSubmit = (e) => {
	e.preventDefault();

	const id = Date.now();
	const todoText = document.getElementById("textFromUser").value;
	const doneTask = false;

	const todo = new TodoTask(id, todoText, doneTask);

	todos.push(todo);

	localStorage.setItem("todos", JSON.stringify(todos));


    //console.log(textFromUser.value);
	createTodo();
};

const todos = JSON.parse(localStorage.getItem("todos") || "[]");

const createTodo = () => {

	const todoContainer = document.getElementById("todo-list");
    const doneContainer = document.getElementById("done-list");

	todoContainer.innerHTML = "";
    doneContainer.innerHTML = "";

	for (let i = 0; i < todos.length; i++) {
		// const todoDiv = document.createElement("div"); // oklart?

		const todoTextTag = document.createElement("li");
        const myCheckBox = document.createElement("input")
        myCheckBox.setAttribute("type", "checkbox");
        myCheckBox.className = "checkbox";
        //myRadioButton.className = "radio-button";
        myCheckBox.checked = todos[i].doneTask;

        
		todoTextTag.innerHTML = todos[i].todoText;

        todoTextTag.prepend(myCheckBox);
		//todoContainer.appendChild(todoTextTag);

        if (todos[i].doneTask) {
            doneContainer.appendChild(todoTextTag);
            console.log(todos[i].doneTask);

        } else {
            todoContainer.appendChild(todoTextTag);
        }
        myCheckBox.addEventListener("click", () => {
        //handleClick(todos[i]);
            todos[i].doneTask = myCheckBox.checked;
            localStorage.setItem("todos", JSON.stringify(todos));
            createTodo();
            

        });

	}
};

createTodo();

		
document.getElementById("todoForm").addEventListener("submit", handleSubmit);

document.getElementById("show-completed").addEventListener("click", () => {
  const doneList = document.getElementById("done-list");
  //doneList.classList.contains("hidden") lägg till klassen .hidden 
    if (doneList.classList.contains("hidden")) {
        doneList.classList.toggle("shown");
    } else {
        doneList.classList.contains("shown");
    }

  /* if (doneList.style.display === "none") {
    doneList.style.display = "block";
  } else {
    doneList.style.display = "none"
  } */
});