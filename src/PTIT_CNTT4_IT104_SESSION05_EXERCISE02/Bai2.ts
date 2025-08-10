class student{
    id:number;
    age:number
    email:string;
    constructor(id:number,age:number,email:string){
        this.id=id;
        this.age=age;
        this.email=email;
    }
}
let sv1=new student(1001,18,"datdz@gmail.com");
let sv2=new student(1002,18,"doanvt@gmail.com");
let sv3=new student(1003,18,"duylanhlungboy@gmail.com");
let students=[];
students.push(sv1);
students.push(sv2);
students.push(sv3);
for (const index in students) {
    console.log(`Id:${students[index].id},Tuoi:${students[index].age} tuoi,Email:${students[index].email}`);
}