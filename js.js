let input = document.getElementById("input");
let btn = document.getElementById("btn");
let ul = document.getElementById("ul");
let deleteAllBtn = document.getElementById("deleteAllBtn");

deleteAllBtn.addEventListener("click", function () {
    ul.innerHTML = "";
});

btn.addEventListener("click", function(){

    let text = input.value;
    if (text==="") return;

    let li = document.createElement("li");
    li.textContent = text;
    ul.appendChild(li);

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent ="-";
    li.appendChild(deleteBtn);



   deleteBtn.addEventListener("click", function (){
   li.remove();
});

});



