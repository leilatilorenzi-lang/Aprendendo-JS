let issubscribe = document.getElementById("checkbox");
let visabtn = document.getElementById("visabutton");
let Masterbtn = document.getElementById("Mastercardbutton");
let Paypalbtn = document.getElementById("Paypalbutton");

document.getElementById("mysubmit").onclick = function() 
{
    if(issubscribe.checked){
        document.getElementById("text1").textContent = "You are Subscribe";
    } 
    else {
        document.getElementById("text1").textContent = "You are NOT Subscribe";        
    }

    if(visabtn.checked) {
        document.getElementById("text2").textContent = "You choose visa Payment";
    }

    if(Masterbtn.checked) {
        document.getElementById("text2").textContent = "You choose Mastercard Payment";
    }

    if(Paypalbtn.checked) {
        document.getElementById("text2").textContent = "You choose Paypal Payment";
    }
}