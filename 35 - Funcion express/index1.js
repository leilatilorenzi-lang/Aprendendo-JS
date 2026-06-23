const numbers = [1, 2, 3, 4, 5, 6];

const squarts = numbers.map(function(element) {
    return Math.pow(element, 2);
});

console.log(squarts)