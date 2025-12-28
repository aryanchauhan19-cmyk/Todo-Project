const addTodoBtn = document.getElementById("addTodoBtn");

const inputTag = document.getElementById("todoInput")

let todoText;

let todos = [];

let todoString = localStorage.getItem("todos")

if (todoString) {

    todos = JSON.parse(todoString)

}


addTodoBtn.addEventListener("click", () => {

    todoText = inputTag.value

    inputTag.value = ""

    let todo = {
        title: todoText,
        isCompleted: false

    }

    todos.push(todo)
    localStorage.setItem("todos", JSON.stringify(todos))
})