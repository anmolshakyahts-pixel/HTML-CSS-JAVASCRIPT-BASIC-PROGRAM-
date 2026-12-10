document.getElementById("reslt").onclick = function(){
    username = document.getElementById("my").value;
    document.getElementById("t").textContent=`Hello ${username}`;

}

let age = window.prompt("How old are you");
age =Number(age);
age+=1;
console.log(age);
