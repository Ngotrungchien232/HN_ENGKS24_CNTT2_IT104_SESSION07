"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
// Lop truu tuong Animal
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    // Phuong thuc in ten
    printName() {
        console.log(`Ten dong vat: ${this.name}`);
    }
}
// Lop Cat ke thua Animal
class Cat extends Animal {
    makeNoise() {
        console.log("meo meo");
    }
}
// Lop Dog ke thua Animal
class Dog extends Animal {
    makeNoise() {
        console.log("gau gau");
    }
}
// ======= Chay thu =======
const myCat = new Cat("Meo Mun");
const myDog = new Dog("Cho Vang");
myCat.printName();
myCat.makeNoise();
myDog.printName();
myDog.makeNoise();
