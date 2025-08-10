class _Book{
    private id:string;
    private title:string;
    private author:string;
    constructor(id:string,title:string,author:string){
        this.id=id;
        this.title=title;
        this.author=author;
    }
    getInfo():string{
        return `Id: ${this.id},Ten sach: ${this.title},Ten tac gia: ${this.author}`;
    }
    getid():string{
        return this.id;
    }
    getupdate(title:string,author:string):void{
        this.title=title;
        this.author=author;
    }
}
class _Library{
    books:_Book[]=[];
    addBooks(book:_Book):void{
        this.books.push(book)
    }
    printBooks():void{
        if(this.books.length===0){
            console.log("Khong co sach trong thu vien!");
        }else{
            for (const i in this.books) {
                console.log(`${this.books[i].getInfo()}`);
            }
        }
    }
    uppdateBooks(id:string,title:string,author:string):boolean{
        for (const book of this.books) {
            if(book.getid()===id){
                book.getupdate(title,author);
                return true;
            }
        }
        return false;
    }
}
let _book1=new _Book("101","Cho tui xin một vé đi tuổi thơ","Nguyễn Nhật Ánh");
let _book2=new _Book("102","Tôi thấy hoa vàng trên cỏ xanh","Nguyễn Nhật Ánh");
let _book3=new _Book("103","Số Đỏ","Vũ Trọng Phụng");
let _book4=new _Book("104","Cánh đồng bất tận","Nguyễn Ngọc Tư");
let _book5=new _Book("105","Dế mèn phiêu lưu ký","Tô Hoài");
let _new_Library=new _Library;
_new_Library.addBooks(_book1);
_new_Library.addBooks(_book2);
_new_Library.addBooks(_book3);
_new_Library.addBooks(_book4);
_new_Library.addBooks(_book5);
_new_Library.printBooks();
if(_new_Library.uppdateBooks("103","Làng Vũ Đại Ngày Ấy","Nam Cao")){
    console.log("Sua thanh cong");
}else{
    console.log("Sua that bai");
}
_new_Library.printBooks();