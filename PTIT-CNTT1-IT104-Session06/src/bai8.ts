class Book {
    constructor(
        private id: number,
        private title: string,
        private author: string,
        private stock: number,
        private status: string
    ) {}

    getId(): number {
        return this.id;
    }

    getTitle(): string {
        return this.title;
    }

    getAuthor(): string {
        return this.author;
    }

    getStock(): number {
        return this.stock;
    }

    getStatus(): string {
        return this.status;
    }

    setStatus(newStatus: string): void {
        this.status = newStatus;
    }
}

class Member {
    constructor(
        private id: number,
        private name: string,
        private contact: string,
        private lendedBooks: LendedBook[] = [],
        private status: string = "Đang hoạt động"
    ) {}

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

    getStatus(): string {
        return this.status;
    }

    addLendedBook(book: LendedBook): void {
        this.lendedBooks.push(book);
    }
}

class LendedBook {
    constructor(
        private memberId: number,
        private bookId: number,
        private dueDate: Date
    ) {}

    getMemberId(): number {
        return this.memberId;
    }

    getBookId(): number {
        return this.bookId;
    }

    getDueDate(): Date {
        return this.dueDate;
    }
}

class Library {
    private books: Book[] = [];
    private members: Member[] = [];

    addBook(book: Book): void {
        this.books.push(book);
        console.log(`them thanh cong.`);
    }

    showBooks(): void {
        console.log("Danh sach:");
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách nào.");
            return;
        }
        this.books.forEach(book => {
            console.log(
                `${book.getId()}  ${book.getTitle()} ${book.getAuthor()} còn ${book.getStock()}  Trạng thái: ${book.getStatus()}`
            );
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
