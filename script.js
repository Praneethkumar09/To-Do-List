let tasks=JSON.parse(localStorage.getItem("todo_tasks")||"[]");
let currentFilter="all";

function saveTasks(){
    localStorage.setItem("todo_tasks",JSON.stringify(tasks));
}

function render(){
    const list=document.getElementById("taskList");
    const empty=document.getElementById("emptyMessage");

    list.innerHTML="";

    const filtered=tasks.filter(task=>{
        if(currentFilter==="pending")return !task.done;
        if(currentFilter==="completed")return task.done;
        return true;
    });

    filtered.forEach(task=>{
        const index=tasks.indexOf(task);
        const li=document.createElement("li");

        const span=document.createElement("span");
        span.textContent=task.text;
        span.className=task.done?"done":"";
        span.onclick=()=>toggleTask(index);

        const actions=document.createElement("div");
        actions.className="actions";

        const edit=document.createElement("button");
        edit.textContent="Edit";
        edit.className="edit-btn";
        edit.onclick=()=>editTask(index);

        const del=document.createElement("button");
        del.textContent="Delete";
        del.className="del-btn";
        del.onclick=()=>deleteTask(index);

        actions.append(edit,del);
        li.append(span,actions);
        list.appendChild(li);
    });

    empty.style.display=filtered.length===0?"block":"none";

    document.getElementById("totalTasks").textContent=tasks.length;
    document.getElementById("pendingTasks").textContent=tasks.filter(t=>!t.done).length;
    document.getElementById("completedTasks").textContent=tasks.filter(t=>t.done).length;

    saveTasks();
}

function addTask(){
    const input=document.getElementById("taskInput");
    const text=input.value.trim();

    if(!text){
        alert("Please enter a task!");
        return;
    }

    tasks.push({text:text,done:false});
    input.value="";
    render();
}

function toggleTask(index){
    tasks[index].done=!tasks[index].done;
    render();
}

function deleteTask(index){
    tasks.splice(index,1);
    render();
}

function editTask(index){
    const updated=prompt("Edit your task:",tasks[index].text);

    if(updated!==null&&updated.trim()!==""){
        tasks[index].text=updated.trim();
        render();
    }
}

function filterTasks(filter,button){
    currentFilter=filter;

    document.querySelectorAll(".filter").forEach(btn=>{
        btn.classList.remove("active");
    });

    button.classList.add("active");
    render();
}

document.getElementById("taskInput").addEventListener("keydown",function(event){
    if(event.key==="Enter"){
        addTask();
    }
});

render();
