abstract class Job {
    type: string;
    constructor(type: string) {
        this.type = type;
    }

    printType(): string {
        return this.type
    }
    abstract calculateSalary(): number;
}

class ParttimeJob extends Job {
    workingHour: number;

    constructor(type: string, workingHour: number) {
        super(type)
        this.workingHour = workingHour;
    }
    calculateSalary(): number { 
        return this.workingHour * 30000
    }
}

class FulltimeJob extends Job {
    constructor(type: string) {
        super(type)
    }
    calculateSalary(): number { 
        return 10000000
    }
}

const parttime = new ParttimeJob("Part-time", 120); 
const fulltime = new FulltimeJob("Full-time");

console.log(`${parttime.printType()} Salary: ${parttime.calculateSalary()} VND`);
console.log(`${fulltime.printType()} Salary: ${fulltime.calculateSalary()} VND`);