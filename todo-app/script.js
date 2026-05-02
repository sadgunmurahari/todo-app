function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  let li = document.createElement("li");
  li.innerHTML = task + 
    `<button onclick="deleteTask(this)">Delete</button>
     <button onclick="completeTask(this)">Done</button>`;

  document.getElementById("taskList").appendChild(li);

  saveTasks();
}
function deleteTask(btn) {
  btn.parentElement.remove();
  saveTasks();
}
function completeTask(btn) {
  btn.parentElement.style.textDecoration = "line-through";
  saveTasks();
}
function saveTasks() {
  let tasks = document.getElementById("taskList").innerHTML;
  localStorage.setItem("tasks", tasks);
}

function loadTasks() {
  let saved = localStorage.getItem("tasks");
  if (saved) {
    document.getElementById("taskList").innerHTML = saved;
  }
}

loadTasks();