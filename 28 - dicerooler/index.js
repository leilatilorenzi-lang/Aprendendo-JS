function rolldice()
{
    const numberofdices = document.getElementById("userinput");
    const result = document.getElementById("outputdices");
    const dicediv = document.getElementById("diceimages");
    let arrayDicesValue = []
    let images = [];

    for(let i = numberofdices.value - 1; i >= 0; --i) 
    {
        let randomnumber = (Math.random() * 6) + 1;
        randomnumber = Math.floor(randomnumber);
        arrayDicesValue.push(randomnumber);
        images.push(`<img src="images/${randomnumber}.png">`);
    }
    result.textContent = `Dice: ${arrayDicesValue.join(", ")}`
    dicediv.innerHTML = images.join('');
}

