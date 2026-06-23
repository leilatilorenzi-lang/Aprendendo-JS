let buttons = document.querySelectorAll(".mybuttons"); 

buttons.forEach(button => {
    button.addEventListener("click", event =>{
        event.target.style.backgroundColor = "Tomato";
    })
})