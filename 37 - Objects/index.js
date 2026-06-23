const person1 = {
    firstname: "Leila",
    lastname: "Lorenzi",
    age: 20,
    isEmployed: false,
    sayhello: () => console.log("Hi i am leila"),
    saybye: () => console.log("GoodBye")
};

const person2 = {
    firstname: "Amanda",
    lastname: "Janke",
    age: 21,
    isEmployed: true,
    sayhello: (person) => console.log(`hello i am ${person}`),
    saybye: () => console.log("Good Bye")
};

console.log(person1.firstname);
console.log(person1.lastname);
person2.sayhello(person2.firstname);
