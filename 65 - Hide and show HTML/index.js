const mybutton = document.getElementById("mybutton")
const myimage = document.getElementById("myimg")

mybutton.addEventListener("click", event => {

    if(myimage.style.display === "none")
    {
        myimage.style.display = "block";
        mybutton.textContent = "Hide";
    }
    else 
    {
        myimage.style.display = "none";
        mybutton.textContent = "Show";  
    }
})