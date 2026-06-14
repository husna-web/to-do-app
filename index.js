const taskInput = document.getElementById("taskInput"); 
const addBtn = document.getElementById("addTaskButton"); 
const clearBtn = document.getElementById("clearTasksButton");
 const list = document.getElementById("taskList");
 // Add Task
 addBtn.onclick = function () { 
    if (taskInput.value.trim() === "") return;
     
    const li = document.createElement("li"); 
    let ol=document.querySelector("ol");
    ol.style.textAlign="center";
    ol.style.marginTop="20px";
    ol.style.fontSize="20px";

    ol.style.listStylePosition="inside";
 
     li.textContent = taskInput.value; 
     
     const delBtn = document.createElement("button"); 

     delBtn.onclick = function () { 
        li.remove();
     }; 
     li.appendChild(delBtn); 
     list.appendChild(li); 
    taskInput.value = ""; }; 
         
    // Clear ONLY ONE task per click 
    clearTasksButton.onclick = function (){ 
        if (list.lastElementChild) {
             list.removeChild(list.lastElementChild); 
            } else { alert("No tasks left!"); }
         } ;