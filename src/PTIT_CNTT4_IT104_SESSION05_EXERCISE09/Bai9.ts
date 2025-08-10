class _Book_{
    private id:number;
    private title:string;
    private author:string;
    private year:string;
    constructor(id:number,title:string,author:string,year:string){
        this.id=id;
        this.title=title;
        this.author=author;
        this.year=year;
    }
    getInfo():string{
        return `Id: ${this.id},Ten sach: ${this.title},Ten tac gia: ${this.author},Nam xuat ban: ${this.year}`;
    }
    getid():number{
        return this.id;
    }
    getupdate(title:string,author:string,year:string):void{
        this.title=title;
        this.author=author;
        this.year=year;
    }
}
class _Library_{
    books:_Book_[]=[];
    addBooks(book:_Book_):void{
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
    uppdateBooks(id:number,title:string,author:string,year:string):boolean{
        for (const book of this.books) {
            if(book.getid()===id){
                book.getupdate(title,author,year);
                return true;
            }
        }
        return false;
    }
    deleteBooks(id:number):boolean{
       for (const i in this.books) {
            if(this.books[i].getid()===id){
                this.books.splice(Number(i),1);
                return true;
            }
       }
       return false;
    }
}
let _book1_=new _Book_(101,"Cho tui xin một vé đi tuổi thơ","Nguyễn Nhật Ánh","2008");
let _book2_=new _Book_(102,"Tôi thấy hoa vàng trên cỏ xanh","Nguyễn Nhật Ánh","2010");
let _book3_=new _Book_(103,"Số Đỏ","Vũ Trọng Phụng","1938");
let _book4_=new _Book_(104,"Cánh đồng bất tận","Nguyễn Ngọc Tư","2005");
let _book5_=new _Book_(105,"Dế mèn phiêu lưu ký","Tô Hoài","1941");
let _new_Library_=new _Library_();
_new_Library_.addBooks(_book1_);
_new_Library_.addBooks(_book2_);
_new_Library_.addBooks(_book3_);
_new_Library_.addBooks(_book4_);
_new_Library_.addBooks(_book5_);
_new_Library_.printBooks();
if(_new_Library_.uppdateBooks(103,"Làng Vũ Đại Ngày Ấy","Nam Cao","1983")){
    console.log("Sua thanh cong");
}else{
    console.log("Sua that bai");
}
_new_Library_.printBooks();
if(_new_Library_.deleteBooks(103)){
    console.log("Xoa thanh cong");
}else{
    console.log("Xoa that bai");
}
_new_Library_.printBooks();