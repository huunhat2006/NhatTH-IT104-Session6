"use strict";
class Circle {
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius * this.radius;
    }
    calculatePerimeter() {
        return 2 * Math.PI * this.radius;
    }
}
class Rectangles {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return 2 * (this.width + this.height);
    }
}
const circle = new Circle(5);
console.log("Dt tron:", circle.calculateArea());
console.log("Cv tron:", circle.calculatePerimeter());
const rectangle = new Rectangles(4, 6);
console.log("Dt hcn:", rectangle.calculateArea());
console.log("Cv hcn:", rectangle.calculatePerimeter());
