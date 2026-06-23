const numbers = [1, 2, 3, 4, 5];
const studants = ["Spongebob", "Patrick", "Squidward", "Sandy"]
const dates = ["2024-01-10", "2025-02-20", "2026-03-30"];

function sqr(element)
{
    return Math.pow(element, 2);
}

function upper(mytext)
{
    return mytext.toUpperCase();
}

function lower(mytext)
{
    return mytext.toLowerCase()
}

function formatdates(element)
{
    const parts = element.split("-");
    return `${parts[1]}/${parts[2]}/${parts[0]}`;
}

const formatedates = dates.map(formatdates)
console.log(formatedates);
