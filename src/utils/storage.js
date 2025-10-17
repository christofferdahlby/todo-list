export const getTodos = () => {
  return JSON.parse(localStorage.getItem("todos") || "[]"); // omvandla string till listobjekt
};

export const saveTodos = (todos) => {
  localStorage.setItem("todos", JSON.stringify(todos)); // spara listobjekt som en string
};