let taskList = document.getElementById("taskList");

window.onload = () => {
    let saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.forEach(t => addTaskToUI(t));
};

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();
    if (task === "") return;

    addTaskToUI(task);
    saveTask(task);

    input.value = "";
}

function addTaskToUI(task) {
    let li = document.createElement("li");
    li.textContent = task;

    li.onclick = () => {
        li.remove();
        deleteTask(task);
    };

    taskList.appendChild(li);
}

function saveTask(task) {
    let saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.push(task);
    localStorage.setItem("tasks", JSON.stringify(saved));
}

function deleteTask(task) {
    let saved = JSON.parse(localStorage.getItem("tasks"));
    saved = saved.filter(t => t !== task);
    localStorage.setItem("tasks", JSON.stringify(saved));
}
