const mybox = document.getElementById("myBox");



mybox.addEventListener("click", event => {
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = `OUCH 😡`
});

mybox.addEventListener("mouseover", event => {
    event.target.style.backgroundColor = "yellow";
    event.target.textContent = "Dont do that 😒"
});
mybox.addEventListener("mouseleave", event => {
    event.target.style.backgroundColor = "lightgreen";
    event.target.textContent = `click-me 😀`
});