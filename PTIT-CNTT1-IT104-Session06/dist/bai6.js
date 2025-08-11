"use strict";
class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
}
let allStudents = [];
class Classroom {
    constructor() {
        this.students = [];
    }
    showStudents() {
        console.log("Danh sach hoc sinh");
        this.students.forEach(s => {
            console.log(`${s.getId()} - ${s.getName()}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.find(s => s.getId() === id);
    }
    addStudentInClass(studentId) {
        const index = allStudents.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            const student = allStudents[index];
            this.students.push(student);
            allStudents.splice(index, 1);
        }
        else {
            console.log(`khong tim thay id = ${studentId} trong danh sach`);
        }
    }
}
allStudents.push(new Student(1, "Nhat"));
allStudents.push(new Student(2, "Thanh"));
allStudents.push(new Student(3, "Hoa"));
allStudents.push(new Student(4, "Luu"));
allStudents.push(new Student(5, "Thien"));
allStudents.push(new Student(6, "Quynh"));
const classA = new Classroom();
const classB = new Classroom();
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
classB.addStudentInClass(4);
classB.addStudentInClass(5);
classA.showStudents();
classB.showStudents();
console.log(allStudents);
