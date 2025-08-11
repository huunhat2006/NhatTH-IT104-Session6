abstract class Vehicle {
    brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }
    printBrand(): void {
        console.log(`${this.brand}`);
    }

    abstract getMaxSpeed(): number;
}

class Car extends Vehicle {
    getMaxSpeed(): number {
        return 180;
    }
}

class Bike extends Vehicle {
    getMaxSpeed(): number {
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