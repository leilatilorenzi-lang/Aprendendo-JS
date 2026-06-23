const numeros = [];
const max = 6;
const min = 1;

document.getElementById("button1").onclick = function()
{
    randomizer(numeros, 3);
    document.getElementById("label1").textContent = numeros[0];
    document.getElementById("label2").textContent = numeros[1];
    document.getElementById("label3").textContent = numeros[2];
}

//just a array
function randomizer(array, limite)
{
    for(let i = 0; i != limite; i++)
    {
        array[i] = Math.floor(Math.random() * max) + min;
    }    
}
