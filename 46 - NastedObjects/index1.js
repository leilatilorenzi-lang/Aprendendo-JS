class Person
{
    constructor(name, age, ...adress)
    {
        this.name = name;
        this.age = age;
        this.adress = new Adress(...adress)
    }
}

class Adress
{
    constructor(street, city, country)
    {
        this.street = street;
        this.city = city;
        this.country = country;
    }
}

const person = new Person("Leila", 20, "Figueira", "Timbó", "Brasil");
console.log(person)