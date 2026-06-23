let numbers = [1, 2, 3, 4, 5, 6, 7]
const ages = [12, 15, 16, 19, 20, 29, 11, 43]
let evennumbers = numbers.filter(isEven);
let studants = ages.filter(School);
console.log(studants)


function isEven(element)
{
    return element % 2 == 0;
}
function School(element)
{
    if(element > 19 || element <= 14)
    {
        return false
    }
    return true 
}

