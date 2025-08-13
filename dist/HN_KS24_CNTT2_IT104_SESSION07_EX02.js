"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    speed;
    id;
    constructor(name, speed, id = 0) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    // sau do viet cac phuong thuc ra 
    // Tăng tốc
    speedUp(amount) {
        this.speed += amount;
        console.log(`${this.name} tăng tốc +${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    // Giảm tốc
    slowDown(amount) {
        this.speed = Math.max(0, this.speed - amount);
        console.log(`${this.name} giảm tốc -${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    // Hiển thị tốc độ hiện tại
    showSpeed() {
        console.log(`Tốc độ hiện tại của ${this.name}: ${this.speed} km/h`);
    }
}
// 
class Bicycle extends Vehicle {
    gear; // Số bánh răng
    constructor(name, id, gear, speed = 0) {
        super(name, id, speed);
        this.gear = gear;
    }
    // Hiển thị thông tin xe đạp
    showInfo() {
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
