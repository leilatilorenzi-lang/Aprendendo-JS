const myHeading = document.getElementById("myHeading");
myHeading.style.background = "Yellow";
myHeading.style.textAlign = "Center"

const h4Elements = document.getElementsByTagName("h4");
const liElements = document.getElementsByTagName("li")

for(let liElement of liElements)
{
    liElement.style.backgroundColor = "lime"
}