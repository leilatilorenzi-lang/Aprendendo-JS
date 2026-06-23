class person
{
    constructor(firstname, lastname, age)
    {
        this.firstname = firstname;
        this.lastname = lastname;
        this.age = age;
    }

    set firstname(newFirstName)
    {
        if(typeof newFirstName === "string" && newFirstName.length > 0)
        {
            this._firstname = newFirstName;
        }
        else
        {
            console.error("Invalid Value please enter a string");
        }
    }
    get firstname()
    {
        return this._firstname;
    }
}

const person1 = new person("Leila", "Lorenzi", 20);