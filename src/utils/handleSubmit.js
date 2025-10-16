import { TodoTask } from "../models/TodoTask.js";
import { saveTodos } from "../utils/storage.js";
import { todos } from "../utils/todosArray.js";
import { createTodo } from "../utils/createTodo.js";

export const handleSubmit = (e) => {
  e.preventDefault();

  const todoText = document.getElementById("textFromUser").value.trim(); // trim tar bort mellanslag före och efter texten
  if (!todoText) return; // förhindra tomma todos

  const todo = new TodoTask(Date.now(), todoText, false);
  todos.push(todo);

  saveTodos(todos);
  createTodo();
};