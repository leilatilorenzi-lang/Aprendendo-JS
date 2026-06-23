const numbers = [1, 2, 3, 4, 5, 6];
const squares = numbers.map((element) => Math.pow(element, 2))
const evenNumbers = numbers.filter((element) => element % 2 == 0);
const total = numbers.reduce((element, value) => element + value)

console.log(squares);
console.log(evenNumbers);
console.log(total);