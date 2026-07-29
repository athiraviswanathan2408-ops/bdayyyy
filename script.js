function checkPassword(){

let pass=document.getElementById("password").value;

let robot=document.getElementById("robot");

if(pass==="arshad" && robot.checked){

window.location.href="question.html";

}
else{

alert("Wrong password or verify that you're not a robot!");

}

}
function yes(){
    window.location.href = "goodboy.html";
}

function noPage(){
    window.location.href = "no.html";
}