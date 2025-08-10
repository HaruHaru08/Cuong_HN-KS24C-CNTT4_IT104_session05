class Rectangle{
    private width:number;
    private height:number;
    constructor(width:number,height:number){
        this.width=width;
        this.height=height;
    }
    acreage():number{
        return this.width*this.height;
    }
    perimeter():number{
        return 2*(this.width+this.height);
    }
}
let new_rectangle=new Rectangle(5,4);
let acreage=new_rectangle.acreage();
let perimeter=new_rectangle.perimeter();
console.log(`Chieu dai: ${new_rectangle.width},Chieu rong: ${new_rectangle.height},Dien tich: ${acreage},Chu vi:${perimeter}`);
new_rectangle.width=10;
new_rectangle.height=6;
new_rectangle.acreage();
new_rectangle.perimeter();
console.log(`Chieu dai: ${new_rectangle.width},Chieu rong: ${new_rectangle.height},Dien tich: ${acreage},Chu vi:${perimeter}`);
//khong cap nhap duoc do khong truy cap duoc vi chieu dai va chieu rong deu duoc khia bao bang private