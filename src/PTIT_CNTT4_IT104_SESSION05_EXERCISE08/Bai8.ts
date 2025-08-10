class __Book{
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
    getTitle(){
        return this.title.toLowerCase();
    }
    // getupdate(title:string,author:string):void{
    //     this.title=title;
    //     this.author=author;
    // }
}
class __Library{
    books:__Book[]=[];
    addBooks(book:__Book):void{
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
    // uppdateBooks(id:string,title:string,author:string):boolean{
    //     for (const book of this.books) {
    //         if(book.getid()===id){
    //             book.getupdate(title,author);
    //             return true;
    //         }
    //     }
    //     return false;
    // }
    searchBook(title:string):string{
        for (const book of this.books) {
            if(book.getTitle().includes(title.toLowerCase())){
                return book.getInfo();
            }
        }
        return "Khong tim thay sach can tim"
    }
}
let __book1=new __Book("101","Cho tui xin một vé đi tuổi thơ","Nguyễn Nhật Ánh");
let __book2=new __Book("102","Tôi thấy hoa vàng trên cỏ xanh","Nguyễn Nhật Ánh");
let __book3=new __Book("103","Số Đỏ","Vũ Trọng Phụng");
let __book4=new __Book("104","Cánh đồng bất tận","Nguyễn Ngọc Tư");
let __book5=new __Book("105","Dế mèn phiêu lưu ký","Tô Hoài");
let __new_Library=new __Library;
__new_Library.addBooks(__book1);
__new_Library.addBooks(__book2);
__new_Library.addBooks(__book3);
__new_Library.addBooks(__book4);
__new_Library.addBooks(__book5);
console.log(__new_Library.searchBook("tận"));