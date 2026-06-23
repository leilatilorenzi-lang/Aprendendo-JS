class product
{
    constructor(name, price) 
    {
        this.name = name,
        this.price = price
    };
    displayProduct()
    {
        console.log(`Product: ${this.name}`);
        console.log(`Price: ${this.price}`);
    };
    calculateTotal(salesTax)
    {
        return this.price + (this.price * salesTax);
    }
};

const tax = 0.05;

const product1 = new product("Shirt", 20);
const total = product1.calculateTotal(tax);
console.log(`Full price: ${total}`);