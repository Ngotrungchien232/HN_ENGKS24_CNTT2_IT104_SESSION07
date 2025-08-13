"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
// dau tien dinh nghia lop class Employee truoc 
class Employee {
    // doi voi ten thi co the truy cap o bat cu dau thi ta lam nhu sau 
    name;
    company; // ten cong ty 
    phone; // so dien thoai 
    // khi muon gan gia tri ban dau cho cac thuoc tinh thi ta dung constructor
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    // phuong thuc in ra thong tin nhan vien 
    // public cho phep truy cap moi noi 
    printInfo() {
        alert(`ten: ${this.name}`);
        alert(`tee cong ty: ${this.company}`);
        alert(`phone: ${this.phone}`);
    }
}
// dinh nghia lop manager
class Manager extends Employee {
    // thuoc tinh so luong thanh vien trong nhom
    teamSize;
    constructor(name, company, phone, teamSize) {
        // goi lai constructor cua lop cha
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    // ghi de 
    printInfo() {
        // goi lai phuong thuc in thong tin cua lop cha 
        super.printInfo();
        // in thong tin so luong thanh vien 
        alert(`so luong thanh vien: ${this.teamSize}`);
    }
}
// tien hanh chay thu 
const emp = new Employee("ngo trung chien", "co ty rikkei soft", "0987654321");
alert(`thong tin nhan vien`);
emp.printInfo();
// tao doi tương quan ly 
const manager = new Manager("ngo trung chien fake", "cong ty cong nghe rikkei", "0987654321", 10);
alert(`thong tin quan ly`);
manager.printInfo();
