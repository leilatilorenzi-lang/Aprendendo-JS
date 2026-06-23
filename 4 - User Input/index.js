let username;
//username = window.prompt("Type your username: ");
//window.alert(`Your user name is: ${username}`);

let usernameinput;

document.getElementById("Mysubmit").onclick = function() {
    usernameinput = document.getElementById("Mytext").value;
    document.getElementById("p1").textContent = `Welcome ${usernameinput}`;
}