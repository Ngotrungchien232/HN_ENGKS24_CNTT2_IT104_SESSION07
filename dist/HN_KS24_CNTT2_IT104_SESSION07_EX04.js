"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
// Lop truu tuong Person
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
}
// Lop Student ke thua Person
class Student extends Person {
    id;
    constructor(id, name) {
        super(name);
        this.id = id;
    }
    // Ghi de phuong thuc displayInfo
    displayInfo() {
        console.log(`Sinh vien - ID: ${this.id}, Ten: ${this.name}`);
    }
}
// Lop Teacher ke thua Person
class Teacher extends Person {
    subject;
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    // Ghi de phuong thuc displayInfo
    displayInfo() {
        console.log(`Giao vien - Ten: ${this.name}, Mon day: ${this.subject}`);
    }
}
const student1 = new Student(101, "Nguyen Van A");
const teacher1 = new Teacher("Tran Thi B", "Toan");
student1.displayInfo();
teacher1.displayInfo();
