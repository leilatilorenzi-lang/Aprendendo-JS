
try
{
    const dividend = window.prompt("Enter a divident: ");
    const divisor = window.prompt("Enter a divisor: ");
    const result = dividend / divisor;

    if(divisor == 0)
    {
        throw new Error("You cant divide by 0");
    }
    
    console.log(result);
}
catch(error)
{
    console.error(error);
}

console.log("You have reached the end");