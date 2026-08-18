let input = document.getElementById("input");
let button = document.getElementById("button");
let List = document.getElementById("todoList");
let template = document.getElementById("todoTemplate");
let todoList = [];
let nextId = 1;
function render() {
    List.innerHTML = "";
    todoList.forEach(function(todo) {
let clone = template.content.cloneNode(true);
       let li = clone.querySelector("li");
       let text = clone.querySelector(".todoText");
 li.dataset.id = todo.id;
text.textContent = todo.text;
List.appendChild(clone);
 });
}
button.addEventListener("click", function() {
    let value = input.value.trim();
    if (value === "") {
        return;
    }
    let todo = {
        id: nextId++,
        text: value
    };
    todoList.push(todo);
    input.value = "";
    render();
});
List.addEventListener("click", function(event) {
    let deleteButton = event.target.closest(".delete");
    if (deleteButton) {
        let li = deleteButton.closest("li");
        let id = Number(li.dataset.id);
        todoList = todoList.filter(function(todo) {
return todo.id !== id;
        });
     li.remove();
        return;
    }
    let editButton = event.target.closest(".edit");
    if (editButton) {
        let li = editButton.closest("li");
        let id = Number(li.dataset.id);
        let textElement = li.querySelector(".todoText");
        if (editButton.textContent === "Save") {
            let editInput = li.querySelector(".editInput");
            let newText = editInput.value.trim();
            if (newText === "") {
                return;
 }
     let todo = todoList.find(function(todo) {
 return todo.id === id;
 });
            todo.text = newText;
            textElement.textContent = newText;
            editInput.remove();
            textElement.style.display = "inline";
            editButton.textContent = "Edit";
        }
     else {
let currentText = textElement.textContent;
let editInput = document.createElement("input");
     editInput.className = "editInput";
    editInput.value = currentText;
textElement.style.display = "none";
    li.insertBefore(editInput, editButton);
    editButton.textContent = "Save";
        }
    }
});