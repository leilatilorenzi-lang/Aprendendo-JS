const person1 = {
    fullname: "Leila Lorenzi",
    age: "20",
    isStudant: true,
    hobbies: ["Programming", "Study", "be Gay"],
    address:
    {
        streat: "Rua Figueira",
        city: "Timbó",
        country: "Brazil" 
    },
    }
for(const i in person1.address) {
    console.log(person1.address[i]);
}