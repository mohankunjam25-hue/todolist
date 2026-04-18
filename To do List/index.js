const input = document.getElementById("inputTask");
const addBtn = document.getElementById("add");
const deleteBtn = document.getElementById("Delete");
const updateBtn = document.getElementById("Update");
const taskList = document.querySelector(".taskList");

let tasks = [];
let selectedIndex = -1;

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const div = document.createElement("div");
        div.innerText = task;
        div.style.cursor = "pointer";
        div.style.padding = "5px";

        if (index === selectedIndex) {
            div.style.background = "lightblue";
        }

        div.onclick = function () {
            selectedIndex = index;
            input.value = task;
            renderTasks();
        };

        taskList.appendChild(div);
    });
}

addBtn.onclick = function () {
    if (input.value.trim() !== "") {
        tasks.push(input.value);
        input.value = "";
        renderTasks();
    }
};

deleteBtn.onclick = function () {
    if (selectedIndex !== -1) {
        tasks.splice(selectedIndex, 1);
        selectedIndex = -1;
        input.value = "";
        renderTasks();
    }
};

updateBtn.onclick = function () {
    if (selectedIndex !== -1 && input.value.trim() !== "") {
        tasks[selectedIndex] = input.value;
        selectedIndex = -1;
        input.value = "";
        renderTasks();
    }
};