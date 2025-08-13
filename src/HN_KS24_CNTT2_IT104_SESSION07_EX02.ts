class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: number;

    constructor(name: string, speed: number, id: number = 0) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }

    // sau do viet cac phuong thuc ra 
     // Tăng tốc
    public speedUp(amount: number): void {
        this.speed += amount;
        console.log(`${this.name} tăng tốc +${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    // Giảm tốc
    public slowDown(amount: number): void {
        this.speed = Math.max(0, this.speed - amount); 
        console.log(`${this.name} giảm tốc -${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    // Hiển thị tốc độ hiện tại
    public showSpeed(): void {
        console.log(`Tốc độ hiện tại của ${this.name}: ${this.speed} km/h`);
    }
}

// 
class Bicycle extends Vehicle {
    private gear: number; // Số bánh răng

    constructor(name: string, id: number, gear: number, speed: number = 0) {
        super(name, id, speed); 
        this.gear = gear;
    }

    // Hiển thị thông tin xe đạp
    public showInfo(): void {
        console.log(`Thông tin xe đạp:
    Tên: ${this.name}
    ID: ${this.id}
    Tốc độ: ${this.speed} km/h
    Số bánh răng: ${this.gear}`);
    }
}


const myBike = new Bicycle("Xe đạp thể thao", 101, 18);

// Gọi phương thức
myBike.speedUp(15); 
myBike.slowDown(5);  
myBike.showSpeed();   
myBike.showInfo();     
