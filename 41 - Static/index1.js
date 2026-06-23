class User {
    static userAcount = 0;
    constructor(username)
    {
        this.username = username;
        User.userAcount++;
    }
    sayHello()
    {
        console.log(`Hello, my name is ${this.username}`)
    }
    static getUserAcount()
    {
        console.log(`There are ${User.userAcount} online`);
    }
}

const user1 = new User("Leila");
const user2 = new User("Amanda");
const user3 = new User("Emily");

user1.sayHello();
user2.sayHello();
user3.sayHello();
User.getUserAcount()

