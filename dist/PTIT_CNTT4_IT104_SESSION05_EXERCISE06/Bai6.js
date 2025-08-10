class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `Ten sach: ${this.title},Ten tac gia: ${this.author}`;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBooks(book) {
        this.books.push(book);
    }
    printBooks() {
        if (this.books.length === 0) {
            console.log("Khong co sach trong thu vien!");
        }
        else {
            for (const i in this.books) {
                console.log(`${this.books[i].getInfo()}`);
            }
        }
    }
}
let book1 = new Book("Cho tui xin một vé đi tuổi thơ", "Nguyễn Nhật Ánh");
let book2 = new Book("Tôi thấy hoa vàng trên cỏ xanh", "Nguyễn Nhật Ánh");
let book3 = new Book("Số Đỏ", "Vũ Trọng Phụng");
let book4 = new Book("Cánh đồng bất tận", "Nguyễn Ngọc Tư");
let book5 = new Book("Dế mèn phiêu lưu ký", "Tô Hoài");
let new_Library = new Library;
new_Library.addBooks(book1);
new_Library.addBooks(book2);
new_Library.addBooks(book3);
new_Library.addBooks(book4);
new_Library.addBooks(book5);
new_Library.printBooks();
