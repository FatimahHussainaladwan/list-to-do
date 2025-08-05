
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// اضافه
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;
  
  const li = document.createElement("li");


  const span = document.createElement("span");
  span.textContent = taskText;

  // delet
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.style.marginLeft = "10px";
  deleteBtn.style.backgroundColor = "#08942bff";
  deleteBtn.style.color = "white";

  deleteBtn.onclick = function () {
    taskList.removeChild(li);
  };

  
  li.appendChild(span);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = "";
}

taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});