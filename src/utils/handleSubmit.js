import { TodoTask } from "../models/TodoTask.js";

export const handleSubmit = (e) => {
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