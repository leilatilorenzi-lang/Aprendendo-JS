let userTemperature = document.getElementById("input1");
let CelToFeh = document.getElementById("celciusradio");
let FehtoCel = document.getElementById("fahrenheitradio");
let converterbutton = document.getElementById("submitbutton");
let resultText = document.getElementById("finaltemperature");

converterbutton.onclick = function()
{
    let valorusuario = userTemperature.value;
    
    if(CelToFeh.checked) {
        fehrenheit = (valorusuario*1.8) + 32;
        resultText.textContent = fehrenheit;
    }

    if(FehtoCel.checked) {
        celcius = (valorusuario - 32) / 1.8;
        resultText.textContent = celcius;
    }

}