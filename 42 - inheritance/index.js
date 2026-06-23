class animal {
    alive = true;

    eat()
    {
        console.log(`This ${this.name} is eating`);
    }
    sleep()
    {
        console.log(`This ${this.name} is sleeping`)
    }
}

class rabbit extends animal {
    name = "rabit";
}
class fish extends animal {
    name = "fish";
}
class hawk extends animal {
    name = "Hawk";
}

const animal1 = new rabbit();
animal1.eat();