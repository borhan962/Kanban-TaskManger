"use strict";
const addBtn = document.getElementById("add-task-btn");
const modal = document.getElementById("modal-overlay");
const todoContainer = document.getElementById("tasks-todo");
const inProgressContainer = document.getElementById("tasks-in-progress");
const completedContainer = document.getElementById("tasks-completed");
let editTaskId = null;
const modalTitle = document.getElementById("modal-title");
const modalIcon = document.getElementById("modal-icon");
const submitBtnText = document.getElementById("submit-btn-text");
const submitBtnIcon = document.querySelector("#submit-btn i");
const cancelbtn = document.getElementById("cancel-btn");
const dateError = document.getElementById("date-error");
addBtn === null || addBtn === void 0 ? void 0 : addBtn.addEventListener("click", () => {
    modal === null || modal === void 0 ? void 0 : modal.classList.remove("hidden");
    modal === null || modal === void 0 ? void 0 : modal.classList.add("flex");
    resetFormToAdd();
});
const closeBtn = document.getElementById("close-modal-btn");
closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.addEventListener("click", () => {
    modal === null || modal === void 0 ? void 0 : modal.classList.add("hidden");
    modal === null || modal === void 0 ? void 0 : modal.classList.remove("flex");
    resetFormToAdd();
});
cancelbtn === null || cancelbtn === void 0 ? void 0 : cancelbtn.addEventListener("click", () => {
    modal === null || modal === void 0 ? void 0 : modal.classList.add("hidden");
    modal === null || modal === void 0 ? void 0 : modal.classList.remove("flex");
    resetFormToAdd();
});
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
const taskInput = document.getElementById("task-title");
const titleError = document.getElementById("title-error");
const taskpriority = document.getElementById("task-priority");
const taskduedate = document.getElementById("task-due-date");
const taskdescription = document.getElementById("task-description");
taskInput === null || taskInput === void 0 ? void 0 : taskInput.addEventListener("input", () => {
    if (taskInput.value !== "") {
        titleError.classList.add("hidden");
        taskInput.classList.remove("border-red-500", "focus:ring-red-500", "focus:border-red-500");
        taskInput.classList.add("focus:ring-indigo-500", "focus:border-indigo-500");
    }
});
taskduedate === null || taskduedate === void 0 ? void 0 : taskduedate.addEventListener("change", () => {
    const dateError = document.getElementById("date-error");
    if (taskduedate.value) {
        const selectedDate = new Date(taskduedate.value);
        selectedDate.setHours(0, 0, 0, 0);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate >= today) {
            dateError.classList.add("hidden");
            taskduedate.classList.remove("border-red-500", "focus:ring-red-500", "focus:border-red-500");
            taskduedate.classList.add("focus:ring-indigo-500", "focus:border-indigo-500");
        }
    }
    else {
        dateError.classList.add("hidden");
        taskduedate.classList.remove("border-red-500", "focus:ring-red-500", "focus:border-red-500");
        taskduedate.classList.add("focus:ring-indigo-500", "focus:border-indigo-500");
    }
});
const taskbtn = document.getElementById("submit-btn");
taskbtn === null || taskbtn === void 0 ? void 0 : taskbtn.addEventListener("click", (e) => {
    e.preventDefault();
    const isSuccess = addTask();
    if (isSuccess) {
        displayAll();
        clearInputs();
        resetFormToAdd();
        modal === null || modal === void 0 ? void 0 : modal.classList.add("hidden");
        modal === null || modal === void 0 ? void 0 : modal.classList.remove("flex");
    }
});
function addTask() {
    let isValid = true;
    if (taskInput.value === "") {
        titleError.classList.remove("hidden");
        taskInput.classList.remove("focus:ring-indigo-500", "focus:border-indigo-500");
        taskInput.classList.add("border-red-500", "focus:ring-red-500", "focus:border-red-500");
        isValid = false;
    }
    else {
        titleError.classList.add("hidden");
        taskInput.classList.remove("border-red-500", "focus:ring-red-500", "focus:border-red-500");
        taskInput.classList.add("focus:ring-indigo-500", "focus:border-indigo-500");
    }
    const dateError = document.getElementById("date-error");
    const dueDateInput = taskduedate;
    if (dueDateInput === null || dueDateInput === void 0 ? void 0 : dueDateInput.value) {
        const selectedDate = new Date(dueDateInput.value);
        selectedDate.setHours(0, 0, 0, 0);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
            dateError.textContent = "Due date cannot be in the past";
            dateError.classList.remove("hidden");
            taskduedate === null || taskduedate === void 0 ? void 0 : taskduedate.classList.remove("focus:ring-indigo-500", "focus:border-indigo-500");
            taskduedate === null || taskduedate === void 0 ? void 0 : taskduedate.classList.add("border-red-500", "focus:ring-red-500", "focus:border-red-500");
            isValid = false;
        }
        else {
            dateError.classList.add("hidden");
            taskduedate === null || taskduedate === void 0 ? void 0 : taskduedate.classList.remove("border-red-500", "focus:ring-red-500", "focus:border-red-500");
            taskduedate === null || taskduedate === void 0 ? void 0 : taskduedate.classList.add("focus:ring-indigo-500", "focus:border-indigo-500");
        }
    }
    else {
        dateError.classList.add("hidden");
        taskduedate === null || taskduedate === void 0 ? void 0 : taskduedate.classList.remove("border-red-500", "focus:ring-red-500", "focus:border-red-500");
        taskduedate === null || taskduedate === void 0 ? void 0 : taskduedate.classList.add("focus:ring-indigo-500", "focus:border-indigo-500");
    }
    if (!isValid)
        return false;
    if (editTaskId) {
        const task = tasks.find((t) => t.id === editTaskId);
        if (task) {
            task.tasktitle = taskInput.value;
            task.taskpriority = taskpriority.value;
            task.taskduedate = taskduedate.value || "No date";
            task.taskdescription = taskdescription.value || "";
        }
    }
    else {
        const task = {
            id: "task-" + Date.now() + "-" + Math.random().toString(36).substring(2, 6),
            tasktitle: taskInput.value,
            taskpriority: taskpriority.value,
            taskduedate: taskduedate.value || "No date",
            taskdescription: taskdescription.value || "",
            status: "todo",
            createdAt: new Date().toLocaleString()
        };
        tasks.push(task);
    }
    localStorage.setItem("tasks", JSON.stringify(tasks));
    return true;
}
submitBtnText === null || submitBtnText === void 0 ? void 0 : submitBtnText.addEventListener("click", () => {
    if (taskInput.value.trim() === "" || taskduedate.value.trim() === "") {
        titleError.classList.remove("hidden");
        taskInput.classList.remove("focus:ring-indigo-500", "focus:border-indigo-500");
        taskInput.classList.add("border-red-500", "focus:ring-red-500", "focus:border-red-500");
        dateError.classList.remove("hidden");
        taskduedate.classList.remove("focus:ring-indigo-500", "focus:border-indigo-500");
        taskduedate.classList.add("border-red-500", "focus:ring-red-500", "focus:border-red-500");
        return;
    }
    else {
        titleError.classList.add("hidden");
        taskInput.classList.remove("border-red-500", "focus:ring-red-500", "focus:border-red-500");
        taskInput.classList.add("focus:ring-indigo-500", "focus:border-indigo-500");
        dateError.classList.add("hidden");
        taskduedate.classList.remove("border-red-500", "focus:ring-red-500", "focus:border-red-500");
        taskduedate.classList.add("focus:ring-indigo-500", "focus:border-indigo-500");
    }
});
function displayAll() {
    displayToDo();
    displayInProgress();
    displayCompleted();
    countToDoTasks();
    countInProgressTasks();
    countCompletedTasks();
}
function getPriorityColor(priority) {
    switch (priority) {
        case "high":
            return "bg-red-300";
        case "medium":
            return "bg-amber-100";
        case "low":
            return "bg-green-500";
        default:
            return "bg-gray-500";
    }
}
function getPriorityTextColor(priority) {
    switch (priority) {
        case "high":
            return "text-red-500";
        case "medium":
            return "text-yellow-500";
        case "low":
            return "text-green-800";
        default:
            return "text-gray-500";
    }
}
function dotColor(priority) {
    switch (priority) {
        case "high":
            return "bg-red-800";
        case "medium":
            return "bg-yellow-500";
        case "low":
            return "bg-green-800";
        default:
            return "bg-gray-500";
    }
}
function displayToDo() {
    const todoTasks = tasks.filter((t) => t.status === "todo");
    let cartoona = "";
    if (todoTasks.length === 0) {
        todoContainer.innerHTML = `
      <div class="flex flex-col items-center justify-center py-12 text-slate-400">
        <i class="fa-regular fa-folder-open text-4xl mb-3 opacity-50"></i>
        <p class="text-sm">No tasks yet</p>
        <p class="text-xs mt-1">Click + to add one</p>
      </div>
    `;
        return;
    }
    for (let i = 0; i < todoTasks.length; i++) {
        cartoona += `<div class="group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200" data-task-id="${todoTasks[i].id}">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-slate-300"></span>
            <span class="text-[10px] font-medium text-slate-400 uppercase tracking-wider">#00${i + 1}</span>
          </div>
          <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="${todoTasks[i].id}" title="Edit task">
              <i class="fa-solid fa-pen text-xs pointer-events-none"></i>
            </button>
            <button class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="${todoTasks[i].id}" title="Delete task">
              <i class="fa-solid fa-trash-can text-xs pointer-events-none"></i>
            </button>
          </div>
        </div>

        <h3 class="font-semibold text-slate-800 mb-2 leading-snug">${todoTasks[i].tasktitle}</h3>

        <p class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2">
            ${todoTasks[i].taskdescription || "No description"}
          </p>

        <div class="flex flex-wrap items-center gap-2 mb-4">
          <span class="${getPriorityColor(todoTasks[i].taskpriority)} ${getPriorityTextColor(todoTasks[i].taskpriority)} text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide">
            <span class="w-1.5 h-1.5 rounded-full ${dotColor(todoTasks[i].taskpriority)}"></span>
            ${todoTasks[i].taskpriority}
          </span>
        </div>

        <div class="flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100">
          <div class="flex items-center gap-1.5">
            <i class="fa-regular fa-calendar"></i>
            <span>${todoTasks[i].taskduedate}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <i class="fa-regular fa-clock"></i>
            <span>${todoTasks[i].createdAt || "Today"}</span>
          </div>
        </div>
        
        <div class="flex flex-wrap gap-2">
          <button class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200" data-task-id="${todoTasks[i].id}" data-status="in-progress">
            <i class="fa-solid fa-play pointer-events-none"></i> <span>Start</span>
          </button>
          <button class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200" data-task-id="${todoTasks[i].id}" data-status="completed">
            <i class="fa-solid fa-check pointer-events-none"></i> <span>Complete</span>
          </button>
        </div>
      </div>`;
    }
    todoContainer.innerHTML = cartoona;
}
function displayInProgress() {
    const inProgressTasks = tasks.filter((t) => t.status === "in-progress");
    let cartoona = "";
    if (inProgressTasks.length === 0) {
        inProgressContainer.innerHTML = `
      <div class="flex flex-col items-center justify-center py-12 text-slate-400">
        <i class="fa-regular fa-folder-open text-4xl mb-3 opacity-50"></i>
        <p class="text-sm">No tasks in progress</p>
        <p class="text-xs mt-1">Start a task to see it here</p>
      </div>
    `;
        return;
    }
    for (let i = 0; i < inProgressTasks.length; i++) {
        cartoona += `<div class="group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200" data-task-id="${inProgressTasks[i].id}">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-amber-500"></span>
            <span class="text-[10px] font-medium text-slate-400 uppercase tracking-wider">#00${i + 1}</span>
          </div>
          <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="${inProgressTasks[i].id}" title="Edit task">
              <i class="fa-solid fa-pen text-xs pointer-events-none"></i>
            </button>
            <button class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="${inProgressTasks[i].id}" title="Delete task">
              <i class="fa-solid fa-trash-can text-xs pointer-events-none"></i>
            </button>
          </div>
        </div>

        <h3 class="font-semibold text-slate-800 mb-2 leading-snug">${inProgressTasks[i].tasktitle}</h3>

        <p class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2">
            ${inProgressTasks[i].taskdescription || "No description"}
          </p>

        <div class="flex flex-wrap items-center gap-2 mb-4">
          <span class="${getPriorityColor(inProgressTasks[i].taskpriority)} ${getPriorityTextColor(inProgressTasks[i].taskpriority)} text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide">
            <span class="w-1.5 h-1.5 rounded-full ${dotColor(inProgressTasks[i].taskpriority)}"></span>
            ${inProgressTasks[i].taskpriority}
          </span>
        </div>

        <div class="flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100">
          <div class="flex items-center gap-1.5">
            <i class="fa-regular fa-calendar"></i>
            <span>${inProgressTasks[i].taskduedate}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <i class="fa-regular fa-clock"></i>
            <span>${inProgressTasks[i].createdAt || "Today"}</span>
          </div>
        </div>
        
        <div class="flex flex-wrap gap-2">
          <button class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-700" data-task-id="${inProgressTasks[i].id}" data-status="todo">
            <i class="fa-solid fa-arrow-rotate-left pointer-events-none"></i> <span>To Do</span>
          </button>
          <button class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200" data-task-id="${inProgressTasks[i].id}" data-status="completed">
            <i class="fa-solid fa-check pointer-events-none"></i> <span>Complete</span>
          </button>
        </div>
      </div>`;
    }
    inProgressContainer.innerHTML = cartoona;
}
function displayCompleted() {
    const completedTasks = tasks.filter((t) => t.status === "completed");
    let cartoona = "";
    if (completedTasks.length === 0) {
        completedContainer.innerHTML = `
      <div class="flex flex-col items-center justify-center py-12 text-slate-400">
        <i class="fa-regular fa-folder-open text-4xl mb-3 opacity-50"></i>
        <p class="text-sm">No tasks completed</p>
        <p class="text-xs mt-1">Complete a task to see it here</p>
      </div>
    `;
        return;
    }
    for (let i = 0; i < completedTasks.length; i++) {
        cartoona += `<div class="group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200" data-task-id="${completedTasks[i].id}">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span class="text-[10px] font-medium text-slate-400 uppercase tracking-wider">#00${i + 1}</span>
          </div>
          <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="${completedTasks[i].id}" title="Edit task">
              <i class="fa-solid fa-pen text-xs pointer-events-none"></i>
            </button>
            <button class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors" data-task-id="${completedTasks[i].id}" title="Delete task">
              <i class="fa-solid fa-trash-can text-xs pointer-events-none"></i>
            </button>
          </div>
        </div>

        <h3 class="font-semibold text-slate-800 mb-2 leading-snug line-through">${completedTasks[i].tasktitle}</h3>

        <p class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2">
            ${completedTasks[i].taskdescription || "No description"}
          </p>

        <div class="flex flex-wrap items-center gap-2 mb-4">
          <span class="${getPriorityColor(completedTasks[i].taskpriority)} ${getPriorityTextColor(completedTasks[i].taskpriority)} text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide">
            <span class="w-1.5 h-1.5 rounded-full ${dotColor(completedTasks[i].taskpriority)}"></span>
            ${completedTasks[i].taskpriority}
          </span>
          <span class="bg-green-200 text-green-800 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide">
            <span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            Done
          </span>
        </div>

        <div class="flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100">
          <div class="flex items-center gap-1.5">
            <i class="fa-regular fa-calendar"></i>
            <span>${completedTasks[i].taskduedate}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <i class="fa-regular fa-clock"></i>
            <span>${completedTasks[i].createdAt || "Today"}</span>
          </div>
        </div>
        
        <div class="flex flex-wrap gap-2">
          <button class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-700" data-task-id="${completedTasks[i].id}" data-status="todo">
            <i class="fa-solid fa-arrow-rotate-left pointer-events-none"></i> <span>To Do</span>
          </button>
          <button class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200" data-task-id="${completedTasks[i].id}" data-status="in-progress">
            <i class="fa-solid fa-play pointer-events-none"></i> <span>Start</span>
          </button>
        </div>
      </div>`;
    }
    completedContainer.innerHTML = cartoona;
}
function clearInputs() {
    taskInput.value = "";
    taskpriority.value = "medium";
    taskduedate.value = "";
    taskdescription.value = "";
}
function resetFormToAdd() {
    editTaskId = null;
    if (modalTitle)
        modalTitle.textContent = "Create New Task";
    if (modalIcon)
        modalIcon.className = "fa-solid fa-plus-circle text-indigo-500";
    if (submitBtnText)
        submitBtnText.textContent = "Add Task";
    if (submitBtnIcon)
        submitBtnIcon.className = "fa-solid fa-plus";
    clearInputs();
}
function openEditModal(taskId) {
    const task = tasks.find((t) => t.id === taskId);
    if (!task)
        return;
    taskInput.value = task.tasktitle;
    taskpriority.value = task.taskpriority;
    taskduedate.value = task.taskduedate;
    taskdescription.value = task.taskdescription;
    if (modalTitle)
        modalTitle.textContent = "Edit Task";
    if (modalIcon)
        modalIcon.className = "fa-solid fa-pen text-indigo-500";
    if (submitBtnText)
        submitBtnText.textContent = "Update Task";
    if (submitBtnIcon)
        submitBtnIcon.className = "fa-solid fa-pen";
    editTaskId = taskId;
    modal === null || modal === void 0 ? void 0 : modal.classList.remove("hidden");
    modal === null || modal === void 0 ? void 0 : modal.classList.add("flex");
}
function countToDoTasks() {
    const todoCount = tasks.filter((t) => t.status === "todo").length;
    const todocount = document.querySelector('[data-status="todo"] .flex-1 p');
    if (todocount) {
        todocount.textContent = `${todoCount} tasks`;
    }
}
function countInProgressTasks() {
    const inProgressCount = tasks.filter((t) => t.status === "in-progress").length;
    const inProgressCountEl = document.querySelector('[data-status="in-progress"] .flex-1 p');
    if (inProgressCountEl) {
        inProgressCountEl.textContent = `${inProgressCount} tasks`;
    }
}
function countCompletedTasks() {
    const completedCount = tasks.filter((t) => t.status === "completed").length;
    const completedCountEl = document.querySelector('[data-status="completed"] .flex-1 p');
    if (completedCountEl) {
        completedCountEl.textContent = `${completedCount} tasks`;
    }
}
document.addEventListener("click", (e) => {
    const target = e.target;
    const editBtn = target.closest(".edit-btn");
    if (editBtn) {
        const taskId = editBtn.getAttribute("data-task-id");
        if (taskId) {
            openEditModal(taskId);
        }
    }
    const deleteBtn = target.closest(".delete-btn");
    if (deleteBtn) {
        const taskId = deleteBtn.getAttribute("data-task-id");
        if (taskId) {
            tasks = tasks.filter((t) => t.id !== taskId);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            displayAll();
        }
    }
    const statusBtn = target.closest(".status-btn");
    if (statusBtn) {
        const taskId = statusBtn.getAttribute("data-task-id");
        const newStatus = statusBtn.getAttribute("data-status");
        if (taskId && newStatus) {
            const task = tasks.find((t) => t.id === taskId);
            if (task) {
                task.status = newStatus;
                localStorage.setItem("tasks", JSON.stringify(tasks));
                displayAll();
            }
        }
    }
});
displayAll();
