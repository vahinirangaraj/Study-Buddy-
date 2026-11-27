
const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");
const subjectInput = document.getElementById("subjectInput");
const dateInput = document.getElementById("dateInput");

const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const filterButtons = document.querySelectorAll(".filter");
let tasks = [];
let currentFilter = "all";
try {
    const savedTasks = JSON.parse(
        localStorage.getItem("studyBuddyTasks")
    );

    if (Array.isArray(savedTasks)) {
        tasks = savedTasks;
    }
} catch (error) {
    tasks = [];
}

// Save tasks in the browser
function saveTasks() {
    localStorage.setItem(
        "studyBuddyTasks",
        JSON.stringify(tasks)
    );
}

// Add a new task
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const task = {
        id: Date.now() + Math.random(),
        title: taskInput.value.trim(),
        subject: subjectInput.value,
        date: dateInput.value,
        completed: false
    };

    if (!task.title) {
        return;
    }

    tasks.push(task);

    saveTasks();

    taskForm.reset();

    renderTasks();

});

// Display tasks
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;

    });

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("done");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-check";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark task complete");

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();
            renderTasks();

        });

        const details = document.createElement("div");
        details.className = "task-details";

        const title = document.createElement("div");
        title.className = "task-title";
        title.textContent = task.title;

        const meta = document.createElement("div");
        meta.className = "task-meta";

        let taskInfo = task.subject;

        if (task.date) {

            const parts = task.date.split("-");

            const formattedDate = new Date(
                Number(parts[0]),
                Number(parts[1]) - 1,
                Number(parts[2])
            ).toLocaleDateString();

            taskInfo += " • Due: " + formattedDate;

        }

        meta.textContent = taskInfo;

        details.appendChild(title);
        details.appendChild(meta);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            renderTasks();

        });

        li.appendChild(checkbox);
        li.appendChild(details);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

    
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    
    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = tasks.length - completed;

}


filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();

    });

});

renderTasks();
