interface changeSpeed {
    speedUp(): number;
    slowDown(): number;
    stop(): number;
}

class Vehicle1 implements changeSpeed {
    private speed: number;

    constructor(speed: number) {
        this.speed = speed;
    }

    speedUp(): number {
        this.speed += 20;
        return this.speed;
    }

    slowDown(): number {
        this.speed -= 20;
        return this.speed;
    }

    stop(): number {
        this.speed = 0
        return this.speed;
    }

    getSpeed(): number {
        return this.speed;
    }
} 

const car1 = new Vehicle1(50);

console.log("Tốc độ ban đầu:", car1.getSpeed());

console.log("Tăng tốc:", car1.speedUp());     
console.log("Giảm tốc:", car1.slowDown());   
console.log("Dừng:", car1.stop());            