"use strict";
class Vehicle1 {
    constructor(speed) {
        this.speed = speed;
    }
    speedUp() {
        this.speed += 20;
        return this.speed;
    }
    slowDown() {
        this.speed -= 20;
        return this.speed;
    }
    stop() {
        this.speed = 0;
        return this.speed;
    }
    getSpeed() {
        return this.speed;
    }
}
const car1 = new Vehicle1(50);
console.log("Tốc độ ban đầu:", car1.getSpeed());
console.log("Tăng tốc:", car1.speedUp());
console.log("Giảm tốc:", car1.slowDown());
console.log("Dừng:", car1.stop());
