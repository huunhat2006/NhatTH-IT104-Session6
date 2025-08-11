"use strict";
class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        return this.type;
    }
}
class ParttimeJob extends Job {
    constructor(type, workingHour) {
        super(type);
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return this.workingHour * 30000;
    }
}
class FulltimeJob extends Job {
    constructor(type) {
        super(type);
    }
    calculateSalary() {
        return 10000000;
    }
}
const parttime = new ParttimeJob("Part-time", 120);
const fulltime = new FulltimeJob("Full-time");
console.log(`${parttime.printType()} Salary: ${parttime.calculateSalary()} VND`);
console.log(`${fulltime.printType()} Salary: ${fulltime.calculateSalary()} VND`);
