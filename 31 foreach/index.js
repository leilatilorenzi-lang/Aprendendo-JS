numbers = [1, 2, 3, 4, 5];
fruits = ["Apple", "Orange", "Kiwi"]

function display(element)
{
    console.log(element)
}

function double(element, index, array)
{
    array[index] = element * 2;
}

fruits.forEach(display);
