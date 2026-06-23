const errormessage = "Please enter a valid number"

class Retangle 
{
    constructor(width, height)
    {
        this.width = width;
        this.height = height;
    }
    set width(newWidth)
    {
        newWidth > 0 ? this._width = newWidth : console.error(errormessage) 
    }
    set height(newHeight)
    {
        newHeight > 0 ? this._height = newHeight : console.error(errormessage);
    }
    get width() {return this._width};
    get height() {return this._height};

};

const myretangle = new Retangle(100, 15);
console.log(myretangle.width);
console.log(myretangle.height);

