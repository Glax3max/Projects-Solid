import { Admin, BaseUser, Customer, User } from "./permission";

class BirdBase {
    makeSound() {}
}


class Bird extends BirdBase{
    fly(){
        console.log("Birds can Fly");
    }

    makeSound() {
        console.log("Birds can make their respective sound");
    }
}


class Sparrow extends Bird{
    fly() {
        console.log("Sparrow can fly");
    }

    makeSound() {
        console.log("Sparrow sounds like koo");
    }
}

class Penguine extends BirdBase{
    makeSound() {
        console.log("Penguine sounds like honk.");
    }
}

// Bird activity
function makeBirdFly(bird:Bird) {
    bird.fly();
}

function makeBirdSound(bird:BirdBase) {
    bird.makeSound();
}

makeBirdFly(new Sparrow());
makeBirdSound(new Penguine());



// User Activity
function userAccess(user:User)  {
    user.getAccessLevel();
}

function userRole(user:BaseUser) {
    user.getRole();
}
userAccess(new Admin());
userRole(new Customer());