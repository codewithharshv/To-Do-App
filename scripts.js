 const inputBox = document.getElementById("input-box");
 const lists = document.getElementById("list-container");

 const btnAdd = document.querySelector(".btn")

 btnAdd.addEventListener("click",()=>{
    const note = inputBox.value;

    if(note ===''){
       return alert("Enter task");
    }
    else{
        addTask(note)
    }
       
 })

 lists.addEventListener("click",underline);
    

 function addTask(note){
     let li = document.createElement("li")
     li.innerText = note;
    lists.appendChild(li);

    

     let span =document.createElement("span");
     span.innerText = "\u00d7";
     li.appendChild(span);
    

     inputBox.value = ""
     saveData();
 }

 function underline(e){
    if(e.target.tagName ==="LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName ==="SPAN"){
        e.target.parentElement.remove();
        saveData();
    }

 } 

 function saveData(){
    localStorage.setItem("data",lists.innerHTML)
 }

 function showTask(){
    lists.innerHTML = localStorage.getItem("data");
 }

 showTask();
 