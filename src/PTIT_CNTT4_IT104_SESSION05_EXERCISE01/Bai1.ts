class Vehicle{
    name:string;
    year:number;
    company:string;
    constructor(name:string,year:number,company:string){
        this.name=name;
        this.year=year;
        this.company=company;
    }
}
let new_vehicel=new Vehicle("Xe may",2012,"Honda");
let new_vehicle2=new Vehicle("Xe dap",2024,"Twitter")
console.log(`Ten xe:${new_vehicel.name},Nam san xuat:${new_vehicel.year},Hang xe:${new_vehicel.company}`);
console.log(`Ten xe:${new_vehicle2.name},Nam san xuat:${new_vehicle2.year},Hang xe:${new_vehicle2.company}`);


