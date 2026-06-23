let age = window.prompt("how old are you?");
age = Number(age);

if (!isNaN(age))
{
    age += 1;
    console.log(age);
}
else 
{
    window.alert("Please enter a valid number");
}


