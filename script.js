const input = document.getElementById("taskInput");

const addBtn = document.querySelector("#addBtn");

const taskList = document.getElementById("taskList");

//=============================
// Event Listener
//=============================

function addTask(){
    const task = input.value;
    if(task.trim()==""){
     alert("please enter a task");
     return;
    }
    const li = document.createElement("li");
    const textSpan= document.createElement("span");
    const actions= document.createElement("div");
    const deleteBtn = document.createElement("button");
    const completeBtn = document.createElement("button");

    //Add icon to complete button
    deleteBtn.innerHTML = 'X';
    completeBtn.innerHTML = '<i class="fa-solid fa-check"></i> Complete';

    textSpan.textContent = task;
    li.appendChild(textSpan);
    li.classList.add("task");
   
    actions.classList.add("actions");
     actions.appendChild(deleteBtn);
     actions.appendChild(completeBtn);

    li.appendChild(actions);
    deleteBtn.addEventListener("click", function() {
    li.remove();
    updateProgress();
});
    completeBtn.addEventListener("click", function() {
        li.classList.toggle("completed");
        updateProgress();
        setTimeout(function() {
            li.remove();
            updateProgress();
        },(1000*60*60));
    });
   taskList.appendChild(li);

updateProgress();
input.value = "";
input.focus();
}


addBtn.addEventListener("click", addTask);
//==========================
// Enter key functionality
//==========================

input.addEventListener("keydown", function(event) {
 if(event.key ==="Enter"){
    addTask();

 }});
//=============================
//Progress bar functionality
//=============================

const progressFill =document.getElementById("progressFill");
const progressText=document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");

function updateProgress(){
    const tasks = document.querySelectorAll(".task");
    const completedTasks = document.querySelectorAll(".task.completed");
    const totalTasks = tasks.length;
    const completedCount = completedTasks.length;

    const progress = totalTasks === 0 ? 0 : (completedCount / totalTasks)*100;

    progressFill.style.width = progress + "%";
    progressText.textContent = `${completedCount}/${totalTasks} Completed`;
    progressPercent.textContent=`${Math.round(progress)}%`;
    console.log(progress);
console.log(progressFill.style.width);
}