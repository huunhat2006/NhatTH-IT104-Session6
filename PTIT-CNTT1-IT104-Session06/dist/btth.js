"use strict";
class Animal {
    constructor(name, age, category, footType) {
        this.name = name;
        this.age = age;
        this.category = category;
        this.footType = footType;
    }
    getDetails() {
        return `Name: ${this.name} - Age: ${this.age} - Category: ${this.category} - footType: ${this.footType}`;
    }
    feed() {
        console.log(`Name: ${this.name} eating ${this.footType}`);
    }
}
class Mammal extends Animal {
    constructor(name, age, furColor) {
        super(name, age, "Mammal", "Mammal FoodType");
        this.furColor = furColor;
    }
    sound() {
        return "Mammal sound";
    }
    move() {
        console.log("Phạch phạch");
    }
}
class Bird extends Animal {
    constructor(name, age, wingSpan) {
        super(name, age, "Mammal", "bird typefood");
        this.wingSpan = wingSpan;
    }
    sound() {
        return "Chirp chirp";
    }
    move() {
        console.log("Flying...");
    }
}
class Reptile extends Animal {
    constructor(name, age, venomous) {
        super(name, age, "Mammal", "reptile typefood");
        this.venomous = venomous;
    }
    sound() {
        return "Hiss";
    }
    move() {
        console.log("Yes");
    }
}
