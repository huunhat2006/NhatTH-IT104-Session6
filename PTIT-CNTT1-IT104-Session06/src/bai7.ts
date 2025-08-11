class Student1 {
    private id: number;
    private name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

    setName(newName: string): void {
        this.name = newName;
    }
}

let allStudents1: Student1[] = [];

class Classroom1 {
    private students: Student1[] = [];

    showStudents(): void {
        console.log("Danh sách học sinh:");
        this.students.forEach(s => {
            console.log(`${s.getId()} - ${s.getName()}`);
        });
    }

    addStudent(student: Student1): void {
        this.students.push(student);
    }

    filterStudent(id: number): Student1 | undefined {
        return this.students.find(s => s.getId() === id);
    }

    addStudentInClass(studentId: number): void {
        const index = allStudents1.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            const student = allStudents1[index];
            this.students.push(student);
            allStudents1.splice(index, 1);
        } else {
            console.log(`Khong tim thay id ${studentId} trong danh sach`);
        }
    }

    removeStudent(studentId: number): void {
        const index = this.students.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            const removedStudent = this.students[index];
            allStudents1.push(removedStudent);
            this.students.splice(index, 1);
            console.log(`Đã xóa học sinh ID = ${studentId} khỏi lớp`);
        } else {
            console.log(`Không tìm thấy học sinh ID = ${studentId} trong lớp`);
        }
    }

    editStudent(studentId: number, newName: string): void {
        const student = this.students.find(s => s.getId() === studentId);
        if (student) {
            student.setName(newName);
            console.log(`Đã đổi tên học sinh ID = ${studentId} thành "${newName}"`);
        } else {
            console.log(`Không tìm thấy học sinh ID = ${studentId} trong lớp`);
        }
    }
}

allStudents1.push(new Student1(1, "Nhat"));
allStudents1.push(new Student1(2, "Thanh"));
allStudents1.push(new Student1(3, "Hoa"));
allStudents1.push(new Student1(4, "Luu"));
allStudents1.push(new Student1(5, "Thien"));
allStudents1.push(new Student1(6, "Quynh"));

const class1 = new Classroom1();
const class2 = new Classroom1();

class1.addStudentInClass(1);
class1.addStudentInClass(2);
class1.addStudentInClass(3);

class2.addStudentInClass(4);
class2.addStudentInClass(5);

class1.showStudents();

class2.showStudents();

class1.removeStudent(2);

class1.editStudent(3, "Hoa Updated");

class1.showStudents();

console.log(allStudents1.map(s => `${s.getId()} - ${s.getName()}`));
