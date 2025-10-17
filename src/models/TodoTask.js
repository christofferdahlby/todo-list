export class TodoTask {

	id;
	todoText;
	doneTask;

	constructor(id, todoText, doneTask) {

	this.id = id;						// ge inlägg en tidstämpel för att kunna sortera
	this.todoText = todoText;			// inläggens text
	this.doneTask = doneTask			// boolean så jag kan checka om något eller klart eller ej
	}
}