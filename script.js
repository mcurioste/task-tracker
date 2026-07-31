const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const message = document.getElementById("message");
const clearCompletedButton = document.getElementById(
    "clear-completed-button"
    );

let tasks = loadTasks();

renderTasks();

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        message.textContent = "Please enter a task.";
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    message.textContent = "";
    taskInput.focus();
});

clearCompletedButton.addEventListener("click", function () {
    tasks = tasks.filter(function (task) {
        return task.completed === false;
    });

    saveTasks();
    renderTasks();
});

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function (task) {
        const taskItem = document.createElement("li");
        taskItem.classList.add("task-item");

        if (task.completed) {
            taskItem.classList.add("completed");
        }

        const taskLabel = document.createElement("label");
        taskLabel.classList.add("task-label");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const taskSpan = document.createElement("span");
        taskSpan.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-button");

        checkbox.addEventListener("change", function () {
            task.completed = checkbox.checked;

            saveTasks();
            renderTasks();
        });

        deleteButton.addEventListener("click", function () {
            tasks = tasks.filter(function (currentTask) {
                return currentTask.id !== task.id;
            });

            saveTasks();
            renderTasks();
        });

        taskLabel.appendChild(checkbox);
        taskLabel.appendChild(taskSpan);

        taskItem.appendChild(taskLabel);
        taskItem.appendChild(deleteButton);

        taskList.appendChild(taskItem);
    });
}

function saveTasks() {
    const tasksAsText = JSON.stringify(tasks);

    localStorage.setItem("tasks", tasksAsText);
}

function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks === null) {
        return [];
    }

    return JSON.parse(savedTasks);
}