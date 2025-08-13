// dau tien dinh nghia lop class Employee truoc 
class Employee {
    // doi voi ten thi co the truy cap o bat cu dau thi ta lam nhu sau 
    public name: string;

    protected company: string; // ten cong ty 

    private phone: string; // so dien thoai 

    // khi muon gan gia tri ban dau cho cac thuoc tinh thi ta dung constructor
    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    // phuong thuc in ra thong tin nhan vien 
    // public cho phep truy cap moi noi 
    public printInfo(): void {
        alert(`ten: ${this.name}`);
        alert(`tee cong ty: ${this.company}`);
        alert(`phone: ${this.phone}`);
    }
}

// dinh nghia lop manager
class Manager extends Employee {
    // thuoc tinh so luong thanh vien trong nhom
    public teamSize: number;

    constructor(name: string, company: string, phone: string, teamSize: number) {
        // goi lai constructor cua lop cha
        super(name, company, phone);
        this.teamSize = teamSize;
    }

    // ghi de 
    public printInfo(): void {
        // goi lai phuong thuc in thong tin cua lop cha 
        super.printInfo();
        // in thong tin so luong thanh vien 
        alert(`so luong thanh vien: ${this.teamSize}`);
    }
}

// tien hanh chay thu 
const emp = new Employee("ngo trung chien", "co ty rikkei soft", "0987654321"
);

alert(`thong tin nhan vien`);
emp.printInfo();

// tao doi tương quan ly 
const manager = new Manager("ngo trung chien fake", "cong ty cong nghe rikkei", "0987654321", 10);
alert(`thong tin quan ly`);
manager.printInfo();

