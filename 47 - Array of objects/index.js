const fruits = [{name: "Apple", color: "Red", calories: 95},
                {name: "Orange", color: "Orange", calories: 45}, 
                {name: "Banana", color: "Yellow", calories: 105},
                {name: "Coconut", color: "White", calories: 159},
                {name: "Pineapple", color: "Yellow", calories: 37}];

                

fruits.push({name: "Grapes", color: "Purple", calories: 62 });
fruits.forEach(fruit => console.log(fruit.name));
const fruitsnames = fruits.map(fruit => fruit.name);

const yellowfruits = fruits.filter(fruit => fruit.color == "Yellow");
//console.log(yellowfruits);

const maxFruit = fruits.reduce((max, fruit) => fruit.calories > max.calories? fruit : max);

console.log(maxFruit);
