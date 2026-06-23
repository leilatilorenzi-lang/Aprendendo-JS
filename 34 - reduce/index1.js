const grades = [75, 50, 90, 80, 65, 95];
const maxiumum = grades.reduce(getMax);

function getMax(accumulator, element)
{
    return Math.max(accumulator, element);
}

console.log(maxiumum)