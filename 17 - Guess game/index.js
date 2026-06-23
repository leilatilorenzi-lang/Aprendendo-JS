let guessbutton  = document.getElementById("guessbutton");
let resetbutton = document.getElementById("resetbutton");
let input = document.getElementById("input1");
let txtresultado = document.getElementById("p1");
let mynumberrandom = randomizer();

function randomizer()
{
    let randomnumber = Math.random() * 100;
    randomnumber = Math.round(randomnumber);
    return randomnumber
}

resetbutton.onclick = function()
{
    mynumberrandom = randomizer()
    txtresultado.textContent = " ";
}

guessbutton.onclick = function()
{
    const valordoinput = input.value;

    if(valordoinput < mynumberrandom)  {
        txtresultado.textContent = `muito baixo`;
    } 

    if(valordoinput > mynumberrandom) {
        txtresultado.textContent = `muito alto`;
    }
    
    if(valordoinput == mynumberrandom) {
        txtresultado.textContent = `você ganhou`;
    }

}


