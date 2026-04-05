function addStudent(){

let name=document.getElementById("name").value;
let company=document.getElementById("company").value;

if(name=="" || company==""){
alert("Enter both fields");
return;
}

let container=document.getElementById("studentContainer");

let card=document.createElement("div");
card.className="card";

card.innerHTML="<h3>"+name+"</h3><p>Placed at "+company+"</p>";

container.appendChild(card);

document.getElementById("name").value="";
document.getElementById("company").value="";
}

function searchStudent(){

let input=document.getElementById("search").value.toLowerCase();
let cards=document.getElementsByClassName("card");

for(let i=0;i<cards.length;i++){
let text=cards[i].innerText.toLowerCase();

if(text.includes(input)){
cards[i].style.display="block";
}
else{
cards[i].style.display="none";
}
}
}

function loadStudents(){

fetch("students.json")
.then(res=>res.json())
.then(data=>{

let container=document.getElementById("studentContainer");

data.forEach(student=>{

let card=document.createElement("div");
card.className="card";

card.innerHTML="<h3>"+student.name+"</h3><p>Placed at "+student.company+"</p>";

container.appendChild(card);

});

});
}