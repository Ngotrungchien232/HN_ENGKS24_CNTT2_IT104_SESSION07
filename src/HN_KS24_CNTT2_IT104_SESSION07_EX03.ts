// Lop truu tuong Animal
abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    // Phuong thuc truu tuong bat buoc lop con phai cai dat
    public abstract makeNoise(): void;

    // Phuong thuc in ten
    public printName(): void {
        console.log(`Ten dong vat: ${this.name}`);
    }
}

// Lop Cat ke thua Animal
class Cat extends Animal {
    public makeNoise(): void {
        console.log("meo meo");
    }
}

// Lop Dog ke thua Animal
class Dog extends Animal {
    public makeNoise(): void {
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
