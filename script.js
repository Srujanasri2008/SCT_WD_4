let tasks =
JSON.parse(
localStorage.getItem("taskorbit")
) || [];

let currentFilter = "all";

const taskList =
document.getElementById("taskList");

const totalCount =
document.getElementById("totalCount");

const completedCount =
document.getElementById("completedCount");

const pendingCount =
document.getElementById("pendingCount");

const focusTask =
document.getElementById("focusTask");

const progressCircle =
document.getElementById("progressCircle");

const progressText =
document.getElementById("progressText");

function saveTasks(){
localStorage.setItem(
"taskorbit",
JSON.stringify(tasks)
);
}

function updateDashboard(){

const total = tasks.length;

const completed =
tasks.filter(
task => task.completed
).length;

const pending =
total - completed;

totalCount.textContent = total;
completedCount.textContent = completed;
pendingCount.textContent = pending;

const percentage =
total === 0
? 0
: Math.round(
(completed / total) * 100
);

progressText.textContent =
percentage + "%";

const circumference = 314;

progressCircle.style.strokeDashoffset =
circumference -
(circumference * percentage / 100);

const upcoming =
tasks
.filter(task =>
!task.completed &&
task.date
)
.sort((a,b)=>
(a.date+a.time)
.localeCompare(
b.date+b.time
)
)[0];

focusTask.textContent =
upcoming
? upcoming.title
: "No upcoming missions.";
}

function renderTasks(){

taskList.innerHTML = "";

const search =
document
.getElementById("searchInput")
.value
.toLowerCase();

let filtered = tasks.filter(task=>{

if(
search &&
!task.title
.toLowerCase()
.includes(search)
){
return false;
}

if(currentFilter==="pending"){
return !task.completed;
}

if(currentFilter==="completed"){
return task.completed;
}

if(currentFilter==="high"){
return task.priority==="High";
}

return true;

});

filtered.forEach(task=>{

const card =
document.createElement("div");

card.className =
`task ${task.priority.toLowerCase()}
${task.completed ? "completed" : ""}`;

card.innerHTML = `

<h3>${task.title}</h3>

<p>📅 ${task.date || "-"}</p>

<p>⏰ ${task.time || "-"}</p>

<p>Priority: ${task.priority}</p>

<div class="task-actions">

<button onclick="toggleTask(${task.id})">
${task.completed ? "Undo" : "Done"}
</button>

<button onclick="editTask(${task.id})">
Edit
</button>

<button onclick="deleteTask(${task.id})">
Delete
</button>

</div>

`;

taskList.appendChild(card);

});

updateDashboard();
saveTasks();
}

document
.getElementById("addBtn")
.addEventListener("click",()=>{

const title =
document
.getElementById("taskInput")
.value
.trim();

if(!title){
alert("Enter a task");
return;
}

tasks.push({

id:Date.now(),

title,

date:
document
.getElementById("dateInput")
.value,

time:
document
.getElementById("timeInput")
.value,

priority:
document
.getElementById("priorityInput")
.value,

completed:false

});

document
.getElementById("taskInput")
.value="";

renderTasks();

});

function toggleTask(id){

tasks = tasks.map(task=>{

if(task.id===id){

return {
...task,
completed:!task.completed
};

}

return task;

});

renderTasks();

}

function deleteTask(id){

tasks =
tasks.filter(
task => task.id !== id
);

renderTasks();

}

function editTask(id){

const task =
tasks.find(
task => task.id === id
);

const newTitle =
prompt(
"Edit task",
task.title
);

if(newTitle){

task.title =
newTitle.trim();

renderTasks();

}

}

window.toggleTask =
toggleTask;

window.deleteTask =
deleteTask;

window.editTask =
editTask;

document
.querySelectorAll(".filter")
.forEach(button=>{

button.addEventListener(
"click",
()=>{

document
.querySelectorAll(".filter")
.forEach(btn=>
btn.classList.remove(
"active"
)
);

button.classList.add(
"active"
);

currentFilter =
button.dataset.filter;

renderTasks();

});

});

document
.getElementById("searchInput")
.addEventListener(
"input",
renderTasks
);

document
.getElementById("themeToggle")
.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"light"
);

}
);

renderTasks();