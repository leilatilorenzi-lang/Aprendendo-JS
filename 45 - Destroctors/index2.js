const person1 = {
    firstname: "Leila",
    lastname: "Lorenzi",
    age: "20",
    job: "Programmer"
};
const person2 = {
    firstname: "Amanda",
    lastname: "Janke",
    age: "21",
    job: "Junior support"
};

const {firstname, lastname, age, job="unemployed"} = person2;
console.log(job);