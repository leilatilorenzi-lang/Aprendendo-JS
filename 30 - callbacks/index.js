function sum(callback, x, y)
{
    let result = x + y;
    callback(result);
}

function display(text)
{
    console.log(text)
}

sum(display, 4, 4);