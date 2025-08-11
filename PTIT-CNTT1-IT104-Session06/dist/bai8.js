"use strict";
class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    getStock() {
        return this.stock;
    }
    getStatus() {
        return this.status;
    }
    setStatus(newStatus) {
        this.status = newStatus;
    }
}
class Member {
    constructor(id, name, contact, lendedBooks = [], status = "Đang hoạt động") {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = lendedBooks;
        this.status = status;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    getStatus() {
        return this.status;
    }
    addLendedBook(book) {
        this.lendedBooks.push(book);
    }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
    getMemberId() {
        return this.memberId;
    }
    getBookId() {
        return this.bookId;
    }
    getDueDate() {
        return this.dueDate;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        this.books.push(book);
        console.log(`them thanh cong.`);
    }
    showBooks() {
        console.log("Danh sach:");
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách nào.");
            return;
        }
        this.books.forEach(book => {
            console.log(`${book.getId()}  ${book.getTitle()} ${book.getAuthor()} còn ${book.getStock()}  Trạng thái: ${book.getStatus()}`);
        });
    }
}
const myLibrary = new Library();
const book1 = new Book(1, "Lt JavaScript", "Nguyen Van A", 5, "Có sẵn");
const book2 = new Book(2, "ts Cơ bản", "Tran Van B", 2, "Có sẵn");
const book3 = new Book(3, "Node.js Nâng cao", "Le Van C", 0, "Hết hàng");
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.showBooks();
