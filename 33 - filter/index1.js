const words = ["Apple", "Orange", "Banana", "Kiwi", "Pomegranate", "Coconut"];
const shortwords = words.filter(getShortWords);

function getShortWords(element)
{
    return element.length <= 6;
}

console.log(shortwords)