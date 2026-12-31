"use strict";
// 2. Get HTML Elements
const taskNameInput = document.getElementById("taskName");
const dueDateInput = document.getElementById("dueDate");
const addTaskButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
// 3. Load Tasks from localStorage
let tasks = [];
const savedTasks = localStorage.getItem("tasks");
if (savedTasks) {
    try {
        const parsedTasks = JSON.parse(savedTasks);
        if (Array.isArray(parsedTasks)) {
            tasks = parsedTasks;
        }
    }
    catch {
        console.error("Could not load saved tasks.");
    }
}
// 4. Save Tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
// 5. Display Tasks
function displayTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = "task";
        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });
        // Task Information
        const taskInfo = document.createElement("div");
        taskInfo.className = "task-info";
        const taskTitle = document.createElement("span");
        taskTitle.textContent = task.name;
        if (task.completed) {
            taskTitle.classList.add("completed");
        }
        const date = document.createElement("small");
        date.textContent = `Due Date: ${task.dueDate}`;
        taskInfo.appendChild(taskTitle);
        taskInfo.appendChild(date);
        // Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter((t) => t.id !== task.id);
            saveTasks();
            displayTasks();
        });
        // Add Elements to List
        li.appendChild(checkbox);
        li.appendChild(taskInfo);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}
// 6. Add New Task
function addTask() {
    const name = taskNameInput.value.trim();
    const dueDate = dueDateInput.value;
    if (name === "" || dueDate === "") {
        alert("Please enter task name and due date!");
        return;
    }
    const newTask = {
        id: Date.now(),
        name: name,
        dueDate: dueDate,
        completed: false
    };
    tasks.push(newTask);
    saveTasks();
    displayTasks();
    // Clear Input Fields
    taskNameInput.value = "";
    dueDateInput.value = "";
}
// 7. Add Event Listener
addTaskButton.addEventListener("click", addTask);
// 8. Display Saved Tasks on Page Load
displayTasks();
//# sourceMappingURL=index.js.map