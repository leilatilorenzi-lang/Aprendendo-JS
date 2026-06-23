const food1 = "Pizza";
const food2 = "Hamburger";
const food3 = "Hot dog";
const food4 = "Sushi"

function openfridge(...foods) {
    console.log(foods);
    return foods;
}

let myfoods = openfridge(food1, food2, food3, food4);
console.log(myfoods); 

