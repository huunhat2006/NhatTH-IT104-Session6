"use strict";
class Vehicle {
    constructor(brand) {
        this.brand = brand;
    }
    printBrand() {
        console.log(`${this.brand}`);
    }
}
class Car extends Vehicle {
    getMaxSpeed() {
        return 180;
    }
}
class Bike extends Vehicle {
    getMaxSpeed() {
        return 80;
    }
}
const car = new Car("Mec");
const bike = new Bike("BMW");
car.printBrand();
console.log(`${car.getMaxSpeed()} km/h`);
bike.printBrand();
console.log(`${bike.getMaxSpeed()} km/h`);
// Abstract method: Không có thân hàm, ép buộc lớp con phải viết lại.
// Method thường: Có thân hàm, có thể dùng ngay hoặc override nếu cần.
