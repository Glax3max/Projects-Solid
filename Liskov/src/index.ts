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


function makeBirdFly(bird:Bird) {
    bird.fly();
}

function makeBirdSound(bird:BirdBase) {
    bird.makeSound();
}

makeBirdFly(new Sparrow());
makeBirdSound(new Penguine());