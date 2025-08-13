// Lop truu tuong Person
abstract class Person {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    // Phuong thuc hien thi thong tin (se bi ghi de o lop con)
    public abstract displayInfo(): void;
}

// Lop Student ke thua Person
class Student extends Person {
    public id: number;

    constructor(id: number, name: string) {
        super(name);
        this.id = id;
    }

    // Ghi de phuong thuc displayInfo
    public displayInfo(): void {
        console.log(`Sinh vien - ID: ${this.id}, Ten: ${this.name}`);
    }
}

// Lop Teacher ke thua Person
class Teacher extends Person {
    public subject: string;

    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }

    // Ghi de phuong thuc displayInfo
    public displayInfo(): void {
        console.log(`Giao vien - Ten: ${this.name}, Mon day: ${this.subject}`);
    }
}


const student1 = new Student(101, "Nguyen Van A");
const teacher1 = new Teacher("Tran Thi B", "Toan");

student1.displayInfo(); 
teacher1.displayInfo(); 
