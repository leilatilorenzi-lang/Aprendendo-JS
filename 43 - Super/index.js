class animal {
    constructor(name, age) 
    {
        this.name = name;
        this.age = age;
    }
    run(speed)
    {
        console.log(`The ${this.name}, move at ${speed}kmh`)
    }
};
class rabbit extends animal {
    constructor(name, age, runspeed)
    {
        super(name, age);
        this.runspeed = runspeed;
    }
    run()
    {
        super.run(this.runspeed)
    }
};
class fish extends animal
{
    constructor(name, age, swinspeed) 
    {
        super(name, age);
        this.swinspeed = swinspeed
    }
};
class hawk extends animal
{
    constructor(name, age, flyspeed) 
    {
        super(name, age);
        this.flyspeed = flyspeed
    }
};

const myrabbit = new rabbit("Negresco", 1, 40);
myrabbit.run();