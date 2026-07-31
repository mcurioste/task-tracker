const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const message = document.getElementById("message");

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        message.textContent = "Please enter a task.";
        return;
    }

    createTaskElement(taskText);

    taskInput.value = "";
    message.textContent = "";
    taskInput.focus();
});

function createTaskElement(taskText) {
    const taskItem = document.createElement("li");
    taskItem.classList.add("task-item");

    const taskLabel = document.createElement("label");
    taskLabel.classList.add("task-label");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-button");

    checkbox.addEventListener("change", function () {
        taskItem.classList.toggle("completed", checkbox.checked);
    });

    deleteButton.addEventListener("click", function () {
        taskItem.remove();
    });

    taskLabel.appendChild(checkbox);
    taskLabel.appendChild(taskSpan);

    taskItem.appendChild(taskLabel);
    taskItem.appendChild(deleteButton);

    taskList.appendChild(taskItem);
}