const newh1 = document.createElement("h1");
newh1.textContent = `I like pizza`;
newh1.id = "myh1";
newh1.style.color = "Tomato";
newh1.style.textAlign = "center";

// document.body.prepend(newh1);
//document.body.append(newh1);
// document.getElementById("box1").append(newh1);

// const box2 = document.getElementById("box2");
// document.body.insertBefore(newh1, box2)

const boxes = document.querySelectorAll(".box");

boxes.forEach(box => {
    const h1test = document.createElement("h1");
    h1test.textContent = `I like pizza`;
    h1test.id = "myh1";
    h1test.style.color = "Tomato";
    h1test.style.textAlign = "center";

    box.appendChild(h1test)
})

const allboxes = Array.from(document.getElementsByClassName("box"));

allboxes.forEach(box => {
    box.removeChild(document.getElementById("myh1"))
})
