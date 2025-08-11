interface IAnimal {
    name: string;
    age: number;
    category: string;

    sound(): string;
    getDetails(): string;
    move(): void;
    feed(): void;
}

abstract class Animal implements IAnimal {
    name: string;
    age: number;
    category: string;
    footType: string;

    constructor(name: string, age: number, category: string, footType: string) {
        this.name = name;
        this.age = age;
        this.category = category;
        this.footType = footType;
    }

    getDetails(): string {
        return `Name: ${this.name} - Age: ${this.age} - Category: ${this.category} - footType: ${this.footType}`
    }

    abstract sound(): string;
    abstract move(): void;

    feed(): void {
        console.log(`Name: ${this.name} eating ${this.footType}`);
    }
}


class Mammal extends Animal {
    furColor: string;

    constructor(name: string, age: number,furColor: string) {
        super(name, age, "Mammal", "Mammal FoodType");
        this.furColor = furColor;
    }
    
    sound(): string {
        return "Mammal sound";
    }

    move(): void {
        console.log("Phạch phạch");
    }
}

class Bird extends Animal {
    wingSpan: number;

    constructor(name: string, age: number, wingSpan: number) {
        super(name, age, "Mammal", "bird typefood");
        this.wingSpan = wingSpan;
    }

    sound(): string {
        return "Chirp chirp";
    }

    move(): void {
        console.log("Flying...");
    }
}

class Reptile extends Animal {
    venomous: boolean;

    constructor(name: string, age: number, venomous: boolean) {
        super(name, age, "Mammal", "reptile typefood");
        this.venomous = venomous;
    }

    sound(): string {
        return "Hiss";
    }
    
    move(): void {
        console.log("Yes");
    }
}