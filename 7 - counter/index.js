let number = 0;
const increasebutton = document.getElementById("addnumber");
const decreasebutton = document.getElementById("reducenumber"); 
const resetbutton = document.getElementById("reset");

increasebutton.onclick = function()
{
    number++;
    document.getElementById("counter").textContent = number;
}

decreasebutton.onclick = function()
{
    number--;
    document.getElementById("counter").textContent = number;
}
resetbutton.onclick = function()
{
    number = 0;
    document.getElementById("counter").textContent = number;
}